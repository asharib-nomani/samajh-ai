/**
 * Static site build for Samajh AI. No dependencies: Node 20+ only.
 * Reads src/data/labs.js, renders every page into dist/, copies static assets
 * and live lab modules, and writes sitemap.xml and robots.txt.
 *
 * Usage: node build.mjs
 * SITE_URL (or Netlify's built-in URL variable) sets the absolute URLs in canonical, OG and sitemap tags.
 */
import { rmSync, mkdirSync, writeFileSync, cpSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { labs, categories } from "./src/data/labs.js";
import { layout } from "./src/templates/layout.js";
import { homePage, labsPage, aboutPage, contactPage, notFoundPage } from "./src/templates/pages.js";
import { labPage } from "./src/templates/lab.js";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "dist");
const SITE = (process.env.SITE_URL || process.env.URL || "https://samajh-ai.netlify.app").replace(/\/+$/, "");

validate(labs);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, "src/static"), OUT, { recursive: true });

// Copy only the modules of live labs; coming-soon labs load no script at all.
mkdirSync(join(OUT, "assets/labs"), { recursive: true });
for (const lab of labs.filter((l) => l.status === "live")) {
  cpSync(join(ROOT, "src/labs", `${lab.id}.js`), join(OUT, "assets/labs", `${lab.id}.js`));
}

const pages = [
  {
    path: "/",
    title: "Samajh AI – Free interactive physics labs for students",
    description: "Learn physics by playing. Free interactive experiments you can customize: change the numbers, watch the result.",
    body: homePage(labs),
  },
  {
    path: "/labs/",
    title: "All labs",
    description: "Browse every Samajh AI physics lab by topic: mechanics, waves and optics. Search and start experimenting.",
    body: labsPage(labs, categories),
    scripts: ["/assets/js/labs-search.js"],
  },
  ...labs.map((lab) => ({
    path: `/labs/${lab.id}/`,
    title: `${lab.title} lab`,
    description: `${lab.description}${lab.status === "live" ? "" : " Coming soon to Samajh AI."}`,
    body: labPage(lab),
    scripts: lab.status === "live" ? ["/assets/js/lab-page.js"] : [],
  })),
  {
    path: "/about/",
    title: "About",
    description: "Samajh AI is a free virtual physics lab that helps students understand physics through interactive simulations.",
    body: aboutPage(),
  },
  {
    path: "/contact/",
    title: "Contact",
    description: "Get in touch with the Samajh AI team: questions, lab ideas or bug reports.",
    body: contactPage(),
    scripts: ["/assets/js/contact.js"],
  },
];

for (const page of pages) {
  const file = join(OUT, page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout({ site: SITE, ...page }));
}

// Netlify serves dist/404.html for any missing path.
writeFileSync(
  join(OUT, "404.html"),
  layout({ site: SITE, path: "/404.html", title: "Page not found", description: "This page could not be found.", body: notFoundPage(), noindex: true })
);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${SITE}${p.path}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`
);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Built ${pages.length + 1} pages for ${SITE} into dist/`);

/** Stops the build with a readable message when the lab data is wrong. */
function validate(list) {
  const errors = [];
  const ids = new Set();
  for (const [i, lab] of list.entries()) {
    const where = `labs[${i}] (${lab.id || "no id"})`;
    for (const key of ["id", "title", "category", "emoji", "description", "status"]) {
      if (!lab[key]) errors.push(`${where}: missing "${key}"`);
    }
    if (lab.id && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(lab.id)) errors.push(`${where}: id must be lowercase-with-dashes`);
    if (ids.has(lab.id)) errors.push(`${where}: duplicate id`);
    ids.add(lab.id);
    if (!categories.includes(lab.category)) errors.push(`${where}: category must be one of ${categories.join(", ")}`);
    if (!["live", "coming-soon"].includes(lab.status)) errors.push(`${where}: status must be "live" or "coming-soon"`);
    if (lab.status === "live") {
      const c = lab.content;
      if (!c) errors.push(`${where}: live labs need "content"`);
      else {
        for (const key of ["headline", "badge", "promise", "cta", "canvasLabel", "assumptions"]) {
          if (!c[key]) errors.push(`${where}: content.${key} is missing`);
        }
        for (const key of ["presets", "keyPoints", "quiz"]) {
          if (!Array.isArray(c[key]) || !c[key].length) errors.push(`${where}: content.${key} must be a non-empty array`);
        }
        (c.quiz || []).forEach((q, qi) => {
          if (!(q.answer >= 0 && q.answer < (q.options || []).length)) errors.push(`${where}: quiz[${qi}].answer is out of range`);
        });
      }
      if (!existsSync(join(ROOT, "src/labs", `${lab.id}.js`))) errors.push(`${where}: live lab needs src/labs/${lab.id}.js`);
    }
  }
  if (errors.length) {
    console.error("Lab data problems:\n - " + errors.join("\n - "));
    process.exit(1);
  }
}
