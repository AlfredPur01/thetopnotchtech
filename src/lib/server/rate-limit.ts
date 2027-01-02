// Simple in-memory rate limiter for public form routes.
// Per-instance only; replace with a shared store when a backend/CRM is connected.
const hits = new Map<string, number[]>();

export function rateLimited(req: Request, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) return true;
  recent.push(now);
  hits.set(ip, recent);
  return false;
}
