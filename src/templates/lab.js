import { esc } from "./util.js";
import { statusBadge } from "./components.js";

/**
 * Shared lab page template. One function renders every lab from its data entry.
 * Section order is fixed: hero, simulation, experiments, live math, key points, quiz, footer line.
 * A live lab's behaviour comes from its module (src/labs/<id>.js), loaded by /assets/js/lab-page.js.
 */
export function labPage(lab) {
  const crumbs = `<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/labs/">Labs</a> <span aria-hidden="true">/</span> ${esc(lab.category)}</nav>`;
  return lab.status === "live" ? liveLab(lab, crumbs) : comingSoonLab(lab, crumbs);
}

function comingSoonLab(lab, crumbs) {
  return `
<section class="hero hero--lab">
  <div class="container">
    ${crumbs}
    <p class="lab-hero-meta"><span class="lab-hero-emoji" aria-hidden="true">${esc(lab.emoji)}</span>${statusBadge(lab.status)}</p>
    <h1>${esc(lab.title)}</h1>
    <p class="hero-sub">${esc(lab.description)}</p>
  </div>
</section>
<div class="container">
  <div class="card soon-card">
    <span class="soon-icon" aria-hidden="true">🛠️</span>
    <div>
      <h2>This lab is being built, check back soon</h2>
      <p>We’re putting together the simulation, experiments and quiz for ${esc(lab.title)}. In the meantime, explore the other labs.</p>
      <a class="btn btn-primary" href="/labs/">Back to all labs</a>
    </div>
  </div>
</div>`;
}

function liveLab(lab, crumbs) {
  const c = lab.content;

  const presets = c.presets
    .map(
      (p) => `
      <article class="experiment-card">
        <span class="experiment-icon" aria-hidden="true">${esc(p.emoji)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <button class="btn btn-secondary" type="button" data-preset="${esc(p.id)}">Run it</button>
      </article>`
    )
    .join("");

  const points = c.keyPoints.map((k) => `<li class="key-point"><span>${esc(k)}</span></li>`).join("");

  // Every question is rendered up front; lab-page.js shows them one at a time.
  const quiz = c.quiz
    .map(
      (q, qi) => `
      <div class="quiz-q" data-q hidden>
        <h3>${qi + 1}. ${esc(q.q)}</h3>
        <div class="quiz-options">
          ${q.options
            .map(
              (o, oi) =>
                `<button class="quiz-option" type="button" data-correct="${oi === q.answer}"><span class="quiz-letter" aria-hidden="true">${"ABCDEF"[oi]}</span><span>${esc(o)}</span></button>`
            )
            .join("")}
        </div>
        <p class="quiz-explain" hidden>${esc(q.explain)}</p>
      </div>`
    )
    .join("");

  return `
<section class="hero hero--lab">
  <div class="container">
    ${crumbs}
    <h1>${esc(c.headline)} <span class="mark">${esc(c.badge)}</span></h1>
    <p class="hero-sub">${esc(c.promise)}</p>
    <a class="btn btn-primary btn-lg" href="#lab">${esc(c.cta)}</a>
  </div>
</section>

<section class="lab-section" id="lab" aria-label="Simulation">
  <div class="container">
    <div class="sim-panel" id="sim" data-module="/assets/labs/${esc(lab.id)}.js">
      <div class="sim-main">
        <div class="sim-stage"><canvas id="lab-canvas" role="img" aria-label="${esc(c.canvasLabel)}"></canvas></div>
        <p class="sim-status" id="lab-status" aria-live="polite">Loading the lab…</p>
        <noscript><p class="sim-status">This lab needs JavaScript turned on.</p></noscript>
      </div>
      <div class="sim-controls">
        <div class="sim-controls" id="lab-controls"></div>
        <div class="sim-actions" id="lab-actions"></div>
      </div>
      <div class="stat-grid" id="lab-stats"></div>
    </div>
  </div>
</section>

<section class="lab-section" aria-labelledby="exp-title">
  <div class="container">
    <h2 class="section-title" id="exp-title">Try these experiments</h2>
    <p class="section-sub">Each button sets up the lab and runs it for you.</p>
    <div class="experiment-grid">${presets}
    </div>
  </div>
</section>

<section class="lab-section" aria-labelledby="math-title">
  <div class="container">
    <h2 class="section-title" id="math-title">The math, live</h2>
    <p class="section-sub">These numbers use your current settings. Change something and the working updates.</p>
    <div class="math-panel" id="lab-math" aria-live="polite"></div>
  </div>
</section>

<section class="lab-section" aria-labelledby="kp-title">
  <div class="container">
    <h2 class="section-title" id="kp-title">What to remember</h2>
    <ul class="key-points">${points}</ul>
  </div>
</section>

<section class="lab-section" aria-labelledby="quiz-title">
  <div class="container">
    <h2 class="section-title" id="quiz-title">Test yourself</h2>
    <div class="card quiz" id="lab-quiz">${quiz}
      <div class="quiz-nav"><button class="btn btn-secondary" type="button" id="quiz-next" hidden>Next question</button></div>
      <div class="quiz-result" id="quiz-result" hidden></div>
    </div>
  </div>
</section>

<p class="container lab-assumptions">${esc(c.assumptions)}</p>`;
}
