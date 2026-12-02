// 404 mini game: aim the cannon and land the ball on the house to "find your way home".
const svg = document.getElementById("nf-stage");
if (svg) {
  const ball = document.getElementById("nf-ball");
  const trail = document.getElementById("nf-trail");
  const home = document.getElementById("nf-home");
  const cannon = document.getElementById("nf-cannon");
  const angle = document.getElementById("nf-angle");
  const out = document.getElementById("nf-angle-out");
  const msg = document.getElementById("nf-msg");
  const btn = document.getElementById("nf-launch");
  const goHome = document.getElementById("nf-go-home");

  // Units are SVG pixels; 1 m on the ground is shown as 6 px.
  const X0 = 40, Y0 = 219, V = 70, G = 9.8, PX = 6, HIT = 3.2; // m/s, m/s², px per m, metres
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let target = 0, tries = 0, flying = false;

  function placeHome() {
    // Pick a distance the cannon can reach (max range at 45° is v²/g = 500 m → shown up to 90 m)
    target = 45 + Math.round(Math.random() * 40);
    home.setAttribute("transform", `translate(${X0 + target * PX} ${Y0})`);
  }
  function aim() {
    out.textContent = `${angle.value}°`;
    cannon.setAttribute("transform", `translate(${X0} ${Y0}) rotate(${-angle.value})`);
    angle.style.setProperty("--fill", ((angle.value - angle.min) / (angle.max - angle.min)) * 100 + "%");
  }
  // Scaled-down flight so it fits the scene: range in metres = v² sin2θ / g / 5.5
  const SCALE = 5.5;
  function launch() {
    if (flying) return;
    flying = true;
    btn.disabled = true;
    tries++;
    const a = (angle.value * Math.PI) / 180, vx = V * Math.cos(a), vy = V * Math.sin(a), T = (2 * vy) / G;
    const at = (t) => [X0 + (vx * t * PX) / SCALE, Y0 - ((vy * t - 0.5 * G * t * t) * PX) / SCALE];
    const range = (V * V * Math.sin(2 * a)) / G / SCALE;
    let d = `M${X0} ${Y0}`, start = null;
    const finish = () => {
      flying = false;
      btn.disabled = false;
      const miss = range - target;
      if (Math.abs(miss) <= HIT) {
        msg.textContent = `Home sweet home! You made it in ${tries} ${tries === 1 ? "try" : "tries"}. Press "Go home" to land on the home page.`;
        goHome.classList.add("nf-glow");
        goHome.focus();
      } else {
        msg.textContent = `Missed by ${Math.abs(miss).toFixed(1)} m: ${miss < 0 ? "too short. Try an angle closer to 45°." : "too far. Move the angle away from 45°."}`;
      }
    };
    if (reduce) {
      for (let i = 1; i <= 40; i++) d += ` L${at((T * i) / 40).join(" ")}`;
      trail.setAttribute("d", d);
      const [x, y] = at(T);
      ball.setAttribute("cx", x);
      ball.setAttribute("cy", y);
      finish();
      return;
    }
    const step = (now) => {
      start ??= now;
      const t = Math.min(T, ((now - start) / 1000) * (T / 1.6)); // whole flight in 1.6 s
      const [x, y] = at(t);
      ball.setAttribute("cx", x);
      ball.setAttribute("cy", y);
      d += ` L${x} ${y}`;
      trail.setAttribute("d", d);
      if (t < T) requestAnimationFrame(step);
      else finish();
    };
    requestAnimationFrame(step);
  }
  angle.addEventListener("input", aim);
  btn.addEventListener("click", launch);
  placeHome();
  aim();
}
