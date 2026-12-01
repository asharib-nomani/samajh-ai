/**
 * Starter for a new lab module. Copy to src/labs/<lab-id>.js and replace the demo.
 * Files starting with "_" are never published.
 *
 * lab-page.js calls mount(api) once. Build everything through `api` so the lab
 * matches the design system:
 *   api.canvas                    the <canvas> inside the simulation stage
 *   api.slider({...})             range slider        -> { value, set(v) }
 *   api.chips({...})              pill toggle group   -> { value, set(v) }
 *   api.toggle({...})             checkbox            -> { checked, set(b) }
 *   api.button({...})             action button       -> HTMLButtonElement
 *   api.stat({...})               result card         -> { set(text) }
 *   api.setStatus(text)           one-line status message under the canvas
 *   api.setMath(lines)            rewrite "The math, live"
 *   api.onMainAction(fn)          what the Space key does
 * Return { runPreset(id) } so the "Try these experiments" buttons work.
 * Preset ids must match content.presets[].id in src/data/labs.js.
 */
export function mount(api) {
  const ctx = api.canvas.getContext("2d");
  let W = 0;
  let H = 0;

  // Keep the canvas sharp on high-DPI screens and when the layout changes size.
  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    W = api.canvas.clientWidth;
    H = api.canvas.clientHeight;
    api.canvas.width = W * dpr;
    api.canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };
  new ResizeObserver(resize).observe(api.canvas);

  const size = api.slider({ label: "Size", min: 10, max: 80, value: 40, format: (v) => `${v} px`, onInput: update });
  const area = api.stat({ label: "Area", key: true });

  const run = () => api.setStatus(`Ran with size ${size.value} px.`);
  api.button({ label: "Run", primary: true, onClick: run });
  api.onMainAction(run);

  function update() {
    const a = Math.PI * size.value ** 2;
    area.set(`${a.toFixed(0)} px²`);
    api.setMath([{ text: `A = π × ${size.value}² =`, value: `${a.toFixed(0)} px²` }]);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#FF6B35";
    ctx.strokeStyle = "#142038";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(W / 2, H / 2, size.value, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  api.setStatus("Move the slider or press Space.");
  update();

  return {
    runPreset(id) {
      if (id === "big") size.set(80);
      if (id === "small") size.set(10);
      run();
    },
  };
}
