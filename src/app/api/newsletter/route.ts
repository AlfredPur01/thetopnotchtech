import { NextResponse } from "next/server";
import { deliverFormSubmission, FORM_UNAVAILABLE_ERROR } from "@/lib/server/form-delivery";
import { rateLimited } from "@/lib/server/rate-limit";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (rateLimited(req)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  if (b.company_website) return NextResponse.json({ success: true });
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email || "")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  const result = await deliverFormSubmission({
    kind: "newsletter",
    subject: "Newsletter subscription",
    name: "Newsletter subscriber",
    email: b.email,
    message: `Subscribe ${b.email} to Topnotch Tech insights.`,
    fields: { email: b.email },
  });
  if (!result.delivered) {
    return NextResponse.json({ error: FORM_UNAVAILABLE_ERROR }, { status: 503 });
  }
  return NextResponse.json({ success: true });
}
