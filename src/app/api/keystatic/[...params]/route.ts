import { makeRouteHandler } from "@keystatic/next/route-handler";
import { revalidateTag } from "next/cache";

import { workTag } from "@/lib/work";

import config from "../../../../../keystatic.config";

const handler = makeRouteHandler({ config });

// Closed in production together with the admin UI (see (keystatic)/keystatic/layout.tsx).
// Remove this check when GitHub storage is connected.
const closed = () => new Response("Not found", { status: 404 });
const open = process.env.NODE_ENV !== "production";

// In development the site reads Work through a cache. A save in the admin (a POST that succeeds)
// drops it, so the new content shows after a reload, without restarting the server.
async function save(request: Request) {
  const response = await handler.POST(request);
  if (response.ok) revalidateTag(workTag, { expire: 0 });
  return response;
}

export const GET = open ? handler.GET : closed;
export const POST = open ? save : closed;
