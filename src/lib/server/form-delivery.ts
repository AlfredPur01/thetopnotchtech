// Server-side form delivery for public forms (contact, careers, newsletter).
//
// Delivery is attempted, in order, through whichever destination Alfred has
// configured in the hosting environment (Vercel project env vars):
//   1. FORM_WEBHOOK_URL (+ optional FORM_WEBHOOK_SECRET bearer token):
//      POSTs the submission as JSON to a CRM/automation webhook.
//   2. Resend email: RESEND_API_KEY + FORM_NOTIFICATION_EMAIL (inbox that
//      receives submissions) + FORM_FROM_EMAIL (verified sender domain).
//   3. Legacy backend: only when BACKEND_API_URL is explicitly set, POSTs to
//      `${BACKEND_API_URL}/contact` (the old Railway backend is dead, so it
//      is no longer called by default).
//
// If none is configured, or every configured destination fails, this returns
// { delivered: false } and the route answers 503 with an honest error state.
// Success is never reported unless a destination accepted the submission.

export interface FormSubmission {
  kind: "contact" | "careers" | "newsletter";
  subject: string;
  name: string;
  email: string;
  message: string;
  fields: Record<string, unknown>;
}

export interface DeliveryResult {
  delivered: boolean;
  via?: "webhook" | "email" | "backend";
  configured: boolean;
}

async function viaWebhook(sub: FormSubmission): Promise<boolean> {
  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return false;
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (process.env.FORM_WEBHOOK_SECRET) {
    headers.Authorization = `Bearer ${process.env.FORM_WEBHOOK_SECRET}`;
  }
  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ source: "thetopnotchtech.com", ...sub }),
  });
  return res.ok;
}

async function viaEmail(sub: FormSubmission): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.FORM_NOTIFICATION_EMAIL;
  const from = process.env.FORM_FROM_EMAIL;
  if (!key || !to || !from) return false;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: sub.email,
      subject: sub.subject.slice(0, 255),
      text: `From: ${sub.name} <${sub.email}>\n\n${sub.message}`,
    }),
  });
  return res.ok;
}

async function viaBackend(sub: FormSubmission): Promise<boolean> {
  const base = process.env.BACKEND_API_URL;
  if (!base) return false;
  const res = await fetch(`${base.replace(/\/$/, "")}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: sub.name,
      email: sub.email,
      phone: typeof sub.fields.phone === "string" ? sub.fields.phone : "",
      subject: sub.subject.slice(0, 255),
      message: sub.message,
    }),
  });
  return res.ok;
}

export function formDeliveryConfigured(): boolean {
  return Boolean(
    process.env.FORM_WEBHOOK_URL ||
      (process.env.RESEND_API_KEY && process.env.FORM_NOTIFICATION_EMAIL && process.env.FORM_FROM_EMAIL) ||
      process.env.BACKEND_API_URL,
  );
}

export async function deliverFormSubmission(sub: FormSubmission): Promise<DeliveryResult> {
  const configured = formDeliveryConfigured();
  if (!configured) return { delivered: false, configured: false };
  const attempts: [DeliveryResult["via"], (s: FormSubmission) => Promise<boolean>][] = [
    ["webhook", viaWebhook],
    ["email", viaEmail],
    ["backend", viaBackend],
  ];
  for (const [via, fn] of attempts) {
    try {
      if (await fn(sub)) return { delivered: true, via, configured: true };
    } catch {
      // Try the next configured destination; never fake success.
    }
  }
  return { delivered: false, configured: true };
}

export const FORM_UNAVAILABLE_ERROR =
  "We couldn't complete your request right now. Please try again, or contact our team through the available contact channels.";
