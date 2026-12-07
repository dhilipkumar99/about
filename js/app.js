/* Renders the page from window.SITE (js/projects.js). No build step. */
(function () {
  "use strict";

  const S = window.SITE;
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const prettyUrl = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  /* ---------- simple bindings ---------- */
  const values = { ...S, firstName: S.name.split(" ")[0].toLowerCase() };
  document.querySelectorAll("[data-bind]").forEach((el) => (el.textContent = values[el.dataset.bind] ?? ""));
  document.querySelectorAll("[data-bind-href]").forEach((el) => {
    const v = values[el.dataset.bindHref];
    if (v) el.href = v;
    else if (el.hasAttribute("data-hide-empty")) (el.closest("li") || el).remove();
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- hero ribbon: a spike train, one spike per project ---------- */
  const train = document.getElementById("train");
  const readout = document.getElementById("readout");
  const idle = readout.textContent;
  train.innerHTML = S.projects
    .map(
      (p) => `<a class="spike" href="#${esc(p.id)}" aria-label="Jump to ${esc(p.title)}" data-title="${esc(p.title)}">
        <svg viewBox="0 0 60 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 42H20C24 42 25 38 27 24L30 5L34 50C36 55 39 42 46 42H60" vector-effect="non-scaling-stroke"/>
        </svg></a>`
    )
    .join("");
  const show = (e) => {
    const a = e.target.closest(".spike");
    readout.textContent = a ? a.dataset.title : idle;
  };
  const reset = () => (readout.textContent = idle);
  train.addEventListener("pointerover", show);
  train.addEventListener("focusin", show);
  train.addEventListener("pointerleave", reset);
  train.addEventListener("focusout", reset);

  /* ---------- project grid: browser windows ----------
     Window controls are decorative spans: the whole window is one link. */
  document.getElementById("work").innerHTML = S.projects
    .map(
      (p) => `<a class="project" id="${esc(p.id)}" href="${esc(p.url)}" target="_blank" rel="noopener"
        aria-label="${esc(p.title)}: ${esc(p.blurb)} (opens in a new tab)">
      <span class="browser" aria-hidden="true">
        <span class="tabs-head">
          <span class="tab-open">
            <span class="rounded-l"><span class="mask-round"></span></span>
            <span class="tab-title">${esc(p.title)}</span>
            <span class="close-tab">✕</span>
            <span class="rounded-r"><span class="mask-round"></span></span>
          </span>
          <span class="window-opt"><i>-</i><i>□</i><i class="window-close">✕</i></span>
        </span>
        <span class="head-browser">
          <i>←</i><i class="disabled">→</i>
          <span class="url"><span>${esc(prettyUrl(p.url))}</span></span>
          <i>⋮</i>
          <span class="star">✰</span>
        </span>
        <img class="page" src="${esc(p.shot || `assets/shots/${p.id}.jpg?v=2`)}" alt="" width="1000" height="575" loading="lazy" />
      </span>
      <span class="project__title">${esc(p.title)}</span>
      <span class="project__blurb">${esc(p.blurb)}</span>
    </a>`
    )
    .join("");

  /* ---------- toolbox strip ---------- */
  document.querySelector(".toolbox__row").innerHTML = (S.toolbox || [])
    .map((t, i) => `<li class="tb tb--${i % 6}">${esc(t)}</li>`)
    .join("");

  /* ---------- footer project list ---------- */
  document.getElementById("footer-projects").innerHTML = S.projects
    .map((p) => `<li><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a></li>`)
    .join("");

  // Grid is rendered after load, so honour a #project link now that its target exists.
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
