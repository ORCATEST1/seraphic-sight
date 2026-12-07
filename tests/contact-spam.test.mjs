import test from "node:test";
import assert from "node:assert/strict";
import contact, { suspectedSolicitation } from "../api/contact.js";

test("financing outreach and SEO pitches are flagged", () => {
  for (const text of [
    "Do you still do aerial photos? My partner thought of a good idea. A private group is offering backing of aerial photographers. Who's the right person?",
    "We offer business financing. Are you available for a quick call?",
    "We offer SEO services for your website."
  ]) assert.equal(suspectedSolicitation(text), true, text);
});
test("normal photography and construction leads are not flagged", () => {
  for (const text of [
    "Need aerial photos for a listing and a 60-second reel.",
    "Our construction project is awaiting funding; please quote monthly progress photos.",
    "Who's the right person to contact for a drone survey?",
    "We need aerial photos to document our lender's construction draw.",
    "", undefined
  ]) assert.equal(suspectedSolicitation(text), false, text);
});
test("contact delivers suspicious and normal messages with distinct subjects", async () => {
  const keys = ["RESEND_API_KEY", "VERCEL_ENV", "CONTACT_REQUIRE_TURNSTILE"];
  const before = Object.fromEntries(keys.map(k => [k, process.env[k]]));
  const originalFetch = globalThis.fetch;
  const mail = [];
  try {
    process.env.RESEND_API_KEY = "mock-key";
    delete process.env.VERCEL_ENV;
    delete process.env.CONTACT_REQUIRE_TURNSTILE;
    globalThis.fetch = async (url, opts) => {
      assert.equal(url, "https://api.resend.com/emails");
      mail.push(JSON.parse(opts.body));
      return { ok: true };
    };
    for (const desc of ["We offer working capital. Let's have a quick call.", "Need aerial photos for a listing."]) {
      const res = { statusCode: 200, status(code) { this.statusCode = code; return this; }, json(body) { this.body = body; return this; } };
      await contact({method:"POST", headers:{"content-type":"application/json"}, socket:{remoteAddress:"127.0.0.71"}, body:{name:"Test",email:"test@example.invalid",type:"Property Marketing",desc}},res);
      assert.equal(res.statusCode,200);
    }
    assert.match(mail[0].subject,/^\[Suspected Solicitation\]/);
    assert.match(mail[0].html,/Review before responding/);
    assert.match(mail[1].subject,/^New Quote Request/);
    assert.doesNotMatch(mail[1].html,/Review before responding/);
  } finally {
    globalThis.fetch = originalFetch;
    for (const k of keys) { if (before[k] === undefined) delete process.env[k]; else process.env[k] = before[k]; }
  }
});
