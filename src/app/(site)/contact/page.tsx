import type { Metadata } from "next";

import { Words } from "@/components/motion/Words";
import { CopyEmail } from "@/components/sections/CopyEmail";
import { EnquiryForm } from "@/components/sections/EnquiryForm";
import { TextLink } from "@/components/TextLink/TextLink";
import { pageMetadata } from "@/lib/metadata";
import { behanceHref, linkedinHref } from "@/lib/profiles";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact — Vladyslava Polishchuk",
  description:
    "Let's work together. Get in touch about design opportunities, creative collaborations and upcoming projects.",
});

export default function ContactPage() {
  return (
    <main data-intro-pace="fast" className="grid gap-8 pt-layout-hero-top pb-layout-section-gap xl:grid-cols-2 xl:gap-layout-hero-gap">
      <section
        id="contact-intro"
        aria-labelledby="contact-intro-heading"
        className="flex flex-col rounded-card bg-accent p-6 text-canvas xl:p-8"
      >
        <p data-intro="text" className="text-caption uppercase">Contact</p>
        <h1
          id="contact-intro-heading"
          className="mt-2 font-serif text-display font-normal"
        >
          <span className="block">
            <Words>{"Let's turn ideas"}</Words>
          </span>
          <em className="block">
            <Words start={3}>into possibilities.</Words>
          </em>
        </h1>
        <p data-intro="text" data-intro-step="1" className="mt-auto flex items-center gap-3 pt-6 font-serif text-card-title italic">
          <span
            aria-hidden="true"
            className="flex size-4 shrink-0 items-center justify-center rounded-full border border-canvas/40"
          >
            <span className="size-2 rounded-full bg-canvas" />
          </span>
          Open to new opportunities
        </p>
        {/* Auto margins space the italic line and the paragraph evenly between the heading and the links. */}
        <p data-intro="text" data-intro-step="2" className="my-auto max-w-lead py-6 text-body xl:w-2/3">
          I&apos;d welcome the opportunity to discuss UI/UX and product design.
        </p>
        <div data-intro="action">
          <CopyEmail />
        </div>
        <div data-intro="action" data-intro-step="1" className="mt-6">
          <p className="mb-2 text-caption uppercase text-canvas/70">Find me online</p>
          <ul aria-label="Profiles" className="border-b border-canvas/30">
            <li>
              <TextLink tone="light" layout="row" href={linkedinHref}>
                LinkedIn
              </TextLink>
            </li>
            <li>
              <TextLink tone="light" layout="row" href={behanceHref}>
                Behance
              </TextLink>
            </li>
          </ul>
        </div>
      </section>

      <section
        id="contact-form"
        aria-labelledby="contact-form-heading"
        className="xl:pt-8"
      >
        {/* Takes the height of the label in the panel, so the heading starts level with the panel's h1. */}
        <p
          aria-hidden="true"
          className="invisible mb-2 hidden text-caption uppercase xl:block"
        >
          Contact
        </p>
        <h2
          id="contact-form-heading"
          className="font-serif text-display font-normal text-accent"
        >
          <Words>Get in touch</Words>
        </h2>
        <div data-intro="action" data-intro-step="2" className="mt-8">
          <EnquiryForm headingId="contact-form-heading" />
        </div>
      </section>
    </main>
  );
}
