// Shared behaviour for every page: mobile menu and footer year.

const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

// Without JS the menu simply stays open; this class switches on the collapsible mobile menu.
document.documentElement.classList.add("nav-ready");

function setOpen(open) {
  toggle.setAttribute("aria-expanded", String(open));
  header.classList.toggle("is-open", open);
}

if (toggle && nav) {
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && header.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  // Close the menu when the window grows to desktop width.
  matchMedia("(min-width: 768px)").addEventListener("change", (e) => e.matches && setOpen(false));
}

// Keeps the copyright year current even if the site was built last year.
document.querySelectorAll("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

// Animated SVG previews (SMIL) cannot read CSS media queries, so pause them here for reduced motion.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (reduceMotion) {
  document.querySelectorAll("svg").forEach((s) => s.pauseAnimations?.());
}

// Lab card previews stay still and only play while the card is hovered or focused.
document.querySelectorAll("svg.lab-preview").forEach((svg) => {
  svg.pauseAnimations?.();
  svg.setCurrentTime?.(0);
  if (reduceMotion) return;
  const card = svg.closest(".card, .vs-card, .lab-card") || svg;
  const play = () => svg.unpauseAnimations?.();
  const stop = () => { svg.pauseAnimations?.(); svg.setCurrentTime?.(0); };
  card.addEventListener("mouseenter", play);
  card.addEventListener("mouseleave", stop);
  card.addEventListener("focusin", play);
  card.addEventListener("focusout", (e) => { if (!card.contains(e.relatedTarget)) stop(); });
});
