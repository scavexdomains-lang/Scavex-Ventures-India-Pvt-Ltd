import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CORPORATE_CATEGORIES } from "./corporate-data.mjs";
import { DIVISIONS } from "./divisions-data.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PAGES_DIR = path.join(ROOT, "src", "pages");

function writeTs(relToPages, content) {
  const full = path.join(PAGES_DIR, relToPages);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
}

// Clean previously generated directories so stale slugs never linger
fs.rmSync(path.join(PAGES_DIR, "services"), { recursive: true, force: true });
fs.rmSync(path.join(PAGES_DIR, "corporate"), { recursive: true, force: true });

const manifestEntries = [];

// 1. /services hub
writeTs(
  "services/index.ts",
  `import { renderServicesHubDocument } from "../catalog-wrappers.js";

export const routePath = "/services";

export function renderPage(): string {
  return renderServicesHubDocument();
}
`,
);
manifestEntries.push({
  varName: "page_services",
  importPath: "./services/index.js",
  routePath: "/services",
});

let counter = 0;

// 2. 26 Divisions, 116 Subcategories, 312 Service pages
for (const div of DIVISIONS) {
  const divRel = `services/${div.slug}/index.ts`;
  const divRoute = `/services/${div.slug}`;
  writeTs(
    divRel,
    `import { renderDivisionDocument } from "../../catalog-wrappers.js";

export const routePath = ${JSON.stringify(divRoute)};

export function renderPage(): string {
  return renderDivisionDocument(${JSON.stringify(div.slug)});
}
`,
  );
  manifestEntries.push({
    varName: `page_${++counter}`,
    importPath: `./services/${div.slug}/index.js`,
    routePath: divRoute,
  });

  for (const sub of div.subcategories) {
    const subRel = `services/${div.slug}/${sub.slug}/index.ts`;
    const subRoute = `/services/${div.slug}/${sub.slug}`;
    writeTs(
      subRel,
      `import { renderSubcategoryDocument } from "../../../catalog-wrappers.js";

export const routePath = ${JSON.stringify(subRoute)};

export function renderPage(): string {
  return renderSubcategoryDocument(${JSON.stringify(div.slug)}, ${JSON.stringify(sub.slug)});
}
`,
    );
    manifestEntries.push({
      varName: `page_${++counter}`,
      importPath: `./services/${div.slug}/${sub.slug}/index.js`,
      routePath: subRoute,
    });

    for (const item of sub.items) {
      const itemRel = `services/${div.slug}/${sub.slug}/${item.slug}.ts`;
      const itemRoute = `/services/${div.slug}/${sub.slug}/${item.slug}`;
      writeTs(
        itemRel,
        `import { renderServiceDocument } from "../../../catalog-wrappers.js";

export const routePath = ${JSON.stringify(itemRoute)};

export function renderPage(): string {
  return renderServiceDocument(${JSON.stringify(div.slug)}, ${JSON.stringify(sub.slug)}, ${JSON.stringify(item.slug)});
}
`,
      );
      manifestEntries.push({
        varName: `page_${++counter}`,
        importPath: `./services/${div.slug}/${sub.slug}/${item.slug}.js`,
        routePath: itemRoute,
      });
    }
  }
}

// 3. /corporate hub + 11 Pillars + 84 Mandates
writeTs(
  "corporate/index.ts",
  `import { renderCorporateHubDocument } from "../catalog-wrappers.js";

export const routePath = "/corporate";

export function renderPage(): string {
  return renderCorporateHubDocument();
}
`,
);
manifestEntries.push({
  varName: "page_corporate",
  importPath: "./corporate/index.js",
  routePath: "/corporate",
});

for (const cap of CORPORATE_CATEGORIES) {
  const capRel = `corporate/${cap.slug}/index.ts`;
  const capRoute = `/corporate/${cap.slug}`;
  writeTs(
    capRel,
    `import { renderCorporateCategoryDocument } from "../../catalog-wrappers.js";

export const routePath = ${JSON.stringify(capRoute)};

export function renderPage(): string {
  return renderCorporateCategoryDocument(${JSON.stringify(cap.slug)});
}
`,
  );
  manifestEntries.push({
    varName: `page_${++counter}`,
    importPath: `./corporate/${cap.slug}/index.js`,
    routePath: capRoute,
  });

  for (const item of cap.items) {
    const itemRel = `corporate/${cap.slug}/${item.slug}.ts`;
    const itemRoute = `/corporate/${cap.slug}/${item.slug}`;
    writeTs(
      itemRel,
      `import { renderCorporateItemDocument } from "../../catalog-wrappers.js";

export const routePath = ${JSON.stringify(itemRoute)};

export function renderPage(): string {
  return renderCorporateItemDocument(${JSON.stringify(cap.slug)}, ${JSON.stringify(item.slug)});
}
`,
    );
    manifestEntries.push({
      varName: `page_${++counter}`,
      importPath: `./corporate/${cap.slug}/${item.slug}.js`,
      routePath: itemRoute,
    });
  }
}

// 4. Write typed route manifest importing all 551 dynamic + catalog pages
const imports = manifestEntries
  .map((e) => `import { renderPage as ${e.varName} } from ${JSON.stringify(e.importPath)};`)
  .join("\n");

const registrations = manifestEntries
  .map((e) => `  [${JSON.stringify(e.routePath)}, ${e.varName}],`)
  .join("\n");

writeTs(
  "generated-manifest.ts",
  `${imports}

export const GENERATED_PAGE_ROUTES: ReadonlyArray<readonly [string, () => string]> = [
${registrations}
];
`,
);

console.log(`Generated ${manifestEntries.length} individual TypeScript page files under src/pages/`);
