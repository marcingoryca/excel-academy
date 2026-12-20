/* ============================================================
   ARKUSZ — platforma: router, widoki, postęp, wyszukiwarka
   ============================================================ */
(function () {
  "use strict";

  const A = window.ARKUSZ || {};
  const FUNCS = A.functions || [];
  const TRACKS = A.tracks || [];
  const CATS = A.categories || [];
  const CHAPTERS = [];

  TRACKS.forEach((track) => {
    track.chapters.forEach((chapter, index) => {
      CHAPTERS.push({ track, chapter, index });
    });
  });

  const TOTAL_MIN = CHAPTERS.reduce((sum, item) => sum + item.chapter.minutes, 0);
  const isEN = () => A.lang === "en";
  const displayName = (fn) => (isEN() ? fn.en : fn.name);
  const altName = (fn) => (isEN() ? fn.name : fn.en);
  const PROGRESS_KEY = "arkusz-progress-v1";
  const THEME_KEY = "arkusz-theme";

  const byName = new Map(FUNCS.map((f) => [f.name, f]));
  const catById = new Map(CATS.map((c) => [c.id, c]));
  const trackById = new Map(TRACKS.map((t) => [t.id, t]));

  /* ----------------------------------------------------------
     Narzędzia
     ---------------------------------------------------------- */

  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  const esc = (value) =>
    String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const norm = (value) =>
    String(value == null ? "" : value)
      .toLowerCase()
      .replace(/ą/g, "a")
      .replace(/ć/g, "c")
      .replace(/ę/g, "e")
      .replace(/ł/g, "l")
      .replace(/ń/g, "n")
      .replace(/ó/g, "o")
      .replace(/ś/g, "s")
      .replace(/ź/g, "z")
      .replace(/ż/g, "z");

  const plural = (n, one, few, many) => {
    const m10 = n % 10;
    const m100 = n % 100;
    if (n === 1) return one;
    if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return few;
    return many;
  };

  const pad = (n) => String(n).padStart(2, "0");

  /* ----------------------------------------------------------
     Ikony
     ---------------------------------------------------------- */

  const ICONS = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>',
    route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h4"/>',
    sigma: '<path d="M18 4H6l6 8-6 8h12"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M4 19.5V6a2 2 0 0 1 2-2h14v13H6.5A2.5 2.5 0 0 0 4 19.5Z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M6 14h12"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    arrowRight: '<path d="M4 12h16M13 5l7 7-7 7"/>',
    arrowLeft: '<path d="M20 12H4M11 19l-7-7 7-7"/>',
    chevronRight: '<path d="m9 5 7 7-7 7"/>',
    check: '<path d="M4 12l5 5L20 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5M3 17l9 5 9-5"/>',
    grid: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    type: '<path d="M4 7V4h16v3M12 4v16M8 20h8"/>',
    branch: '<circle cx="6" cy="4" r="2"/><circle cx="6" cy="20" r="2"/><circle cx="18" cy="8" r="2"/><path d="M6 6v12M6 10h6a4 4 0 0 1 4 4v2"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    coins: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v4c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 10v4c0 1.7 3.1 3 7 3s7-1.3 7-3v-4"/>',
    spark: '<path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4Z"/>',
    external: '<path d="M14 4h6v6M20 4 10 14"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.info;
    return `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function hydrateIcons(root) {
    $$("[data-icon]", root || document).forEach((node) => {
      node.innerHTML = icon(node.getAttribute("data-icon"));
    });
  }

  /* ----------------------------------------------------------
     Stan i motyw
     ---------------------------------------------------------- */

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
      return {
        read: raw && typeof raw.read === "object" && raw.read ? raw.read : {},
        recent: Array.isArray(raw && raw.recent) ? raw.recent : []
      };
    } catch (error) {
      return { read: {}, recent: [] };
    }
  }

  const state = loadState();

  function saveState() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
    } catch (error) {
      /* pamięć może być zablokowana — platforma działa dalej */
    }
  }

  const chapterKey = (track, chapter) => `${track.id}/${chapter.id}`;
  const isRead = (track, chapter) => Boolean(state.read[chapterKey(track, chapter)]);

  function readCount() {
    return CHAPTERS.filter((item) => isRead(item.track, item.chapter)).length;
  }

  function minutesRead() {
    return CHAPTERS.filter((item) => isRead(item.track, item.chapter)).reduce(
      (sum, item) => sum + item.chapter.minutes,
      0
    );
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function syncThemeButtons() {
    $$("[data-theme-toggle]").forEach((button) => {
      button.innerHTML = icon(currentTheme() === "dark" ? "sun" : "moon");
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
    syncThemeButtons();
  }

  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = A.tr(message);
    el.classList.add("is-visible");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("is-visible"), 2200);
  }

  function copyText(text) {
    const done = () => toast("Skopiowano do schowka");
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
      return;
    }
    fallback();

    function fallback() {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        done();
      } catch (error) {
        toast("Nie udało się skopiować");
      }
      document.body.removeChild(area);
    }
  }

  /* ----------------------------------------------------------
     Router
     ---------------------------------------------------------- */

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, "");
    const chunks = raw.split("?");
    const segs = chunks[0]
      .split("/")
      .filter(Boolean)
      .map((part) => {
        try {
          return decodeURIComponent(part);
        } catch (error) {
          return part;
        }
      });
    return { segs, query: new URLSearchParams(chunks[1] || "") };
  }

  function page(nav, crumb, title, html) {
    return { nav, crumb, title, html };
  }

  function setBreadcrumb(items) {
    const el = $("#breadcrumb");
    if (!el) return;
    el.innerHTML = items
      .map((item, index) => {
        const last = index === items.length - 1;
        if (last) return `<span class="current">${esc(A.tr(item[0]))}</span>`;
        return `<a href="${item[1]}">${esc(A.tr(item[0]))}</a><span class="sep">/</span>`;
      })
      .join("");
  }

  function setActiveNav(nav) {
    $$(".side-link").forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("data-nav") === nav);
    });
  }

  function updateChrome() {
    const count = readCount();
    const percent = CHAPTERS.length ? Math.round((count / CHAPTERS.length) * 100) : 0;
    const ring = $("#side-ring");
    if (ring) ring.style.setProperty("--p", percent);
    const ringNum = $("#side-ring-num");
    if (ringNum) ringNum.textContent = `${percent}%`;
    const text = $("#side-progress-text");
    if (text) text.textContent = A.tr(`${count} z ${CHAPTERS.length} rozdziałów`);
    $$("[data-count-chapters]").forEach((el) => (el.textContent = CHAPTERS.length));
    $$("[data-count-functions]").forEach((el) => (el.textContent = FUNCS.length));
  }

  function pushRecent(type, id, title, sub) {
    const last = state.recent[0];
    if (last && last.type === type && last.id === id) return;
    state.recent = [
      { type, id, title, sub, ts: Date.now() },
      ...state.recent.filter((item) => !(item.type === type && item.id === id))
    ].slice(0, 8);
    saveState();
  }

  function recentHref(item) {
    if (item.type === "chapter") {
      const parts = String(item.id).split("/");
      return `#/rozdzial/${parts[0]}/${parts[1]}`;
    }
    return `#/funkcja/${encodeURIComponent(item.id)}`;
  }

  function recentTitle(item) {
    if (item.type === "function") {
      const fn = byName.get(item.id);
      if (fn) return displayName(fn);
    }
    if (item.type === "chapter") {
      const parts = String(item.id).split("/");
      const track = trackById.get(parts[0]);
      const chapter = track && track.chapters.find((entry) => entry.id === parts[1]);
      if (chapter) return chapter.title;
    }
    return item.title;
  }

  function recentSub(item) {
    if (item.type === "chapter") {
      const parts = String(item.id).split("/");
      const track = trackById.get(parts[0]);
      if (track) return track.title;
    }
    if (item.type === "function") {
      const fn = byName.get(item.id);
      const cat = fn && catById.get(fn.cat);
      if (cat) return cat.label;
    }
    return item.sub;
  }

  function notFound() {
    return page(
      "start",
      [["Start", "#/start"], ["Nie znaleziono"]],
      "Nie znaleziono",
      `<div class="panel" style="max-width:560px">
        <div class="panel-head"><h2>Ta strona nie istnieje</h2><span>404</span></div>
        <p class="block-p">Adres mógł się zmienić albo został wpisany z literówką. Wróć do początku platformy i wybierz ścieżkę lub funkcję z biblioteki.</p>
        <div class="home-hero-actions"><a class="btn btn--primary btn--sm" href="#/start">Wróć na start ${icon("arrowRight")}</a><a class="btn btn--ghost btn--sm" href="#/funkcje">Przeglądaj funkcje</a></div>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Start
     ---------------------------------------------------------- */

  function viewHome() {
    const count = readCount();
    const percent = CHAPTERS.length ? Math.round((count / CHAPTERS.length) * 100) : 0;
    const next = CHAPTERS.find((item) => !isRead(item.track, item.chapter)) || CHAPTERS[0];
    const recent = state.recent.slice(0, 5);
    const recipes = (A.recipes || []).length;

    const tiles = [
      ["#/sciezki", "route", "Ścieżki", `${TRACKS.length} ścieżek teorii, ${CHAPTERS.length} rozdziałów`],
      ["#/funkcje", "sigma", "Funkcje", `${FUNCS.length} kart z przykładami`],
      ["#/przepisy", "book", "Przepisy", `${recipes} gotowych rozwiązań`],
      ["#/wykresy", "chart", "Wykresy", "Typy, anatomia i zasady doboru"],
      ["#/statystyka", "activity", "Statystyka", "Miary, rozkłady, regresja"],
      ["#/aplikacje", "layout", "Aplikacje", "Interfejs, walidacja, ochrona"],
      ["#/sciagi", "keyboard", "Ściągi", "Skróty, błędy, kody dat"],
      [
        `#/rozdzial/${next.track.id}/${next.chapter.id}`,
        "spark",
        count ? "Kontynuuj naukę" : "Zacznij tutaj",
        count ? `Następny: ${next.chapter.title}` : "Pierwszy rozdział czeka"
      ]
    ];

    const tileHtml = tiles
      .map(
        (tile) => `<a class="home-tile" href="${tile[0]}">
          <span class="glyph">${icon(tile[1])}</span>
          <b>${esc(tile[2])}</b>
          <span>${esc(tile[3])}</span>
        </a>`
      )
      .join("");

    const recentHtml = recent.length
      ? recent
          .map((item) => {
            const done = item.type === "chapter" && state.read[item.id];
            return `<a class="recent-item${done ? " is-done" : ""}" href="${recentHref(item)}">
              <span class="dot"></span>
              <div class="recent-txt"><b>${esc(recentTitle(item))}</b><span>${esc(recentSub(item))}</span></div>
              <span class="arrow">${icon("chevronRight")}</span>
            </a>`;
          })
          .join("")
      : `<div class="empty-state">Tu pojawią się rozdziały i funkcje, które otworzysz. Zacznij od pierwszej ścieżki.</div>`;

    const trackProgress = TRACKS.map((track) => {
      const done = track.chapters.filter((chapter) => isRead(track, chapter)).length;
      const pct = Math.round((done / track.chapters.length) * 100);
      return `<a class="recent-item" href="#/sciezka/${track.id}">
        <span class="dot${done ? " is-done" : ""}"></span>
        <div class="recent-txt"><b>${esc(track.title)}</b><span>${done} z ${track.chapters.length} rozdziałów</span></div>
        <span class="count">${pct}%</span>
      </a>`;
    }).join("");

    return page(
      "start",
      [["Start"]],
      "Start",
      `<section class="home-hero">
        <div>
          <span class="eyebrow">Czysta teoria · bez testów</span>
          <h1>${count ? "Wracasz do <em>arkusza</em>." : "Zacznijmy od <em>pierwszej formuły</em>."}</h1>
          <p>${count ? `Masz za sobą ${count} ${plural(count, "rozdział", "rozdziały", "rozdziałów")}. Wracaj tam, gdzie skończyłeś — albo wybierz temat, który teraz najbardziej Ci potrzebny.` : "Cała wiedza jest w jednym miejscu: krótkie rozdziały, karty funkcji z przykładami i przepisy na konkretne zadania. Bez testów, bez egzaminów, bez sztucznej presji."}</p>
          <div class="home-hero-actions">
            <a class="btn btn--primary btn--sm" href="#/rozdzial/${next.track.id}/${next.chapter.id}">${count ? "Kontynuuj naukę" : "Zacznij od początku"} ${icon("arrowRight")}</a>
            <a class="btn btn--ghost btn--sm" href="#/funkcje">Przeglądaj funkcje</a>
          </div>
        </div>
        <div class="hero-mini">
          <div class="hero-mini-row"><span>Twój postęp</span><b>${percent}%</b><i></i></div>
          <div class="hero-mini-row"><span>Przeczytane rozdziały</span><b>${count}/${CHAPTERS.length}</b><i></i></div>
          <div class="hero-mini-row"><span>Kolejny krok</span><b>${esc(next.chapter.title)}</b><i></i></div>
        </div>
      </section>

      <div class="section-block">
        <div class="section-title">
          <h2>Baza wiedzy</h2>
          <a href="#/sciezki">Wszystkie ścieżki ${icon("arrowRight")}</a>
        </div>
        <div class="home-grid">${tileHtml}</div>
      </div>

      <div class="home-split">
        <section class="panel">
          <div class="panel-head"><h2>Ostatnio otwarte</h2><span>zapis lokalny</span></div>
          <div class="recent-list">${recentHtml}</div>
        </section>
        <section class="panel">
          <div class="panel-head"><h2>Postęp w ścieżkach</h2><span>${percent}%</span></div>
          <div class="stat-row">
            <div class="stat-cell"><strong>${count}</strong><span>rozdziały</span></div>
            <div class="stat-cell"><strong>${minutesRead()}</strong><span>minut teorii</span></div>
            <div class="stat-cell"><strong>${TRACKS.length}</strong><span>ścieżek</span></div>
          </div>
          <div class="recent-list" style="margin-top:14px">${trackProgress}</div>
        </section>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Ścieżki
     ---------------------------------------------------------- */

  function trackStyle(track) {
    return `style="--track: var(--${track.accent})"`;
  }

  function viewTracks() {
    const cards = TRACKS.map((track) => {
      const done = track.chapters.filter((chapter) => isRead(track, chapter)).length;
      const pct = Math.round((done / track.chapters.length) * 100);
      const chapters = track.chapters
        .map(
          (chapter) =>
            `<a class="track-chap${isRead(track, chapter) ? " is-read" : ""}" href="#/rozdzial/${track.id}/${chapter.id}">
              <span class="tick">${icon("check")}</span>
              <span>${esc(chapter.title)}</span>
              <span class="min">${chapter.minutes} min</span>
            </a>`
        )
        .join("");
      return `<article class="track-card" ${trackStyle(track)}>
        <div class="track-card-top">
          <span class="num">Ścieżka ${track.num}</span>
          <span class="level">${esc(track.level)}</span>
        </div>
        <h2>${esc(track.title)}</h2>
        <p>${esc(track.summary)}</p>
        <div class="track-progress"><div class="bar"><i style="width:${pct}%"></i></div><span>${done}/${track.chapters.length}</span></div>
        <div class="track-chap-list">${chapters}</div>
        <a class="enter" href="#/sciezka/${track.id}">Otwórz ścieżkę ${icon("arrowRight")}</a>
      </article>`;
    }).join("");

    return page(
      "sciezki",
      [["Start", "#/start"], ["Ścieżki"]],
      "Ścieżki",
      `<header class="page-head">
        <div>
          <span class="eyebrow">Program</span>
          <h1>Siedem ścieżek. <em>Zero testów.</em></h1>
          <p class="deck">Uporządkowana teoria od anatomii arkusza po projektowanie aplikacji. Każdy rozdział kończy się pięcioma rzeczami, które warto zapamiętać — bez quizu i bez oceny.</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${TRACKS.length}</b> ścieżek</span>
          <span class="meta-pill"><b>${CHAPTERS.length}</b> rozdziałów</span>
          <span class="meta-pill"><b>${TOTAL_MIN}</b> min</span>
        </div>
      </header>
      <div class="track-cards">${cards}</div>`
    );
  }

  function viewTrack(trackId) {
    const track = trackById.get(trackId);
    if (!track) return notFound();
    const done = track.chapters.filter((chapter) => isRead(track, chapter)).length;
    const first = track.chapters.find((chapter) => !isRead(track, chapter)) || track.chapters[0];
    const rows = track.chapters
      .map((chapter, index) => {
        const read = isRead(track, chapter);
        return `<a class="chapter-row${read ? " is-read" : ""}" href="#/rozdzial/${track.id}/${chapter.id}">
          <span class="n">${pad(index + 1)}</span>
          <div class="body">
            <h3>${esc(chapter.title)}</h3>
            <p>${esc(chapter.lead)}</p>
          </div>
          <span class="meta">${chapter.minutes} min</span>
          <span class="tick">${icon("check")}</span>
        </a>`;
      })
      .join("");

    return page(
      "sciezki",
      [["Start", "#/start"], ["Ścieżki", "#/sciezki"], [track.title]],
      track.title,
      `<a class="back-link" href="#/sciezki">${icon("arrowLeft")} Wszystkie ścieżki</a>
      <header class="page-head" ${trackStyle(track)}>
        <div>
          <span class="eyebrow">Ścieżka ${track.num} · ${esc(track.level)}</span>
          <h1>${esc(track.title)}</h1>
          <p class="deck">${esc(track.summary)}</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${track.chapters.length}</b> rozdziały</span>
          <span class="meta-pill"><b>${track.minutes}</b> min</span>
          <span class="meta-pill"><b>${done}/${track.chapters.length}</b> przeczytane</span>
          <a class="btn btn--primary btn--sm" href="#/rozdzial/${track.id}/${first.id}">${done ? "Kontynuuj" : "Zacznij"} ${icon("arrowRight")}</a>
        </div>
      </header>
      <div class="chapter-rows" ${trackStyle(track)}>${rows}</div>`
    );
  }

  /* ----------------------------------------------------------
     Czytelnia rozdziału
     ---------------------------------------------------------- */

  function renderBlocks(blocks) {
    return (blocks || [])
      .map((block) => {
        switch (block.t) {
          case "p":
            return `<p class="block-p">${esc(block.text)}</p>`;
          case "h":
            return `<h2 class="block-h">${esc(block.text)}</h2>`;
          case "list":
            return `<ul class="block-list">${block.items
              .map((item) => `<li>${esc(item)}</li>`)
              .join("")}</ul>`;
          case "steps":
            return `<ol class="block-steps">${block.items
              .map((item) => `<li>${esc(item)}</li>`)
              .join("")}</ol>`;
          case "tip":
          case "warn":
          case "info": {
            const labels = { tip: "Dobra praktyka", warn: "Uwaga", info: "Kontekst" };
            return `<aside class="callout callout--${block.t}">
              <h4>${esc(block.title || labels[block.t])}</h4>
              <p>${esc(block.text)}</p>
            </aside>`;
          }
          case "formula":
            return `<div class="formula-block"><code>${esc(block.code)}</code>${
              block.caption ? `<p>${esc(block.caption)}</p>` : ""
            }</div>`;
          case "table":
            return `<table class="data-table">
              <thead><tr>${block.head
                .map((cell) => `<th>${esc(cell)}</th>`)
                .join("")}</tr></thead>
              <tbody>${block.rows
                .map(
                  (row) =>
                    `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`
                )
                .join("")}</tbody>
            </table>`;
          case "compare":
            return `<div class="compare-block">
              <div class="compare-side is-bad"><h4>${esc(block.left.title)}</h4><ul>${block.left.items
                .map((item) => `<li>${esc(item)}</li>`)
                .join("")}</ul></div>
              <div class="compare-side is-good"><h4>${esc(block.right.title)}</h4><ul>${block.right.items
                .map((item) => `<li>${esc(item)}</li>`)
                .join("")}</ul></div>
            </div>`;
          case "cards":
            return `<div class="block-cards">${block.items
              .map(
                (item) =>
                  `<div class="block-card"><b>${esc(item.title)}</b><span>${esc(item.desc)}</span></div>`
              )
              .join("")}</div>`;
          default:
            return "";
        }
      })
      .join("");
  }

  function viewChapter(trackId, chapterId) {
    const entry = CHAPTERS.find(
      (item) => item.track.id === trackId && item.chapter.id === chapterId
    );
    if (!entry) return notFound();

    const { track, chapter, index } = entry;
    const total = track.chapters.length;
    const done = isRead(track, chapter);
    const prev = index > 0 ? track.chapters[index - 1] : null;
    const next = index < total - 1 ? track.chapters[index + 1] : null;
    const readInTrack = track.chapters.filter((item) => isRead(track, item)).length;

    pushRecent("chapter", `${track.id}/${chapter.id}`, chapter.title, track.title);

    const toc = track.chapters
      .map(
        (item, i) =>
          `<a class="${item.id === chapter.id ? "is-active" : ""}${
            isRead(track, item) ? " is-read" : ""
          }" href="#/rozdzial/${track.id}/${item.id}"><i></i><span>${pad(i + 1)}. ${esc(
            item.title
          )}</span></a>`
      )
      .join("");

    return page(
      "sciezki",
      [["Start", "#/start"], ["Ścieżki", "#/sciezki"], [track.title, `#/sciezka/${track.id}`], [chapter.title]],
      chapter.title,
      `<div class="reader-layout" ${trackStyle(track)}>
        <article class="reader">
          <header class="reader-head">
            <div class="reader-kicker">
              <b>Ścieżka ${track.num}</b><span>·</span><span>${esc(track.title)}</span><span>·</span><span>Rozdział ${index + 1} z ${total}</span>
            </div>
            <h1>${esc(chapter.title)}</h1>
            <p class="reader-lead">${esc(chapter.lead)}</p>
            <div class="reader-meta">
              <span class="meta-pill">${icon("clock")} <b>${chapter.minutes} min</b></span>
              <span class="meta-pill"><b>${esc(track.level)}</b></span>
              <span class="meta-pill">Czysta teoria</span>
            </div>
          </header>
          <div class="reader-body">${renderBlocks(chapter.blocks)}</div>
          <section class="keys-box">
            <h3>${icon("spark")} Zapamiętaj z tego rozdziału</h3>
            <ul>${chapter.keys.map((key) => `<li>${esc(key)}</li>`).join("")}</ul>
          </section>
          <footer class="reader-foot">
            <button class="read-btn${done ? " is-done" : ""}" data-read="${track.id}/${chapter.id}" aria-pressed="${done}">
              ${icon("check")} ${done ? "Przeczytane" : "Oznacz jako przeczytane"}
            </button>
            <nav class="reader-nav" aria-label="Nawigacja rozdziałów">
              ${
                prev
                  ? `<a href="#/rozdzial/${track.id}/${prev.id}">${icon("arrowLeft")} ${esc(prev.title)}</a>`
                  : `<a href="#/sciezka/${track.id}">${icon("arrowLeft")} Ścieżka</a>`
              }
              ${
                next
                  ? `<a href="#/rozdzial/${track.id}/${next.id}">${esc(next.title)} ${icon("arrowRight")}</a>`
                  : `<a href="#/sciezki">Wszystkie ścieżki ${icon("arrowRight")}</a>`
              }
            </nav>
          </footer>
        </article>
        <aside class="reader-toc">
          <h4>W tej ścieżce</h4>
          ${toc}
          <div class="toc-progress">${readInTrack} z ${total} rozdziałów przeczytanych</div>
        </aside>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Biblioteka funkcji
     ---------------------------------------------------------- */

  const libState = { q: "", cat: "all", level: "all", sort: "default" };

  function levelLabel(level) {
    const entry = A.levels && A.levels[level];
    return entry ? entry.label : `Poziom ${level}`;
  }

  function levelDots(level) {
    return `<span class="fn-level">${[1, 2, 3]
      .map((step) => `<i class="${step <= level ? "on" : ""}"></i>`)
      .join("")}</span>`;
  }

  function categoryCount(catId) {
    return FUNCS.filter((f) => f.cat === catId).length;
  }

  function functionMatches(fn, query) {
    if (!query) return true;
    const cat = catById.get(fn.cat);
    const haystack = norm(
      [fn.name, fn.en, fn.tagline, fn.syntax, cat ? cat.label : "", ...(fn.tags || [])].join(" ")
    );
    return haystack.indexOf(query) !== -1;
  }

  function filteredFunctions() {
    const query = norm(libState.q.trim());
    let list = FUNCS.filter((fn) => {
      if (libState.cat !== "all" && fn.cat !== libState.cat) return false;
      if (libState.level !== "all" && String(fn.level) !== libState.level) return false;
      return functionMatches(fn, query);
    });

    const locale = isEN() ? "en" : "pl";
    if (libState.sort === "az") {
      list = list
        .slice()
        .sort((a, b) => displayName(a).localeCompare(displayName(b), locale));
    } else if (libState.sort === "level") {
      list = list
        .slice()
        .sort(
          (a, b) => a.level - b.level || displayName(a).localeCompare(displayName(b), locale)
        );
    }
    return list;
  }

  function fnCard(fn) {
    const cat = catById.get(fn.cat);
    return `<a class="fn-card cat-${fn.cat}" href="#/funkcja/${encodeURIComponent(fn.name)}">
      <div class="fn-top">
        <span class="fn-cat">${esc(cat ? cat.label : fn.cat)}</span>
        ${levelDots(fn.level)}
      </div>
      <h3>${esc(displayName(fn))}<small>${esc(altName(fn))}</small></h3>
      <p>${esc(fn.tagline)}</p>
      <span class="go">Otwórz kartę ${icon("arrowRight")}</span>
    </a>`;
  }

  function renderLibraryGrid() {
    const grid = $("#fn-grid");
    if (!grid) return;
    const list = filteredFunctions();
    grid.innerHTML = list.length
      ? list.map(fnCard).join("")
      : `<div class="empty-state" style="grid-column:1/-1">
          <p style="margin-bottom:10px">Brak funkcji dla podanych filtrów${libState.q ? ` i frazy „${esc(libState.q)}”` : ""}.</p>
          <button class="btn btn--ghost btn--sm" data-reset-lib type="button">Wyczyść filtry</button>
        </div>`;

    const countEl = $("#lib-count");
    if (countEl) {
      countEl.innerHTML =
        list.length === FUNCS.length
          ? `<b>${FUNCS.length}</b> funkcji w katalogu`
          : `<b>${list.length}</b> z ${FUNCS.length} funkcji`;
    }

    $$("#lib-cats [data-cat]").forEach((chip) => {
      chip.classList.toggle("is-active", chip.getAttribute("data-cat") === libState.cat);
    });

    A.translateDom(grid);
    if (countEl) A.translateDom(countEl);
  }

  function viewLibrary(segs) {
    const requested = segs[1];
    libState.cat = requested && catById.has(requested) ? requested : "all";

    const chips = [
      `<button class="chip${libState.cat === "all" ? " is-active" : ""}" data-cat="all" type="button">Wszystkie <span class="count">${FUNCS.length}</span></button>`
    ]
      .concat(
        CATS.map(
          (cat) =>
            `<button class="chip${libState.cat === cat.id ? " is-active" : ""}" data-cat="${cat.id}" type="button">${esc(cat.label)} <span class="count">${categoryCount(cat.id)}</span></button>`
        )
      )
      .join("");

    return page(
      "funkcje",
      [["Start", "#/start"], ["Funkcje"]],
      "Funkcje",
      `<header class="page-head">
        <div>
          <span class="eyebrow">Biblioteka</span>
          <h1>Każda funkcja ma <em>swoją kartę</em>.</h1>
          <p class="deck">${FUNCS.length} funkcji w polskich nazwach, z opisem działania, składnią, przykładami i listą pułapek. Szukaj po nazwie, zastosowaniu albo kategorii.</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${FUNCS.length}</b> kart</span>
          <span class="meta-pill"><b>${CATS.length}</b> kategorii</span>
          <span class="meta-pill">bez testów</span>
        </div>
      </header>
      <div class="lib-toolbar" id="lib-toolbar">
        <div class="lib-search">
          ${icon("search")}
          <input id="lib-q" type="search" value="${esc(libState.q)}" placeholder="Szukaj funkcji, np. X.WYSZUKAJ, suma, data…" autocomplete="off" spellcheck="false" aria-label="Szukaj funkcji">
          <span class="hint">filtr na żywo</span>
        </div>
        <div class="chip-row" id="lib-cats">${chips}</div>
      </div>
      <div class="lib-sub">
        <span id="lib-count"></span>
        <div class="sort">
          <label>Poziom
            <select id="lib-level" aria-label="Filtruj po poziomie">
              <option value="all"${libState.level === "all" ? " selected" : ""}>wszystkie</option>
              <option value="1"${libState.level === "1" ? " selected" : ""}>podstawy</option>
              <option value="2"${libState.level === "2" ? " selected" : ""}>średnio zaawansowane</option>
              <option value="3"${libState.level === "3" ? " selected" : ""}>zaawansowane</option>
            </select>
          </label>
          <label>Sortuj
            <select id="lib-sort" aria-label="Sortowanie funkcji">
              <option value="default"${libState.sort === "default" ? " selected" : ""}>katalog</option>
              <option value="az"${libState.sort === "az" ? " selected" : ""}>A–Z</option>
              <option value="level"${libState.sort === "level" ? " selected" : ""}>poziom</option>
            </select>
          </label>
        </div>
      </div>
      <div class="fn-grid" id="fn-grid"></div>`
    );
  }

  /* ----------------------------------------------------------
     Karta funkcji
     ---------------------------------------------------------- */

  function syntaxHTML(syntax) {
    const safe = esc(syntax);
    const index = safe.indexOf("(");
    if (index < 0) return `<code>${safe}</code>`;
    const head = `<span class="fname">${safe.slice(0, index)}</span>`;
    const rest = safe
      .slice(index)
      .replace(/\[([^\]]*)\]/g, '<span class="opt">[$1]</span>');
    return `<code>${head}${rest}</code>`;
  }

  function viewFunction(name) {
    if (!name) return notFound();
    const fn =
      byName.get(name) ||
      FUNCS.find((item) => item.name.toLowerCase() === String(name).toLowerCase());
    if (!fn) return notFound();

    const cat = catById.get(fn.cat);
    const index = FUNCS.indexOf(fn);
    const prev = index > 0 ? FUNCS[index - 1] : null;
    const next = index < FUNCS.length - 1 ? FUNCS[index + 1] : null;
    const related = (fn.related || []).filter((item) => byName.has(item));

    pushRecent("function", fn.name, fn.name, cat ? cat.label : "Funkcja");

    const about = (fn.about || [])
      .map((paragraph) => `<p>${esc(paragraph)}</p>`)
      .join("");

    const args = (fn.args || [])
      .map(
        (arg) =>
          `<tr><td>${esc(arg.n)}${arg.req ? '<span class="arg-req">wymagany</span>' : ""}</td><td>${esc(arg.d)}</td></tr>`
      )
      .join("");

    const examples = (fn.examples || [])
      .map(
        (example, i) => `<div class="example">
          <div class="example-head"><b>${esc(example.t)}</b><span>Przykład ${i + 1}</span></div>
          <code>${esc(example.f)}</code>
          <div class="result">${esc(example.r)}</div>
          ${example.n ? `<p>${esc(example.n)}</p>` : ""}
        </div>`
      )
      .join("");

    const tips = (fn.tips || []).length
      ? `<div class="note-box note-box--good">
          <h3>${icon("check")} Dobre praktyki</h3>
          <ul>${fn.tips.map((tip) => `<li>${esc(tip)}</li>`).join("")}</ul>
        </div>`
      : "";

    const watch = (fn.watch || []).length
      ? `<div class="note-box note-box--warn">
          <h3>${icon("info")} Na co uważać</h3>
          <ul>${fn.watch.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        </div>`
      : "";

    const relatedHtml = related.length
      ? `<div class="related-row">${related
          .map((item) => {
            const sibling = byName.get(item);
            return `<a class="related-chip" href="#/funkcja/${encodeURIComponent(item)}">${esc(
              sibling ? displayName(sibling) : item
            )} ${icon("arrowRight")}</a>`;
          })
          .join("")}</div>`
      : "";

    return page(
      "funkcje",
      [["Start", "#/start"], ["Funkcje", "#/funkcje"], [displayName(fn)]],
      displayName(fn),
      `<div class="fn-detail">
        <a class="back-link" href="#/funkcje${cat ? "/" + cat.id : ""}">${icon("arrowLeft")} Wróć do biblioteki</a>
        <header class="fn-hero cat-${fn.cat}">
          <div class="fn-hero-top">
            <span class="fn-cat">${esc(cat ? cat.label : fn.cat)}</span>
            ${levelDots(fn.level)}
            <span class="meta-pill">Poziom ${fn.level} · ${esc(levelLabel(fn.level))}</span>
            <span class="meta-pill">${esc(fn.since)}</span>
          </div>
          <h1>${esc(displayName(fn))}<small>${esc(altName(fn))}</small></h1>
          <p class="tagline">${esc(fn.tagline)}</p>
          <div class="syntax-block">
            ${syntaxHTML(fn.syntax)}
            <button class="copy-btn" data-copy="${esc(fn.syntax)}" type="button">${icon("copy")} Kopiuj</button>
          </div>
          <div class="fn-hero-meta">
            <span class="meta-pill"><b>${esc(cat ? cat.label : fn.cat)}</b></span>
            <span class="meta-pill"><b>${fn.examples.length}</b> ${plural(fn.examples.length, "przykład", "przykłady", "przykładów")}</span>
            <span class="meta-pill">${esc(fn.since)}</span>
          </div>
        </header>

        <section class="detail-section">
          <h2>Jak działa</h2>
          <div class="prose">${about}</div>
        </section>

        <section class="detail-section">
          <h2>Argumenty</h2>
          <table class="args-table"><tbody>${args}</tbody></table>
          <div class="prose" style="margin-top:12px"><p>${esc(fn.returns)}</p></div>
        </section>

        <section class="detail-section">
          <h2>Przykłady (${fn.examples.length})</h2>
          <div class="example-list">${examples}</div>
        </section>

        ${
          tips || watch
            ? `<section class="detail-section">
                <h2>W praktyce</h2>
                <div class="two-col-notes">${tips}${watch}</div>
              </section>`
            : ""
        }

        ${
          related.length
            ? `<section class="detail-section">
                <h2>Zobacz też</h2>
                ${relatedHtml}
              </section>`
            : ""
        }

        <nav class="detail-nav" aria-label="Sąsiednie funkcje">
          ${
            prev
              ? `<a href="#/funkcja/${encodeURIComponent(prev.name)}">${icon("arrowLeft")}<span><span>Poprzednia</span><b>${esc(displayName(prev))}</b></span></a>`
              : "<span></span>"
          }
          ${
            next
              ? `<a href="#/funkcja/${encodeURIComponent(next.name)}"><span><span>Następna</span><b>${esc(displayName(next))}</b></span>${icon("arrowRight")}</a>`
              : "<span></span>"
          }
        </nav>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Przepisy
     ---------------------------------------------------------- */

  function viewRecipes() {
    const recipes = A.recipes || [];
    const cards = recipes
      .map(
        (recipe) => `<article class="recipe-card">
          <header><h2>${esc(recipe.title)}</h2><span class="kicker">${esc(recipe.kicker)}</span></header>
          <p class="problem">${esc(recipe.problem)}</p>
          <ol class="recipe-steps">${recipe.steps.map((step) => `<li>${esc(step)}</li>`).join("")}</ol>
          <div class="recipe-formula">${esc(recipe.formula)}</div>
          <p class="recipe-note">${esc(recipe.note)}</p>
          <div class="recipe-tags">${(recipe.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("")}</div>
        </article>`
      )
      .join("");

    return page(
      "przepisy",
      [["Start", "#/start"], ["Przepisy"]],
      "Przepisy",
      `<header class="page-head">
        <div>
          <span class="eyebrow">Gotowe rozwiązania</span>
          <h1>Przepis zamiast <em>godziny prób</em>.</h1>
          <p class="deck">Konkretne zadania, które pojawiają się w pracy z arkuszem: unikalna lista, wyszukiwanie po dwóch kryteriach, lista zależna, SLA, ranking i alert budżetu. Każdy przepis ma kroki, formułę i wyjaśnienie.</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${recipes.length}</b> przepisów</span>
          <span class="meta-pill">kopiuj i wklej</span>
        </div>
      </header>
      <div class="recipe-grid">${cards}</div>`
    );
  }

  /* ----------------------------------------------------------
     Wykresy
     ---------------------------------------------------------- */

  function viewCharts() {
    const charts = A.chartTypes || [];
    const gallery = charts
      .map(
        (chart) => `<article class="chart-tile">
          <div class="chart-tile-head"><h2>${esc(chart.name)}</h2><span>${esc(chart.family)}</span></div>
          <div class="preview">${A.svg ? A.svg(chart.id) : ""}</div>
          <p class="when"><b>Kiedy:</b> ${esc(chart.when)}</p>
          <div class="chart-avoid"><b>Unikaj:</b> ${esc(chart.avoid)}</div>
          <p>${chart.tips.map((tip) => esc(tip)).join(" · ")}</p>
        </article>`
      )
      .join("");

    const anatomy = [
      ["Tytuł to teza", "Nie „Wykres 1”, tylko wniosek, który ma zapamiętać odbiorca."],
      ["Etykiety bezpośrednie", "Wartość przy słupku zamiast legendy i szukania koloru."],
      ["Oś od zera", "Kolumny zawsze startują z 0 — inaczej różnice kłamią."],
      ["Jeden akcent", "Wyróżnij najważniejszą serię, resztę zostaw neutralną."],
      ["Bez siatki i 3D", "Usuń wszystko, co nie niesie informacji."]
    ];

    return page(
      "wykresy",
      [["Start", "#/start"], ["Wykresy"]],
      "Wykresy",
      `<header class="page-head">
        <div>
          <span class="eyebrow">Wizualizacja</span>
          <h1>Wykres jest <em>argumentem</em>, nie ozdobą.</h1>
          <p class="deck">Osiem typów wykresów z podpowiedzią, kiedy naprawdę działają, i anatomia formatowania, która usuwa wszystko, co zbędne. Najpierw pytanie, potem typ.</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${charts.length}</b> typów</span>
          <span class="meta-pill">zasady doboru</span>
        </div>
      </header>
      <div class="chart-gallery">${gallery}</div>

      <div class="section-block">
        <div class="section-title"><h2>Anatomia wykresu</h2><a href="#/rozdzial/wykresy/anatomia">Rozdział o formatowaniu ${icon("arrowRight")}</a></div>
        <div class="anatomy-grid">
          <div class="anatomy-chart">${A.svgAnatomy ? A.svgAnatomy() : ""}</div>
          <div class="anatomy-notes">
            ${anatomy
              .map(
                (note, i) =>
                  `<div class="anatomy-note"><i>${i + 1}</i><div><b>${esc(note[0])}</b><span>${esc(note[1])}</span></div></div>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="section-block">
        <div class="panel">
          <div class="panel-head"><h2>Zasady, które prawie zawsze działają</h2><span>checklist</span></div>
          <ul class="block-list">
            <li>Sortuj kategorie według wartości, jeśli kolejność nie ma znaczenia.</li>
            <li>Zaczynaj oś Y od zera przy kolumnach i słupkach — inaczej porównanie kłamie.</li>
            <li>Nie używaj wykresu kołowego, gdy kategorii jest więcej niż pięć.</li>
            <li>Na osi czasu trzymaj równe odstępy; nie mieszaj dni, tygodni i miesięcy.</li>
            <li>Podkreśl jedną serię kolorem, resztę zostaw neutralną.</li>
            <li>Nie dodawaj 3D, cieni i gradientów, jeśli nie niosą informacji.</li>
          </ul>
        </div>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Statystyka
     ---------------------------------------------------------- */

  function viewStats() {
    const ref = A.statsRef || { measures: [], normal: [], regression: [] };
    const measures = ref.measures
      .map(
        (measure) => `<article class="measure-card">
          <h3>${esc(measure.name)}</h3>
          <code>${esc(measure.formula)}</code>
          <p>${esc(measure.use)}</p>
          <div class="watch">${esc(measure.watch)}</div>
        </article>`
      )
      .join("");

    const normalRows = ref.normal
      .map(
        (row) =>
          `<tr>${row.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`
      )
      .join("");

    const regression = ref.regression
      .map(
        (item) =>
          `<div class="check-row"><span class="box"></span><span>${esc(item)}</span></div>`
      )
      .join("");

    return page(
      "statystyka",
      [["Start", "#/start"], ["Statystyka"]],
      "Statystyka",
      `<header class="page-head">
        <div>
          <span class="eyebrow">Dane bez magii</span>
          <h1>Najpierw opis. <em>Potem wnioski.</em></h1>
          <p class="deck">Miary, które naprawdę coś mówią, kształt rozkładu i regresja bez udawania pewności. Wszystko z formułami gotowymi do wklejenia i listą pułapek, które kosztują najwięcej.</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${ref.measures.length}</b> miar</span>
          <span class="meta-pill">rozkłady</span>
          <span class="meta-pill">regresja</span>
        </div>
      </header>

      <div class="section-title"><h2>Miary opisowe</h2><a href="#/rozdzial/statystyka/opisowa">Rozdział o statystyce opisowej ${icon("arrowRight")}</a></div>
      <div class="measure-grid">${measures}</div>

      <div class="section-block">
        <div class="section-title"><h2>Kształt rozkładu</h2><span class="mono" style="font-size:9px;color:var(--muted)">68–95–99,7</span></div>
        <div class="two-panel">
          <div class="visual-panel">
            <header><h3>Rozkład normalny</h3><span>±1σ · ±2σ · ±3σ</span></header>
            ${A.svgNormal ? A.svgNormal() : ""}
          </div>
          <div class="visual-panel">
            <header><h3>Kwartyle i outliery</h3><span>IQR</span></header>
            ${A.svgBox ? A.svgBox() : ""}
            <p class="block-p" style="font-size:11px;margin-top:8px">Mediana i kwartyle są odporne na skrajności. Pojedynczy outlier nie przesuwa ich tak mocno jak średniej.</p>
          </div>
        </div>
      </div>

      <div class="section-block">
        <div class="two-panel">
          <div class="panel">
            <div class="panel-head"><h2>Reguła 68–95–99,7</h2><span>rozkład normalny</span></div>
            <table class="data-table">
              <thead><tr><th>Zakres</th><th>Udział</th><th>Interpretacja</th></tr></thead>
              <tbody>${normalRows}</tbody>
            </table>
          </div>
          <div class="panel">
            <div class="panel-head"><h2>Regresja bez magii</h2><span>checklist</span></div>
            <div class="checklist">${regression}</div>
          </div>
        </div>
      </div>

      <div class="section-block">
        <div class="panel">
          <div class="panel-head"><h2>Zanim policzysz średnią</h2><span>3 pytania</span></div>
          <ul class="block-list">
            <li>Czy zero oznacza prawdziwy brak sprzedaży, czy brak danych? To dwie różne rzeczy.</li>
            <li>Czy w danych jest outlier, który sam przestawi średnią? Spójrz na medianę i histogram.</li>
            <li>Czy porównujesz zbiory o tej samej skali i tym samym okresie? Inaczej wynik nie ma sensu.</li>
          </ul>
          <div class="home-hero-actions" style="margin-top:16px">
            <a class="btn btn--primary btn--sm" href="#/rozdzial/statystyka/rozklady">Czytaj o rozkładach ${icon("arrowRight")}</a>
            <a class="btn btn--ghost btn--sm" href="#/funkcje/stat">Funkcje statystyczne</a>
          </div>
        </div>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Aplikacje
     ---------------------------------------------------------- */

  function viewApps() {
    const ref = A.appsRef || { principles: [], layout: [], checklist: [], layers: [] };

    const principles = ref.principles
      .map(
        (item) => `<article class="measure-card">
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.desc)}</p>
        </article>`
      )
      .join("");

    const layers = ref.layers
      .map(
        (layer, i) =>
          `<div class="layer"><span class="n">${pad(i + 1)}</span><div><b>${esc(layer.name)}</b><span>${esc(layer.desc)}</span></div></div>`
      )
      .join("");

    const layoutRows = ref.layout
      .map(
        (row) =>
          `<tr><td>${esc(row[0])}</td><td>${esc(row[1])}</td></tr>`
      )
      .join("");

    const checklist = ref.checklist
      .map(
        (item) =>
          `<div class="check-row"><span class="box"></span><span>${esc(item)}</span></div>`
      )
      .join("");

    return page(
      "aplikacje",
      [["Start", "#/start"], ["Aplikacje"]],
      "Aplikacje",
      `<header class="page-head">
        <div>
          <span class="eyebrow">Projektowanie narzędzi</span>
          <h1>Arkusz, którego ktoś <em>naprawdę użyje</em>.</h1>
          <p class="deck">Jak rozdzielić warstwy, zaprojektować formularz, wymusić poprawność danych i zabezpieczyć logikę. Aplikacja w Excelu to nie makra — to porządek, który widać.</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${ref.principles.length}</b> zasad</span>
          <span class="meta-pill">walidacja</span>
          <span class="meta-pill">ochrona</span>
        </div>
      </header>

      <div class="two-panel">
        <div class="panel">
          <div class="panel-head"><h2>Cztery warstwy</h2><span>od danych do raportu</span></div>
          <div class="layer-stack">${layers}</div>
        </div>
        <div class="dash-mock">
          <div class="dash-top"><span class="title">Sprzedaż · Q4</span><span class="date">14.12.2026</span></div>
          <div class="dash-kpis">
            <div class="dash-kpi"><small>Przychód</small><strong>1,24 mln</strong><em>+12,4%</em></div>
            <div class="dash-kpi"><small>Marża</small><strong>38,2%</strong><em class="down">−1,1 pkt</em></div>
            <div class="dash-kpi"><small>Cel</small><strong>93%</strong><em>+4,0%</em></div>
          </div>
          <div class="dash-chart">
            <header><span>Trend tygodniowy</span><span>12 tyg.</span></header>
            <svg viewBox="0 0 320 118" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 96 L29 88 L58 90 L87 76 L116 80 L145 66 L174 70 L203 54 L232 58 L261 40 L290 44 L320 26 L320 118 L0 118 Z" fill="var(--green)" opacity="0.1"/>
              <polyline points="0,96 29,88 58,90 87,76 116,80 145,66 174,70 203,54 232,58 261,40 290,44 320,26" fill="none" stroke="var(--green)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
              <circle cx="320" cy="26" r="3" fill="var(--accent-2)"/>
            </svg>
          </div>
          <div class="dash-bars">
            <div class="dash-bar"><span>Północ</span><div class="track"><div class="fill" style="width:88%"></div></div><span>88%</span></div>
            <div class="dash-bar"><span>Zachód</span><div class="track"><div class="fill" style="width:72%"></div></div><span>72%</span></div>
            <div class="dash-bar"><span>Południe</span><div class="track"><div class="fill alt" style="width:61%"></div></div><span>61%</span></div>
          </div>
        </div>
      </div>

      <div class="section-block">
        <div class="section-title"><h2>Zasady projektowania</h2><a href="#/rozdzial/aplikacje/interfejs">Rozdział o interfejsie ${icon("arrowRight")}</a></div>
        <div class="measure-grid">${principles}</div>
      </div>

      <div class="section-block">
        <div class="two-panel">
          <div class="panel">
            <div class="panel-head"><h2>Układ ekranu</h2><span>od góry do dołu</span></div>
            <table class="data-table">
              <thead><tr><th>Element</th><th>Zawartość</th></tr></thead>
              <tbody>${layoutRows}</tbody>
            </table>
          </div>
          <div class="panel">
            <div class="panel-head"><h2>Kontrola przed oddaniem</h2><span>${ref.checklist.length} punktów</span></div>
            <div class="checklist">${checklist}</div>
          </div>
        </div>
      </div>

      <div class="section-block">
        <div class="panel">
          <div class="panel-head"><h2>Najważniejsza decyzja</h2><span>warstwy</span></div>
          <p class="block-p">Użytkownik ma widzieć formularz i wynik, a nie tysiąc formuł w tle. Jeśli logika jest na tym samym arkuszu co przyciski, wcześniej czy później ktoś ją nadpisze. Rozdziel warstwy, zanim dodasz pierwszy wykres.</p>
          <div class="home-hero-actions" style="margin-top:16px">
            <a class="btn btn--primary btn--sm" href="#/rozdzial/aplikacje/formanty">Walidacja i formanty ${icon("arrowRight")}</a>
            <a class="btn btn--ghost btn--sm" href="#/rozdzial/aplikacje/ochrona">Ochrona i dystrybucja</a>
          </div>
        </div>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Ściągi
     ---------------------------------------------------------- */

  function viewCheats() {
    const cheats = A.cheats || { shortcuts: [], errors: [], operators: [], dateCodes: [] };

    const shortcuts = cheats.shortcuts
      .map(
        (group) => `<section class="cheat-card">
          <h2>${esc(group.group)}</h2>
          <div class="kbd-list">${group.items
            .map(
              (item) =>
                `<div class="kbd-row"><span>${esc(item.desc)}</span><kbd>${esc(item.keys)}</kbd></div>`
            )
            .join("")}</div>
        </section>`
      )
      .join("");

    const errors = cheats.errors
      .map(
        (error) =>
          `<tr><td>${esc(error.code)}</td><td>${esc(error.meaning)}</td><td>${esc(error.fix)}</td></tr>`
      )
      .join("");

    const operators = cheats.operators
      .map(
        (operator) =>
          `<tr><td>${esc(operator.op)}</td><td>${esc(operator.desc)}</td><td>${esc(operator.ex)}</td></tr>`
      )
      .join("");

    const dateCodes = cheats.dateCodes
      .map(
        (code) =>
          `<tr><td>${esc(code.code)}</td><td>${esc(code.desc)}</td><td>${esc(code.ex)}</td></tr>`
      )
      .join("");

    return page(
      "sciagi",
      [["Start", "#/start"], ["Ściągi"]],
      "Ściągi",
      `<header class="page-head">
        <div>
          <span class="eyebrow">Pod ręką</span>
          <h1>Ściągi, do których <em>wrócisz</em>.</h1>
          <p class="deck">Skróty klawiaturowe, kody błędów, operatory i kody formatowania dat. Wszystko w jednym miejscu, bez przewijania rozdziałów.</p>
        </div>
        <div class="page-meta">
          <span class="meta-pill"><b>${cheats.shortcuts.reduce((sum, group) => sum + group.items.length, 0)}</b> skrótów</span>
          <span class="meta-pill"><b>${cheats.errors.length}</b> błędów</span>
        </div>
      </header>

      <div class="cheat-grid">${shortcuts}</div>

      <div class="section-block">
        <section class="cheat-card">
          <h2>Kody błędów — co naprawdę znaczą</h2>
          <table class="cheat-table">
            <thead><tr><th>Kod</th><th>Znaczenie</th><th>Jak naprawić</th></tr></thead>
            <tbody>${errors}</tbody>
          </table>
        </section>
      </div>

      <div class="section-block">
        <div class="two-panel">
          <section class="cheat-card">
            <h2>Operatory</h2>
            <table class="cheat-table">
              <thead><tr><th>Operator</th><th>Znaczenie</th><th>Przykład</th></tr></thead>
              <tbody>${operators}</tbody>
            </table>
          </section>
          <section class="cheat-card">
            <h2>Kody formatowania dat</h2>
            <table class="cheat-table">
              <thead><tr><th>Kod</th><th>Znaczenie</th><th>Wynik</th></tr></thead>
              <tbody>${dateCodes}</tbody>
            </table>
          </section>
        </div>
      </div>`
    );
  }

  /* ----------------------------------------------------------
     Rozwiązywanie tras
     ---------------------------------------------------------- */

  function resolve(segs) {
    const root = segs[0] || "start";
    switch (root) {
      case "start":
        return viewHome();
      case "sciezki":
        return viewTracks();
      case "sciezka":
        return viewTrack(segs[1]);
      case "rozdzial":
        return viewChapter(segs[1], segs[2]);
      case "funkcje":
        return viewLibrary(segs);
      case "funkcja":
        return viewFunction(segs[1]);
      case "przepisy":
        return viewRecipes();
      case "wykresy":
        return viewCharts();
      case "statystyka":
        return viewStats();
      case "aplikacje":
        return viewApps();
      case "sciagi":
        return viewCheats();
      default:
        return notFound();
    }
  }

  /* ----------------------------------------------------------
     Wyszukiwarka (command palette)
     ---------------------------------------------------------- */

  const VIEWS = [
    { title: "Start", sub: "Przegląd i postęp", href: "#/start", icon: "home", terms: "start przegląd overview progress" },
    { title: "Ścieżki", sub: `${TRACKS.length} ścieżek teorii`, href: "#/sciezki", icon: "route", terms: "ścieżki teoria program tracks theory curriculum" },
    { title: "Funkcje", sub: `${FUNCS.length} kart funkcji`, href: "#/funkcje", icon: "sigma", terms: "funkcje biblioteka functions library" },
    { title: "Przepisy", sub: "Gotowe rozwiązania", href: "#/przepisy", icon: "book", terms: "przepisy rozwiązania recipes solutions" },
    { title: "Wykresy", sub: "Typy i anatomia", href: "#/wykresy", icon: "chart", terms: "wykresy wizualizacja charts visualization" },
    { title: "Statystyka", sub: "Miary i rozkłady", href: "#/statystyka", icon: "activity", terms: "statystyka rozkłady regresja statistics distributions regression" },
    { title: "Aplikacje", sub: "Projektowanie narzędzi", href: "#/aplikacje", icon: "layout", terms: "aplikacje interfejs formularze apps interface forms" },
    { title: "Ściągi", sub: "Skróty i błędy", href: "#/sciagi", icon: "keyboard", terms: "ściągi skróty błędy cheats shortcuts errors" }
  ];

  let paletteOpen = false;
  let paletteResults = [];
  let paletteActive = 0;
  let paletteInput = null;
  let lastFocus = null;

  function collectPalette(query) {
    const nq = norm(String(query || "").trim());
    const funcs = (nq ? FUNCS.filter((fn) => functionMatches(fn, nq)) : FUNCS.slice(0, 5))
      .slice(0, 8)
      .map((fn) => {
        const cat = catById.get(fn.cat);
        return {
          kind: "Funkcja",
          title: displayName(fn),
          sub: `${cat ? cat.label : "Funkcja"} · ${fn.tagline}`,
          href: `#/funkcja/${encodeURIComponent(fn.name)}`,
          icon: cat ? cat.icon : "sigma"
        };
      });

    const chapters = (
      nq
        ? CHAPTERS.filter((item) =>
            norm(
              [item.chapter.title, item.chapter.lead, item.track.title].join(" ")
            ).indexOf(nq) !== -1
          )
        : CHAPTERS.slice(0, 3)
    )
      .slice(0, 6)
      .map((item) => ({
        kind: "Rozdział",
        title: item.chapter.title,
        sub: `${item.track.title} · ${item.chapter.minutes} min`,
        href: `#/rozdzial/${item.track.id}/${item.chapter.id}`,
        icon: "book"
      }));

    const views = (
      nq
        ? VIEWS.filter((view) => norm(`${view.title} ${view.sub} ${view.terms}`).indexOf(nq) !== -1)
        : VIEWS
    )
      .slice(0, 5)
      .map((view) => ({
        kind: "Widok",
        title: view.title,
        sub: view.sub,
        href: view.href,
        icon: view.icon
      }));

    return funcs.concat(chapters, views).slice(0, 18);
  }

  function highlightPalette() {
    $$("#palette-results .search-result").forEach((node, index) => {
      node.classList.toggle("is-active", index === paletteActive);
    });
    const active = $("#palette-results .search-result.is-active");
    if (active) active.scrollIntoView({ block: "nearest" });
  }

  function renderPalette(query) {
    const box = $("#palette-results");
    if (!box) return;
    paletteResults = collectPalette(query);
    paletteActive = 0;

    if (!paletteResults.length) {
      box.innerHTML = `<div class="search-empty">Nic nie znaleziono. Spróbuj krótszej frazy albo nazwy funkcji.</div>`;
      A.translateDom(box);
      return;
    }

    let html = "";
    let lastKind = "";
    paletteResults.forEach((result, index) => {
      if (result.kind !== lastKind) {
        html += `<div class="search-group-label">${esc(result.kind)}</div>`;
        lastKind = result.kind;
      }
      html += `<a class="search-result" href="${result.href}" data-idx="${index}">
        <span class="glyph">${icon(result.icon)}</span>
        <span class="txt"><b>${esc(result.title)}</b><span>${esc(result.sub)}</span></span>
        <span class="kind">${esc(result.kind)}</span>
      </a>`;
    });
    box.innerHTML = html;
    A.translateDom(box);
    highlightPalette();
  }

  function buildPalette() {
    if ($("#search-overlay")) return;
    const overlay = document.createElement("div");
    overlay.className = "search-overlay";
    overlay.id = "search-overlay";
    overlay.innerHTML = `<div class="search-panel" role="dialog" aria-modal="true" aria-label="Wyszukiwarka platformy">
      <div class="search-input-wrap">
        ${icon("search")}
        <input id="palette-input" type="search" placeholder="Szukaj funkcji, rozdziału lub widoku…" autocomplete="off" spellcheck="false" aria-label="Szukaj w platformie">
        <span class="search-esc">ESC</span>
      </div>
      <div class="search-results" id="palette-results"></div>
      <div class="search-foot"><span>↑ ↓ nawigacja</span><span>Enter otwiera · Esc zamyka</span></div>
    </div>`;
    document.body.appendChild(overlay);
    A.translateDom(overlay);

    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closePalette();
    });

    paletteInput = $("#palette-input");
    paletteInput.addEventListener("input", () => renderPalette(paletteInput.value));

    $("#palette-results").addEventListener("click", (event) => {
      if (event.target.closest(".search-result")) closePalette();
    });
  }

  function openPalette() {
    if (paletteOpen) return;
    buildPalette();
    lastFocus = document.activeElement;
    paletteOpen = true;
    $("#search-overlay").classList.add("is-open");
    document.body.classList.add("no-scroll");
    paletteInput.value = "";
    renderPalette("");
    paletteInput.focus();
  }

  function closePalette() {
    if (!paletteOpen) return;
    paletteOpen = false;
    const overlay = $("#search-overlay");
    if (overlay) overlay.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function movePalette(delta) {
    if (!paletteResults.length) return;
    paletteActive = (paletteActive + delta + paletteResults.length) % paletteResults.length;
    highlightPalette();
  }

  /* ----------------------------------------------------------
     Zdarzenia i montowanie widoków
     ---------------------------------------------------------- */

  function openSidebar() {
    const sidebar = $("#sidebar");
    if (sidebar) sidebar.classList.add("is-open");
    const backdrop = $("[data-backdrop]");
    if (backdrop) backdrop.classList.add("is-open");
    document.body.classList.add("no-scroll");
  }

  function closeSidebar() {
    const sidebar = $("#sidebar");
    if (sidebar) sidebar.classList.remove("is-open");
    const backdrop = $("[data-backdrop]");
    if (backdrop) backdrop.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
  }

  function afterRender(segs) {
    const root = segs[0] || "start";
    if (root !== "funkcje") return;

    renderLibraryGrid();

    const search = $("#lib-q");
    if (search) {
      search.addEventListener("input", (event) => {
        libState.q = event.target.value;
        renderLibraryGrid();
      });
    }

    const level = $("#lib-level");
    if (level) {
      level.addEventListener("change", (event) => {
        libState.level = event.target.value;
        renderLibraryGrid();
      });
    }

    const sort = $("#lib-sort");
    if (sort) {
      sort.addEventListener("change", (event) => {
        libState.sort = event.target.value;
        renderLibraryGrid();
      });
    }

    $$("#lib-cats [data-cat]").forEach((chip) => {
      chip.addEventListener("click", () => {
        libState.cat = chip.getAttribute("data-cat");
        const suffix = libState.cat === "all" ? "" : `/${libState.cat}`;
        history.replaceState(null, "", `#/funkcje${suffix}`);
        renderLibraryGrid();
      });
    });
  }

  function route() {
    const { segs } = parseHash();
    const result = resolve(segs);
    const view = $("#view");
    if (!view) return;
    view.innerHTML = result.html;
    document.title = `${A.tr(result.title)} — ARKUSZ`;
    setBreadcrumb(result.crumb);
    setActiveNav(result.nav);
    window.scrollTo(0, 0);
    updateChrome();
    afterRender(segs);
    A.translateDom(document.body);
  }

  function onHashChange() {
    if (location.hash && !location.hash.startsWith("#/")) return;
    route();
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const target = event.target;

      const theme = target.closest("[data-theme-toggle]");
      if (theme) {
        toggleTheme();
        return;
      }

      const openSearch = target.closest("[data-open-search]");
      if (openSearch) {
        openPalette();
        return;
      }

      const burger = target.closest("[data-burger]");
      if (burger) {
        openSidebar();
        return;
      }

      if (target.closest("[data-backdrop]")) {
        closeSidebar();
        return;
      }

      const copy = target.closest("[data-copy]");
      if (copy) {
        copyText(copy.getAttribute("data-copy") || "");
        return;
      }

      const read = target.closest("[data-read]");
      if (read) {
        const key = read.getAttribute("data-read");
        const parts = String(key).split("/");
        const track = trackById.get(parts[0]);
        const chapter = track && track.chapters.find((item) => item.id === parts[1]);
        if (!track || !chapter) return;
        const now = !state.read[key];
        if (now) state.read[key] = Date.now();
        else delete state.read[key];
        saveState();
        read.classList.toggle("is-done", now);
        read.setAttribute("aria-pressed", String(now));
        read.innerHTML = `${icon("check")} ${A.tr(now ? "Przeczytane" : "Oznacz jako przeczytane")}`;
        const tocLink = $(`.reader-toc a[href="#/rozdzial/${track.id}/${chapter.id}"]`);
        if (tocLink) tocLink.classList.toggle("is-read", now);
        const progress = $(".reader-toc .toc-progress");
        if (progress) {
          const count = track.chapters.filter((item) => isRead(track, item)).length;
          progress.textContent = A.tr(`${count} z ${track.chapters.length} rozdziałów przeczytanych`);
        }
        updateChrome();
        toast(now ? "Rozdział oznaczony jako przeczytany" : "Usunięto oznaczenie");
        return;
      }

      const reset = target.closest("[data-reset-lib]");
      if (reset) {
        libState.q = "";
        libState.cat = "all";
        libState.level = "all";
        libState.sort = "default";
        const search = $("#lib-q");
        if (search) search.value = "";
        const level = $("#lib-level");
        if (level) level.value = "all";
        const sort = $("#lib-sort");
        if (sort) sort.value = "default";
        history.replaceState(null, "", "#/funkcje");
        renderLibraryGrid();
        return;
      }

      if (target.closest(".side-link")) closeSidebar();
    });

    document.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPalette();
        return;
      }
      if (!paletteOpen) {
        if (event.key === "Escape") closeSidebar();
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        closePalette();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        movePalette(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        movePalette(-1);
      } else if (event.key === "Enter") {
        const active = $("#palette-results .search-result.is-active");
        if (active) {
          event.preventDefault();
          closePalette();
          active.click();
        }
      }
    });
  }

  function init() {
    hydrateIcons();
    syncThemeButtons();
    updateChrome();
    bindEvents();
    buildPalette();

    if (!location.hash || !location.hash.startsWith("#/")) {
      history.replaceState(null, "", "#/start");
    }
    route();
    window.addEventListener("hashchange", onHashChange);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
