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
