import { draftMode } from "next/headers";

/** "Exit preview": turns Draft Mode off and goes to the home page. */
export async function POST() {
  (await draftMode()).disable();
  // A relative address keeps the visitor on the same host (localhost or 127.0.0.1).
  return new Response(null, { status: 303, headers: { Location: "/" } });
}
