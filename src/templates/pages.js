import { esc, waveMark, waveDivider } from "./util.js";
import { labCard } from "./components.js";
import { labPreview } from "./previews.js";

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


// Answers chosen by the site owner. Plain text except for the Contact links.
export const FAQ = [
  ["Is samajh.ai free?", "Yes. Every lab on samajh.ai is free to use right now. In the future we may add a premium plan with extra features."],
  ["Who is samajh.ai for?", "Any curious student. The labs are not tied to one syllabus, so they fit school physics wherever you study, and they are just as useful if you simply want to see how things work."],
  ["Do I need to sign up?", "No. Open any lab and start experimenting. There is no account and no login."],
  ["Does it work on my phone?", "Yes. Every lab works on phones, tablets and laptops. A bigger screen shows more detail, but nothing is missing on a phone."],
  ["Can teachers use samajh.ai in class?", 'Yes, for free. Open a lab on a projector or smart board and run the experiments live with your class. If your school or academy would like to work with us, get in touch through the <a href="/contact/">Contact page</a>.'],
  ["How often are new labs added?", 'New labs are added regularly. Visit the <a href="/labs/">Labs page</a> to see the latest ones.'],
  ["Can I request a topic or a lab?", 'Yes. Tell us through the <a href="/contact/">Contact page</a>. We read every request, and popular ideas help decide what we build next.'],
  ["What is inside each lab?", "A live simulation you control, four one-click experiments, the math worked out with your own numbers, key points to remember and a short quiz."],
];

function faqSection() {
  const items = FAQ.map(([q, a]) => `
      <details class="faq-item">
        <summary>${esc(q)}<span class="faq-icon" aria-hidden="true"></span></summary>
        <p>${a}</p>
      </details>`).join("");
  // Structured data lets search engines show these questions in results. JSON is data, not script.
  const ld = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })),
  }).replace(/</g, "\\u003c");
  return `
<section class="lab-section" id="faq" aria-labelledby="faq-title">
  <div class="container faq-wrap">
    <div class="faq-intro">
      <h2 class="section-title" id="faq-title">Questions, answered</h2>
      <p class="section-sub">Still curious? <a href="/contact/">Send us a message</a>.</p>
    </div>
    <div class="faq-list">${items}
    </div>
  </div>
  <script type="application/ld+json">${ld}</script>
</section>`;
}

function textbookSection(labs) {
  const projectile = labs.find((l) => l.id === "projectile-motion") || { id: "projectile-motion", category: "Mechanics" };
  const book = `<svg class="tb-diagram" viewBox="0 0 280 120" aria-hidden="true" focusable="false"><path d="M20 104H260" stroke="#8a8f9c" stroke-width="2"/><path d="M30 104Q140 -30 250 104" fill="none" stroke="#8a8f9c" stroke-width="2"/><path d="M30 104L62 70" stroke="#8a8f9c" stroke-width="2"/><path d="M48 104A18 18 0 0 0 44 92" fill="none" stroke="#8a8f9c" stroke-width="1.5"/><text x="52" y="98" font-family="Georgia, serif" font-size="12" font-style="italic" fill="#8a8f9c">θ</text><text x="132" y="118" font-family="Georgia, serif" font-size="12" font-style="italic" fill="#8a8f9c">R</text><text x="66" y="66" font-family="Georgia, serif" font-size="12" font-style="italic" fill="#8a8f9c">v</text><text x="200" y="20" font-family="Georgia, serif" font-size="10" fill="#8a8f9c">Fig. 3.4</text></svg>`;
  return `
<section class="lab-section" aria-labelledby="vs-title">
  <div class="container">
    <h2 class="section-title" id="vs-title">Textbook vs samajh.ai</h2>
    <p class="section-sub">Same topic, same formula. One you read, one you play with.</p>
    <div class="vs-grid">
      <article class="vs-card vs-card--book">
        <p class="vs-label">The textbook</p>
        <h3>3.4 Projectile motion</h3>
        <p class="tb-text">A body projected with velocity <i>v</i> at an angle <i>θ</i> to the horizontal follows a parabolic path. Its horizontal range is given by</p>
        <p class="tb-formula">R = v² sin 2θ / g</p>
        ${book}
        <ul class="vs-list vs-list--no">
          <li>Read the formula</li>
          <li>Picture the motion in your head</li>
          <li>Hope it makes sense</li>
        </ul>
      </article>
      <span class="vs-badge" aria-hidden="true">vs</span>
      <article class="vs-card vs-card--lab">
        <p class="vs-label">samajh.ai</p>
        <h3>Projectile Motion lab</h3>
        ${labPreview(projectile)}
        <div class="vs-controls" aria-hidden="true"><span class="chip is-selected">Speed 30 m/s</span><span class="chip is-selected">Angle 45°</span><span class="chip">Moon</span></div>
        <ul class="vs-list vs-list--yes">
          <li>Change the speed and angle yourself</li>
          <li>Watch the path change instantly</li>
          <li>See the formula worked out with your numbers</li>
        </ul>
        <a class="btn btn-primary" href="/labs/projectile-motion/">Try it now</a>
      </article>
    </div>
  </div>
</section>`;
}

function stepsList() {
  return [
    ["Play", "Move the sliders and watch the simulation react straight away."],
    ["Experiment", "Run four ready-made experiments that show the big idea in one click."],
    ["See the math", "Every formula recomputes with your numbers, step by step."],
    ["Remember", "Eight key points sum up what you just saw."],
    ["Test yourself", "A quick quiz with instant feedback, one question at a time."],
  ]
    .map(([t, d], i) => `<li class="step step--${i + 1}"><span class="step-num" aria-hidden="true">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`)
    .join("");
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

  const steps = stepsList();

  return `
<section class="home-hero">
  <div class="container home-hero-grid">
    <div class="home-hero-copy">
      <h1>Learn physics by <span class="mark">playing.</span></h1>
      <p class="hero-sub">Interactive experiments you can customize. Change the numbers, watch the result.</p>
      <div class="btn-row">
        <a class="btn btn-primary btn-lg" href="/labs/">Browse labs</a>
        <a class="btn btn-secondary btn-lg" href="#how">How it works</a>
      </div>
      <ul class="hero-facts">
        <li><b>${live.length}</b> live labs</li>
        <li><b>${usedCats.length}</b> topics</li>
      </ul>
    </div>
    ${heroLab()}
  </div>
</section>

${waveDivider(1)}
${textbookSection(labs)}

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

${waveDivider(2)}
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
        <p>No sign-up, and works on phones and school laptops. Every lab ends with a quick quiz.</p>
      </div>
    </div>
  </div>
</section>

${waveDivider(1)}
${faqSection()}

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
<section class="page-head about-hero">
  <div class="container about-hero-grid">
    <div>
      <p class="eyebrow">About us</p>
      <h1 class="page-title">About <span class="mark">samajh.ai</span></h1>
      <p class="hero-sub">samajh.ai is a virtual physics lab for students. We turn formulas from the page into small simulations you can play with, so you see an idea work before you memorize it.</p>
      <div class="btn-row">
        <a class="btn btn-primary btn-lg" href="/labs/">Browse labs</a>
        <a class="btn btn-secondary btn-lg" href="#founder">Meet the founder</a>
      </div>
    </div>
    <div class="card meaning-card">
      ${waveMark(84, { title: "samajh.ai" })}
      <p class="meaning-word">samajh <span lang="ur" dir="rtl">سمجھ</span></p>
      <p class="meaning-type">noun · Urdu / Hindi</p>
      <p class="meaning-def">Understanding. The moment an idea clicks and you can explain it yourself.</p>
    </div>
  </div>
</section>

${waveDivider(1)}

<section class="lab-section" aria-labelledby="believe-title">
  <div class="container">
    <h2 class="section-title" id="believe-title">What we believe</h2>
    <p class="section-sub">Three ideas behind every lab we build.</p>
    <div class="feature-grid">
      <div class="card feature">
        <span class="feature-icon feature-icon--yellow" aria-hidden="true">👀</span>
        <h3>See it, then learn it</h3>
        <p>Many students only meet physics as formulas on a page. Watching the motion first makes the formula easy to trust.</p>
      </div>
      <div class="card feature">
        <span class="feature-icon feature-icon--orange" aria-hidden="true">🎛️</span>
        <h3>You change the numbers</h3>
        <p>Every lab is yours to control. Change speed, angle, mass or gravity and watch the result and the math update.</p>
      </div>
      <div class="card feature">
        <span class="feature-icon feature-icon--teal" aria-hidden="true">🧩</span>
        <h3>Small and focused</h3>
        <p>One idea per lab, with nothing extra in the way. Open it on a phone or a school laptop and start straight away.</p>
      </div>
    </div>
  </div>
</section>

<section class="lab-section about-how" aria-labelledby="about-how-title">
  <div class="container">
    <h2 class="section-title" id="about-how-title">How every lab works</h2>
    <p class="section-sub">The same five steps in every lab. Learn the pattern once, then explore any topic.</p>
    <ol class="steps">${stepsList()}</ol>
  </div>
</section>

${waveDivider(2)}

${founderSection()}

<section class="lab-section" aria-labelledby="next-title">
  <div class="container">
    <div class="cta-band">
      ${waveMark(96, { title: "samajh.ai" })}
      <div class="cta-copy">
        <h2 id="next-title">More labs are on the way.</h2>
        <p>We started with mechanics, waves, optics and electricity. Want a topic next? Tell us.</p>
      </div>
      <div class="btn-row cta-actions">
        <a class="btn btn-secondary btn-lg" href="/contact/">Request a topic</a>
        <a class="btn btn-primary btn-lg" href="/labs/">Open the labs</a>
      </div>
    </div>
  </div>
</section>`;
}

// To change the founder photo, replace src/static/assets/founder/founder.jpg on GitHub (keep the same name).
// Any size works; it is cropped to a circle automatically.
const IG_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>`;
const LI_ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg>`;

function founderSection() {
  return `
<section class="lab-section founder-section" id="founder" aria-labelledby="founder-title">
  <div class="container">
    <h2 class="section-title" id="founder-title">Meet the founder</h2>
    <p class="section-sub">Built with curiosity, driven by a love of learning.</p>
    <div class="founder">
      <aside class="card founder-profile">
        <div class="founder-photo-wrap">
          <img class="founder-photo" src="/assets/founder/founder.jpg" alt="Asharib Nomani, founder of samajh.ai" width="180" height="180">
        </div>
        <h3 class="founder-name">Asharib Nomani</h3>
        <p class="founder-role">Founder, samajh.ai</p>
        <div class="founder-links">
          <a class="btn btn-secondary" href="https://www.instagram.com/asharibs_journey/" target="_blank" rel="noopener noreferrer" aria-label="Instagram: @asharibs_journey">${IG_ICON}<span>Instagram</span></a>
          <a class="btn btn-secondary" href="https://www.linkedin.com/in/asharib-nomani/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn: Asharib Nomani">${LI_ICON}<span>LinkedIn</span></a>
        </div>
      </aside>
      <div class="card founder-story">
        <p class="founder-hi">Hi, I’m <b>Asharib Nomani</b>, the founder of samajh.ai.</p>
        <p>I’m a young technology enthusiast and aspiring entrepreneur who loves science, new ideas, and building things that solve real problems.</p>
        <p>I started samajh.ai with one simple idea: science should be something students <em>experience</em>, not just memorize. When you can change the numbers and watch what happens, the theory and the formulas finally make sense.</p>
        <p>samajh.ai is my step towards making that happen, one lab at a time.</p>
        <div class="founder-connect">
          <h3>Let’s connect</h3>
          <p>I’d love to hear from fellow students, teachers and builders. Find me on <a href="https://www.instagram.com/asharibs_journey/" target="_blank" rel="noopener noreferrer">Instagram</a> or <a href="https://www.linkedin.com/in/asharib-nomani/" target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
        </div>
        <p class="founder-sign">Let’s make learning something students love to explore.</p>
      </div>
    </div>
  </div>
</section>`;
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
    <h1>This page went <span class="mark">off course.</span></h1>
    <p class="hero-sub">The page you wanted isn't here. Aim the cannon and launch yourself back home, or use the buttons below.</p>
    <div class="nf-game card">
      <svg id="nf-stage" class="nf-stage" viewBox="0 0 600 260" role="img" aria-label="A cannon on the left and a house on the right. Set the angle and launch the ball onto the house.">
        <rect width="600" height="260" fill="#cfeeff"/><rect width="600" height="120" fill="#a9dcfb" opacity=".5"/>
        <circle cx="548" cy="44" r="20" fill="#ffc93c" stroke="#14213d" stroke-width="2.5"/>
        <rect y="220" width="600" height="40" fill="#4f9d5c"/><rect y="218" width="600" height="3" fill="#14213d"/>
        <path id="nf-trail" d="" fill="none" stroke="#ff6b35" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>
        <g id="nf-home"><rect x="-20" y="-28" width="40" height="28" fill="#fff" stroke="#14213d" stroke-width="2.5"/><path d="M-26 -26L0 -48L26 -26Z" fill="#ff6b35" stroke="#14213d" stroke-width="2.5" stroke-linejoin="round"/><rect x="-6" y="-16" width="12" height="16" fill="#1fb5a8" stroke="#14213d" stroke-width="2"/><text y="-56" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="13" fill="#14213d">home</text></g>
        <g id="nf-cannon"><rect x="-4" y="-8" width="38" height="16" fill="#14213d"/><rect x="28" y="-8" width="6" height="16" fill="#ffc93c"/></g>
        <circle cx="40" cy="219" r="12" fill="#14213d"/>
        <circle id="nf-ball" cx="40" cy="219" r="8" fill="#ff6b35" stroke="#14213d" stroke-width="2.5"/>
      </svg>
      <div class="nf-controls">
        <div class="slider nf-slider">
          <div class="slider-head"><label class="slider-label" for="nf-angle">Launch angle</label><output class="slider-value" id="nf-angle-out" for="nf-angle">45°</output></div>
          <input class="range" id="nf-angle" type="range" min="15" max="75" step="1" value="45">
        </div>
        <button class="btn btn-primary" type="button" id="nf-launch">Launch</button>
      </div>
      <p class="nf-msg" id="nf-msg" aria-live="polite">Pick an angle and press Launch.</p>
      <noscript><p class="nf-msg">The mini game needs JavaScript. Use the buttons below instead.</p></noscript>
    </div>
    <div class="btn-row nf-links">
      <a class="btn btn-primary btn-lg" href="/" id="nf-go-home">Go home</a>
      <a class="btn btn-secondary btn-lg" href="/labs/">Browse labs</a>
    </div>
  </div>
</section>`;
}

