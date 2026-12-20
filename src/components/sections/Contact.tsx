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
    </section>
  );
}
