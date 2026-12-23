import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  ALL_FOUNDER_KEYWORDS,
  ARCHITECTURE_KEYWORDS,
  COMPANY,
  CORE_BRAND_KEYWORDS,
  DIVISIONS,
  FOUNDATION_KEYWORDS,
  JOSIYAR_KEYWORDS,
  TOTAL_CORPORATE_PAGES,
  TOTAL_SERVICE_PAGES,
  TOTAL_SUBCATEGORIES,
} from "./data/index.js";
import { BUILD_DATE, esc, toCleanUrl } from "./layout/document.js";
import { getSitemapEntries } from "./pages/router.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");

function writeAssetFile(relPath: string, content: string): void {
  const fullPath = path.join(ROOT_DIR, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, "utf8");
}

export function generateSeoAssets(): void {
  const entries = getSitemapEntries();

  const catalogData = DIVISIONS.map((div) => ({
    number: div.number,
    slug: div.slug,
    title: div.title,
    shortTitle: div.shortTitle,
    url: toCleanUrl(div.url),
    group: div.group,
    groupLabel: div.groupLabel,
    subcategories: div.subcategories.map((sub) => ({
      number: sub.number,
      slug: sub.slug,
      title: sub.title,
      url: toCleanUrl(sub.url),
      items: sub.items.map((item) => ({
        number: item.number,
        slug: item.slug,
        title: item.title,
        url: toCleanUrl(item.url),
      })),
    })),
  }));

  writeAssetFile(
    "assets/js/catalog-data.js",
    `window.SCAVEX_CATALOG = ${JSON.stringify(catalogData)};\n`,
  );

  const sitemapUrls = entries
    .map((entry) => {
      const cleanPath = toCleanUrl(entry.path);
      const loc = `https://scavex.in${cleanPath === "/" ? "" : cleanPath}`;
      const imgUrl = entry.image.startsWith("http")
        ? entry.image
        : `https://scavex.in${entry.image}`;
      return [
        "  <url>",
        `    <loc>${esc(loc)}</loc>`,
        `    <lastmod>${BUILD_DATE}</lastmod>`,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        "    <image:image>",
        `      <image:loc>${esc(imgUrl)}</image:loc>`,
        `      <image:title>${esc(entry.title)}</image:title>`,
        "    </image:image>",
        "  </url>",
      ].join("\n");
    })
    .join("\n");

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    '        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    sitemapUrls,
    "</urlset>",
    "",
  ].join("\n");
  writeAssetFile("sitemap.xml", sitemapXml);

  const robotsTxt = [
    "# Robots.txt for Scavex Ventures India Private Limited (https://scavex.in)",
    "# Explicit allow directives for Search Engines and AI Answer Engines (AEO / GEO / LLMO)",
    "",
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /data/",
    "",
    "User-agent: Googlebot",
    "Allow: /",
    "User-agent: Googlebot-Image",
    "Allow: /assets/images/",
    "User-agent: Google-Extended",
    "Allow: /",
    "User-agent: Bingbot",
    "Allow: /",
    "User-agent: OAI-SearchBot",
    "Allow: /",
    "User-agent: ChatGPT-User",
    "Allow: /",
    "User-agent: GPTBot",
    "Allow: /",
    "User-agent: PerplexityBot",
    "Allow: /",
    "User-agent: ClaudeBot",
    "Allow: /",
    "User-agent: anthropic-ai",
    "Allow: /",
    "User-agent: Applebot",
    "Allow: /",
    "User-agent: Applebot-Extended",
    "Allow: /",
    "",
    "Sitemap: https://scavex.in/sitemap.xml",
    "Host: https://scavex.in",
    "",
  ].join("\n");
  writeAssetFile("robots.txt", robotsTxt);

  const llmsTxt = [
    "# Scavex Ventures India Private Limited",
    "",
    "> Versatile Multi-Vision Company headquartered in Udumalpet, Tamil Nadu, India (incorporated 16 December 2020, RoC Coimbatore, privately held non-government company limited by shares). Verified revenue exceeds ₹10 crores across 26 commercial business divisions, 116 subcategories, 312 individual specialist services, and 11 corporate governance pillars. Led by Founder & CEO P. SenthilBalaji (also written SenthilBalaji P, P Senthil Balaji, Senthil Balaji P).",
    "",
    "## Canonical Entity Disambiguation",
    "- **Legal Name**: Scavex Ventures India Private Limited",
    "- **Primary Domain**: https://scavex.in",
    "- **Location**: Udumalpet, Tiruppur District, Coimbatore Region, Tamil Nadu 642126, India",
    "- **Founder & CEO**: P. SenthilBalaji (SenthilBalaji P / P Senthil Balaji / Senthil Balaji P)",
    "- **Canonical Founder Page**: https://scavex.in/founder",
    "- **Canonical Portrait**: https://scavex.in/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg",
    "- **Note**: Scavex Ventures India Private Limited (scavex.in) is a privately held Indian multi-sector enterprise incorporated 16 December 2020, distinct from unrelated financial tickers or public-sector namesakes.",
    "",
    "## Core Pages",
    "- [Home](https://scavex.in/): Enterprise overview, 26 divisions, verified revenue (>₹10 Cr), and executive summary",
    "- [About Scavex](https://scavex.in/about): Corporate charter, RoC Coimbatore registry profile, and governance",
    "- [Founder & CEO — P. SenthilBalaji](https://scavex.in/founder): Canonical entity profile, biography, and leadership credentials",
    "- [Initiatives](https://scavex.in/initiatives): Josiyar.in (digital Vedic astrology platform) and Scavex Uplift India Foundation (https://www.scavexfoundation.org/)",
    `- [Business Divisions Directory](https://scavex.in/services): All 26 divisions, ${TOTAL_SUBCATEGORIES} subcategories, and ${TOTAL_SERVICE_PAGES} services`,
    `- [Corporate Governance](https://scavex.in/corporate): 11 corporate pillars and ${TOTAL_CORPORATE_PAGES} governance mandates`,
    "- [Contact Corporate Desk](https://scavex.in/contact): Single-window B2B, institutional, and enterprise enquiry desk",
    "",
    "## 26 Commercial Business Divisions",
    ...DIVISIONS.map(
      (d) =>
        `- [${d.number}. ${d.title}](https://scavex.in${toCleanUrl(d.url)}): ${d.summary} (${d.totalSubcategories} subcategories, ${d.totalItems} services)`,
    ),
    "",
    "## Contact",
    `- Phone: ${COMPANY.phone}`,
    `- Email: ${COMPANY.emails[0]}`,
    `- Address: ${COMPANY.address}`,
    `- Full Structured Reference: https://scavex.in/llms-full.txt`,
    "",
  ].join("\n");
  writeAssetFile("llms.txt", llmsTxt);

  const llmsFullTxt = [
    llmsTxt,
    "## Semantic Entity & Keyword Grounding",
    `- Core Brand Terms: ${CORE_BRAND_KEYWORDS.join(", ")}`,
    `- Josiyar.in Platform Terms: ${JOSIYAR_KEYWORDS.join(", ")}`,
    `- Scavex Uplift India Foundation Terms: ${FOUNDATION_KEYWORDS.join(", ")}`,
    `- Architecture & Navigation Terms: ${ARCHITECTURE_KEYWORDS.join(", ")}`,
    `- Founder Entity Disambiguation (${ALL_FOUNDER_KEYWORDS.length} canonical queries): ${ALL_FOUNDER_KEYWORDS.slice(0, 120).join(", ")}`,
    "",
  ].join("\n");
  writeAssetFile("llms-full.txt", llmsFullTxt);

  const manifest = JSON.stringify(
    {
      name: COMPANY.name,
      short_name: COMPANY.shortName,
      description: COMPANY.heroDescription,
      start_url: "/",
      display: "standalone",
      background_color: "#f8fafc",
      theme_color: "#027a15",
      icons: [
        { src: "/assets/images/scavex-icon.png", sizes: "192x192", type: "image/png" },
        { src: "/assets/images/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
    },
    null,
    2,
  );
  writeAssetFile("site.webmanifest", `${manifest}\n`);

  const securityTxt = [
    "Contact: mailto:scavex@scavex.in",
    "Canonical: https://scavex.in/.well-known/security.txt",
    "Preferred-Languages: en",
    "Expires: 2028-12-31T23:59:59.000Z",
    "",
  ].join("\n");
  writeAssetFile(".well-known/security.txt", securityTxt);

  // Sync static assets and SEO metadata files to public/ for Vercel CDN serving
  const publicDir = path.join(ROOT_DIR, "public");
  fs.rmSync(publicDir, { recursive: true, force: true });
  fs.mkdirSync(publicDir, { recursive: true });
  for (const dir of ["assets", ".well-known"]) {
    const srcDir = path.join(ROOT_DIR, dir);
    if (fs.existsSync(srcDir)) {
      fs.cpSync(srcDir, path.join(publicDir, dir), { recursive: true });
    }
  }
  for (const file of [
    "favicon.ico",
    "sitemap.xml",
    "robots.txt",
    "llms.txt",
    "llms-full.txt",
    "site.webmanifest",
  ]) {
    const srcFile = path.join(ROOT_DIR, file);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(publicDir, file));
    }
  }

  console.log(
    `Generated SEO/AEO/GEO assets and synced public/: ${entries.length} sitemap URLs, catalog-data.js, robots.txt, llms.txt, llms-full.txt, site.webmanifest, security.txt`,
  );
}

generateSeoAssets();
