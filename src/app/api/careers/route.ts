import { NextResponse } from "next/server";
import { deliverFormSubmission, FORM_UNAVAILABLE_ERROR } from "@/lib/server/form-delivery";
import { rateLimited } from "@/lib/server/rate-limit";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (rateLimited(req)) return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 });
  if (b.company_website) return NextResponse.json({ success: true });
  const position = b.position || b.role || b.track || "";
  const summary = b.summary || b.message || "";
  // CV file itself is not uploaded until storage is connected; validate the
  // declared file name/type/size server-side so bad files are rejected early.
  const cvName = typeof b.cvFileName === "string" ? b.cvFileName : "";
  const cvSize = typeof b.cvFileSize === "number" ? b.cvFileSize : 0;
  if (cvName && !/\.(pdf|doc|docx)$/i.test(cvName)) {
    return NextResponse.json({ error: "CV must be a PDF, DOC or DOCX file." }, { status: 400 });
  }
  if (cvSize > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "CV must be 5 MB or smaller." }, { status: 400 });
  }
  if (
    !b.fullName ||
    !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email || "") ||
    !position ||
    !summary || summary.length > 10000 ||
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
  const result = await deliverFormSubmission({
    kind: "careers",
    subject: `Talent pool application: ${position}`,
    name: b.fullName,
    email: b.email,
    message: lines.join("\n"),
    fields: b,
  });
  if (!result.delivered) {
    return NextResponse.json({ error: FORM_UNAVAILABLE_ERROR }, { status: 503 });
  }
  return NextResponse.json({ success: true });
}
