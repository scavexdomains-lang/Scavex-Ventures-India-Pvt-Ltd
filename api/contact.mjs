import crypto from "node:crypto";
import { CATEGORIES } from "../scripts/catalog.mjs";
import { DIVISIONS } from "../scripts/divisions-data.mjs";
import { CORPORATE_CATEGORIES } from "../scripts/corporate-data.mjs";

const CATEGORY_MAP = new Map([
  ...CATEGORIES.map((c) => [c.slug, c]),
  ...DIVISIONS.map((d) => [d.slug, d]),
  ...CORPORATE_CATEGORIES.map((c) => [c.slug, c]),
  ...CORPORATE_CATEGORIES.map((c) => [`corporate-${c.slug}`, c]),
]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s\-()]{7,20}$/;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ ok: false, error: "Method not allowed." });
    return;
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ ok: false, error: "Invalid JSON payload." });
      return;
    }
  }
  if (!body || typeof body !== "object") {
    res.status(400).json({ ok: false, error: "Invalid request payload." });
    return;
  }

  if (body.website && String(body.website).trim().length > 0) {
    res.status(400).json({ ok: false, error: "Rejected by spam protection." });
    return;
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const divisionSlug = String(body.division || "").trim();
  const subcategorySlug = String(body.subcategory || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  const fieldErrors = {};
  if (name.length < 2 || name.length > 120) fieldErrors.name = "Please enter your full name.";
  if (!EMAIL_RE.test(email) || email.length > 180) fieldErrors.email = "Enter an email address like you@example.com.";
  if (!PHONE_RE.test(phone)) fieldErrors.phone = "Enter a valid phone number (7–20 chars).";
  if (!divisionSlug) fieldErrors.division = "Please select a business category.";
  if (subject.length < 3 || subject.length > 200) fieldErrors.subject = "Please enter an enquiry subject.";
  if (message.length < 10 || message.length > 3000) fieldErrors.message = "Please enter at least 10 characters.";

  if (Object.keys(fieldErrors).length > 0) {
    res.status(422).json({ ok: false, error: "Please check highlighted fields.", fieldErrors });
    return;
  }

  const matched =
    divisionSlug === "general-corporate"
      ? { number: "00", slug: "general-corporate", title: "General Corporate Enquiry" }
      : CATEGORY_MAP.get(divisionSlug);

  if (!matched) {
    res.status(422).json({
      ok: false,
      error: "Unrecognised category.",
      fieldErrors: { division: "Choose a valid category." },
    });
    return;
  }

  const referenceId = `SCV-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  console.log("SCAVEX_ENQUIRY", JSON.stringify({
    referenceId,
    submittedAt: new Date().toISOString(),
    categoryNumber: matched.number,
    categorySlug: matched.slug,
    divisionTitle: matched.title,
    subcategorySlug: subcategorySlug || null,
    subject,
    name,
    email,
    phone,
  }));

  res.status(201).json({
    ok: true,
    referenceId,
    divisionTitle: matched.title,
  });
}
