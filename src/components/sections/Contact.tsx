"use client";

import { Button } from "@/components/Button/Button";
import { FormField } from "@/components/FormField/FormField";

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

      {/* Sending is not connected yet (lesson 8): the form never submits, so no data goes into the URL. */}
      <form className="mt-8 flex flex-col gap-6" onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <FormField tone="accent" label="Name" name="name" autoComplete="name" placeholder="Your name" required />
          <FormField
            tone="accent"
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </div>
        <FormField
          tone="accent"
          multiline
          label="Message"
          name="message"
          placeholder="Tell me about the role or project"
          hint="Maximum 1,000 characters."
          maxLength={1000}
          required
        />
        <div className="flex flex-col items-start gap-3 md:flex-row md:items-center md:gap-6">
          <Button type="submit">Send enquiry</Button>
          <p className="text-caption text-ink-muted">I aim to respond within two working days.</p>
        </div>
      </form>
    </section>
  );
}
