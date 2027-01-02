import { NextResponse } from "next/server";
import { backendFetch, BackendError } from "@/lib/server/backend-client";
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
    !body.message?.trim()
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
  try {
    await backendFetch("/contact", {
      method: "POST",
      body: JSON.stringify({
        name: body.fullName,
        email: body.email,
        phone: body.phoneNumber ? `${body.countryCode || ""}${body.phoneNumber}` : "",
        subject: `Project assessment: ${goal}`.slice(0, 255),
        message: lines.join("\n"),
      }),
    });
  } catch (error) {
    const status = error instanceof BackendError ? error.status : 502;
    return NextResponse.json(
      { error: "Failed to send inquiry. Please try again." },
      { status },
    );
  }
  return NextResponse.json({ success: true });
}
