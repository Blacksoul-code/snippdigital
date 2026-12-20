import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const json = (body: object, status = 200) => NextResponse.json(body, { status });
const oneLine = (s: string) => s.replace(/[\r\n\t]+/g, " ").trim(); // blocks header injection via subject

export async function POST(req: Request) {
  // Same-origin requests only
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return json({ message: "Forbidden" }, 403);
    } catch {
      return json({ message: "Forbidden" }, 403);
    }
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(ip)) return json({ message: "Too many requests. Please try again in a few minutes." }, 429);

  const raw = await req.text();
  if (raw.length > 20_000) return json({ message: "Request too large." }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ message: "Invalid request." }, 400);
  }

  // Honeypot: pretend success so bots learn nothing
  if (typeof body === "object" && body && (body as { website?: unknown }).website) return json({ ok: true });

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!errors[key]) errors[key] = issue.message;
    }
    return json({ errors }, 400);
  }
  const d = parsed.data;

  const text = [
    `Name: ${d.name}`,
    `Email: ${d.email}`,
    `Company: ${d.company || "-"}`,
    `Service: ${d.service}`,
    `Budget: ${d.budget}`,
    "",
    "Project details:",
    d.details,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] Email not configured, enquiry logged only:\n" + text);
      return json({ ok: true });
    }
    console.error("[contact] Missing RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL");
    return json({ message: "Messages cannot be sent right now. Please email us directly." }, 503);
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from, to, replyTo: d.email, subject: `New enquiry from ${oneLine(d.name)}`, text,
    });
    if (error) {
      console.error("[contact] Resend error:", error);
      return json({ message: "We could not send your message. Please try again." }, 502);
    }
    return json({ ok: true });
  } catch (err) {
    console.error("[contact] Send failed:", err);
    return json({ message: "We could not send your message. Please try again." }, 502);
  }
}
