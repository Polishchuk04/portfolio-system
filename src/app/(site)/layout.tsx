import type { Metadata } from "next";

import { SiteShell } from "../site-shell";

export const metadata: Metadata = {
  title: "Vladyslava Polishchuk — UI/UX Designer",
  description: "Portfolio of Vladyslava Polishchuk, a UI/UX designer based in London.",
};

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return <SiteShell>{children}</SiteShell>;
}
