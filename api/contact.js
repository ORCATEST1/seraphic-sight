import { esc, isEmail, rateLimit } from "./_utils.js";

function needsReview(name, timeline, desc) {
  // A single unusual name, acronym, APN or short request is never enough.
  const randomWord = value => {
    const word = (value || "").trim();
    return /^[a-zA-Z]{14,}$/.test(word) &&
      (word.match(/[A-Z]/g) || []).length >= 3 &&
      (word.match(/[a-z]/g) || []).length >= 3 &&
      (word.match(/[a-z](?=[A-Z])|[A-Z](?=[a-z])/g) || []).length >= 5;
  };
  return [name, timeline, desc].filter(randomWord).length >= 2;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.headers["sec-fetch-site"] === "cross-site")
    return res.status(403).json({ error: "Use the form on our site." });
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).end(); }
  if (typeof req.headers["content-type"] !== "string" || !/^application\/json(?:\s*;|\s*$)/i.test(req.headers["content-type"]))
    return res.status(415).json({ error: "JSON required." });
  // Enforce real UTF-8 body size after Vercel parses JSON; do not trust Content-Length.
  let bodyBytes;
  try { bodyBytes = Buffer.byteLength(JSON.stringify(req.body ?? null), "utf8"); }
  catch { return res.status(400).json({ error: "Invalid request." }); }
  if (bodyBytes > 8192) return res.status(413).json({ error: "Request too large." });
  if (!rateLimit(req, { limit: 5, windowMs: 10 * 60 * 1000 }))
    return res.status(429).json({ error: "Too many requests — please try again later." });

  const { name, email, phone, type, address, desc, timeline, packageName, visitWindow, cadence, access, honeypot, turnstileToken } = req.body || {};

  if (!req.body || typeof req.body !== "object" || Array.isArray(req.body))
    return res.status(400).json({ error: "Invalid request." });
  const fields = { name: 120, email: 254, phone: 40, type: 80, address: 250, desc: 2000, timeline: 120, packageName: 80, visitWindow: 80, cadence: 80, access: 250, honeypot: 200, turnstileToken: 2048 };
  if (Object.entries(fields).some(([key, max]) => req.body[key] !== undefined &&
      (typeof req.body[key] !== "string" || req.body[key].length > max)))
    return res.status(400).json({ error: "Invalid field type or length." });
  if (!["Property Marketing", "Construction", "Construction & Development", "Business Profile Photography", "Other"].includes(type || "Property Marketing"))
    return res.status(400).json({ error: "Invalid project type." });

  const normalizedEmail = typeof email === "string" ? email.trim() : email;
  const normalizedName = typeof name === "string" ? name.trim() : name;
  if (!normalizedName || !isEmail(normalizedEmail))
    return res.status(400).json({ error: "Name and a valid email are required." });

  // Only valid, site-bound verification may release a flagged request.
  // Preserve unverified submissions for manual review, including during outages.
  let review = Boolean(honeypot) || needsReview(name, timeline, desc);
  if (review && !honeypot && process.env.TURNSTILE_SECRET_KEY &&
      typeof turnstileToken === "string" && /^[a-zA-Z0-9._-]{10,2048}$/.test(turnstileToken)) {
    try {
      const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST", signal: AbortSignal.timeout(4500),
        body: new URLSearchParams({ secret: process.env.TURNSTILE_SECRET_KEY, response: turnstileToken }),
      });
      const result = response.ok && await response.json();
      if (result?.success === true && result.action === "quote" &&
          ["www.seraphicsight.com","seraphicsight.com"].includes(result.hostname)) review = false;
    } catch { console.warn("Verification unavailable; routing to manual review."); }
  }

  // Preview deployments share provider credentials unless Vercel scopes them
  // separately. Do not send real customer mail from preview by default.
  const previewRecipient = process.env.PREVIEW_CONTACT_EMAIL_TO;
  if (process.env.VERCEL_ENV === "preview" &&
      (!previewRecipient || !isEmail(previewRecipient)))
    return res.status(503).json({ error: "Quote delivery is disabled in preview." });

  if (!process.env.RESEND_API_KEY)
    return res.status(503).json({ error: "Messaging temporarily unavailable." });
  try {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(10000),
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "quotes@seraphicsight.com",
      to: process.env.VERCEL_ENV === "preview" ? previewRecipient : "joseph@seraphicsight.com",
      reply_to: normalizedEmail,
      subject: `${review ? "[SSQuoteReview] Review quote" : "New Quote Request"} — ${type || "Property Marketing"}`,
      html: `
        <h2 style="font-family:sans-serif;color:#111">${review ? "Manual review required" : "New Quote Request"}</h2>
        <table style="font-family:sans-serif;font-size:14px;border-collapse:collapse;width:100%">
          <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600;width:160px">Name</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(normalizedName)}</td></tr>
          <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Email</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(normalizedEmail)}</td></tr>
          <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Phone</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(phone) || "—"}</td></tr>
          <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Project Type</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(type)}</td></tr>
          <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Address / APN</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(address) || "—"}</td></tr>
          ${[["Package", packageName], ["Access window", visitWindow], ["Visit frequency", cadence], ["Access requirements", access]]
            .filter(([, value]) => value)
            .map(([label, value]) => `<tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">${label}</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(value)}</td></tr>`)
            .join("")}
          <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600">Timeline</td><td style="padding:8px 12px;border-bottom:1px solid #eee">${esc(timeline) || "—"}</td></tr>
          <tr><td style="padding:8px 12px;background:#f5f5f5;font-weight:600;vertical-align:top">Description</td><td style="padding:8px 12px">${esc(desc) || "—"}</td></tr>
        </table>
      `,
    }),
  });

  if (response.ok) return res.status(200).json({ ok: true });
  console.error("Resend returned non-success status:", response.status);
  return res.status(502).json({ error: "Failed to send" });
  } catch (error) {
    console.error("Contact provider request failed:", error instanceof Error ? error.name : "unknown");
    return res.status(502).json({ error: "Messaging temporarily unavailable." });
  }
}

