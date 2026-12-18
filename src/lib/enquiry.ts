export const MESSAGE_LIMIT = 1000;

export type EnquiryValues = { name: string; email: string; message: string };
export type EnquiryErrors = Partial<Record<keyof EnquiryValues, string>>;

export const errorTexts = {
  name: "Enter your name",
  emailEmpty: "Enter your email address",
  emailFormat: "Enter an email address like name@example.com",
  message: "Enter your message",
  messageLong: "Shorten your message to 1,000 characters or fewer",
};

// Something@something.something, no spaces. The real check happens on the server later.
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

/**
 * TEMPORARY local stand-in for sending (Resend comes in the next stage).
 * It sends nothing. In development it succeeds after a short wait, or fails when the page
 * address has `?sendStub=fail`, so both results can be checked. In a production build it
 * always fails, so the site never claims a message was sent when it was not.
 */
export async function sendEnquiry(values: EnquiryValues): Promise<void> {
  void values;
  await new Promise((resolve) => setTimeout(resolve, 1200));

  if (process.env.NODE_ENV === "production") throw new Error("Sending is not connected yet.");
  if (new URLSearchParams(window.location.search).get("sendStub") === "fail") {
    throw new Error("Simulated failure.");
  }
}
