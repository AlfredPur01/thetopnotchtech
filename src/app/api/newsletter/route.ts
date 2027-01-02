import { NextResponse } from "next/server";
import { backendFetch, BackendError } from "@/lib/server/backend-client";

export async function POST(req: Request) {
  const b = await req.json().catch(() => ({}));
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(b.email || "")) {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }
  try {
    await backendFetch("/contact", {
      method: "POST",
      body: JSON.stringify({
        name: "Newsletter subscriber",
        email: b.email,
        phone: "",
        subject: "Newsletter subscription",
        message: `Subscribe ${b.email} to Topnotch Tech insights.`,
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
