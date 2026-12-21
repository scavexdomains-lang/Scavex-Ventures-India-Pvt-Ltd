import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";

const ROOT = process.cwd();

function collectHtmlInputs() {
  const inputs = {};
  for (const entry of fs.readdirSync(ROOT, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".html")) {
      const key = entry.name === "index.html" ? "main" : entry.name.replace(/\.html$/, "");
      inputs[key] = path.resolve(ROOT, entry.name);
    }
  }
  return inputs;
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function copyHtmlFolderWithHashedAssets(folderName, distDir, compiledTags) {
  const srcRoot = path.join(ROOT, folderName);
  if (!fs.existsSync(srcRoot)) return;

  function walk(curDir, relParts) {
    const destDir = path.join(distDir, folderName, ...relParts);
    fs.mkdirSync(destDir, { recursive: true });

    for (const entry of fs.readdirSync(curDir, { withFileTypes: true })) {
      const srcPath = path.join(curDir, entry.name);
      if (entry.isDirectory()) {
        walk(srcPath, [...relParts, entry.name]);
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        let html = fs.readFileSync(srcPath, "utf8");

        const cssLinks = compiledTags.cssHrefs
          .map((h) => `<link rel="stylesheet" crossorigin href="/${h.replace(/^[./]+/, "")}">`)
          .join("\n  ");

        const jsScripts = compiledTags.jsSrcs
          .map((s) => `<script type="module" crossorigin src="/${s.replace(/^[./]+/, "")}"></script>`)
          .join("\n  ");

        if (cssLinks) {
          html = html.replace(/<link\s+rel="stylesheet"\s+href="\/assets\/css\/styles\.css"[^>]*>/i, cssLinks);
        }
        if (jsScripts) {
          html = html.replace(/<script\s+type="module"\s+src="\/assets\/js\/main\.js"[^>]*><\/script>/i, jsScripts);
        }

        fs.writeFileSync(path.join(destDir, entry.name), html);
      }
    }
  }

  walk(srcRoot, []);
}

function resolveCleanHtmlPath(baseDir, urlPath) {
  const clean = urlPath.replace(/^\/+/, "").replace(/\/+$/, "");
  if (!clean) {
    const idx = path.join(baseDir, "index.html");
    return fs.existsSync(idx) ? idx : null;
  }
  const directHtml = path.join(baseDir, `${clean}.html`);
  if (fs.existsSync(directHtml) && fs.statSync(directHtml).isFile()) return directHtml;
  const folderIndex = path.join(baseDir, clean, "index.html");
  if (fs.existsSync(folderIndex) && fs.statSync(folderIndex).isFile()) return folderIndex;
  return null;
}

function attachRoutesMiddleware(server, serveBaseDir) {
  server.middlewares.use(async (req, res, next) => {
    const rawUrl = String(req.url || "/");
    const qIdx = rawUrl.indexOf("?");
    const pathname = qIdx === -1 ? rawUrl : rawUrl.slice(0, qIdx);
    const search = qIdx === -1 ? "" : rawUrl.slice(qIdx);

    if (
      pathname === "/industries" ||
      pathname === "/industries.html" ||
      pathname === "/businesses" ||
      pathname === "/businesses/" ||
      pathname.startsWith("/businesses/")
    ) {
      res.statusCode = 301;
      res.setHeader("Location", "/#what-we-offer");
      res.end();
      return;
    }

    if (pathname === "/api/contact" && req.method === "POST") {
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      try {
        const raw = Buffer.concat(chunks).toString("utf8");
        req.body = raw ? JSON.parse(raw) : {};
      } catch {
        req.body = null;
      }
      const mod = await import("./api/contact.mjs");
      const compatRes = {
        status(code) {
          res.statusCode = code;
          return this;
        },
        json(payload) {
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.end(JSON.stringify(payload));
        },
      };
      await mod.default(req, compatRes);
      return;
    }

    // Redirect .html URLs & trailing slashes cleanly like Vercel cleanUrls: true, trailingSlash: false
    if (!pathname.startsWith("/assets/") && !pathname.startsWith("/@")) {
      if (pathname === "/index.html") {
        res.statusCode = 301;
        res.setHeader("Location", `/${search}`);
        res.end();
        return;
      }
      if (pathname.endsWith("/index.html")) {
        const stripped = pathname.slice(0, -"/index.html".length) || "/";
        res.statusCode = 301;
        res.setHeader("Location", `${stripped}${search}`);
        res.end();
        return;
      }
      if (pathname.endsWith(".html")) {
        res.statusCode = 301;
        res.setHeader("Location", `${pathname.slice(0, -5)}${search}`);
        res.end();
        return;
      }
      if (pathname.length > 1 && pathname.endsWith("/")) {
        res.statusCode = 301;
        res.setHeader("Location", `${pathname.slice(0, -1)}${search}`);
        res.end();
        return;
      }

      // Resolve clean extensionless URL directly to its HTML file without changing the browser URL bar
      const targetHtml = resolveCleanHtmlPath(serveBaseDir, pathname);
      if (targetHtml && (serveBaseDir !== ROOT || pathname !== "/")) {
        res.statusCode = 200;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(fs.readFileSync(targetHtml));
        return;
      }
    }

    next();
  });
}

function scavexStaticAssetsPlugin() {
  return {
    name: "scavex-static-assets",
    configureServer(server) {
      attachRoutesMiddleware(server, ROOT);
    },
    configurePreviewServer(server) {
      attachRoutesMiddleware(server, path.resolve(ROOT, "dist"));
    },
    closeBundle() {
      const distDir = path.resolve(ROOT, "dist");
      copyDirRecursive(path.resolve(ROOT, "assets/images"), path.join(distDir, "assets/images"));
      fs.mkdirSync(path.join(distDir, "assets/js"), { recursive: true });
      const catalogDataSrc = path.resolve(ROOT, "assets/js/catalog-data.js");
      if (fs.existsSync(catalogDataSrc)) {
        fs.copyFileSync(catalogDataSrc, path.join(distDir, "assets/js/catalog-data.js"));
      }

      const distIndexPath = path.join(distDir, "index.html");
      const compiledTags = { cssHrefs: [], jsSrcs: [] };
      if (fs.existsSync(distIndexPath)) {
        const idxHtml = fs.readFileSync(distIndexPath, "utf8");
        for (const m of idxHtml.matchAll(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/gi)) {
          if (m[1].includes("assets/")) compiledTags.cssHrefs.push(m[1]);
        }
        for (const m of idxHtml.matchAll(/<script[^>]+type="module"[^>]+src="([^"]+)"/gi)) {
          if (m[1].includes("assets/")) compiledTags.jsSrcs.push(m[1]);
        }
      }

      copyHtmlFolderWithHashedAssets("services", distDir, compiledTags);
      copyHtmlFolderWithHashedAssets("corporate", distDir, compiledTags);

      for (const staticFile of ["favicon.ico", "robots.txt", "sitemap.xml", "llms.txt", "llms-full.txt", "site.webmanifest", ".nojekyll"]) {
        const src = path.resolve(ROOT, staticFile);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(distDir, staticFile));
        }
      }
      const secSrc = path.resolve(ROOT, ".well-known/security.txt");
      if (fs.existsSync(secSrc)) {
        fs.mkdirSync(path.join(distDir, ".well-known"), { recursive: true });
        fs.copyFileSync(secSrc, path.join(distDir, ".well-known/security.txt"));
      }
    },
  };
}

export default defineConfig({
  base: "/",
  publicDir: false,
  plugins: [scavexStaticAssetsPlugin()],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsDir: "assets",
    rollupOptions: {
      input: collectHtmlInputs(),
    },
  },
  server: {
    port: 3001,
    strictPort: false,
  },
  preview: {
    port: 3001,
    strictPort: false,
  },
});
