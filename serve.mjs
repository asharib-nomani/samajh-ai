/**
 * Tiny local preview server for dist/ (no dependencies).
 * Mirrors Netlify: /path/ serves /path/index.html, missing files get 404.html.
 * Usage: node serve.mjs [port]
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = fileURLToPath(new URL("./dist/", import.meta.url));
const PORT = Number(process.argv[2]) || 8080;
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".xml": "application/xml",
  ".txt": "text/plain; charset=utf-8",
};

// Send the same security headers as Netlify so CSP problems show up locally:
// general headers from netlify.toml, per-page CSP from dist/_headers (written by build.mjs).
const toml = await readFile(fileURLToPath(new URL("./netlify.toml", import.meta.url)), "utf8");
const block = toml.split("[[headers]]").find((b) => b.includes('for = "/*"')) || "";
const SECURITY = Object.fromEntries([...block.matchAll(/^\s+([\w-]+) = "(.*)"$/gm)].map((m) => [m[1], m[2]]));
delete SECURITY.for;
delete SECURITY["Strict-Transport-Security"]; // HTTPS-only header; pointless on localhost
const RULES = (await readFile(join(DIST, "_headers"), "utf8").catch(() => ""))
  .split(/\n\s*\n/)
  .map((b) => b.trim().split("\n"))
  .filter((l) => l.length > 1)
  .map(([path, ...lines]) => ({ path: path.trim(), csp: (lines.find((l) => l.includes("Content-Security-Policy:")) || "").split("Content-Security-Policy:")[1]?.trim() }));
const cspFor = (p) => RULES.find((r) => (r.path.endsWith("*") ? p.startsWith(r.path.slice(0, -1)) : p === r.path))?.csp;

createServer(async (req, res) => {
  for (const [k, v] of Object.entries(SECURITY)) res.setHeader(k, v);
  const csp = cspFor(new URL(req.url, "http://x").pathname);
  if (csp) res.setHeader("Content-Security-Policy", csp);
  const urlPath = decodeURIComponent(new URL(req.url, "http://x").pathname);
  // normalize() plus the prefix check keeps requests inside dist/.
  let file = normalize(join(DIST, urlPath));
  if (!file.startsWith(DIST)) return send(res, 403, "Forbidden");
  try {
    if ((await stat(file)).isDirectory()) file = join(file, "index.html");
    const body = await readFile(file);
    res.writeHead(200, { "Content-Type": TYPES[extname(file)] || "application/octet-stream" });
    res.end(body);
  } catch {
    const body = await readFile(join(DIST, "404.html")).catch(() => "Not found");
    res.writeHead(404, { "Content-Type": TYPES[".html"] });
    res.end(body);
  }
}).listen(PORT, () => console.log(`Preview: http://localhost:${PORT}`));

function send(res, code, text) {
  res.writeHead(code, { "Content-Type": "text/plain" });
  res.end(text);
}
