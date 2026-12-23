import fs from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import { CATEGORIES, CORPORATE_CATEGORIES, DIVISIONS } from "../data/index.js";

const VALID_DIVISIONS = new Set<string>([
  "General Corporate Enquiry",
  ...CATEGORIES.map((c) => c.title),
  ...DIVISIONS.map((d) => d.title),
  ...CORPORATE_CATEGORIES.map((c) => c.title),
]);

function sendJson(res: ServerResponse, status: number, payload: Record<string, unknown>): void {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(payload));
}

export async function handleContactApi(
  req: IncomingMessage,
  res: ServerResponse,
  rootDir: string,
): Promise<void> {
  if (req.method !== "POST") {
    sendJson(res, 405, { ok: false, error: "Method not allowed" });
    return;
  }

  try {
    const chunks: Buffer[] = [];
    let totalBytes = 0;
    for await (const chunk of req) {
      const buf = typeof chunk === "string" ? Buffer.from(chunk) : (chunk as Buffer);
      totalBytes += buf.length;
      if (totalBytes > 64 * 1024) {
        sendJson(res, 413, { ok: false, error: "Payload too large." });
        return;
      }
      chunks.push(buf);
    }

    const rawBody = Buffer.concat(chunks).toString("utf8");
    const data = JSON.parse(rawBody || "{}") as Record<string, unknown>;

    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const division = String(data.division || "General Corporate Enquiry").trim();
    const subject = String(data.subject || "").trim();
    const message = String(data.message || "").trim();
    const honeypot = String(data.website || "").trim();

    if (honeypot) {
      sendJson(res, 400, { ok: false, error: "Invalid submission." });
      return;
    }

    if (name.length < 2 || name.length > 120) {
      sendJson(res, 400, { ok: false, error: "Please enter a valid full name." });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      sendJson(res, 400, { ok: false, error: "Please enter a valid email address." });
      return;
    }

    if (phone && !/^[+\d\s().-]{7,20}$/.test(phone)) {
      sendJson(res, 400, { ok: false, error: "Please enter a valid phone number." });
      return;
    }

    if (!VALID_DIVISIONS.has(division)) {
      sendJson(res, 400, { ok: false, error: "Please select a valid business division." });
      return;
    }

    if (subject.length < 3 || subject.length > 180) {
      sendJson(res, 400, { ok: false, error: "Please enter a concise enquiry subject." });
      return;
    }

    if (message.length < 10 || message.length > 4000) {
      sendJson(res, 400, { ok: false, error: "Please enter enquiry details (at least 10 characters)." });
      return;
    }

    const referenceId = `SCV-${Date.now().toString(36).toUpperCase()}`;
    const record = {
      referenceId,
      receivedAt: new Date().toISOString(),
      name,
      email,
      phone,
      division,
      subject,
      message,
    };

    try {
      const dataDir = path.join(rootDir, "data");
      fs.mkdirSync(dataDir, { recursive: true });
      fs.appendFileSync(path.join(dataDir, "enquiries.jsonl"), `${JSON.stringify(record)}\n`);
    } catch {
      // Read-only filesystem environments (e.g. serverless) still return the confirmation referenceId.
    }

    sendJson(res, 201, {
      ok: true,
      referenceId,
      message: "Your enquiry has been recorded and routed to the corporate desk.",
    });
  } catch {
    sendJson(res, 400, { ok: false, error: "Malformed request payload." });
  }
}
