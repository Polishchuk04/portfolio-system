import Link from "next/link";

import { EnquiryForm } from "@/components/sections/EnquiryForm";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line pt-8 pb-layout-section-gap">
      <p className="text-caption uppercase text-ink-muted">Get in touch</p>
      <h2 id="contact-heading" className="mt-2 font-serif font-normal">
        <span className="block text-heading font-normal text-ink">Have a role or project in mind?</span>
        <em className="mt-4 block text-balance text-display font-normal text-accent">
          I&apos;d love to hear from you.
        </em>
      </h2>
      <div className="mt-8">
        <EnquiryForm headingId="contact-heading" />
      </div>
      {/* Only on the home page, so it stays out of the shared form, which `/contact` also uses. */}
      <p className="mt-6 text-caption text-ink-muted">
        For other ways to get in touch, visit the{" "}
        <Link
          href="/contact"
          className="rounded-control text-accent underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Contact page
        </Link>
        .
      </p>
    </section>
  );
}
