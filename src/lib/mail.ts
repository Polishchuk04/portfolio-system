import type { EnquiryValues } from "./enquiry";

/**
 * Delivery of an enquiry. Runs only on the server.
 *
 * TEMPORARY: Resend is not connected yet, so nothing is sent.
 * - Development: succeeds after a short wait, or fails when `simulate` is "fail",
 *   so both results can be checked.
 * - Production build: always fails, so the site never claims a message was sent when it was not.
 *
 * To connect Resend, replace the body of this function (the rest of the flow stays as it is).
 * It will read these environment variables, never written into the code or the chat:
 *   RESEND_API_KEY      secret key from the Resend dashboard
 *   CONTACT_TO_EMAIL    where enquiries are delivered
 *   CONTACT_FROM_EMAIL  a sender address on a domain verified in Resend
 * Put `values.email` in `replyTo`, not in `from`, and keep line breaks out of the subject.
 */
export async function deliverEnquiry(values: EnquiryValues, simulate?: "fail"): Promise<void> {
  void values;

  if (process.env.NODE_ENV === "production") throw new Error("Mail is not connected yet.");

  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (simulate === "fail") throw new Error("Simulated failure.");
}
