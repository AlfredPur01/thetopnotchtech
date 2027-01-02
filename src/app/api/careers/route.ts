import { NextResponse } from "next/server";
import { backendFetch, BackendError } from "@/lib/server/backend-client";
import { rateLimited } from "@/lib/server/rate-limit";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (rateLimited(req)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  if (b.company_website) return NextResponse.json({ success: true });
  const position = b.position || b.role || b.track || "";
  const summary = b.summary || b.message || "";
  if (
    !b.fullName ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email || "") ||
    !position ||
    !summary ||
    (b.consent !== undefined && b.consent !== "yes")
  ) {
    return NextResponse.json({ error: "Invalid application" }, { status: 400 });
  }
  const lines = [
    `Position: ${position}`,
    b.specialization ? `Primary specialization: ${b.specialization}` : "",
    b.yearsExperience ? `Years of relevant experience: ${b.yearsExperience}` : "",
    b.country ? `Country of residence: ${b.country}` : "",
    b.location ? `Location: ${b.location}` : "",
    b.linkedin ? `LinkedIn: ${b.linkedin}` : "",
    b.portfolio ? `GitHub/GitLab/portfolio: ${b.portfolio}` : "",
    b.cvFileName ? `CV file name (upload storage not connected; request by email): ${b.cvFileName}` : "",
    b.availability ? `Availability / notice period: ${b.availability}` : "",
    b.compensation ? `Compensation expectations: ${b.compensation}` : "",
    "",
    "Professional experience summary:",
    summary,
    b.whyTopnotch ? `\nWhy Topnotch Tech:\n${b.whyTopnotch}` : "",
    b.challengingProject
      ? `\nMost technically challenging project:\n${b.challengingProject}`
      : "",
  ].filter((line) => line !== "");
  try {
    await backendFetch("/contact", {
      method: "POST",
      body: JSON.stringify({
        name: b.fullName,
        email: b.email,
        phone: b.phone || "",
        subject: `Talent pool application: ${position}`.slice(0, 255),
        message: lines.join("\n"),
      }),
    });
  } catch (e) {
    return NextResponse.json(
      { error: "Unavailable" },
      { status: e instanceof BackendError ? e.status : 502 },
    );
  }
  return NextResponse.json({ success: true });
}
