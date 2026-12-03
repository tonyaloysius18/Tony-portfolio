import { clientKey, isRateLimited, isSameOrigin, json } from "./_security.js";

const DEFAULT_TO = "ynotlabs.dev@gmail.com";
// No spaces, brackets, quotes or separators, so only a single plain address gets through.
const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/;
// Control characters, keeping tab and newline.
// oxlint-disable-next-line no-control-regex
const CONTROL_CHARACTERS = /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u2028\u2029]/g;

const TEN_MINUTES = 60 * 10;
const ONE_DAY = 60 * 60 * 24;

function clean(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.replace(CONTROL_CHARACTERS, "").trim().slice(0, maxLength);
}

/** The request body as a plain object, or null if it is not valid JSON. */
function readBody(req: any): Record<string, unknown> | null {
  try {
    // Reading req.body parses it, which throws on malformed JSON.
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    return body && typeof body === "object" && !Array.isArray(body) ? body : null;
  } catch {
    return null;
  }
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, { error: "Method not allowed" }, 405);
  }

  if (!isSameOrigin(req)) {
    return json(res, { error: "Forbidden" }, 403);
  }

  // Requiring JSON stops plain HTML forms from posting here.
  if (!String(req.headers["content-type"] ?? "").startsWith("application/json")) {
    return json(res, { error: "Unsupported content type" }, 415);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!apiKey || !from) {
    return json(res, { error: "Contact email is not configured" }, 503);
  }

  const body = readBody(req);
  if (!body) {
    return json(res, { error: "Invalid form data" }, 400);
  }

  // Honeypot: bots fill the hidden field. Pretend success so they move on.
  if (clean(body._honey, 100)) return json(res, { ok: true });

  const name = clean(body.name, 120).replace(/[\n\t]+/g, " ");
  const email = clean(body.email, 200);
  const message = clean(body.message, 5000);

  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return json(res, { error: "Invalid form data" }, 400);
  }

  // Per visitor first, then a daily ceiling that protects the email quota.
  if (
    (await isRateLimited(`contact:${clientKey(req)}`, 3, TEN_MINUTES)) ||
    (await isRateLimited(`contact-day:${clientKey(req)}`, 10, ONE_DAY)) ||
    (await isRateLimited("contact-day:all", 60, ONE_DAY))
  ) {
    res.setHeader("Retry-After", String(TEN_MINUTES));
    return json(res, { error: "Too many messages, please try again later" }, 429);
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [process.env.CONTACT_TO ?? DEFAULT_TO],
        reply_to: email,
        subject: `New project enquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}\n`,
      }),
    });

    if (!response.ok) {
      console.error("Contact email error", response.status, await response.text());
      return json(res, { error: "Message could not be sent" }, 502);
    }

    return json(res, { ok: true });
  } catch (error) {
    console.error("Contact email error", error);
    return json(res, { error: "Message could not be sent" }, 502);
  }
}
