/**
 * Static site build for samajh.ai. No dependencies: Node 20+ only.
 *
 * Labs come from two places:
 *   1. experiments/<id>.html  - drop in a finished, self-contained lab HTML file and it goes live
 *                               automatically at /labs/<id>/ (easiest way, no code changes).
 *   2. src/data/labs.js       - catalogue entries ("coming-soon" placeholders, or module-based labs
 *                               with src/labs/<id>.js).
 * If an HTML file and a labs.js entry share the same id, the HTML file wins and the lab is live.
 *
 * Output: dist/ with every page, sitemap.xml, robots.txt and _headers (per-page security policy).
 * SITE_URL (or Netlify's built-in URL variable) sets the absolute URLs.
 */
import { rmSync, mkdirSync, writeFileSync, cpSync, existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { labs as dataLabs, categories as baseCategories } from "./src/data/labs.js";
import { layout } from "./src/templates/layout.js";
import { homePage, labsPage, aboutPage, contactPage, notFoundPage } from "./src/templates/pages.js";
import { labPage } from "./src/templates/lab.js";
import { esc, waveMark, wordmark } from "./src/templates/util.js";

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, "dist");
const EXPERIMENTS = join(ROOT, "experiments");
const SITE = (process.env.SITE_URL || process.env.URL || "https://samajh-ai.netlify.app").replace(/\/+$/, "");
const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Site pages: only this site and Google Fonts, no inline code at all.
const CSP_STRICT =
  "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'";
// Drop-in HTML labs keep their own inline <style> and <script>, so inline code is allowed on those
// pages only. They still cannot load anything from other websites except Google Fonts.
const CSP_HTML_LAB =
  "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'";

const errors = [];
const labs = mergeLabs(dataLabs, loadHtmlLabs());
// Categories from labs.js keep their order; any new category used by an HTML lab is added at the end.
const categories = [...baseCategories, ...new Set(labs.map((l) => l.category).filter((c) => !baseCategories.includes(c)))];
validate(labs);
if (errors.length) {
  console.error("Lab problems:\n - " + errors.join("\n - "));
  process.exit(1);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, "src/static"), OUT, { recursive: true });

// Module labs: copy only the modules of live labs.
mkdirSync(join(OUT, "assets/labs"), { recursive: true });
for (const lab of labs.filter((l) => l.status === "live" && l.kind === "module")) {
  cpSync(join(ROOT, "src/labs", `${lab.id}.js`), join(OUT, "assets/labs", `${lab.id}.js`));
}

// Data for the big footer on every page
const POPULAR = ["projectile-motion", "newtons-laws", "doppler", "refraction", "ohms-law", "standing-waves"];
const footer = {
  topics: categories.filter((c) => labs.some((l) => l.category === c)).map((c) => ({ name: c, slug: c.toLowerCase().replace(/[^a-z0-9]+/g, "-"), count: labs.filter((l) => l.category === c).length })),
  popular: [...POPULAR.map((id) => labs.find((l) => l.id === id && l.status === "live")).filter(Boolean), ...labs.filter((l) => l.status === "live")]
    .filter((l, i, a) => a.indexOf(l) === i)
    .slice(0, 6),
};

const pages = [
  {
    path: "/",
    title: "samajh.ai: free interactive physics labs for students",
    description: `Learn physics by playing. ${labs.filter((l) => l.status === "live").length} free interactive labs you can customize: change the numbers, watch the result.`,
    body: homePage(labs, categories),
  },
  {
    path: "/labs/",
    title: "All labs",
    description: "Browse every samajh.ai physics lab by topic. Search and start experimenting.",
    body: labsPage(labs, categories),
    scripts: ["/assets/js/labs-search.js"],
  },
  ...labs
    .filter((lab) => lab.kind !== "html")
    .map((lab) => ({
      path: `/labs/${lab.id}/`,
      title: `${lab.title} lab`,
      description: `${lab.description}${lab.status === "live" ? "" : " Coming soon to samajh.ai."}`,
      body: labPage(lab),
      scripts: lab.status === "live" ? ["/assets/js/lab-page.js"] : [],
    })),
  {
    path: "/about/",
    title: "About",
    description: "samajh.ai is a free virtual physics lab that helps students understand physics through interactive simulations.",
    body: aboutPage(),
  },
  {
    path: "/contact/",
    title: "Contact",
    description: "Get in touch with the samajh.ai team: questions, lab ideas or bug reports.",
    body: contactPage(),
    scripts: ["/assets/js/contact.js"],
  },
];

for (const page of pages) {
  const file = join(OUT, page.path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout({ site: SITE, footer, ...page }));
}

// Drop-in HTML labs: published as they are, plus SEO tags and a small "samajh.ai / All labs" bar.
const htmlLabs = labs.filter((l) => l.kind === "html");
for (const lab of htmlLabs) {
  const file = join(OUT, "labs", lab.id, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, wrapHtmlLab(lab));
}

// Netlify serves dist/404.html for any missing path.
writeFileSync(
  join(OUT, "404.html"),
  layout({ site: SITE, footer, path: "/404.html", title: "Page not found", description: "This page could not be found.", body: notFoundPage(), noindex: true, scripts: ["/assets/js/404.js"] })
);

const today = new Date().toISOString().slice(0, 10);
const urls = [...pages.map((p) => p.path), ...htmlLabs.map((l) => `/labs/${l.id}/`)];
writeFileSync(
  join(OUT, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`
);
writeFileSync(join(OUT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

// Per-page Content-Security-Policy. Netlify applies every matching rule, so each path gets exactly one.
const strictPaths = ["/", "/index.html", "/labs/", "/labs/index.html", "/about/*", "/contact/*", "/404.html", ...labs.filter((l) => l.kind !== "html").map((l) => `/labs/${l.id}/*`)];
const headerRules = [
  ...strictPaths.map((p) => `${p}\n  Content-Security-Policy: ${CSP_STRICT}`),
  ...htmlLabs.map((l) => `/labs/${l.id}/*\n  Content-Security-Policy: ${CSP_HTML_LAB}`),
];
writeFileSync(join(OUT, "_headers"), headerRules.join("\n\n") + "\n");

const live = labs.filter((l) => l.status === "live").length;
console.log(`Built ${urls.length + 1} pages (${labs.length} labs, ${live} live, ${htmlLabs.length} from experiments/) for ${SITE}`);

/* ------------------------------------------------------------------ */

/** Reads experiments/*.html. File name = lab id = URL. Metadata comes from tags in the file's <head>. */
function loadHtmlLabs() {
  if (!existsSync(EXPERIMENTS)) return [];
  return readdirSync(EXPERIMENTS)
    .filter((f) => f.toLowerCase().endsWith(".html") && !f.startsWith("_"))
    .map((file) => {
      const id = file.slice(0, -5).toLowerCase();
      const html = readFileSync(join(EXPERIMENTS, file), "utf8");
      if (!ID_PATTERN.test(id)) errors.push(`experiments/${file}: rename it to lowercase-with-dashes, e.g. youngs-double-slit.html`);
      if (!/<\/head>/i.test(html) || !/<body[^>]*>/i.test(html)) errors.push(`experiments/${file}: needs <head> and <body> tags`);
      const meta = readMeta(html);
      const tagTitle = decode((html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "").trim();
      return {
        id,
        file,
        html,
        hasDescription: Boolean(meta.description),
        title: meta["lab:title"] || tagTitle.replace(/\s+lab$/i, "") || id,
        category: meta["lab:category"],
        emoji: meta["lab:emoji"],
        description: meta.description,
      };
    });
}

/** Collects <meta name="..." content="..."> pairs, whatever the attribute order. */
function readMeta(html) {
  const out = {};
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    const attrs = Object.fromEntries([...tag.matchAll(/([\w:-]+)\s*=\s*"([^"]*)"/g)].map((m) => [m[1].toLowerCase(), m[2]]));
    if (attrs.name && attrs.content != null) out[attrs.name.toLowerCase()] = decode(attrs.content).trim();
  }
  return out;
}

/** Turns HTML character codes (&#x27; &#39; &apos; &quot; &amp; ...) back into plain text. */
function decode(s) {
  const named = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, code) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : m;
    }
    return named[code.toLowerCase()] ?? m;
  });
}

/** labs.js order first; an HTML file with the same id turns that entry live; new HTML labs go at the end. */
function mergeLabs(data, html) {
  const byId = new Map(html.map((h) => [h.id, h]));
  const fromHtml = (h, base = {}) => ({
    id: h.id,
    title: h.title || base.title,
    category: h.category || base.category || "More labs",
    emoji: h.emoji || base.emoji || "🧪",
    description: h.description || base.description || `Interactive ${h.title} lab.`,
    status: "live",
    kind: "html",
    html: h.html,
    hasDescription: h.hasDescription,
    file: h.file,
  });
  const merged = data.map((lab) => (byId.has(lab.id) ? fromHtml(byId.get(lab.id), lab) : { ...lab, kind: "module" }));
  const known = new Set(data.map((l) => l.id));
  for (const h of html) if (!known.has(h.id)) merged.push(fromHtml(h));
  return merged;
}

/** Adds favicon, SEO/OG tags and the top bar to a drop-in lab, leaving the lab itself untouched. */
function wrapHtmlLab(lab) {
  const url = `${SITE}/labs/${lab.id}/`;
  const head = [
    '<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">',
    '<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">',
    `<link rel="canonical" href="${esc(url)}">`,
    lab.hasDescription ? "" : `<meta name="description" content="${esc(lab.description)}">`,
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="samajh.ai">',
    `<meta property="og:title" content="${esc(lab.title)} | samajh.ai">`,
    `<meta property="og:description" content="${esc(lab.description)}">`,
    `<meta property="og:url" content="${esc(url)}">`,
    `<meta property="og:image" content="${esc(SITE)}/assets/img/og-image.png">`,
    '<meta name="twitter:card" content="summary_large_image">',
    '<link rel="stylesheet" href="/assets/css/lab-bar.css">',
  ]
    .filter(Boolean)
    .join("\n");
  const bar = `<nav class="sj-bar" aria-label="samajh.ai"><a class="sj-logo" href="/" aria-label="samajh.ai home">${waveMark(30)}${wordmark}</a><a class="sj-back" href="/labs/">&larr; All labs</a></nav>`;
  return lab.html.replace(/<\/head>/i, `${head}\n</head>`).replace(/<body([^>]*)>/i, `<body$1>\n${bar}`);
}

/** Readable build errors instead of a broken site. */
function validate(list) {
  const ids = new Set();
  for (const [i, lab] of list.entries()) {
    const where = lab.kind === "html" ? `experiments/${lab.file}` : `labs.js entry ${i + 1} (${lab.id || "no id"})`;
    if (ids.has(lab.id)) errors.push(`${where}: duplicate id "${lab.id}"`);
    ids.add(lab.id);
    if (lab.kind === "html") continue; // HTML labs only need valid head/body tags, checked when loaded

    for (const key of ["id", "title", "category", "emoji", "description", "status"]) {
      if (!lab[key]) errors.push(`${where}: missing "${key}"`);
    }
    if (lab.id && !ID_PATTERN.test(lab.id)) errors.push(`${where}: id must be lowercase-with-dashes`);
    if (!baseCategories.includes(lab.category)) errors.push(`${where}: category must be one of ${baseCategories.join(", ")}`);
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
      if (!existsSync(join(ROOT, "src/labs", `${lab.id}.js`))) errors.push(`${where}: live lab needs src/labs/${lab.id}.js (or add experiments/${lab.id}.html instead)`);
    }
  }
}
