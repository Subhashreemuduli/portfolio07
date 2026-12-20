import { Resend } from "resend";
import { profile } from "@/data/profile";

export type ContactSubmission = {
  name: string;
  email: string;
  message: string;
  receivedAt: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function sanitizeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function isContactEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export async function sendContactEmail(submission: ContactSubmission) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured.");
  }

  const to = process.env.CONTACT_TO_EMAIL?.trim() || profile.email;
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  const resend = new Resend(apiKey);
  const safeName = sanitizeHeader(submission.name);
  const { error } = await resend.emails.send({
    from,
    to: [to],
    replyTo: submission.email,
    subject: `Portfolio message from ${safeName}`,
    text: [
      `Name: ${submission.name}`,
      `Email: ${submission.email}`,
      `Received: ${submission.receivedAt}`,
      "",
      submission.message,
    ].join("\n"),
    html: `
      <p><strong>Name:</strong> ${escapeHtml(submission.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(submission.email)}</p>
      <p><strong>Received:</strong> ${escapeHtml(submission.receivedAt)}</p>
      <p>${escapeHtml(submission.message).replaceAll("\n", "<br />")}</p>
    `,
  });

  if (error) {
    throw new Error(error.message);
  }
}
