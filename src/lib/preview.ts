import "server-only";

import { cookies, draftMode } from "next/headers";
import { cache } from "react";

import keystaticConfig, { githubRepo } from "../../keystatic.config";

/** Set by Keystatic when its user signs in with GitHub. */
const tokenCookie = "keystatic-gh-access-token";

function github(path: string, token: string, accept = "application/vnd.github+json") {
  return fetch(`https://api.github.com/repos/${githubRepo}${path}`, {
    headers: { Accept: accept, Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}

/**
 * The visitor's GitHub token, only if GitHub accepts it now and its owner can write to the repository.
 * There is no preview in local mode: there is no GitHub sign-in to check.
 */
export const getEditorToken = cache(async (): Promise<string | null> => {
  if (keystaticConfig.storage.kind !== "github") return null;
  const token = (await cookies()).get(tokenCookie)?.value;
  if (!token) return null;
  try {
    const response = await github("", token);
    if (!response.ok) return null;
    const { permissions } = (await response.json()) as { permissions?: { push?: boolean } };
    return permissions?.push === true ? token : null;
  } catch {
    // GitHub cannot be reached: no access that could not be checked.
    return null;
  }
});

/**
 * The token to read unpublished content with, or `null` for everyone else.
 * The Draft Mode cookie alone is not enough: the token is checked again on every request.
 */
export async function getPreviewToken(): Promise<string | null> {
  // `cookies()` is read only in Draft Mode, so the public pages stay prerendered.
  const { isEnabled } = await draftMode();
  return isEnabled ? getEditorToken() : null;
}

/** The latest commit of `main`, so that one page is read from one state of the repository. */
export const getMainCommit = cache(async (token: string): Promise<string> => {
  const response = await github("/commits/main", token, "application/vnd.github.sha");
  if (!response.ok) throw new Error(`Preview: cannot read main (${response.status}).`);
  return response.text();
});

/** A file of the repository at a commit, or `null` if it is not there. */
export async function readRepoFile(path: string, commit: string, token: string): Promise<Uint8Array<ArrayBuffer> | null> {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const response = await github(`/contents/${encoded}?ref=${commit}`, token, "application/vnd.github.raw+json");
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Preview: cannot read ${path} (${response.status}).`);
  return new Uint8Array(await response.arrayBuffer());
}
