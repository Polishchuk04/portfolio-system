import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

import { getEditorToken } from "@/lib/preview";

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const refuse = (status: number, message: string) =>
  new Response(message, { status, headers: { "Cache-Control": "no-store" } });

/** The "Preview" link of a case in the admin: turns Draft Mode on for an editor of the repository. */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!slugPattern.test(slug)) return refuse(400, "Preview: unknown case.");

  if (!(await getEditorToken())) {
    return refuse(401, "Preview is only for editors. Open /keystatic, sign in with GitHub, then try again.");
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
