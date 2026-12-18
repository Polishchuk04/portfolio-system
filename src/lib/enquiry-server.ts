import {
  EMAIL_LIMIT,
  HONEYPOT_FIELD,
  NAME_LIMIT,
  validateEnquiry,
  type EnquiryErrors,
  type EnquiryValues,
} from "./enquiry";
import { deliverEnquiry } from "./mail";
import { allowEnquiry } from "./rate-limit";

/**
 * What the form gets back.
 * - sent: delivered (or, for a bot, pretended so).
 * - invalid: the server found the same kind of mistakes the form shows, one message per field.
 * - failed: anything else (malformed request, delivery error). The form keeps what was typed.
 */
export type EnquiryResult =
  | { status: "sent" }
  | { status: "invalid"; errors: EnquiryErrors }
  | { status: "failed" };

type Deliver = (values: EnquiryValues) => Promise<void>;

function text(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

/**
 * Handles one enquiry on the server. The request is untrusted, so every field is checked again,
 * whatever the form already checked. `visitor` is the client address, used for the rate limit.
 * `deliver` and `allow` are parameters only so they can be replaced in checks.
 */
export async function processEnquiry(
  input: unknown,
  visitor: string,
  deliver: Deliver = deliverEnquiry,
  allow: (visitor: string) => boolean = allowEnquiry,
): Promise<EnquiryResult> {
  if (typeof input !== "object" || input === null) return { status: "failed" };
  const raw = input as Record<string, unknown>;

  const name = text(raw.name);
  const email = text(raw.email);
  const message = text(raw.message);
  if (name === null || email === null || message === null) return { status: "failed" };

  // Honeypot: a filled trap field means a bot. Answer as if it worked, send nothing.
  const trap = raw[HONEYPOT_FIELD];
  if (trap !== undefined && trap !== "") return { status: "sent" };

  if (name.length > NAME_LIMIT || email.length > EMAIL_LIMIT) return { status: "failed" };

  // The name ends up in an email later, so line breaks and repeated spaces are removed.
  const values: EnquiryValues = {
    name: name.replace(/\s+/g, " ").trim(),
    email: email.trim(),
    message: message.replace(/\r\n?/g, "\n").trim(),
  };

  const errors = validateEnquiry(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  // Too many enquiries: same answer as a delivery failure, so the form keeps what was typed.
  if (!allow(visitor)) {
    console.error("Enquiry rejected: rate limit reached.");
    return { status: "failed" };
  }

  try {
    await deliver(values);
    return { status: "sent" };
  } catch (error) {
    // Log the reason only, never the visitor's data.
    console.error("Enquiry delivery failed:", error instanceof Error ? error.message : "unknown error");
    return { status: "failed" };
  }
}
