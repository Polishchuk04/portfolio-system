import { getPreviewToken, readRepoFile } from "@/lib/preview";

const types: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  svg: "image/svg+xml",
  webp: "image/webp",
};

const notFound = () => new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });

/**
 * A case image as it is in the repository, for preview only: new images are not deployed yet.
 * Address: /preview/image/<commit>/images/work/<slug>/<file>.
 */
export async function GET(_request: Request, { params }: RouteContext<"/preview/image/[...path]">) {
  const token = await getPreviewToken();
  if (!token) return notFound();

  const [commit, ...path] = (await params).path.map(decodeURIComponent);
  const type = types[path.at(-1)?.split(".").pop()?.toLowerCase() ?? ""];
  // Only case images can be asked for, nothing else from the repository.
  const allowed =
    /^[0-9a-f]{40}$/.test(commit) &&
    path[0] === "images" &&
    path[1] === "work" &&
    path.every((part) => part !== "." && part !== ".." && !/[/\\]/.test(part));
  if (!allowed || !type) return notFound();

  const file = await readRepoFile(`public/${path.join("/")}`, commit, token);
  if (!file) return notFound();

  return new Response(file, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      // An SVG opened directly must not run scripts on the site.
      "Content-Security-Policy": "sandbox",
    },
  });
}
