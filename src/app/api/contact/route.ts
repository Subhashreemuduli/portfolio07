import {
  hasContactErrors,
  validateContact,
  type ContactFormValues,
} from "@/lib/contact";
import { isRateLimited } from "@/lib/rate-limit";
import {
  isContactEmailConfigured,
  sendContactEmail,
} from "@/lib/send-contact-email";

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return request.headers.get("x-real-ip") ?? "unknown";
}

function readString(value: unknown) {
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  if (isRateLimited(getClientKey(request), RATE_LIMIT, RATE_WINDOW_MS)) {
    return Response.json(
      { ok: false, error: "Too many messages. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return Response.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const payload = body as Partial<ContactFormValues>;
  const values: ContactFormValues = {
    name: readString(payload.name),
    email: readString(payload.email),
    message: readString(payload.message),
    company: readString(payload.company),
  };

  // Honeypot: bots often fill hidden fields. Pretend success and skip delivery.
  if (values.company.trim()) {
    return Response.json({ ok: true });
  }

  const errors = validateContact(values);
  if (hasContactErrors(errors)) {
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const submission = {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
    receivedAt: new Date().toISOString(),
  };

  if (!isContactEmailConfigured()) {
    console.error("[contact] RESEND_API_KEY is not configured.");

    if (process.env.NODE_ENV === "production") {
      return Response.json(
        {
          ok: false,
          error: "Unable to send your message. Please try again later.",
        },
        { status: 503 },
      );
    }

    console.info("[contact] New submission", submission);
    return Response.json({ ok: true });
  }

  try {
    await sendContactEmail(submission);
  } catch (error) {
    console.error("[contact] Failed to send email", error);
    return Response.json(
      {
        ok: false,
        error: "Unable to send your message. Please try again later.",
      },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
