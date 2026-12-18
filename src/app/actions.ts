"use server";

import { headers } from "next/headers";

import { processEnquiry, type EnquiryResult } from "@/lib/enquiry-server";

/** Server Function: receives the contact form. Next.js checks the request origin for us. */
export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  // On Vercel `x-forwarded-for` is set by the platform; its first entry is the client address.
  const forwarded = (await headers()).get("x-forwarded-for");
  const visitor = forwarded?.split(",")[0]?.trim() || "unknown";

  return processEnquiry(input, visitor);
}
