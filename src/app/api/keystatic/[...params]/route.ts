import { makeRouteHandler } from "@keystatic/next/route-handler";
import { revalidateTag } from "next/cache";

import { workTag } from "@/lib/work";

import config from "../../../../../keystatic.config";

// In GitHub mode outside development `makeRouteHandler` throws without these variables, which
// would fail the build. Until they are set, the API answers 503 and nobody can sign in.
const configured =
  config.storage.kind === "local" ||
  process.env.NODE_ENV === "development" ||
  Boolean(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
      process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
      process.env.KEYSTATIC_SECRET,
  );

const unavailable = () => new Response("Keystatic is not configured", { status: 503 });
const handler = configured ? makeRouteHandler({ config }) : { GET: unavailable, POST: unavailable };

// In local mode the site reads Work through a cache. A save in the admin (a POST that succeeds)
// drops it, so the new content shows after a reload, without restarting the server.
async function save(request: Request) {
  const response = await handler.POST(request);
  if (config.storage.kind === "local" && response.ok) revalidateTag(workTag, { expire: 0 });
  return response;
}

export const GET = handler.GET;
export const POST = save;
