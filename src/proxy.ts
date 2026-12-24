import { NextResponse, type NextRequest } from "next/server";

// With Cache Components a page that calls `notFound()` at request time answers with status 200:
// the prerendered shell is sent first. A draft or unknown case must be a real 404, so it is
// decided here, before rendering. Only published slugs (listed at build time) reach the page.
const published: string[] = JSON.parse(process.env.PUBLISHED_WORK_SLUGS ?? "[]");

export function proxy(request: NextRequest) {
  // In development new cases appear without a restart, so the page itself decides there.
  if (process.env.NODE_ENV !== "production") return NextResponse.next();

  const { pathname } = request.nextUrl;

  // Images of a draft must not open by their direct address either. Preview does not need them here:
  // it reads images from GitHub (app/preview/image).
  if (pathname.startsWith("/images/")) {
    if (published.includes(pathname.split("/")[3])) return NextResponse.next();
    return new NextResponse("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
  }

  const slug = pathname.split("/")[2];
  if (published.includes(slug)) return NextResponse.next();

  // Draft Mode (preview): the page itself checks the GitHub sign-in and shows the draft only to an
  // editor. A forged cookie gets the published content only.
  if (request.cookies.has("__prerender_bypass")) return NextResponse.next();

  // A path that matches no route: Next.js answers it with the site 404 page and status 404.
  return NextResponse.rewrite(new URL("/work-not-found", request.url));
}

export const config = {
  matcher: ["/work/:slug", "/images/work/:path*"],
};
