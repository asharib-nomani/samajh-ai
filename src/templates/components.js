import { esc, labUrl } from "./util.js";

export function statusBadge(status) {
  return status === "live"
    ? '<span class="badge badge--live">Live</span>'
    : '<span class="badge badge--soon">Coming soon</span>';
}

/**
 * Lab card. Live cards link to the lab (the title link stretches over the whole card).
 * Coming-soon cards have no link and a disabled button.
 */
export function labCard(lab, headingLevel = 3) {
  const h = `h${headingLevel}`;
  const live = lab.status === "live";
  const title = live
    ? `<a class="stretched-link" href="${labUrl(lab)}">${esc(lab.title)}</a>`
    : esc(lab.title);
  const action = live
    ? `<span class="btn btn-secondary btn-sm" aria-hidden="true">Open lab</span>`
    : `<button class="btn btn-secondary btn-sm" type="button" disabled>Coming soon</button>`;
  const search = esc(`${lab.title} ${lab.description}`.toLowerCase());

  return `<article class="lab-card${live ? " lab-card--live" : ""}" data-search="${search}">
  <div class="lab-card-top">
    <span class="lab-card-emoji" aria-hidden="true">${esc(lab.emoji)}</span>
    ${statusBadge(lab.status)}
  </div>
  <${h} class="lab-card-title">${title}</${h}>
  <p class="lab-card-desc">${esc(lab.description)}</p>
  <div class="lab-card-action">${action}</div>
</article>`;
}
