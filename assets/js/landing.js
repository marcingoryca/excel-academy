/* ============================================================
   ARKUSZ — strona główna: liczniki, podglądy, nawigacja
   ============================================================ */
(function () {
  "use strict";

  const A = window.ARKUSZ || {};
  const FUNCS = A.functions || [];
  const TRACKS = A.tracks || [];
  const CATS = A.categories || [];
  const CHAPTERS = [];
  TRACKS.forEach((track) =>
    track.chapters.forEach((chapter) => CHAPTERS.push({ track, chapter }))
  );

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const displayName = (fn) => (A.lang === "en" ? fn.en : fn.name);
  const altName = (fn) => (A.lang === "en" ? fn.name : fn.en);
  const esc = (value) =>
    String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const THEME_KEY = "arkusz-theme";
  const PROGRESS_KEY = "arkusz-progress-v1";
  const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>`;
  const check = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12l5 5L20 6"/></svg>`;

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncTheme() {
    $$("[data-theme-toggle]").forEach((button) => {
      button.innerHTML =
        currentTheme() === "dark"
          ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>`
          : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>`;
      button.setAttribute(
        "aria-label",
        currentTheme() === "dark" ? "Włącz jasny motyw" : "Włącz ciemny motyw"
      );
    });
  }

  function toggleTheme() {
    const next = currentTheme() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (error) {
      /* ignorujemy */
    }
    syncTheme();
  }

  function fillCounts() {
    const recipes = (A.recipes || []).length;
    const values = {
      "data-count-functions": FUNCS.length,
      "data-count-chapters": CHAPTERS.length,
      "data-count-tracks": TRACKS.length,
      "data-count-recipes": recipes
    };
    Object.keys(values).forEach((attr) => {
      $$(`[${attr}]`).forEach((el) => (el.textContent = values[attr]));
    });
  }

  function fillProgress() {
    let percent = 0;
    try {
      const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      const read = raw && raw.read ? Object.keys(raw.read).length : 0;
      percent = CHAPTERS.length ? Math.min(100, Math.round((read / CHAPTERS.length) * 100)) : 0;
    } catch (error) {
      percent = 0;
    }
    const el = $("#hero-progress");
    if (el) el.textContent = `${percent}%`;
  }

  function renderTracks() {
    const box = $("#track-list");
    if (!box) return;
    box.innerHTML = TRACKS.map(
      (track) => `<a class="track-row" href="platform.html#/sciezka/${track.id}">
        <span class="track-num">${esc(track.num)}</span>
        <div>
          <h3>${esc(track.title)}</h3>
          <p>${esc(track.subtitle)}</p>
        </div>
        <div class="track-chapters">${track.chapters
          .map((chapter) => `<span>${esc(chapter.title)}</span>`)
          .join("")}</div>
        <div class="track-meta">${track.chapters.length} rozdziały<br>${track.minutes} min</div>
      </a>`
    ).join("");
  }

  function renderCategories() {
    const box = $("#cat-strip");
    if (!box) return;
    box.innerHTML =
      `<a class="chip is-active" href="platform.html#/funkcje">Wszystkie <span class="count">${FUNCS.length}</span></a>` +
      CATS.map((cat) => {
        const count = FUNCS.filter((fn) => fn.cat === cat.id).length;
        return `<a class="chip" href="platform.html#/funkcje/${cat.id}">${esc(cat.label)} <span class="count">${count}</span></a>`;
      }).join("");
  }

  function levelDots(level) {
    return `<span class="fn-level">${[1, 2, 3]
      .map((step) => `<i class="${step <= level ? "on" : ""}"></i>`)
      .join("")}</span>`;
  }

  function renderFunctions() {
    const box = $("#function-grid");
    if (!box) return;
    const wanted = ["X.WYSZUKAJ", "SUMA.WARUNKÓW", "FILTRUJ", "JEŻELI", "LET", "INDEKS"];
    const items = wanted
      .map((name) => FUNCS.find((fn) => fn.name === name))
      .filter(Boolean);

    box.innerHTML = items
      .map((fn) => {
        const cat = CATS.find((item) => item.id === fn.cat);
        return `<a class="fn-card cat-${fn.cat}" href="platform.html#/funkcja/${encodeURIComponent(fn.name)}">
          <div class="fn-top">
            <span class="fn-cat">${esc(cat ? cat.label : fn.cat)}</span>
            ${levelDots(fn.level)}
          </div>
          <h3>${esc(displayName(fn))}<small>${esc(altName(fn))}</small></h3>
          <p>${esc(fn.tagline)}</p>
          <span class="go">Zobacz kartę ${arrow}</span>
        </a>`;
      })
      .join("");
  }

  function renderSample() {
    const box = $("#sample-card");
    if (!box) return;
    const fn = FUNCS.find((item) => item.name === "X.WYSZUKAJ") || FUNCS[0];
    if (!fn) return;
    const cat = CATS.find((item) => item.id === fn.cat);
    const example = (fn.examples || [])[0];
    const safeSyntax = esc(fn.syntax);
    const bracket = safeSyntax.indexOf("(");
    const syntax =
      bracket > 0
        ? `<span class="kw">${safeSyntax.slice(0, bracket)}</span>${safeSyntax.slice(bracket)}`
        : safeSyntax;

    box.innerHTML = `<div class="sample-head">
        <div class="name">${esc(displayName(fn))}<small>${esc(cat ? cat.label : fn.cat)} · poziom ${fn.level}</small></div>
        <span class="fn-badge">${esc(fn.since)}</span>
      </div>
      <div class="sample-body">
        <div class="sample-syntax">${syntax}</div>
        <div class="sample-args">${(fn.args || [])
          .slice(0, 3)
          .map(
            (arg) =>
              `<div><b>${esc(arg.n)}</b><span>${esc(arg.d)}</span></div>`
          )
          .join("")}</div>
        ${
          example
            ? `<div class="sample-example">
                <code>${esc(example.f)}</code>
                <div class="result">${esc(example.r)}</div>
                <p style="margin-top:6px;font-size:10.5px;color:var(--muted);line-height:1.55">${esc(example.n || "")}</p>
              </div>`
            : ""
        }
        <a class="btn btn--ghost btn--sm" href="platform.html#/funkcja/${encodeURIComponent(fn.name)}">Pełna karta funkcji ${arrow}</a>
      </div>`;
  }

  function renderCharts() {
    $$("[data-chart]").forEach((node) => {
      const id = node.getAttribute("data-chart");
      if (A.svg) node.innerHTML = A.svg(id);
    });
    const normal = $("#normal-curve");
    if (normal && A.svgNormal) normal.innerHTML = A.svgNormal();
  }

  function bindNav() {
    const nav = $("#site-nav");
    const onScroll = () => {
      if (!nav) return;
      nav.classList.toggle("is-scrolled", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const burger = $("[data-landing-menu]");
    const menu = $("#mobile-menu");
    if (burger && menu) {
      burger.addEventListener("click", () => {
        const open = menu.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", String(open));
      });
      $$("a", menu).forEach((link) =>
        link.addEventListener("click", () => {
          menu.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
        })
      );
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
          menu.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  function init() {
    syncTheme();
    fillCounts();
    fillProgress();
    renderTracks();
    renderCategories();
    renderFunctions();
    renderSample();
    renderCharts();
    A.translateDom(document.body);
    A.translateMeta();
    bindNav();

    $$("[data-theme-toggle]").forEach((button) =>
      button.addEventListener("click", toggleTheme)
    );

    const year = $("#year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
