import { COMPANY, CORPORATE_CATEGORIES, DIVISIONS } from "../data/index.js";
import { toCleanUrl } from "../layout/document.js";
import type { SitemapEntry } from "../types.js";
import { renderAboutPage } from "./about.js";
import { renderContactPage } from "./contact.js";
import { renderFounderPage } from "./founder.js";
import { GENERATED_PAGE_ROUTES } from "./generated-manifest.js";
import { renderHomePage } from "./home.js";
import { renderInitiativesPage } from "./initiatives.js";
import {
  renderDisclaimerPage,
  renderNotFoundPage,
  renderPrivacyPolicyPage,
  renderTermsPage,
} from "./legal.js";

export type RouteRenderer = () => string;

let routeRenderers: Map<string, RouteRenderer> | null = null;
const htmlCache = new Map<string, string>();

function normalizeRoute(rawPath: string): string {
  const clean = toCleanUrl(rawPath);
  if (!clean || clean === "/index") return "/";
  return clean;
}

function finalizeHtml(rawHtml: string): string {
  return rawHtml
    .replace(/href="\/index\.html(#[^"]*)?"/g, (_, hash) => `href="/${hash || ""}"`)
    .replace(
      /href="(\/[^\s"'?#<>]+)\/index\.html([#?][^"']*)?"/g,
      (_, base, suffix) => `href="${base}${suffix || ""}"`,
    )
    .replace(
      /href="(\/[^\s"'?#<>]+)\.html([#?][^"']*)?"/g,
      (_, base, suffix) => `href="${base}${suffix || ""}"`,
    )
    .replace(/src="(\/assets\/images\/[^"?]+)"/g, 'src="$1?v=20261228b"');
}

function buildRouteRenderers(): Map<string, RouteRenderer> {
  const routes = new Map<string, RouteRenderer>();

  routes.set("/", () => renderHomePage());
  routes.set("/about", () => renderAboutPage());
  routes.set("/founder", () => renderFounderPage());
  routes.set("/initiatives", () => renderInitiativesPage());
  routes.set("/contact", () => renderContactPage());
  routes.set("/privacy-policy", () => renderPrivacyPolicyPage());
  routes.set("/terms", () => renderTermsPage());
  routes.set("/disclaimer", () => renderDisclaimerPage());
  routes.set("/404", () => renderNotFoundPage());

  for (const [routePath, renderFn] of GENERATED_PAGE_ROUTES) {
    routes.set(normalizeRoute(routePath), renderFn);
  }

  return routes;
}

export function getRouteRenderers(): Map<string, RouteRenderer> {
  if (!routeRenderers) {
    routeRenderers = buildRouteRenderers();
  }
  return routeRenderers;
}

export function hasRoute(pathname: string): boolean {
  const normalized = normalizeRoute(pathname);
  return getRouteRenderers().has(normalized);
}

export function renderRoute(pathname: string): string | null {
  const normalized = normalizeRoute(pathname);
  const cached = htmlCache.get(normalized);
  if (cached !== undefined) return cached;

  const renderer = getRouteRenderers().get(normalized);
  if (!renderer) return null;

  const html = finalizeHtml(renderer());
  htmlCache.set(normalized, html);
  return html;
}

export function render404(): string {
  return renderRoute("/404") ?? finalizeHtml(renderNotFoundPage());
}

export function getTotalRoutesCount(): number {
  return getRouteRenderers().size;
}

export function getSitemapEntries(): SitemapEntry[] {
  const portrait = "/assets/images/p-senthilbalaji-founder-ceo-scavex-ventures-india.jpg";
  const heroBg = "/assets/images/hero-corporate.jpg";

  const entries: SitemapEntry[] = [
    { path: "/", image: heroBg, title: `${COMPANY.name} — Multi-Sector Enterprise`, priority: "1.0", changefreq: "weekly" },
    { path: "/about", image: heroBg, title: `About ${COMPANY.name}`, priority: "0.9", changefreq: "monthly" },
    { path: "/founder", image: portrait, title: "P. SenthilBalaji — Founder & CEO", priority: "0.95", changefreq: "monthly" },
    { path: "/initiatives", image: heroBg, title: "Initiatives — Josiyar.in & Scavex Uplift India Foundation", priority: "0.85", changefreq: "monthly" },
    { path: "/services", image: heroBg, title: "All 26 Business Divisions & 312 Services", priority: "0.95", changefreq: "weekly" },
    { path: "/corporate", image: heroBg, title: "Corporate Governance & 11 Strategic Pillars", priority: "0.85", changefreq: "monthly" },
    { path: "/contact", image: heroBg, title: `Contact ${COMPANY.name}`, priority: "0.85", changefreq: "monthly" },
    { path: "/privacy-policy", image: heroBg, title: "Privacy Policy", priority: "0.4", changefreq: "yearly" },
    { path: "/terms", image: heroBg, title: "Terms of Use", priority: "0.4", changefreq: "yearly" },
    { path: "/disclaimer", image: heroBg, title: "Corporate Disclaimer", priority: "0.4", changefreq: "yearly" },
  ];

  for (const div of DIVISIONS) {
    entries.push({
      path: normalizeRoute(div.url),
      image: div.image,
      title: `${div.title} — ${COMPANY.shortName}`,
      priority: "0.85",
      changefreq: "weekly",
    });
    for (const sub of div.subcategories) {
      entries.push({
        path: normalizeRoute(sub.url),
        image: sub.image || div.image,
        title: `${sub.title} — ${div.title}`,
        priority: "0.75",
        changefreq: "monthly",
      });
      for (const item of sub.items) {
        entries.push({
          path: normalizeRoute(item.url),
          image: item.image || sub.image || div.image,
          title: `${item.title} — ${COMPANY.shortName}`,
          priority: "0.7",
          changefreq: "monthly",
        });
      }
    }
  }

  for (const cap of CORPORATE_CATEGORIES) {
    entries.push({
      path: normalizeRoute(cap.url),
      image: cap.image,
      title: `${cap.title} — Corporate Governance`,
      priority: "0.7",
      changefreq: "monthly",
    });
    for (const item of cap.items) {
      entries.push({
        path: normalizeRoute(item.url),
        image: item.image || cap.image,
        title: `${item.title} — ${cap.title}`,
        priority: "0.65",
        changefreq: "monthly",
      });
    }
  }

  return entries;
}
