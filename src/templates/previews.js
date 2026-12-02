/**
 * Small animated previews for lab cards ("zinda" thumbnails).
 * Pure SVG + SMIL animation: no inline styles or scripts, so they pass the strict CSP.
 * site.js pauses them for visitors who prefer reduced motion.
 *
 * To give a new lab its own preview, add an entry to SCENES keyed by the lab id.
 * Labs without one get their category's preview, then a generic one.
 */

const INK = "#14213d", OR = "#ff6b35", YL = "#ffc93c", TL = "#1fb5a8", BL = "#4d8bff", PK = "#ff8fab", GR = "#4f9d5c";
const W = 280, H = 150;

// faint graph-paper grid drawn as one path
const GRID = (() => {
  let d = "";
  for (let x = 14; x < W; x += 14) d += `M${x} 0V${H}`;
  for (let y = 14; y < H; y += 14) d += `M0 ${y}H${W}`;
  return `<path d="${d}" stroke="${INK}" stroke-opacity=".07" stroke-width="1"/>`;
})();

const sky = (top = "#bfe6ff", bottom = "#fff3cf") =>
  `<rect width="${W}" height="${H}" fill="${bottom}"/><rect width="${W}" height="${H * 0.55}" fill="${top}" opacity=".7"/>`;
const paper = () => `<rect width="${W}" height="${H}" fill="#fbf8ef"/>${GRID}`;
const ground = (y = 128, c = GR) => `<rect y="${y}" width="${W}" height="${H - y}" fill="${c}"/><rect y="${y - 1.5}" width="${W}" height="3" fill="${INK}"/>`;
const ball = (r = 8, c = OR) => `r="${r}" fill="${c}" stroke="${INK}" stroke-width="2.5"`;

const SCENES = {
  "projectile-motion": () => {
    const arc = "M34 126 Q140 -40 246 126";
    return `${sky()}${ground()}
      <path d="M34 126 Q100 20 166 126" fill="none" stroke="${TL}" stroke-width="2.5" opacity=".5"/>
      <path d="${arc}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>
      <ellipse cx="246" cy="128" rx="16" ry="4.5" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="245" y="100" width="2.5" height="27" fill="${INK}"/><rect x="247.5" y="100" width="14" height="9" fill="${OR}"/>
      <g transform="translate(34 126) rotate(-52)"><rect x="-4" y="-7" width="32" height="14" fill="${INK}"/><rect x="24" y="-7" width="5" height="14" fill="${YL}"/></g><circle cx="34" cy="126" r="10" fill="${INK}"/>
      <circle ${ball()}><animateMotion dur="2.6s" repeatCount="indefinite" path="${arc}" keyPoints="0;1;1" keyTimes="0;.8;1" calcMode="linear"/></circle>`;
  },

  "newtons-laws": () => `${sky("#e4f7ff", "#cdeeff")}
      <path d="M0 75H280M0 112H280" stroke="${INK}" stroke-opacity=".12" stroke-width="2"/>
      <g><circle cx="140" cy="80" r="17" fill="${BL}" stroke="${INK}" stroke-width="2.5"/><animateTransform attributeName="transform" type="translate" values="0 0;-70 0;-70 0;0 0" keyTimes="0;.45;.85;1" dur="3s" repeatCount="indefinite"/></g>
      <g><circle cx="140" cy="80" r="24" fill="${OR}" stroke="${INK}" stroke-width="2.5"/><animateTransform attributeName="transform" type="translate" values="0 0;36 0;36 0;0 0" keyTimes="0;.45;.85;1" dur="3s" repeatCount="indefinite"/></g>
      <text x="140" y="132" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="12" fill="${INK}">equal and opposite</text>`,

  "youngs-double-slit": () => {
    const rings = [0, 1, 2, 3]
      .map((k) => [52, 98].map((y) => `<circle cx="96" cy="${y}" r="0" fill="none" stroke="#3fd23f" stroke-width="2"><animate attributeName="r" from="0" to="150" dur="2.4s" begin="${k * 0.6}s" repeatCount="indefinite"/><animate attributeName="opacity" from=".9" to="0" dur="2.4s" begin="${k * 0.6}s" repeatCount="indefinite"/></circle>`).join(""))
      .join("");
    const bars = Array.from({ length: 9 }, (_, i) => `<rect x="252" y="${6 + i * 16}" width="18" height="8" fill="#3fd23f" opacity="${(1 - Math.abs(i - 4) * 0.18).toFixed(2)}"/>`).join("");
    return `${paper()}<rect x="20" y="66" width="34" height="18" rx="4" fill="${OR}" stroke="${INK}" stroke-width="2"/>
      <path d="M54 75H96" stroke="#3fd23f" stroke-width="3"/>
      <svg x="100" y="0" width="148" height="150" viewBox="100 0 148 150">${rings}</svg>
      <rect x="92" y="0" width="8" height="48" fill="${INK}"/><rect x="92" y="56" width="8" height="38" fill="${INK}"/><rect x="92" y="102" width="8" height="48" fill="${INK}"/>
      <rect x="248" y="0" width="26" height="150" fill="${INK}"/>${bars}`;
  },

  torque: () => `${paper()}
      <circle cx="80" cy="84" r="30" fill="#d9d4c4" stroke="${INK}" stroke-width="2.5"/>
      <g><g><rect x="86" y="76" width="150" height="16" rx="8" fill="#8d99ae" stroke="${INK}" stroke-width="2.5"/><circle cx="80" cy="84" r="20" fill="#8d99ae" stroke="${INK}" stroke-width="2.5"/>
        <path d="M226 84V40" stroke="${TL}" stroke-width="4"/><path d="M219 48L226 36L233 48Z" fill="${TL}"/><circle cx="226" cy="84" r="6" fill="${OR}" stroke="${INK}" stroke-width="2"/></g>
        <animateTransform attributeName="transform" type="rotate" values="0 80 84;-28 80 84;-28 80 84;0 80 84" keyTimes="0;.45;.8;1" dur="2.6s" repeatCount="indefinite"/></g>
      <polygon points="92,84 86,94 74,94 68,84 74,74 86,74" fill="${YL}" stroke="${INK}" stroke-width="2.5"/>
      <text x="200" y="128" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="13" fill="${INK}">τ = r F sin θ</text>`,

  rocket: () => `<rect width="${W}" height="${H}" fill="#101a33"/>
      ${[[20, 18], [60, 120], [250, 22], [200, 130], [120, 14], [262, 90], [36, 76]].map(([x, y]) => `<rect x="${x}" y="${y}" width="2" height="2" fill="#fff" opacity=".7"/>`).join("")}
      <ellipse cx="140" cy="80" rx="112" ry="52" fill="none" stroke="${YL}" stroke-width="1.5" stroke-dasharray="4 6" opacity=".7"/>
      <circle cx="104" cy="80" r="30" fill="${BL}" stroke="${INK}" stroke-width="2.5"/><path d="M84 70Q98 62 110 72T128 76" fill="none" stroke="${GR}" stroke-width="6" stroke-linecap="round"/>
      <g><path d="M9 0L-6 -6L-3 0L-6 6Z" fill="${OR}" stroke="#fff" stroke-width="1.2"/><animateMotion dur="4s" repeatCount="indefinite" rotate="auto" path="M252 80A112 52 0 1 0 28 80A112 52 0 1 0 252 80"/></g>`,

  pendulum: () => `${paper()}<rect x="60" y="8" width="160" height="10" fill="#8b6b4a" stroke="${INK}" stroke-width="2"/>
      <path d="M140 18A100 100 0 0 1 110 115" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-dasharray="3 5"/>
      <g><path d="M140 18V116" stroke="${INK}" stroke-width="2"/><circle cx="140" cy="122" ${ball(12)}/>
        <animateTransform attributeName="transform" type="rotate" values="-28 140 18;28 140 18;-28 140 18" keyTimes="0;.5;1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="2.2s" repeatCount="indefinite"/></g>`,

  "wave-properties": () => {
    let d = "M-140 75";
    for (let x = -140; x <= 420; x += 70) d += ` Q${x + 17.5} 35 ${x + 35} 75 T${x + 70} 75`;
    return `${paper()}<path d="M0 75H280" stroke="${INK}" stroke-opacity=".25" stroke-dasharray="4 5"/>
      <g><path d="${d}" fill="none" stroke="${OR}" stroke-width="4"/><animateTransform attributeName="transform" type="translate" from="0 0" to="70 0" dur="1.4s" repeatCount="indefinite"/></g>
      <path d="M115 22H185" stroke="${BL}" stroke-width="2.5"/><path d="M115 16V28M185 16V28" stroke="${BL}" stroke-width="2.5"/><text x="150" y="16" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="12" fill="${BL}">λ</text>`;
  },

  "ray-optics": () => `${paper()}<path d="M0 80H280" stroke="${INK}" stroke-width="1.5"/>
      <path d="M140 22Q154 80 140 138Q126 80 140 22Z" fill="${BL}" fill-opacity=".2" stroke="${INK}" stroke-width="2.5"/>
      <path d="M56 80V46" stroke="${OR}" stroke-width="4"/><path d="M49 52L56 40L63 52Z" fill="${OR}"/>
      ${[["M56 44H140L234 110", TL], ["M56 44L234 112", BL], ["M56 44L140 92H234", "#c23b0c"]]
        .map(([d, c]) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="8 6"><animate attributeName="stroke-dashoffset" from="28" to="0" dur=".9s" repeatCount="indefinite"/></path>`)
        .join("")}
      <path d="M212 80V108" stroke="${BL}" stroke-width="4"/><path d="M205 102L212 114L219 102Z" fill="${BL}"/>
      <circle cx="96" cy="80" r="3" fill="${INK}"/><circle cx="184" cy="80" r="3" fill="${INK}"/>`,

  "free-fall": () => `${sky()}${ground(132)}
      <circle cx="96" cy="20" ${ball(10)}><animate attributeName="cy" values="20;121;121" keyTimes="0;.55;1" calcMode="spline" keySplines=".55 0 1 1;0 0 1 1" dur="2.4s" repeatCount="indefinite"/></circle>
      <g><ellipse cx="184" cy="20" rx="5" ry="15" fill="#f2d0a7" stroke="${INK}" stroke-width="2"/><path d="M184 6V36" stroke="${INK}" stroke-width="1.5"/>
        <animateTransform attributeName="transform" type="translate" values="0 0;8 24;-6 48;6 72" dur="2.4s" repeatCount="indefinite"/></g>
      <text x="96" y="146" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="11" fill="#fff">ball</text><text x="184" y="146" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="11" fill="#fff">feather</text>`,

  collisions: () => `${paper()}<rect x="10" y="104" width="260" height="8" fill="#8d99ae" stroke="${INK}" stroke-width="2"/>
      <g><rect x="40" y="74" width="54" height="28" fill="${OR}" stroke="${INK}" stroke-width="2.5"/><circle cx="52" cy="102" r="5" fill="${INK}"/><circle cx="82" cy="102" r="5" fill="${INK}"/>
        <animateTransform attributeName="transform" type="translate" values="0 0;56 0;56 0;0 0" keyTimes="0;.45;.55;1" dur="2.6s" repeatCount="indefinite"/></g>
      <g><rect x="150" y="74" width="54" height="28" fill="${BL}" stroke="${INK}" stroke-width="2.5"/><circle cx="162" cy="102" r="5" fill="${INK}"/><circle cx="192" cy="102" r="5" fill="${INK}"/>
        <animateTransform attributeName="transform" type="translate" values="0 0;0 0;56 0;0 0" keyTimes="0;.45;.95;1" dur="2.6s" repeatCount="indefinite"/></g>
      <text x="140" y="40" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="13" fill="${INK}">p before = p after</text>`,

  "circular-motion": () => `${paper()}<circle cx="140" cy="75" r="52" fill="none" stroke="${INK}" stroke-opacity=".25" stroke-dasharray="4 6"/>
      <circle cx="140" cy="75" r="5" fill="${INK}"/>
      <g><path d="M140 75H192" stroke="${INK}" stroke-width="2"/><circle cx="192" cy="75" ${ball(10)}/><path d="M192 75V40" stroke="${TL}" stroke-width="3.5"/><path d="M186 46L192 35L198 46Z" fill="${TL}"/><path d="M180 75H160" stroke="#c23b0c" stroke-width="3.5"/><path d="M166 69L156 75L166 81Z" fill="#c23b0c"/>
        <animateTransform attributeName="transform" type="rotate" from="0 140 75" to="-360 140 75" dur="2.6s" repeatCount="indefinite"/></g>`,

  springs: () => {
    let coil = "M140 0";
    for (let i = 1; i < 12; i++) coil += `L${i % 2 ? 152 : 128} ${i * 6}`;
    coil += "L140 72";
    return `${paper()}<rect x="80" y="6" width="120" height="10" fill="#8b6b4a" stroke="${INK}" stroke-width="2"/>
      <g transform="translate(0 16)"><g><path d="${coil}" fill="none" stroke="${INK}" stroke-width="2.5"/><animateTransform attributeName="transform" type="scale" values="1 1;1 1.35;1 1" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="1.6s" repeatCount="indefinite"/></g>
        <g><rect x="122" y="72" width="36" height="30" fill="${OR}" stroke="${INK}" stroke-width="2.5"/><animateTransform attributeName="transform" type="translate" values="0 0;0 25;0 0" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="1.6s" repeatCount="indefinite"/></g></g>
      <text x="220" y="80" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="14" fill="${INK}">F = kx</text>`;
  },

  "inclined-plane": () => `${paper()}<rect y="134" width="${W}" height="16" fill="${GR}"/><path d="M0 133H280" stroke="${INK}" stroke-width="2.5"/>
      <path d="M40 30L240 133H40Z" fill="#c79a63" stroke="${INK}" stroke-width="2.5"/>
      <g><g transform="rotate(27.25)"><rect x="-2" y="-22" width="30" height="20" fill="${OR}" stroke="${INK}" stroke-width="2.5"/></g>
        <animateMotion dur="2.4s" repeatCount="indefinite" path="M42 30L216 120" keyPoints="0;1;1" keyTimes="0;.75;1" calcMode="spline" keySplines=".5 0 1 1;0 0 1 1"/></g>
      <path d="M210 133A30 30 0 0 0 214 120" fill="none" stroke="${INK}" stroke-width="2"/><text x="196" y="128" font-family="Figtree, sans-serif" font-weight="800" font-size="11" fill="${INK}">θ</text>`,

  "energy-coaster": () => {
    const track = "M14 34C60 34 60 126 110 126S150 58 175 58 220 120 266 120";
    return `${sky()}<path d="${track}" fill="none" stroke="${INK}" stroke-width="4"/>
      ${[40, 70, 100, 130, 160, 190, 220, 250].map((x) => `<path d="M${x} 150V${x < 110 ? 126 - (110 - x) * 0.6 : 120}" stroke="${INK}" stroke-opacity=".3" stroke-width="2"/>`).join("")}
      <g><rect x="-11" y="-17" width="22" height="12" fill="${OR}" stroke="${INK}" stroke-width="2"/><circle cx="-6" cy="-3" r="3" fill="${INK}"/><circle cx="6" cy="-3" r="3" fill="${INK}"/>
        <animateMotion dur="3.6s" repeatCount="indefinite" rotate="auto" path="${track}" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear"/></g>
      <rect x="236" y="12" width="10" height="34" fill="${BL}"/><rect x="250" y="26" width="10" height="20" fill="${OR}"/><text x="248" y="58" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="10" fill="${INK}">PE KE</text>`;
  },

  doppler: () => {
    const rings = [0, 1, 2, 3, 4]
      .map((k) => `<circle cx="${70 + k * 18}" cy="78" r="0" fill="none" stroke="${BL}" stroke-width="2"><animate attributeName="r" from="0" to="110" dur="2.5s" begin="${k * 0.5}s" repeatCount="indefinite"/><animate attributeName="opacity" from="1" to="0" dur="2.5s" begin="${k * 0.5}s" repeatCount="indefinite"/></circle>`)
      .join("");
    return `${paper()}${rings}
      <g><rect x="148" y="66" width="34" height="20" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="162" y="69" width="6" height="14" fill="#c23b0c"/><rect x="158" y="73" width="14" height="6" fill="#c23b0c"/><circle cx="156" cy="88" r="4" fill="${INK}"/><circle cx="174" cy="88" r="4" fill="${INK}"/>
        <rect x="160" y="59" width="10" height="5" fill="${BL}"><animate attributeName="fill" values="${BL};#c23b0c;${BL}" dur=".6s" repeatCount="indefinite"/></rect></g>
      <circle cx="262" cy="70" r="7" fill="${TL}" stroke="${INK}" stroke-width="2"/><rect x="257" y="78" width="10" height="18" fill="${TL}" stroke="${INK}" stroke-width="2"/>
      <circle cx="18" cy="70" r="7" fill="${TL}" stroke="${INK}" stroke-width="2"/><rect x="13" y="78" width="10" height="18" fill="${TL}" stroke="${INK}" stroke-width="2"/>`;
  },

  "standing-waves": () => {
    const shape = (a) => `M30 75 Q57.5 ${75 - a} 85 75 T140 75 T195 75 T250 75`;
    return `${paper()}<path d="${shape(46)}" fill="none" stroke="${OR}" stroke-opacity=".2" stroke-width="2"/><path d="${shape(-46)}" fill="none" stroke="${OR}" stroke-opacity=".2" stroke-width="2"/>
      <path d="${shape(46)}" fill="none" stroke="${OR}" stroke-width="4"><animate attributeName="d" values="${shape(46)};${shape(-46)};${shape(46)}" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" dur="1.1s" repeatCount="indefinite"/></path>
      ${[30, 85, 140, 195, 250].map((x) => `<circle cx="${x}" cy="75" r="5" fill="${BL}" stroke="${INK}" stroke-width="2"/>`).join("")}
      <path d="M22 98L30 78L38 98Z" fill="${INK}"/><path d="M242 98L250 78L258 98Z" fill="${INK}"/>`;
  },

  refraction: () => `<rect width="${W}" height="75" fill="#fbf8ef"/><rect y="75" width="${W}" height="75" fill="#bfe6ff"/><path d="M0 75H280" stroke="${INK}" stroke-width="2.5"/>
      <path d="M140 10V140" stroke="${INK}" stroke-opacity=".4" stroke-dasharray="4 5"/>
      <path d="M70 6L140 75L178 144" fill="none" stroke="#e5302a" stroke-width="3.5"/>
      <path d="M140 75L210 6" fill="none" stroke="#e5302a" stroke-width="2" opacity=".3"/>
      <circle r="5" fill="#fff" stroke="#e5302a" stroke-width="2"><animateMotion dur="1.8s" repeatCount="indefinite" path="M70 6L140 75L178 144"/></circle>
      <g transform="translate(70 6) rotate(45)"><rect x="-28" y="-7" width="26" height="14" fill="${OR}" stroke="${INK}" stroke-width="2"/></g>
      <text x="16" y="66" font-family="Figtree, sans-serif" font-weight="800" font-size="11" fill="${INK}">air</text><text x="16" y="140" font-family="Figtree, sans-serif" font-weight="800" font-size="11" fill="${INK}">water</text>`,

  "ohms-law": () => {
    const loop = "M40 30H240V120H40Z";
    const dots = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<circle r="3" fill="${BL}"><animateMotion dur="4s" begin="-${k * 0.5}s" repeatCount="indefinite" path="${loop}"/></circle>`).join("");
    return `${paper()}<path d="${loop}" fill="none" stroke="${INK}" stroke-width="3.5"/>${dots}
      <rect x="28" y="62" width="24" height="26" fill="#fbf8ef"/><rect x="26" y="66" width="28" height="4" fill="${INK}"/><rect x="33" y="78" width="14" height="4" fill="${INK}"/>
      <circle cx="240" cy="75" r="34" fill="${YL}" opacity=".35"><animate attributeName="opacity" values=".15;.5;.15" dur="1.6s" repeatCount="indefinite"/></circle>
      <circle cx="240" cy="75" r="15" fill="#fff4c4" stroke="${INK}" stroke-width="2.5"/><path d="M230 65L250 85M250 65L230 85" stroke="${INK}" stroke-width="1.6"/>
      <text x="140" y="82" text-anchor="middle" font-family="Figtree, sans-serif" font-weight="800" font-size="16" fill="${INK}">V = I R</text>`;
  },
};

const BY_CATEGORY = { Mechanics: "projectile-motion", Waves: "wave-properties", Optics: "ray-optics", Electricity: "ohms-law" };

export function labPreview(lab) {
  const scene = SCENES[lab.id] || SCENES[BY_CATEGORY[lab.category]] || SCENES["wave-properties"];
  return `<svg class="lab-preview" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${scene()}</svg>`;
}
