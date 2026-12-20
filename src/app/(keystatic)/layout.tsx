import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Admin — Vladyslava Polishchuk",
  robots: { index: false, follow: false },
};

// Root document of the admin: no site header, footer or site styles.
export default function KeystaticRootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
