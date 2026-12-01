// Live search on /labs/: filters cards by title and description, hides empty category groups.

const input = document.getElementById("lab-search");
const cards = [...document.querySelectorAll(".lab-card[data-search]")];
const groups = [...document.querySelectorAll("[data-group]")];
const empty = document.getElementById("no-results");
const count = document.getElementById("search-count");

function filter() {
  // Every word must appear somewhere in the card's text, in any order.
  const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const card of cards) {
    const match = words.every((w) => card.dataset.search.includes(w));
    card.hidden = !match;
    if (match) shown++;
  }
  for (const group of groups) {
    group.hidden = !group.querySelector(".lab-card:not([hidden])");
  }
  empty.hidden = shown > 0;
  count.textContent = words.length ? `${shown} lab${shown === 1 ? "" : "s"} found` : "";
}

input.addEventListener("input", filter);

// Supports links like /labs/?q=waves
const q = new URLSearchParams(location.search).get("q");
if (q) {
  input.value = q;
  filter();
}
