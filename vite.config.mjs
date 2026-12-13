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
  const bizDir = path.join(ROOT, "businesses");
  if (fs.existsSync(bizDir)) {
    for (const entry of fs.readdirSync(bizDir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".html")) {
        inputs[`businesses/${entry.name.replace(/\.html$/, "")}`] = path.resolve(bizDir, entry.name);
      }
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

function scavexStaticAssetsPlugin() {
  return {
    name: "scavex-static-assets",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === "/industries" || req.url === "/industries.html" || req.url === "/businesses" || req.url === "/businesses/" || req.url === "/businesses/index.html") {
          res.statusCode = 301;
          res.setHeader("Location", "/index.html#what-we-offer");
          res.end();
          return;
        }
        if (req.url === "/api/contact" && req.method === "POST") {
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
        next();
      });
    },
    closeBundle() {
      const distDir = path.resolve(ROOT, "dist");
      copyDirRecursive(path.resolve(ROOT, "assets/images"), path.join(distDir, "assets/images"));
      for (const staticFile of ["robots.txt", "sitemap.xml", ".nojekyll"]) {
        const src = path.resolve(ROOT, staticFile);
        if (fs.existsSync(src)) {
          fs.copyFileSync(src, path.join(distDir, staticFile));
        }
      }
    },
  };
}

export default defineConfig({
  base: "./",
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
