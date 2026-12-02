import { createHmac, randomBytes } from "node:crypto";

export const runtime = "nodejs";

const headers = { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" };

function exerciseOrigin() {
  if (process.env.VERCEL_ENV === "production") return "https://trymuqabala.com";
  const origin = process.env.CV_EXERCISE_PREVIEW_ORIGIN;
  if (!origin) return;
  if (!URL.canParse(origin)) return;
  const target = new URL(origin);
  if (target.origin !== origin) return;
  if (target.protocol === "https:" && /^muqabala-[a-z0-9-]+-inspire14\.vercel\.app$/.test(target.hostname)) return origin;
  if (!process.env.VERCEL && target.protocol === "http:" && target.hostname === "127.0.0.1") return origin;
}

// No document fields, marketing identifiers or subscriber address enter this handoff.
export async function POST(request: Request) {
  if (process.env.NEXT_PUBLIC_CV_EXERCISE_ENABLED !== "true") return new Response(null, { status: 404, headers });
  const caller = request.headers.get("origin");
  const trusted = new Set([new URL(request.url).origin]);
  if (process.env.VERCEL_ENV === "production") trusted.add("https://cv.inspireambitions.com");
  if (process.env.VERCEL_URL) trusted.add(`https://${process.env.VERCEL_URL}`);
  if (process.env.VERCEL_BRANCH_URL) trusted.add(`https://${process.env.VERCEL_BRANCH_URL}`);
  // Standalone Next.js may expose its internal hostname rather than the browser's loopback URL.
  const localOrigin = process.env.CV_EXERCISE_LOCAL_ORIGIN;
  if (!process.env.VERCEL && localOrigin && /^http:\/\/(127\.0\.0\.1|localhost):\d+$/.test(localOrigin)) trusted.add(localOrigin);
  if (!caller || !trusted.has(caller)) return new Response(null, { status: 403, headers });
  const secret = process.env.CV_EXERCISE_RELAY_SECRET;
  const destination = exerciseOrigin();
  if (!destination || !secret || secret.length < 32) {
    return new Response("The practice email is temporarily unavailable. You can return to your CV and try again.", { status: 503, headers });
  }
  const expires = Math.floor(Date.now() / 1000) + 30 * 60;
  const payload = `v1.${expires}.${randomBytes(16).toString("base64url")}`;
  const signature = createHmac("sha256", secret).update(`cv-exercise-intent:${payload}`).digest("base64url");
  const next = new URL("/cv-exercise/start", destination);
  next.searchParams.set("intent", `${payload}.${signature}`);
  return new Response(null, { status: 303, headers: { ...headers, Location: next.toString() } });
}
