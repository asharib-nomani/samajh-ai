import { esc, waveMark } from "./util.js";
import { labCard } from "./components.js";

// Labs shown first on the home page (any that are not live are skipped and filled from the rest).
const FEATURED = ["projectile-motion", "newtons-laws", "doppler", "refraction", "ohms-law", "standing-waves"];
const TOPIC_ICON = { Mechanics: "⚙️", Waves: "🌊", Optics: "🔦", Electricity: "⚡" };
const slug = (cat) => cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Decorative mini lab in the hero: a projectile flying over a target (SVG only, no inline styles). */
function heroLab() {
  const arc = "M44 196 Q206 -64 368 196";
  const ticks = [0, 10, 20, 30, 40, 50, 60]
    .map((m, i) => `<g><rect x="${43 + i * 54}" y="202" width="2" height="8" fill="#fff"/><text x="${44 + i * 54}" y="226" fill="#fff" font-size="11" font-weight="700" text-anchor="middle" font-family="Figtree, sans-serif">${m} m</text></g>`)
    .join("");
  return `
  <div class="hero-lab" aria-hidden="true">
    <div class="hero-lab-chips"><span class="chip is-selected">Earth 9.8</span><span class="chip">Moon 1.6</span><span class="chip">Mars 3.7</span></div>
    <svg class="hero-stage" viewBox="0 0 420 240" focusable="false">
      <defs><linearGradient id="hsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ec1f5"/><stop offset="1" stop-color="#fff3cf"/></linearGradient></defs>
      <rect width="420" height="240" fill="url(#hsky)"/>
      <circle cx="372" cy="40" r="20" fill="#ffc93c" stroke="#14213d" stroke-width="2.5"/>
      <path d="M44 196 Q152 30 260 196" fill="none" stroke="#1fb5a8" stroke-width="3" opacity=".55"/>
      <path d="M44 196 Q232 70 420 196" fill="none" stroke="#ff8fab" stroke-width="3" opacity=".6"/>
      <path d="${arc}" fill="none" stroke="#14213d" stroke-width="2.5" stroke-dasharray="2 7" stroke-linecap="round"/>
      <rect y="198" width="420" height="42" fill="#4f9d5c"/><rect y="196" width="420" height="3" fill="#14213d"/>
      ${ticks}
      <ellipse cx="368" cy="199" rx="22" ry="6" fill="#fff" stroke="#14213d" stroke-width="2"/><ellipse cx="368" cy="199" rx="12" ry="3.5" fill="#ff6b35" stroke="#14213d" stroke-width="1.5"/>
      <rect x="367" y="162" width="3" height="36" fill="#14213d"/><rect x="370" y="162" width="20" height="12" fill="#ff6b35"/>
      <g transform="translate(44 196) rotate(-58)"><rect x="-6" y="-9" width="44" height="18" fill="#14213d"/><rect x="32" y="-9" width="6" height="18" fill="#ffc93c"/></g>
      <circle cx="44" cy="196" r="13" fill="#14213d"/>
      <circle r="10" fill="#ff6b35" stroke="#14213d" stroke-width="3"><animateMotion dur="2.8s" repeatCount="indefinite" path="${arc}" keyPoints="0;1;1" keyTimes="0;.82;1" calcMode="linear"/></circle>
      <text x="206" y="58" fill="#14213d" font-size="12" font-weight="800" text-anchor="middle" font-family="Figtree, sans-serif">peak 32.9 m</text>
    </svg>
    <div class="hero-sliders">
      <div class="hero-slider"><span>Launch speed</span><b>30 m/s</b><i class="fill-60"></i></div>
      <div class="hero-slider"><span>Launch angle</span><b>58°</b><i class="fill-64"></i></div>
    </div>
    <div class="hero-stats">
      <div class="stat stat--key"><div class="stat-label">Range</div><div class="stat-value">82.4 m</div></div>
      <div class="stat stat--key"><div class="stat-label">Max height</div><div class="stat-value">32.9 m</div></div>
      <div class="stat"><div class="stat-label">Flight time</div><div class="stat-value">5.19 s</div></div>
    </div>
  </div>`;
}

export function homePage(labs, categories) {
  const live = labs.filter((l) => l.status === "live");
  const picked = [...FEATURED.map((id) => live.find((l) => l.id === id)).filter(Boolean), ...live];
  const featured = picked.filter((l, i) => picked.indexOf(l) === i).slice(0, 6);
  const usedCats = categories.filter((c) => labs.some((l) => l.category === c));

  const topics = usedCats
    .map((cat) => {
      const items = labs.filter((l) => l.category === cat);
      const names = items.slice(0, 3).map((l) => esc(l.title)).join(" · ");
      return `
      <a class="topic-card" href="/labs/#cat-${slug(cat)}">
        <span class="topic-icon" aria-hidden="true">${TOPIC_ICON[cat] || "🧪"}</span>
        <span class="topic-name">${esc(cat)}</span>
        <span class="topic-count">${items.length} lab${items.length === 1 ? "" : "s"}</span>
        <span class="topic-list">${names}${items.length > 3 ? " and more" : ""}</span>
      </a>`;
    })
    .join("");

  const steps = [
    ["Play", "Move the sliders and watch the simulation react straight away."],
    ["Experiment", "Run four ready-made experiments that show the big idea in one click."],
    ["See the math", "Every formula recomputes with your numbers, step by step."],
    ["Remember", "Eight key points sum up what you just saw."],
    ["Test yourself", "A quick quiz with instant feedback, one question at a time."],
  ]
    .map(([t, d], i) => `<li class="step step--${i + 1}"><span class="step-num" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)
    .join("");

  return `
<section class="home-hero">
  <div class="container home-hero-grid">
    <div class="home-hero-copy">
      <p class="hero-tag"><span class="hero-tag-dot" aria-hidden="true"></span>${live.length} free labs · no sign-up</p>
      <h1>Learn physics by <span class="mark">playing.</span></h1>
      <p class="hero-sub">Interactive experiments you can customize. Change the numbers, watch the result.</p>
      <div class="btn-row">
        <a class="btn btn-primary btn-lg" href="/labs/">Browse labs</a>
        <a class="btn btn-secondary btn-lg" href="#how">How it works</a>
      </div>
      <ul class="hero-facts">
        <li><b>${live.length}</b> live labs</li>
        <li><b>${usedCats.length}</b> topics</li>
        <li><b>Free</b> forever for students</li>
      </ul>
    </div>
    ${heroLab()}
  </div>
</section>

<section class="lab-section" aria-labelledby="topics-title">
  <div class="container">
    <h2 class="section-title" id="topics-title">Pick a topic</h2>
    <div class="topic-grid">${topics}
    </div>
  </div>
</section>

<section class="lab-section" aria-labelledby="featured-title">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title" id="featured-title">Start with these</h2>
      <a class="text-link" href="/labs/">See all ${live.length} labs →</a>
    </div>
    <div class="card-grid">
${featured.map((lab) => labCard(lab)).join("\n")}
    </div>
  </div>
</section>

<section class="lab-section" id="how" aria-labelledby="how-title">
  <div class="container">
    <h2 class="section-title" id="how-title">Every lab works the same way</h2>
    <p class="section-sub">Learn the pattern once, then explore any topic with confidence.</p>
    <ol class="steps">${steps}</ol>
  </div>
</section>

<section class="lab-section" aria-labelledby="why-title">
  <div class="container">
    <h2 class="section-title" id="why-title">Why samajh.ai</h2>
    <div class="feature-grid">
      <div class="card feature">
        <span class="feature-icon feature-icon--yellow" aria-hidden="true">🕹️</span>
        <h3>Interactive</h3>
        <p>Every lab is a live simulation. Drag, launch and test ideas instead of only reading about them.</p>
      </div>
      <div class="card feature">
        <span class="feature-icon feature-icon--orange" aria-hidden="true">🎛️</span>
        <h3>Customizable</h3>
        <p>Change speed, angle, mass, gravity and more. The result and the math update as you go.</p>
      </div>
      <div class="card feature">
        <span class="feature-icon feature-icon--teal" aria-hidden="true">🎒</span>
        <h3>Built for students</h3>
        <p>Free, no sign-up, and works on phones and school laptops. Every lab ends with a quick quiz.</p>
      </div>
    </div>
  </div>
</section>

<section class="lab-section" aria-labelledby="cta-title">
  <div class="container">
    <div class="cta-band">
      ${waveMark(96, { title: "samajh.ai" })}
      <div class="cta-copy">
        <h2 id="cta-title">“Samajh” means understanding.</h2>
        <p>Pick a lab, change one number, and see the idea click into place.</p>
      </div>
      <a class="btn btn-primary btn-lg" href="/labs/">Open the labs</a>
    </div>
  </div>
</section>`;
}

export function labsPage(labs, categories) {
  const groups = categories
    .map((cat) => {
      const items = labs.filter((l) => l.category === cat);
      if (!items.length) return "";
      const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      return `
    <section class="lab-group" data-group aria-labelledby="cat-${slug}">
      <h2 class="group-title" id="cat-${slug}">${esc(cat)}</h2>
      <div class="card-grid">
${items.map((lab) => labCard(lab)).join("\n")}
      </div>
    </section>`;
    })
    .join("");

  return `
<section class="page-head">
  <div class="container">
    <h1 class="page-title">All <span class="mark">labs</span></h1>
    <p class="hero-sub">Pick a topic and start experimenting. New labs are added regularly.</p>
    <div class="search">
      <label class="search-label" for="lab-search">Search labs</label>
      <input class="input search-input" id="lab-search" type="search" placeholder="Try “waves” or “rocket”" autocomplete="off">
    </div>
  </div>
</section>
<div class="container labs-list">
${groups}
  <p class="empty-state card" id="no-results" hidden>No labs match your search. Try a different word.</p>
  <p class="sr-only" id="search-count" aria-live="polite"></p>
</div>`;
}

export function aboutPage() {
  return `
<section class="page-head">
  <div class="container">
    <h1 class="page-title">About <span class="mark">samajh.ai</span></h1>
    <p class="hero-sub">“Samajh” means understanding. That is the whole mission.</p>
  </div>
</section>
<div class="container prose-wrap">
  <div class="card prose">
    <h2>Our mission</h2>
    <p>samajh.ai is a free virtual physics lab for students. Many students learn physics from formulas on a page and never get to see them move. We build small, focused simulations where you change the numbers yourself and watch what happens.</p>
    <h2>How the labs work</h2>
    <p>Every lab follows the same pattern: play with a live simulation, run a few ready-made experiments, see the math recompute with your settings, review the key ideas, and test yourself with a short quiz. Once you have used one lab, you know how to use them all.</p>
    <h2>What’s next</h2>
    <p>We are starting with mechanics, waves and optics, and adding more labs over time. If there is a topic you want to see, <a href="/contact/">tell us</a>.</p>
    <p><a class="btn btn-primary" href="/labs/">Browse labs</a></p>
  </div>
</div>`;
}

export function contactPage() {
  // data-netlify enables Netlify Forms on deploy; bot-field is a hidden honeypot for spam bots.
  return `
<section class="page-head">
  <div class="container">
    <h1 class="page-title">Say <span class="mark">hello</span></h1>
    <p class="hero-sub">Questions, ideas for new labs, or found a bug? Send us a message.</p>
  </div>
</section>
<div class="container prose-wrap">
  <form class="card contact-form" id="contact-form" name="contact" method="POST" action="/contact/" data-netlify="true" netlify-honeypot="bot-field" novalidate>
    <input type="hidden" name="form-name" value="contact">
    <p class="hp-field"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
    <div class="field">
      <label for="c-name">Name</label>
      <input class="input" id="c-name" name="name" type="text" autocomplete="name" required maxlength="100" aria-describedby="c-name-err">
      <p class="field-error" id="c-name-err" hidden></p>
    </div>
    <div class="field">
      <label for="c-email">Email</label>
      <input class="input" id="c-email" name="email" type="email" autocomplete="email" required maxlength="200" aria-describedby="c-email-err">
      <p class="field-error" id="c-email-err" hidden></p>
    </div>
    <div class="field">
      <label for="c-message">Message</label>
      <textarea class="input" id="c-message" name="message" rows="6" required minlength="10" maxlength="3000" aria-describedby="c-message-err"></textarea>
      <p class="field-error" id="c-message-err" hidden></p>
    </div>
    <button class="btn btn-primary btn-lg" type="submit">Send message</button>
    <p class="form-status" id="form-status" role="status" hidden></p>
  </form>
  <div class="card form-success" id="form-success" tabindex="-1" hidden>
    <h2>Message sent ✔</h2>
    <p>Thanks for writing to us. We read every message and will reply by email if you asked a question.</p>
    <p><a class="btn btn-secondary" href="/labs/">Back to the labs</a></p>
  </div>
</div>`;
}

export function notFoundPage() {
  return `
<section class="hero notfound">
  <div class="container">
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1>This page <span class="mark">fell off</span> the table.</h1>
    <p class="hero-sub">We couldn’t find what you were looking for. It may have moved, or the link may be wrong.</p>
    <div class="btn-row">
      <a class="btn btn-primary btn-lg" href="/">Go home</a>
      <a class="btn btn-secondary btn-lg" href="/labs/">Browse labs</a>
    </div>
  </div>
</section>`;
}
