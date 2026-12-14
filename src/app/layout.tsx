import type { Metadata } from "next";
import { inter, playfairDisplay } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vladyslava Polishchuk — UI/UX Designer",
  description: "Portfolio of Vladyslava Polishchuk, a UI/UX designer based in London.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body>{children}</body>
    </html>
  );
}
