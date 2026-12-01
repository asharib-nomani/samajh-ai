import { esc } from "./util.js";
import { labCard } from "./components.js";

export function homePage(labs) {
  const featured = labs.slice(0, 3).map((lab) => labCard(lab)).join("\n");
  return `
<section class="hero">
  <div class="container">
    <h1>Learn physics by <span class="mark">playing.</span></h1>
    <p class="hero-sub">Interactive experiments you can customize. Change the numbers, watch the result.</p>
    <a class="btn btn-primary btn-lg" href="/labs/">Browse labs</a>
  </div>
</section>

<section class="lab-section" aria-labelledby="featured-title">
  <div class="container">
    <div class="section-head">
      <h2 class="section-title" id="featured-title">Featured labs</h2>
      <a class="text-link" href="/labs/">See all labs</a>
    </div>
    <div class="card-grid">
${featured}
    </div>
  </div>
</section>

<section class="lab-section" aria-labelledby="why-title">
  <div class="container">
    <h2 class="section-title" id="why-title">Why Samajh AI</h2>
    <div class="feature-grid">
      <div class="card feature">
        <span class="feature-icon" aria-hidden="true">🕹️</span>
        <h3>Interactive</h3>
        <p>Every lab is a live simulation. Drag, launch and test ideas instead of reading about them.</p>
      </div>
      <div class="card feature">
        <span class="feature-icon" aria-hidden="true">🎛️</span>
        <h3>Customizable</h3>
        <p>Change speed, angle, mass, gravity and more. The result and the math update as you go.</p>
      </div>
      <div class="card feature">
        <span class="feature-icon" aria-hidden="true">🎒</span>
        <h3>Built for students</h3>
        <p>Free, no sign-up, works on phones and school laptops. Each lab ends with a quick quiz.</p>
      </div>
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
    <h1 class="page-title">About <span class="mark">Samajh AI</span></h1>
    <p class="hero-sub">“Samajh” means understanding. That is the whole mission.</p>
  </div>
</section>
<div class="container prose-wrap">
  <div class="card prose">
    <h2>Our mission</h2>
    <p>Samajh AI is a free virtual physics lab for students. Many students learn physics from formulas on a page and never get to see them move. We build small, focused simulations where you change the numbers yourself and watch what happens.</p>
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
