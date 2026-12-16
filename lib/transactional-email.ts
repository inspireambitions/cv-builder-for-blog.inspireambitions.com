import { createHmac } from "node:crypto";
import { isIP } from "node:net";

function bridgeSecret() {
  const secret = process.env.IA_CV_EMAIL_BRIDGE_SECRET;
  if (!secret) throw new Error("CV email bridge is not configured");
  return secret;
}

function bridgeURL() {
  const url = new URL(process.env.IA_CV_EMAIL_BRIDGE_URL || "https://inspireambitions.com/wp-json/ia-mail/v1/cv-welcome");
  if (url.origin !== "https://inspireambitions.com" && url.hostname !== "127.0.0.1") {
    throw new Error("Invalid CV email bridge destination");
  }
  return url.toString();
}

export async function verifyCVEmailBridge() {
  const response = await fetch(bridgeURL(), {
    headers: { Authorization: `Bearer ${bridgeSecret()}` },
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(10000),
  });
  if (!response.ok || (await response.json()).ready !== true) {
    throw new Error("CV email bridge is not ready");
  }
}

export async function sendCVConfirmation(email: string, firstName: string, format: string, subscribe = false, visitor?: string) {
  const secret = bridgeSecret();
  // A short-lived key keeps the shared server address from grouping unrelated signups.
  const visitorKey = subscribe && visitor && isIP(visitor)
    ? createHmac("sha256", secret).update("cv-desk|" + Math.floor(Date.now() / 600000) + "|" + visitor).digest("hex")
    : undefined;
  const response = await fetch(bridgeURL(), {
    method: "POST",
    headers: { Authorization: `Bearer ${secret}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email, firstName, format, visitorKey, ...(subscribe ? { career_desk_consent: "yes", career_desk_notice: "career-desk-both-2026-12-01" } : {}) }),
    cache: "no-store", redirect: "error",
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json() as { sent?: boolean; contactSaved?: boolean; newsletterRequested?: boolean };
  return {
    emailSent: response.ok && result.sent === true,
    contactSaved: result.contactSaved === true,
    newsletterRequested: subscribe && result.newsletterRequested === true,
  };
}
