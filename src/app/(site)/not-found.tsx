import type { Metadata } from "next";

import { Button } from "@/components/Button/Button";

export const metadata: Metadata = {
  title: "Page not found — Vladyslava Polishchuk",
};

export default function NotFound() {
  return (
    <main className="pt-layout-hero-top pb-layout-section-gap">
      <p className="mb-6 text-body text-ink">404</p>
      <h1 className="text-balance font-serif text-display font-normal text-accent">Page not found.</h1>
      <p className="mt-8 max-w-lead text-lead text-ink">
        The page you&apos;re looking for may have moved or no longer exists.
      </p>
      <div className="mt-6">
        <Button href="/">Back to home</Button>
      </div>
    </main>
  );
}
