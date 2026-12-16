import { NextResponse } from "next/server";
import { isIP } from "node:net";
import { sendCVConfirmation, verifyCVEmailBridge } from "@/lib/transactional-email";

export const runtime = "nodejs";

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(value);
}

function visitorAddress(req: Request) {
  const value = req.headers?.get("x-vercel-forwarded-for")?.trim();
  return value && isIP(value) ? value : undefined;
}

export async function GET(req: Request) {
  // Hosted previews can check the rate-limit input without access to the mail service.
  if (process.env.VERCEL_ENV === "preview") {
    return NextResponse.json(
      { deliveryDisabled: true, visitorAvailable: Boolean(visitorAddress(req)) },
      { headers: { "Cache-Control": "no-store" } }
    );
  }
  try {
    await verifyCVEmailBridge();
    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Email service health check failed",
      error instanceof Error ? error.message : error
    );
    return NextResponse.json(
      { ok: false },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(req: Request) {
  if (process.env.VERCEL_ENV === "preview") {
    return NextResponse.json({ error: "Email delivery is disabled on previews." }, { status: 503 });
  }
  let payload: Record<string, unknown>;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json(
      { error: "We could not read the email request. Please try again." },
      { status: 400 }
    );
  }

  const email = typeof payload?.email === "string" ? payload.email.toLowerCase().trim() : "";
  const firstName = typeof payload?.firstName === "string" ? payload.firstName.trim().slice(0, 80) : "";
  if (email.length > 254 || !isEmail(email)) {
    return NextResponse.json(
      { error: "Enter a valid email address." },
      { status: 400 }
    );
  }

  const consent = payload.careerDesk === true && payload.notice === "career-desk-both-2026-12-01";
  let delivery = { contactSaved: false, emailSent: false, newsletterRequested: false };
  try {
    const visitor = consent ? visitorAddress(req) : undefined;
    delivery = await sendCVConfirmation(email, firstName, String(payload.format || "pdf"), consent, visitor);
  } catch {
    console.error("Download confirmation unavailable");
  }

  return NextResponse.json({
    success: true,
    ...delivery,
    ...(!delivery.emailSent
      ? {
          warning:
            "Your download is ready. We could not send the confirmation email, but every download format remains available.",
        }
      : {}),
  });
}
