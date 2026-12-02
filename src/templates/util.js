/** Escape text before placing it inside HTML. Every value from data goes through this. */
export function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Public URL of a lab page. */
export const labUrl = (lab) => `/labs/${lab.id}/`;

/**
 * The Wave S mark: two half-circles (yellow question, orange answer) and the teal "aha" dot,
 * with a hard ink shadow. Uses SVG attributes only (no inline style), so the strict CSP allows it.
 */
export function waveMark(size = 40, { shadow = true, title = "" } = {}) {
  const halves =
    '<path d="M50 12A21 21 0 0 0 50 54Z"/><path d="M50 46A21 21 0 0 1 50 88Z"/><circle cx="69" cy="25" r="6.5"/>';
  const label = title ? `role="img" aria-label="${esc(title)}"` : 'aria-hidden="true" focusable="false"';
  return `<svg class="logo-mark" width="${size}" height="${size}" viewBox="0 0 100 100" ${label}>${
    shadow ? `<g class="wm-shadow" transform="translate(4 4)" fill="#14213d" stroke="#14213d" stroke-width="5" stroke-linejoin="round">${halves}</g>` : ""
  }<path class="wm-top" d="M50 12A21 21 0 0 0 50 54Z" fill="#ffc93c" stroke="#14213d" stroke-width="5" stroke-linejoin="round"/><path class="wm-bot" d="M50 46A21 21 0 0 1 50 88Z" fill="#ff6b35" stroke="#14213d" stroke-width="5" stroke-linejoin="round"/><circle class="wm-dot" cx="69" cy="25" r="6.5" fill="#1fb5a8" stroke="#14213d" stroke-width="5"/></svg>`;
}

/** samajh.ai wordmark: teal dot, orange "ai". */
export const wordmark = '<span class="logo-word">samajh<span class="logo-dot">.</span><span class="logo-ai">ai</span></span>';

/** A hand-drawn style wave line used between home page sections (the brand is a wave). */
export function waveDivider(variant = 1) {
  let d = "M0 20";
  for (let x = 0; x < 1200; x += 80) d += ` Q${x + 20} ${variant % 2 ? 4 : 36} ${x + 40} 20 T${x + 80} 20`;
  return `<div class="wave-divider wave-divider--${variant}" aria-hidden="true"><svg viewBox="0 0 1200 40" preserveAspectRatio="none" focusable="false"><path d="${d}" fill="none" stroke="#14213d" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><span class="wave-dot"></span></div>`;
}
