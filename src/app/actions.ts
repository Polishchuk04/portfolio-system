"use server";

import { processEnquiry, type EnquiryResult } from "@/lib/enquiry-server";

/** Server Function: receives the contact form. Next.js checks the request origin for us. */
export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  return processEnquiry(input);
}
