import { notFound } from "next/navigation";

import KeystaticApp from "./keystatic";

// The admin renders itself; the layout ignores `children` (the catch-all page is empty).
// Local storage only works on a developer machine, so the admin is closed in production.
// Remove this check when GitHub storage is connected.
export default function KeystaticLayout() {
  if (process.env.NODE_ENV === "production") notFound();
  return <KeystaticApp />;
}
