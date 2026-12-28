import fs from "node:fs";
import http, { type IncomingMessage, type ServerResponse } from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handleContactApi } from "./api/contact.js";
import { getTotalRoutesCount, render404, renderRoute } from "./pages/router.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const PORT = Number(process.env.PORT || 3001);

const MIME_TYPES: Record<string, string> = {
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

const STATIC_ROOT_FILES = new Set([
  "/favicon.ico",
  "/sitemap.xml",
  "/robots.txt",
  "/llms.txt",
  "/llms-full.txt",
  "/site.webmanifest",
  "/.well-known/security.txt",
]);

function setSecurityHeaders(res: ServerResponse): void {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
}

function isLocalHost(req: IncomingMessage): boolean {
  const host = String(req.headers.host || "");
  return host.startsWith("localhost") || host.startsWith("127.0.0.1") || host.startsWith("[::1]");
}

function sendHtml(req: IncomingMessage, res: ServerResponse, status: number, html: string): void {
  setSecurityHeaders(res);
  res.writeHead(status, {
    "Content-Type": "text/html; charset=utf-8",
    "Cache-Control": isLocalHost(req) ? "no-store" : "public, max-age=0, must-revalidate",
  });
  res.end(html);
}

function resolveStaticCandidate(relPath: string): string | null {
  const cleanRel = relPath.replace(/^\/+/, "");
  const bases = [
    ROOT_DIR,
    path.join(ROOT_DIR, "public"),
    process.cwd(),
    path.join(process.cwd(), "public"),
  ];
  for (const base of bases) {
    const resolvedBase = path.resolve(base);
    const candidate = path.resolve(resolvedBase, cleanRel);
    if (!candidate.startsWith(resolvedBase + path.sep)) continue;
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

function serveStaticFile(req: IncomingMessage, res: ServerResponse, pathname: string): boolean {
  const resolved = resolveStaticCandidate(pathname);
  if (!resolved) return false;

  const ext = path.extname(resolved).toLowerCase();
  const mime = MIME_TYPES[ext] || "application/octet-stream";
  const cacheControl = isLocalHost(req)
    ? "no-store"
    : resolved.includes(`${path.sep}assets${path.sep}`)
      ? "public, max-age=3600, stale-while-revalidate=86400"
      : "public, max-age=3600";

  setSecurityHeaders(res);
  res.writeHead(200, {
    "Content-Type": mime,
    "Cache-Control": cacheControl,
  });
  res.end(fs.readFileSync(resolved));
  return true;
}

export function requestHandler(req: IncomingMessage, res: ServerResponse): void {
  const reqUrl = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(reqUrl.pathname);

  if (pathname === "/api/contact") {
    void handleContactApi(req, res, ROOT_DIR);
    return;
  }

  // Serve static assets under /assets/ or known root metadata files
  if (pathname.startsWith("/assets/") || STATIC_ROOT_FILES.has(pathname)) {
    if (serveStaticFile(req, res, pathname)) return;
  }

  // 301 redirect legacy .html, /index, or trailing-slash URLs to clean canonical URLs
  if (pathname !== "/" && (pathname.endsWith(".html") || pathname.endsWith("/"))) {
    let clean = pathname;
    if (clean.endsWith("/index.html")) clean = clean.slice(0, -11) || "/";
    else if (clean.endsWith(".html")) clean = clean.slice(0, -5) || "/";
    if (clean.length > 1 && clean.endsWith("/")) clean = clean.slice(0, -1);
    if (clean === "/index") clean = "/";

    const search = reqUrl.search || "";
    res.writeHead(301, { Location: `${clean}${search}` });
    res.end();
    return;
  }

  // Render TypeScript page route
  const html = renderRoute(pathname);
  if (html !== null) {
    sendHtml(req, res, 200, html);
    return;
  }

  sendHtml(req, res, 404, render404());
}

const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectRun) {
  const server = http.createServer(requestHandler);
  server.listen(PORT, () => {
    console.log(
      `Scavex Node.js + TypeScript server listening on http://localhost:${PORT} (${getTotalRoutesCount()} routes)`,
    );
  });
}
