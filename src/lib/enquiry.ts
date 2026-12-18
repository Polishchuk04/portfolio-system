export const MESSAGE_LIMIT = 1000;
// Generous upper bounds, only to reject abuse. The form never produces values this long.
/** Name of the trap field for bots. Real visitors never see or fill it. */
export const HONEYPOT_FIELD = "website";
export const NAME_LIMIT = 200;
export const EMAIL_LIMIT = 254;

export type EnquiryValues = { name: string; email: string; message: string };
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const errorTexts = {
  name: "Enter your name",
  emailEmpty: "Enter your email address",
  emailFormat: "Enter an email address like name@example.com",
  message: "Enter your message",
  messageLong: "Shorten your message to 1,000 characters or fewer",
};

// Something@something.something, no spaces. The server repeats this check (enquiry-server.ts).
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Checks the form values and returns one message per invalid field. Empty object means valid. */
export function validateEnquiry(values: EnquiryValues): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const email = values.email.trim();

  if (values.name.trim() === "") errors.name = errorTexts.name;

  if (email === "") errors.email = errorTexts.emailEmpty;
  else if (!emailPattern.test(email)) errors.email = errorTexts.emailFormat;

  if (values.message.trim() === "") errors.message = errorTexts.message;
  else if (values.message.length > MESSAGE_LIMIT) errors.message = errorTexts.messageLong;

  return errors;
}
