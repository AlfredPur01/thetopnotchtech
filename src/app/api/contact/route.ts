import { NextResponse } from "next/server";
import { deliverFormSubmission, FORM_UNAVAILABLE_ERROR } from "@/lib/server/form-delivery";
import { rateLimited } from "@/lib/server/rate-limit";

export async function POST(request: Request): Promise<NextResponse> {
  const body = await request.json().catch(() => ({}));
  if (rateLimited(request)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  if (body.company_website) return NextResponse.json({ success: true });
  const goal = body.goal || (Array.isArray(body.services) ? body.services.join(", ") : "");
  if (
    !body.fullName?.trim() ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email || "") ||
    !goal ||
    !body.message?.trim() || body.message.length > 10000 || String(body.fullName).length > 200
  ) {
    return NextResponse.json({ error: "Invalid inquiry submission." }, { status: 400 });
  }
  const lines = [
    body.company ? `Company or organization: ${body.company}` : "",
    body.website ? `Website or product: ${body.website}` : "",
    `Goal: ${goal}`,
    body.engagement ? `Selected engagement: ${body.engagement}` : "",
    `Estimated project investment: ${body.investment || body.budget || "Not specified"}`,
    `Preferred timeline: ${body.timeline || "Not specified"}`,
    "",
    body.message,
  ].filter((line) => line !== "");
  const result = await deliverFormSubmission({
    kind: "contact",
    subject: `Project assessment: ${goal}`,
    name: body.fullName,
    email: body.email,
    message: lines.join("\n"),
    fields: body,
  });
  if (!result.delivered) {
    return NextResponse.json({ error: FORM_UNAVAILABLE_ERROR }, { status: 503 });
  }
  return NextResponse.json({ success: true });
}
