import { esc, waveMark, wordmark } from "./util.js";

const NAV = [
  { href: "/labs/", label: "Labs" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

/** Builds the head, header and footer around a page body. */
export function layout({ site, path, title, description, body, scripts = [], noindex = false, footer = { topics: [], popular: [] } }) {
  const fullTitle = path === "/" ? title : `${title} | samajh.ai`;
  const url = site + path;
  const ogImage = `${site}/assets/img/og-image.png`;
  const year = new Date().getFullYear();

  // A nav item is current when the page lives under its section (so /labs/torque/ highlights Labs).
  const navItems = NAV.map((item) => {
    const current = path.startsWith(item.href) ? ' aria-current="page"' : "";
    return `<li><a class="nav-link" href="${item.href}"${current}>${item.label}</a></li>`;
  }).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<meta name="theme-color" content="#fbf8ef">
<meta property="og:type" content="website">
<meta property="og:site_name" content="samajh.ai">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/assets/img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&amp;family=Figtree:wght@400;500;600;700&amp;display=swap">
<link rel="stylesheet" href="/assets/css/design.css">
<script type="module" src="/assets/js/site.js"></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join("\n")}
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="logo" href="/" aria-label="samajh.ai home">${waveMark(40)}${wordmark}</a>
    <button class="nav-toggle btn btn-sm" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
    <nav class="site-nav" id="site-nav" aria-label="Main">
      <ul class="nav-list">${navItems}</ul>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="container footer-grid">
    <div class="footer-about">
      <a class="logo logo--small" href="/" aria-label="samajh.ai home">${waveMark(34)}${wordmark}</a>
      <p>Free interactive physics labs for curious students. Change the numbers, watch the result.</p>
      <a class="btn btn-primary" href="/labs/">Browse labs</a>
    </div>
    <nav class="footer-col" aria-label="Topics">
      <h2>Topics</h2>
      <ul>${footer.topics.map((t) => `<li><a href="/labs/#cat-${t.slug}">${esc(t.name)}</a> <span>${t.count}</span></li>`).join("")}</ul>
    </nav>
    <nav class="footer-col" aria-label="Popular labs">
      <h2>Popular labs</h2>
      <ul>${footer.popular.map((l) => `<li><a href="/labs/${l.id}/">${esc(l.title)}</a></li>`).join("")}</ul>
    </nav>
    <nav class="footer-col" aria-label="samajh.ai">
      <h2>samajh.ai</h2>
      <ul>
        <li><a href="/">Home</a></li>
        <li><a href="/labs/">All labs</a></li>
        <li><a href="/about/">About</a></li>
        <li><a href="/contact/">Contact</a></li>
        <li><a href="/#faq">FAQ</a></li>
      </ul>
    </nav>
  </div>
  <div class="container footer-bottom">
    <p>&copy; <span data-year>${year}</span> samajh.ai. Built for curious students.</p>
    <p>“Samajh” means understanding.</p>
  </div>
</footer>
</body>
</html>
`;
}
