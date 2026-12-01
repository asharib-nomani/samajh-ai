/**
 * Runs every live lab page. Loads the lab's own module and gives it a small API
 * that builds controls and stat cards in the shared design, so every lab looks the same.
 * Also wires the preset buttons, the Space key, and the quiz.
 *
 * A lab module exports:  mount(api) => { runPreset(id) }   (see src/labs/_template.js)
 */

const $ = (sel, root = document) => root.querySelector(sel);

const sim = $("#sim");
setupQuiz();
if (sim) start();

async function start() {
  const api = createApi();
  try {
    const mod = await import(sim.dataset.module);
    const lab = mod.mount(api) || {};

    document.querySelectorAll("[data-preset]").forEach((btn) =>
      btn.addEventListener("click", () => {
        sim.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
        lab.runPreset?.(btn.dataset.preset);
      })
    );
  } catch (err) {
    console.error(err);
    api.setStatus("Sorry, this lab could not load. Please refresh the page.");
  }
}

function createApi() {
  const controls = $("#lab-controls");
  const actions = $("#lab-actions");
  const stats = $("#lab-stats");
  const status = $("#lab-status");
  const math = $("#lab-math");
  let uid = 0;
  let mainAction = null;

  // Space runs the lab's main action unless the user is typing or pressing a focused control.
  document.addEventListener("keydown", (e) => {
    if (e.code !== "Space" || !mainAction) return;
    if (e.target.closest("input, textarea, select, button, a, [contenteditable]")) return;
    e.preventDefault();
    mainAction();
  });

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  return {
    canvas: $("#lab-canvas"),

    setStatus(text) {
      status.textContent = text;
    },

    /** Range slider with a bold value on the right. Returns { value, set(v) }. */
    slider({ label, min, max, step = 1, value, format = (v) => String(v), onInput }) {
      const id = `ctl-${++uid}`;
      const wrap = el("div", "slider");
      const head = el("div", "slider-head");
      const lab = el("label", "slider-label", label);
      lab.htmlFor = id;
      const out = el("output", "slider-value");
      out.htmlFor = id;
      const input = el("input", "range");
      Object.assign(input, { type: "range", id, min, max, step, value });
      head.append(lab, out);
      wrap.append(head, input);
      controls.append(wrap);

      // --fill drives the orange part of the track in design.css.
      const paint = () => {
        out.textContent = format(+input.value);
        input.style.setProperty("--fill", ((input.value - min) / (max - min)) * 100 + "%");
      };
      input.addEventListener("input", () => {
        paint();
        onInput?.(+input.value);
      });
      paint();
      return {
        get value() {
          return +input.value;
        },
        set(v) {
          input.value = v;
          paint();
          onInput?.(+input.value);
        },
      };
    },

    /** Row of pill toggles where one option is selected. Returns { value, set(v) }. */
    chips({ label, options, value, onChange }) {
      const group = el("div", "chip-group");
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", label);
      let current = value;
      const buttons = options.map((o) => {
        const b = el("button", "chip", o.label);
        b.type = "button";
        b.addEventListener("click", () => api.set(o.value));
        group.append(b);
        return [o.value, b];
      });
      const paint = () => buttons.forEach(([v, b]) => b.setAttribute("aria-pressed", String(v === current)));
      const api = {
        get value() {
          return current;
        },
        set(v) {
          current = v;
          paint();
          onChange?.(v);
        },
      };
      paint();
      controls.append(group);
      return api;
    },

    /** Checkbox. Returns { checked, set(bool) }. */
    toggle({ label, checked = false, onChange }) {
      const wrap = el("label", "check");
      const input = el("input");
      input.type = "checkbox";
      input.checked = checked;
      input.addEventListener("change", () => onChange?.(input.checked));
      wrap.append(input, document.createTextNode(label));
      controls.append(wrap);
      return {
        get checked() {
          return input.checked;
        },
        set(v) {
          input.checked = v;
          onChange?.(v);
        },
      };
    },

    /** Action button. primary: true makes it orange. Returns the element. */
    button({ label, primary = false, onClick }) {
      const b = el("button", `btn ${primary ? "btn-primary" : "btn-secondary"}`, label);
      b.type = "button";
      b.addEventListener("click", onClick);
      actions.append(b);
      return b;
    },

    /** Result card. key: true gives it the yellow highlight. Returns { set(text) }. */
    stat({ label, key = false }) {
      const card = el("div", `stat${key ? " stat--key" : ""}`);
      const value = el("div", "stat-value", "–");
      card.append(el("div", "stat-label", label), value);
      stats.append(card);
      return { set: (text) => (value.textContent = text) };
    },

    /**
     * Rewrites the live math panel.
     * lines: [{ text: "vx = 25 × cos 45° =", value: "17.68 m/s" }, { note: "Same answer." }]
     */
    setMath(lines) {
      math.replaceChildren(
        ...lines.map((line) => {
          if (line.note) return el("p", "formula-note", line.note);
          const p = el("p", "formula", line.text + " ");
          if (line.value != null) p.append(el("span", "value-chip", line.value));
          return p;
        })
      );
    },

    /** Function run by the Space key (and usually by the primary button). */
    onMainAction(fn) {
      mainAction = fn;
    },
  };
}

/** One question at a time, instant feedback, score at the end. */
function setupQuiz() {
  const quiz = $("#lab-quiz");
  if (!quiz) return;
  const questions = [...quiz.querySelectorAll("[data-q]")];
  const next = $("#quiz-next");
  const result = $("#quiz-result");
  let index = 0;
  let score = 0;

  const show = (i) => {
    questions.forEach((q, qi) => (q.hidden = qi !== i));
    next.hidden = true;
  };

  questions.forEach((q) => {
    const options = [...q.querySelectorAll(".quiz-option")];
    options.forEach((opt) =>
      opt.addEventListener("click", () => {
        const right = opt.dataset.correct === "true";
        if (right) score++;
        options.forEach((o) => {
          o.disabled = true;
          if (o.dataset.correct === "true") o.classList.add("is-correct");
        });
        if (!right) opt.classList.add("is-wrong");
        const explain = $(".quiz-explain", q);
        explain.textContent = (right ? "Correct. " : "Not quite. ") + explain.textContent.replace(/^(Correct\. |Not quite\. )/, "");
        explain.className = `quiz-explain quiz-feedback ${right ? "is-correct" : "is-wrong"}`;
        explain.hidden = false;
        next.textContent = index < questions.length - 1 ? "Next question" : "See my score";
        next.hidden = false;
        next.focus();
      })
    );
  });

  next.addEventListener("click", () => {
    index++;
    if (index < questions.length) {
      show(index);
      $(".quiz-option", questions[index]).focus();
      return;
    }
    questions.forEach((q) => (q.hidden = true));
    next.hidden = true;
    result.replaceChildren();
    const h = document.createElement("h3");
    h.textContent = `You scored ${score} out of ${questions.length}`;
    const again = document.createElement("button");
    again.className = "btn btn-secondary";
    again.type = "button";
    again.textContent = "Try again";
    again.addEventListener("click", () => location.reload());
    result.append(h, again);
    result.hidden = false;
  });

  show(0);
}
