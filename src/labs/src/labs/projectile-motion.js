/**
 * Projectile Motion lab module.
 * Loaded by /assets/js/lab-page.js, which calls mount(api) once.
 * All controls and stat cards are created through `api`, so they match the site design.
 * Preset ids match content.presets[].id in src/data/labs.js.
 */

const PLANETS = {
  earth: { name: "Earth", g: 9.8, sky: ["#6EC1F5", "#FBF3D5"], ground: "#4A9E5C", groundDark: "#3B7A47" },
  moon: { name: "Moon", g: 1.6, sky: ["#0B0F24", "#2A3050"], ground: "#9C9CA8", groundDark: "#7A7A86" },
  mars: { name: "Mars", g: 3.7, sky: ["#6E2A1C", "#F4AB72"], ground: "#B8552F", groundDark: "#8F3F22" },
  jup: { name: "Jupiter", g: 24.8, sky: ["#7B4A22", "#F6D391"], ground: "#AA7840", groundDark: "#86592C" },
};
const INK = "#142038";
const ORANGE = "#FF6B35";
const GHOST_COLORS = ["#2EC4B6", "#4D8BFF", "#FF8FAB", "#FFD23F", "#FF6B35"];
const FONT = "Manrope, system-ui, sans-serif";

export function mount(api) {
  const canvas = api.canvas;
  const cx = canvas.getContext("2d");
  let W = 0;
  let H = 0;

  // ---------- state ----------
  const st = { v: 25, a: 45, h: 0, pl: "earth", k: 0 };
  let pred = simulate(st); // path for the current settings
  let cur = null; // shot in flight
  let tm = 0; // time into the current shot
  let running = false;
  let ghosts = []; // old shots, drawn faded
  let parts = []; // landing confetti
  let queue = []; // preset sequence still to fire
  let target = null;
  let score = 0;
  let streak = 0;
  let scale = 3;
  let last = 0;
  const stars = Array.from({ length: 60 }, () => [Math.random(), Math.random() * 0.7, Math.random() * 1.6 + 0.4]);

  // ---------- controls ----------
  const speed = api.slider({ label: "Launch speed", min: 5, max: 50, value: 25, format: (v) => `${v} m/s`, onInput: update });
  const angle = api.slider({ label: "Launch angle", min: 0, max: 90, value: 45, format: (v) => `${v}°`, onInput: update });
  const height = api.slider({ label: "Launch height", min: 0, max: 40, value: 0, format: (v) => `${v} m`, onInput: update });
  const planet = api.chips({
    label: "Planet",
    value: "earth",
    options: Object.entries(PLANETS).map(([value, p]) => ({ value, label: `${p.name} ${p.g}` })),
    onChange: update,
  });
  const arrows = api.toggle({ label: "Velocity arrows", checked: true });
  const keepOld = api.toggle({ label: "Keep old shots", checked: true });
  const drag = api.toggle({ label: "Air resistance", onChange: update });
  const slow = api.toggle({ label: "Slow motion" });

  api.button({ label: "Launch", primary: true, onClick: launch });
  api.button({ label: "Clear shots", onClick: () => { ghosts = []; parts = []; api.setStatus("Cleared."); } });
  const chalBtn = api.button({ label: "Target challenge", onClick: toggleChallenge });
  api.onMainAction(launch);

  // ---------- stats ----------
  const sRange = api.stat({ label: "Range", key: true });
  const sHeight = api.stat({ label: "Max height", key: true });
  const sTime = api.stat({ label: "Flight time", key: true });
  const lTime = api.stat({ label: "Time now" });
  const lVx = api.stat({ label: "Horizontal vx" });
  const lVy = api.stat({ label: "Vertical vy" });
  const lSpeed = api.stat({ label: "Speed" });

  // Arrow keys tune angle (up/down) and speed (left/right) when focus is not in a form control.
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea, select")) return;
    const map = { ArrowUp: [angle, 1], ArrowDown: [angle, -1], ArrowRight: [speed, 1], ArrowLeft: [speed, -1] };
    const hit = map[e.key];
    if (!hit) return;
    e.preventDefault();
    hit[0].set(hit[0].value + hit[1]);
  });

  // Keep the canvas sharp and sized to its box.
  new ResizeObserver(() => {
    const dpr = window.devicePixelRatio || 1;
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }).observe(canvas);

  // ---------- physics ----------
  /** Steps the motion in small time slices. Returns sampled points [x, y, t, vx, vy]. */
  function simulate(p) {
    const g = PLANETS[p.pl].g;
    const r = (p.a * Math.PI) / 180;
    let x = 0, y = p.h, vx = p.v * Math.cos(r), vy = p.v * Math.sin(r), t = 0, maxH = y, i = 0;
    const dt = 0.004;
    const pts = [[0, y, 0, vx, vy]];
    while (t < 90) {
      const s = Math.hypot(vx, vy);
      vx -= p.k * s * vx * dt; // drag opposes motion, proportional to speed squared
      vy += (-g - p.k * s * vy) * dt;
      const ny = y + vy * dt;
      t += dt;
      if (ny < 0) {
        // Interpolate the exact landing point inside this step.
        const f = y / (y - ny);
        x += vx * dt * f;
        t -= dt * (1 - f);
        pts.push([x, 0, t, vx, vy]);
        break;
      }
      x += vx * dt;
      y = ny;
      maxH = Math.max(maxH, y);
      if (++i % 5 === 0) pts.push([x, y, t, vx, vy]);
    }
    return { pts, R: x, H: maxH, T: t };
  }

  /** Position and velocity at time t, interpolated between samples. */
  function at(shot, t) {
    const a = shot.pts;
    let i = 0;
    while (i < a.length - 2 && a[i + 1][2] < t) i++;
    const u = a[i], w = a[i + 1] || u;
    const f = w[2] > u[2] ? Math.min(1, (t - u[2]) / (w[2] - u[2])) : 0;
    return u.map((q, j) => q + (w[j] - q) * f);
  }

  // ---------- actions ----------
  function update() {
    Object.assign(st, { v: speed.value, a: angle.value, h: height.value, pl: planet.value, k: drag.checked ? 0.004 : 0 });
    if (!running) {
      pred = simulate(st);
      cur = null;
      tm = 0;
    }
    sRange.set(`${pred.R.toFixed(1)} m`);
    sHeight.set(`${pred.H.toFixed(1)} m`);
    sTime.set(`${pred.T.toFixed(2)} s`);
    showMath();
  }

  function launch() {
    if (running) return;
    if (!keepOld.checked) ghosts = [];
    pred = simulate(st);
    cur = pred;
    tm = 0;
    running = true;
    api.setStatus(target ? "Fired. Did it reach the target?" : "Fired. Watch the arrows change.");
  }

  function landed() {
    running = false;
    ghosts.push(cur);
    if (ghosts.length > 5) ghosts.shift();
    const x = cur.pts[cur.pts.length - 1][0];
    for (let i = 0; i < 36; i++) parts.push({ x, y: 0, vx: (Math.random() - 0.5) * 14, vy: Math.random() * 12, life: 1, c: GHOST_COLORS[i % 5] });

    if (target) {
      const d = x - target.x;
      if (Math.abs(d) <= target.r) {
        const pts = 100 + streak * 25;
        score += pts;
        streak++;
        newTarget(`Direct hit! +${pts} points.`);
      } else {
        streak = 0;
        api.setStatus(`Missed by ${Math.abs(d).toFixed(1)} m. ${d < 0 ? "Too short: add speed or change the angle." : "Too long: ease off the speed."} Score ${score}, streak 0.`);
      }
    } else {
      api.setStatus(`Landed at ${x.toFixed(1)} m after ${cur.T.toFixed(2)} s.`);
    }
    if (queue.length) setTimeout(nextInQueue, 900);
  }

  function toggleChallenge() {
    if (target) {
      target = null;
      chalBtn.textContent = "Target challenge";
      api.setStatus("Challenge off.");
    } else {
      chalBtn.textContent = "Stop challenge";
      newTarget("");
    }
  }

  function newTarget(prefix) {
    target = { x: Math.round(20 + Math.random() * 70), r: 3 };
    api.setStatus(`${prefix} Land on the target at ${target.x} m. Score ${score}, streak ${streak}.`.trim());
  }

  /** Applies settings without firing. */
  function setControls(o) {
    if (o.v != null) speed.set(o.v);
    if (o.a != null) angle.set(o.a);
    if (o.h != null) height.set(o.h);
    if (o.d != null) drag.set(!!o.d);
    if (o.pl) planet.set(o.pl);
  }

  /** Fires a list of shots one after another; base settings are applied first. */
  function sequence(list, base) {
    if (running) return;
    ghosts = [];
    queue = list.slice();
    setControls(base);
    nextInQueue();
  }

  function nextInQueue() {
    const o = queue.shift();
    if (!o) return;
    setControls(o);
    setTimeout(launch, 350);
  }

  function showMath() {
    const g = PLANETS[st.pl].g;
    const r = (st.a * Math.PI) / 180;
    const vx = st.v * Math.cos(r), vy = st.v * Math.sin(r);
    const T = (vy + Math.sqrt(vy * vy + 2 * g * st.h)) / g;
    const Hm = st.h + (vy * vy) / (2 * g);
    const R = vx * T;
    const f = (n) => n.toFixed(2);
    api.setMath([
      { text: `vx = ${st.v} × cos ${st.a}° =`, value: `${f(vx)} m/s` },
      { text: `vy = ${st.v} × sin ${st.a}° =`, value: `${f(vy)} m/s` },
      { text: `Time in air: T = (vy + √(vy² + 2gh)) / g =`, value: `${f(T)} s` },
      { text: `Peak: H = h + vy² / 2g =`, value: `${f(Hm)} m` },
      { text: `Range: R = vx × T =`, value: `${f(R)} m` },
      {
        note: st.k
          ? `Air resistance is on, so the simulation lands at ${pred.R.toFixed(1)} m instead (${(R - pred.R).toFixed(1)} m short).`
          : `The simulation gives ${pred.R.toFixed(1)} m. Same answer.`,
      },
    ]);
  }

  // ---------- drawing ----------
  function arrow(x, y, dx, dy, color, label) {
    if (Math.hypot(dx, dy) < 5) return;
    cx.strokeStyle = cx.fillStyle = color;
    cx.lineWidth = 3;
    cx.beginPath();
    cx.moveTo(x, y);
    cx.lineTo(x + dx, y + dy);
    cx.stroke();
    const a = Math.atan2(dy, dx);
    cx.beginPath();
    cx.moveTo(x + dx, y + dy);
    cx.lineTo(x + dx - 10 * Math.cos(a - 0.45), y + dy - 10 * Math.sin(a - 0.45));
    cx.lineTo(x + dx - 10 * Math.cos(a + 0.45), y + dy - 10 * Math.sin(a + 0.45));
    cx.fill();
    cx.font = `800 12px ${FONT}`;
    cx.fillText(label, x + dx + 6, y + dy - 4);
  }

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (running) {
      tm += dt * (slow.checked ? 0.25 : 1);
      if (tm >= cur.T) {
        tm = cur.T;
        landed();
      }
    }
    if (W && H) draw(dt);
    requestAnimationFrame(frame);
  }

  function draw(dt) {
    const P = PLANETS[st.pl];
    const ML = 56, MB = 44, MT = 26, MR = 24;

    // Zoom smoothly so the current path, old shots and target all fit.
    let mx = Math.max(pred.R, 10, target ? target.x + 10 : 0);
    let my = Math.max(pred.H, 6);
    ghosts.forEach((g) => { mx = Math.max(mx, g.R); my = Math.max(my, g.H); });
    const want = Math.min((W - ML - MR) / (mx * 1.08), (H - MB - MT) / (my * 1.2));
    scale += (want - scale) * 0.12;
    const X = (m) => ML + m * scale;
    const Y = (m) => H - MB - m * scale;

    // Sky, stars, sun, ground.
    const sky = cx.createLinearGradient(0, 0, 0, H - MB);
    sky.addColorStop(0, P.sky[0]);
    sky.addColorStop(1, P.sky[1]);
    cx.fillStyle = sky;
    cx.fillRect(0, 0, W, H);
    if (st.pl !== "earth") {
      cx.fillStyle = "#fff";
      cx.globalAlpha = st.pl === "moon" ? 0.9 : 0.25;
      stars.forEach((s) => cx.fillRect(s[0] * W, s[1] * H, s[2], s[2]));
      cx.globalAlpha = 1;
    }
    cx.fillStyle = "#FFD23F";
    cx.strokeStyle = INK;
    cx.lineWidth = 2.5;
    cx.beginPath();
    cx.arc(W - 56, 50, st.pl === "earth" ? 24 : 16, 0, Math.PI * 2);
    cx.fill();
    cx.stroke();
    cx.fillStyle = P.ground;
    cx.fillRect(0, H - MB, W, MB);
    cx.fillStyle = INK;
    cx.fillRect(0, H - MB, W, 2.5);

    // Distance ticks with white labels.
    cx.font = `700 12px ${FONT}`;
    cx.textAlign = "center";
    const step = [1, 2, 5, 10, 20, 50, 100, 200, 500].find((s) => s * scale >= 64) || 500;
    for (let m = 0; X(m) < W - 10; m += step) {
      cx.fillStyle = "#fff";
      cx.fillRect(X(m) - 1, H - MB, 2, 7);
      cx.fillText(`${m} m`, X(m), H - MB + 24);
    }

    // Target.
    if (target) {
      const tx = X(target.x), r = target.r * scale;
      [[1, "#fff"], [0.66, ORANGE], [0.33, "#fff"]].forEach(([k, c]) => {
        cx.fillStyle = c;
        cx.strokeStyle = INK;
        cx.lineWidth = 2;
        cx.beginPath();
        cx.ellipse(tx, H - MB + 3, r * k, Math.max(5, r * k * 0.28), 0, 0, Math.PI * 2);
        cx.fill();
        cx.stroke();
      });
      cx.fillStyle = INK;
      cx.fillRect(tx - 1, H - MB - 34, 3, 34);
      cx.fillStyle = ORANGE;
      cx.fillRect(tx + 2, H - MB - 34, 20, 12);
    }

    const path = (shot, color, width, dash, alpha) => {
      cx.save();
      cx.globalAlpha = alpha;
      cx.strokeStyle = color;
      cx.lineWidth = width;
      cx.setLineDash(dash);
      cx.beginPath();
      shot.pts.forEach((q, i) => (i ? cx.lineTo(X(q[0]), Y(q[1])) : cx.moveTo(X(q[0]), Y(q[1]))));
      cx.stroke();
      cx.restore();
    };

    ghosts.forEach((g, i) => path(g, GHOST_COLORS[i % GHOST_COLORS.length], 3, [], 0.6));
    const dark = st.pl === "moon";
    if (!running) path(pred, dark ? "#fff" : INK, 2.5, [2, 7], 0.75);

    // Peak marker on the predicted path.
    if (!running || !target) {
      const pk = pred.pts.reduce((a, b) => (b[1] > a[1] ? b : a));
      cx.fillStyle = dark ? "#fff" : INK;
      cx.textAlign = "left";
      cx.fillRect(X(pk[0]) - 3, Y(pk[1]) - 3, 6, 6);
      cx.font = `800 12px ${FONT}`;
      cx.fillText(`peak ${pred.H.toFixed(1)} m`, X(pk[0]) + 8, Y(pk[1]) - 6);
    }

    // Cliff and cannon.
    cx.save();
    cx.translate(X(0), Y(st.h));
    if (st.h > 0) {
      cx.fillStyle = "#8B6B4A";
      cx.strokeStyle = INK;
      cx.lineWidth = 2.5;
      cx.fillRect(-14, 0, 28, st.h * scale);
      cx.strokeRect(-14, 0, 28, st.h * scale);
    }
    cx.rotate((-st.a * Math.PI) / 180);
    cx.fillStyle = INK;
    cx.fillRect(-6, -9, 46, 18);
    cx.fillStyle = "#FFD23F";
    cx.fillRect(34, -9, 6, 18);
    cx.restore();
    cx.fillStyle = INK;
    cx.beginPath();
    cx.arc(X(0), Y(st.h), 13, 0, Math.PI * 2);
    cx.fill();

    // Ball in flight, trail and velocity arrows.
    if (cur) {
      const q = at(cur, tm);
      const bx = X(q[0]), by = Y(q[1]);
      path({ pts: cur.pts.filter((p) => p[2] <= tm).concat([q]) }, ORANGE, 4, [], 1);
      cx.fillStyle = ORANGE;
      cx.strokeStyle = INK;
      cx.lineWidth = 3;
      cx.beginPath();
      cx.arc(bx, by, 9, 0, Math.PI * 2);
      cx.fill();
      cx.stroke();
      if (arrows.checked && tm < cur.T) {
        cx.textAlign = "left";
        const k = 2.4;
        arrow(bx, by, q[3] * k, 0, "#0D8A7F", "vx");
        arrow(bx, by, 0, -q[4] * k, "#C23B0C", "vy");
        arrow(bx, by, q[3] * k, -q[4] * k, "#2F5FD0", "v");
      }
      lTime.set(`${tm.toFixed(2)} s`);
      lVx.set(`${q[3].toFixed(1)} m/s`);
      lVy.set(`${q[4].toFixed(1)} m/s`);
      lSpeed.set(`${Math.hypot(q[3], q[4]).toFixed(1)} m/s`);
    }

    // Landing confetti.
    parts = parts.filter((p) => p.life > 0);
    parts.forEach((p) => {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy -= 20 * dt;
      if (p.y < 0) { p.y = 0; p.vy *= -0.4; }
      p.life -= dt * 0.9;
      cx.globalAlpha = Math.max(0, p.life);
      cx.fillStyle = p.c;
      cx.fillRect(X(p.x) - 3, Y(p.y) - 3, 6, 6);
    });
    cx.globalAlpha = 1;
  }

  // ---------- start ----------
  update();
  api.setStatus("Pick your settings and press Launch (or hit Space).");
  requestAnimationFrame(frame);

  return {
    runPreset(id) {
      const presets = {
        "two-angles": () => sequence([{ a: 30 }, { a: 60 }], { v: 25, h: 0, pl: "earth", d: 0 }),
        planets: () => sequence([{ pl: "earth" }, { pl: "mars" }, { pl: "moon" }, { pl: "jup" }], { v: 25, a: 45, h: 0, d: 0 }),
        cliff: () => sequence([{}], { v: 15, a: 20, h: 30, pl: "earth", d: 0 }),
        air: () => sequence([{ d: 0 }, { d: 1 }], { v: 40, a: 45, h: 0, pl: "earth" }),
      };
      presets[id]?.();
    },
  };
}
