"use server";

import { headers } from "next/headers";
import nodemailer from "nodemailer";

export type ContactStatus = "idle" | "success" | "error" | "warning";

export interface ContactState {
  status: ContactStatus;
  message: string;
  errors?: Partial<Record<"name" | "email" | "subject" | "message", string>>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 2500;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 3;

/**
 * Best-effort in-process rate limiter. For a multi-instance production
 * deployment this should be backed by a durable store (Redis / KV).
 */
const attempts = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  attempts.set(key, recent);
  if (attempts.size > 500) {
    for (const [k, v] of attempts) {
      if (v.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) attempts.delete(k);
    }
  }
  return recent.length > RATE_LIMIT_MAX;
}

async function requestIp(): Promise<string> {
  try {
    const h = await headers();
    const forwarded = h.get("x-forwarded-for");
    if (forwarded) return forwarded.split(",")[0].trim().slice(0, 64);
    const real = h.get("x-real-ip");
    if (real) return real.slice(0, 64);
  } catch {
    /* headers unavailable in some runtimes */
  }
  return "unknown";
}

async function deliver(payload: Record<string, string>): Promise<{ ok: boolean; reason?: string }> {
  const accessKey =
    process.env.WEB3FORMS_ACCESS_KEY ?? process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  if (accessKey) {
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio] ${payload.subject}`,
          from_name: payload.name,
          name: payload.name,
          email: payload.email,
          message: payload.message,
          source: payload.source,
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      });
      const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
      if (res.ok && data?.success !== false) return { ok: true };
      return { ok: false, reason: `web3forms_${res.status}` };
    } catch {
      return { ok: false, reason: "network" };
    }
  }

  const host = process.env.SMTP_HOST;

  if (host) {
    const port = Number(process.env.SMTP_PORT ?? 587);
    const secure = process.env.SMTP_SECURE === "true" || port === 465;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const to = process.env.CONTACT_TO ?? user;
    const from = process.env.SMTP_FROM ?? user;

    if (!user || !pass || !to || !from) {
      return { ok: false, reason: "unconfigured" };
    }

    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure,
        auth: { user, pass },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
      });
      await transporter.sendMail({
        from,
        to,
        replyTo: payload.email,
        subject: `[Portfolio] ${payload.subject}`,
        text: `Name: ${payload.name}\nEmail: ${payload.email}\nSource: ${payload.source}\nSubmitted: ${payload.submitted_at}\n\n${payload.message}`,
      });
      return { ok: true };
    } catch {
      return { ok: false, reason: "smtp" };
    }
  }

  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return { ok: false, reason: "unconfigured" };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok
      ? { ok: true }
      : { ok: false, reason: `upstream_${res.status}` };
  } catch {
    return { ok: false, reason: "network" };
  }
}

export async function submitContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const honeypot = String(formData.get("website") ?? "").trim();
  const loadedAt = Number(formData.get("loaded_at") ?? 0);

  // Honeypot: real users never fill this field. Pretend success, deliver nothing.
  if (honeypot.length > 0) {
    return { status: "success", message: "Thanks — your message has been sent." };
  }

  const errors: ContactState["errors"] = {};

  if (!loadedAt || Number.isNaN(loadedAt) || Date.now() - loadedAt < MIN_FILL_MS) {
    return {
      status: "error",
      message: "That was submitted a little too quickly — please try once more.",
    };
  }

  if (name.length < 2 || name.length > 100) {
    errors.name = "Please enter your name (2–100 characters).";
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    errors.email = "Please enter a valid email address.";
  }
  if (subject.length > 140) {
    errors.subject = "Subject must be 140 characters or fewer.";
  }
  if (message.length < 10 || message.length > 2000) {
    errors.message = "Message must be between 10 and 2000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      errors,
    };
  }

  const ip = await requestIp();

  if (isRateLimited(ip)) {
    return {
      status: "error",
      message: "Too many messages in a short time — please wait a minute and try again.",
    };
  }

  const result = await deliver({
    name,
    email,
    subject: subject || "(no subject)",
    message,
    source: "portfolio-contact-form",
    submitted_at: new Date().toISOString(),
  });

  if (result.ok) {
    return {
      status: "success",
      message: "Thanks — your message has been sent. I will get back to you shortly.",
    };
  }

  if (result.reason === "unconfigured") {
    return {
      status: "warning",
      message:
        "The form is validated but message delivery is not configured on this deployment yet (set WEB3FORMS_ACCESS_KEY, or SMTP_HOST/SMTP_USER/SMTP_PASS). Please use the direct contact channels listed alongside — nothing you typed has been lost from this page.",
    };
  }

  return {
    status: "error",
    message:
      "Your message could not be delivered right now. Please try again, or reach out via GitHub or LinkedIn.",
  };
}
