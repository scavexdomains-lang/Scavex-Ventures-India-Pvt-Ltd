import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { CATEGORIES } from "./scripts/catalog.mjs";
import { DIVISIONS } from "./scripts/divisions-data.mjs";
import { CORPORATE_CATEGORIES } from "./scripts/corporate-data.mjs";

const ROOT = process.cwd();
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const CATEGORY_MAP = new Map([
  ...CATEGORIES.map((c) => [c.slug, c]),
  ...DIVISIONS.map((d) => [d.slug, d]),
  ...CORPORATE_CATEGORIES.map((c) => [c.slug, c]),
  ...CORPORATE_CATEGORIES.map((c) => [`corporate-${c.slug}`, c]),
]);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s\-()]{7,20}$/;

async function handleContact(req, res) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 32768) {
      res.writeHead(413, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: false, error: "Request body too large." }));
      return;
    }
    chunks.push(chunk);
  }

  let body;
  try {
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "Invalid JSON payload." }));
    return;
  }

  if (body.website && String(body.website).trim().length > 0) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "Rejected by spam protection." }));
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
    res.writeHead(422, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "Please check highlighted fields.", fieldErrors }));
    return;
  }

  const matched =
    divisionSlug === "general-corporate"
      ? { number: "00", slug: "general-corporate", title: "General Corporate Enquiry" }
      : CATEGORY_MAP.get(divisionSlug);

  if (!matched) {
    res.writeHead(422, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "Unrecognised category.", fieldErrors: { division: "Choose a valid category." } }));
    return;
  }

  const referenceId = `SCV-${new Date().toISOString().slice(0, 10).replace(/-/g, "")}-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  const record = {
    referenceId,
    submittedAt: new Date().toISOString(),
    categoryNumber: matched.number,
    categorySlug: matched.slug,
    divisionTitle: matched.title,
    subcategorySlug,
    name,
    email,
    phone,
    subject,
    message,
  };

  try {
    const dataDir = path.join(ROOT, "data");
    await fs.mkdir(dataDir, { recursive: true });
    await fs.appendFile(path.join(dataDir, "enquiries.jsonl"), `${JSON.stringify(record)}\n`, "utf8");
  } catch (err) {
    console.error("Failed storing enquiry:", err);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: false, error: "Unable to record enquiry right now." }));
    return;
  }

  res.writeHead(201, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      ok: true,
      referenceId,
      divisionTitle: matched.title,
      message: `Enquiry ${referenceId} recorded for ${matched.title}.`,
    })
  );
}

const server = http.createServer(async (req, res) => {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (reqUrl.pathname === "/api/contact" && req.method === "POST") {
    return handleContact(req, res);
  }

  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { "Content-Type": "text/plain" });
    res.end("Method Not Allowed");
    return;
  }

  let pathname = decodeURIComponent(reqUrl.pathname);
  if (pathname === "/businesses" || pathname === "/businesses/" || pathname === "/businesses/index.html") {
    res.writeHead(301, { Location: "/industries.html" });
    res.end();
    return;
  }
  if (pathname === "/") pathname = "/index.html";

  // Normalize and protect against path traversal
  const resolved = path.normalize(path.join(ROOT, pathname));
  if (!resolved.startsWith(ROOT)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("Forbidden");
    return;
  }

  // Only allow serving public web assets/pages (never server.mjs, scripts/, data/)
  const rel = path.relative(ROOT, resolved);
  const allowedTop =
    rel === "index.html" ||
    rel.endsWith(".html") ||
    rel === "sitemap.xml" ||
    rel === "robots.txt" ||
    rel.startsWith(`assets${path.sep}`) ||
    rel.startsWith(`services${path.sep}`) ||
    rel.startsWith(`corporate${path.sep}`) ||
    rel.startsWith(`businesses${path.sep}`);

  if (!allowedTop) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not Found");
    return;
  }

  try {
    const stat = await fs.stat(resolved);
    if (!stat.isFile()) throw new Error("Not a file");
    const ext = path.extname(resolved).toLowerCase();
    const content = await fs.readFile(resolved);
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
    });
    res.end(req.method === "HEAD" ? undefined : content);
  } catch {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>404 | Scavex Ventures</title><link rel="stylesheet" href="/assets/css/styles.css"></head><body><main class="container" style="padding:80px 24px;text-align:center;"><h1>Page Not Found</h1><p style="margin-top:12px;">The requested page could not be found.</p><a href="/index.html" class="btn btn-primary" style="margin-top:24px;">Return Home</a></main></body></html>`);
  }
});

server.listen(PORT, () => {
  console.log(`Scavex HTML Server running at http://localhost:${PORT}`);
});
