"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/Button/Button";
import { ErrorSummary } from "@/components/ErrorSummary/ErrorSummary";
import { FormField } from "@/components/FormField/FormField";
import { StatusMessage } from "@/components/StatusMessage/StatusMessage";
import { submitEnquiry } from "@/app/actions";
import { HONEYPOT_FIELD, validateEnquiry, type EnquiryErrors } from "@/lib/enquiry";

type Status = "idle" | "sending" | "sent" | "failed";

const responseTime = "I aim to respond within two working days.";

export function Contact() {
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  // Counts failed submits, so focus moves to the summary every time, also for the same errors.
  const [invalidAttempt, setInvalidAttempt] = useState(0);
  const sending = useRef(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (invalidAttempt > 0) summaryRef.current?.focus();
  }, [invalidAttempt]);

  useEffect(() => {
    if (status === "sent" || status === "failed") resultRef.current?.focus();
  }, [status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Always: the form never navigates, so nothing is put into the address.
    event.preventDefault();
    // Pressing Enter in a field can submit again while sending.
    if (sending.current) return;

    const data = new FormData(event.currentTarget);
    const values = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    const found = validateEnquiry(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      setStatus("idle");
      setInvalidAttempt((count) => count + 1);
      return;
    }

    sending.current = true;
    setStatus("sending");
    try {
      const stub =
        process.env.NODE_ENV !== "production" &&
        new URLSearchParams(window.location.search).get("sendStub") === "fail"
          ? "fail"
          : undefined;
      // The server checks everything again; the trap field travels with the values.
      const result = await submitEnquiry({
        ...values,
        [HONEYPOT_FIELD]: String(data.get(HONEYPOT_FIELD) ?? ""),
        stub,
      });
      if (result.status === "sent") {
        setStatus("sent");
      } else if (result.status === "invalid") {
        // Same display as the client check: the fields keep what was typed.
        setErrors(result.errors);
        setStatus("idle");
        setInvalidAttempt((count) => count + 1);
      } else {
        setStatus("failed");
      }
    } catch {
      // The fields keep what was typed: they are never reset.
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  }

  const summary = [
    errors.name && { id: "contact-name", message: errors.name },
    errors.email && { id: "contact-email", message: errors.email },
    errors.message && { id: "contact-message", message: errors.message },
  ].filter((item): item is { id: string; message: string } => Boolean(item));

  return (
    <section id="contact" aria-labelledby="contact-heading" className="border-t border-line pt-8 pb-layout-section-gap">
      <p className="text-caption uppercase text-ink-muted">Get in touch</p>
      <h2 id="contact-heading" className="mt-2 font-serif font-normal">
        <span className="block text-heading font-normal text-ink">Have a role or project in mind?</span>
        <em className="mt-4 block text-balance text-display font-normal text-accent">
          I&apos;d love to hear from you.
        </em>
      </h2>

      {status === "sent" ? (
        <div className="mt-8">
          <StatusMessage ref={resultRef} status="success">
            Thanks — your message is on its way. {responseTime}
          </StatusMessage>
        </div>
      ) : (
        <form
          noValidate
          aria-labelledby="contact-heading"
          className="mt-8 flex flex-col gap-6"
          onSubmit={handleSubmit}
        >
          {status === "failed" && (
            <StatusMessage ref={resultRef} status="failure">
              Something went wrong and the message didn&apos;t send. Try again in a moment.
            </StatusMessage>
          )}
          <ErrorSummary ref={summaryRef} errors={summary} />
          {/* Heard by screen readers while the button label changes. */}
          <p role="status" className="sr-only">
            {status === "sending" ? "Sending…" : ""}
          </p>

          {/* Trap for bots: hidden from sight, assistive technology and the Tab order. */}
          <div className="sr-only" aria-hidden="true">
            <label>
              Leave this field empty
              <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" defaultValue="" />
            </label>
          </div>

          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            <FormField
              tone="accent"
              id="contact-name"
              label="Name"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              required
              error={Boolean(errors.name)}
              errorText={errors.name}
            />
            <FormField
              tone="accent"
              id="contact-email"
              label="Email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              error={Boolean(errors.email)}
              errorText={errors.email}
            />
          </div>
          <FormField
            tone="accent"
            multiline
            id="contact-message"
            label="Message"
            name="message"
            placeholder="Tell me about the role or project"
            hint="Maximum 1,000 characters."
            required
            error={Boolean(errors.message)}
            errorText={errors.message}
          />
          <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center md:gap-6">
            <Button type="submit" fullWidth loading={status === "sending"} loadingLabel="Sending…">
              Send enquiry
            </Button>
            <p className="text-caption text-ink-muted">{responseTime}</p>
          </div>
        </form>
      )}
    </section>
  );
}
