/* Renders the page from window.SITE (js/projects.js). No build step. */
(function () {
  "use strict";

  const S = window.SITE;
  const LOOKS = ["folio", "photo", "badge", "noir", "kraft", "coral", "mint", "card", "tablet"];

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const host = (url) => {
    try { return new URL(url).host.replace(/^www\./, ""); } catch { return ""; }
  };
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- simple bindings ---------- */
  const values = { ...S, firstName: S.name.split(" ")[0].toLowerCase() };
  document.querySelectorAll("[data-bind]").forEach((el) => (el.textContent = values[el.dataset.bind] ?? ""));
  document.querySelectorAll("[data-bind-href]").forEach((el) => {
    const v = values[el.dataset.bindHref];
    if (v) el.href = v;
    else if (el.hasAttribute("data-hide-empty")) (el.closest("li") || el).remove();
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- line icons for kraft / coral tiles ---------- */
  const ICON = {
    compass: `<svg viewBox="0 0 120 90" class="icon" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M8 70 Q30 30 60 30 Q90 30 112 70"/><path d="M4 70h112"/><path d="M24 70V52M40 70V38M60 70V30M80 70V38M96 70V52"/>
      <path d="M60 30 L60 14"/><path d="M54 18 L60 10 L66 18"/></g></svg>`,
    house: `<svg viewBox="0 0 100 110" class="icon" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round">
      <path d="M14 50 L50 18 L86 50"/><path d="M22 44V100H78V44"/><path d="M64 30V16h10v23"/>
      <rect x="30" y="56" width="14" height="14"/><rect x="56" y="56" width="14" height="14"/>
      <path d="M37 56v14M30 63h14M63 56v14M56 63h14"/><path d="M44 100V80h12v20"/>
      <path d="M8 100h84"/><path d="M50 34a5 5 0 1 0 0.1 0"/></g></svg>`,
    clock: `<svg viewBox="0 0 80 90" class="icon icon--clock" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">
      <circle cx="40" cy="50" r="28" fill="#fff"/><circle cx="16" cy="16" r="10" fill="currentColor"/><circle cx="64" cy="16" r="10" fill="currentColor"/>
      <path d="M40 50V32M40 50l12 8"/><path d="M22 76l-8 10M58 76l8 10"/></g></svg>`,
  };

  /* ---------- featured header square ---------- */
  const F = S.featured;
  document.getElementById("featured").innerHTML = `
    <a class="hero" href="${esc(F.url)}" target="_blank" rel="noopener" aria-label="${esc(F.title)} — ${esc(F.tagline)} (opens in a new tab)">
      <div class="hero__board">
        <span class="hero__brand">
          <small>a project by ${esc(values.firstName)}</small>
          <strong>${esc(F.title)}</strong>
          <em>${esc(F.tagline)}</em>
        </span>

        <span class="laptop">
          <span class="laptop__screen"><img src="${esc(F.shot)}" alt="" loading="eager" /></span>
          <span class="laptop__base"></span>
        </span>

        <span class="hero__string" aria-hidden="true"></span>
        <ul class="hero__tags" aria-hidden="true">
          ${(F.tags || []).map((t, i) => `<li style="--i:${i}">${esc(t)}</li>`).join("")}
        </ul>

        <span class="hero__note">${esc(F.blurb)}<b>open the site &raquo;</b></span>

        <ul class="hero__swatches" aria-hidden="true">
          <li></li><li></li><li></li><li></li><li></li><li></li>
        </ul>
      </div>
      <span class="hero__mug" aria-hidden="true"></span>
      <span class="hero__spoon" aria-hidden="true"></span>
    </a>`;

  /* ---------- 3 × 3 grid ---------- */
  function tile(look, p, i) {
    const n = i + 1;
    const soon = !p;
    const title = soon ? "coming soon" : p.title;
    const tag = soon ? "a new project is on the bench" : p.tagline || host(p.url);
    const cta = soon ? "check back later" : "visit the site &raquo;";
    const shot = p && (p.shot || p.shotTall);
    const tall = p && (p.shotTall || p.shot);

    const body = {
      folio: `<span class="t-folio__title">${esc(title)}</span>
              <span class="t-cta">${soon ? cta : "view the project &raquo;"}</span>`,

      photo: `<span class="t-photo__head">find it online</span>
              <span class="t-photo__dots" aria-hidden="true"><i></i><i></i><i></i></span>
              ${shot ? `<img class="t-photo__img" src="${esc(shot)}" alt="" loading="lazy" />` : `<span class="t-photo__blank">${esc(title)}</span>`}
              ${shot ? `<span class="t-photo__cap">${esc(title)}</span>` : ""}`,

      badge: `<span class="t-badge__disc">
                <span class="t-badge__mono">${esc(S.monogram)}<sup>/${pad(n)}</sup></span>
                <span class="t-badge__title">${esc(title)}</span>
                <span class="t-badge__sub">.${esc(soon ? "in progress" : host(p.url))}.</span>
              </span>`,

      noir: `<span class="t-noir__title">${esc(title)}</span>
             <span class="mono mono--md">${esc(S.monogram)}<sup>/${pad(n)}</sup></span>`,

      kraft: `${ICON.compass}
              <span class="t-kraft__pre">visit the</span>
              <span class="t-kraft__title">${esc(title)}</span>`,

      coral: `${ICON.house}
              <span class="t-coral__pre">${soon ? "something's brewing" : "come in and try"}</span>
              <span class="t-coral__title">${esc(title)}</span>
              <span class="t-cta">${cta}</span>`,

      mint: `<span class="t-mint__row">${ICON.clock}<span class="t-mint__num">${pad(n)}</span></span>
             <span class="t-mint__title">${esc(title)}</span>`,

      card: `<span class="t-card__inner">
               <span class="t-card__title">${esc(title)}</span>
               <span class="t-card__sub">${esc(tag)}</span>
               <span class="t-card__field"><b>site</b>${esc(soon ? "—" : host(p.url))}</span>
               <span class="t-card__field"><b>about</b>${esc(soon ? "—" : p.blurb || p.tagline || "")}</span>
               <span class="t-card__btn">${soon ? "soon" : "visit"}</span>
             </span>`,

      tablet: `<span class="tablet">
                 <span class="tablet__screen">${tall ? `<img src="${esc(tall)}" alt="" loading="lazy" />` : `<span class="tablet__blank">${esc(title)}</span>`}</span>
               </span>
               <span class="t-tablet__ribbon">${soon ? "coming soon" : esc(title)}</span>`,
    }[look];

    const cls = `tile t-${look}${soon ? " is-soon" : ""}`;
    if (soon) return `<div class="${cls}" aria-label="Project slot ${n}: coming soon">${body}</div>`;
    return `<a class="${cls}" href="${esc(p.url)}" target="_blank" rel="noopener"
              aria-label="${esc(p.title)} — ${esc(p.tagline || "")} (opens in a new tab)">${body}</a>`;
  }

  // Place projects: honour an explicit `tile` look, then fill remaining slots in order.
  const slots = Array(9).fill(null);
  const rest = [];
  (S.projects || []).forEach((p) => {
    const k = LOOKS.indexOf(p.tile);
    if (k >= 0 && !slots[k]) slots[k] = p;
    else rest.push(p);
  });
  rest.forEach((p) => {
    const k = slots.indexOf(null);
    if (k >= 0) slots[k] = p;
  });
  document.getElementById("work").innerHTML = LOOKS.map((look, i) => tile(look, slots[i], i)).join("");
  if ((S.projects || []).length > 9) console.warn("More than 9 projects: only 9 fit the grid.");

  /* ---------- toolbox strip ---------- */
  document.querySelector(".toolbox__row").innerHTML = (S.toolbox || [])
    .map((t, i) => `<li class="tb tb--${i % 6}">${esc(t)}</li>`)
    .join("");

  /* ---------- footer project list ---------- */
  document.getElementById("footer-projects").innerHTML = [F, ...(S.projects || [])]
    .map((p) => `<li><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a></li>`)
    .join("");
})();
