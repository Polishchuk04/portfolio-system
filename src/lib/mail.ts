import "server-only";
import { Resend } from "resend";
import type { EnquiryValues } from "./enquiry";

/**
 * Delivery of an enquiry through Resend. Runs only on the server.
 * Environment variables (local: `.env.local`; Vercel: Environment Variables), never written into code:
 *   RESEND_API_KEY      secret key from the Resend dashboard
 *   CONTACT_TO_EMAIL    where enquiries are delivered
 *   CONTACT_FROM_EMAIL  sender address (onboarding@resend.dev, or a domain verified in Resend)
 * The visitor's email goes in `replyTo`, never in `from`. Throws on any failure, so the form
 * reports success only after Resend has accepted the message.
 */
export async function deliverEnquiry(values: EnquiryValues): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) throw new Error("Mail is not configured.");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: values.email,
    // The name has no line breaks (cleaned on the server), so the subject stays on one line.
    subject: `New enquiry from ${values.name}`,
    text: `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`,
  });

  // Only the error's name and status, never its details or the visitor's data.
  if (error) throw new Error(`Resend rejected the message (${error.name}).`);
}
