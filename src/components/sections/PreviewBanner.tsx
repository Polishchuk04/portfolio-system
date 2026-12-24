import { draftMode } from "next/headers";

import { Button } from "@/components/Button/Button";
import { getEditorToken } from "@/lib/preview";

/** Shown only in Draft Mode: says that this is a preview and lets the editor leave it. */
export async function PreviewBanner() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  // The GitHub sign-in can expire while the preview is still on: the pages then show published content.
  const signedIn = (await getEditorToken()) !== null;

  return (
    <aside
      aria-label="Preview"
      className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-surface px-4 py-3"
    >
      <p className="text-body text-ink">
        {signedIn ? "Preview mode" : "Preview mode: sign in again in the admin to see drafts"}
      </p>
      {/* A plain form, so leaving reloads the page and works without JavaScript. */}
      <form action="/preview/exit" method="post">
        <Button type="submit" variant="secondary">
          Exit preview
        </Button>
      </form>
    </aside>
  );
}
