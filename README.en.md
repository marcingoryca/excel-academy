[Polski](README.md) | **English**

# ARKUSZ — Excel academy

A static platform for learning Excel in two language versions: **Polish** and **English**. **Theory only** — no quizzes, tests or exams. Instead of tests there are short chapters, function cards with examples, ready-made recipes, a chart atlas, and materials on statistics and spreadsheet application design.

The project needs no build step or server. Open `index.html` in a browser.

---

## What's inside

| Part | Content |
| --- | --- |
| Landing (`index.html`) | Program presentation, function categories, sample card, chart previews, normal distribution, FAQ |
| Platform (`platform.html`) | Hash router, function library, chapter reader, recipes, charts, statistics, applications, cheat sheets |
| Theory paths | **7 paths**, **24 chapters**, **312 minutes** of reading in total |
| Function library | **85 cards** in **9 categories**, each with description, syntax, arguments, examples, best practices and pitfalls |
| Recipes | **10 ready-made solutions** with steps and formula |
| Charts | **8 types** with selection rules and formatting anatomy |
| Statistics | Descriptive measures, normal distribution, quartiles, regression |
| Applications | Layers, interface, validation, conditional formatting, protection |
| Cheat sheets | Keyboard shortcuts, error codes, operators, date codes |

### Paths

1. **Spreadsheet foundations** — anatomy, addressing, formulas, errors
2. **Data and order** — tables, cleaning, Power Query
3. **Advanced formulas** — formula thinking, dynamic arrays, LET/LAMBDA, performance
4. **Charts and visualisation** — chart selection, formatting, dashboard
5. **Statistics in Excel** — description, distributions, correlation and regression, inference
6. **Applications in Excel** — interface, controls, validation, protection
7. **Workshop and aesthetics** — typography, colour, keyboard

---

## Platform features

- **Hash navigation** — `#/start`, `#/sciezki`, `#/funkcje`, `#/funkcja/NAME`, `#/rozdzial/path/chapter`, etc.
- **Global search** — `Ctrl+K` / `Cmd+K`; searches functions, chapters and views, supports arrows and Enter.
- **Function library** — live text filter, categories, level, A–Z / by-level sorting, syntax copying.
- **Local progress** — marking chapters as read, percentage counter, recently opened cards and chapters (`localStorage`).
- **Light and dark mode** — header toggle, saved locally, follows system setting by default.
- **Two language versions PL / EN** — `PL | EN` switcher in the landing and platform header. The choice is remembered and the whole content and interface switch completely.
- **SVG charts** — generated in `assets/js/charts.js`, colours from CSS variables, so they work in both themes.
- **Responsiveness** — sidebar on desktop, drawer with backdrop on narrower screens; the landing has a mobile menu.
- **Accessibility** — skip link, ARIA labels, visible focus, keyboard support in search, `prefers-reduced-motion`.
- **No backend** — no accounts, login, analytics or external APIs. Fonts come from Google Fonts.

---

## Running

```text
Open C:\developer\www\excel-academy\index.html
```

or run any static server in the project directory:

```powershell
cd C:\developer\www\excel-academy
python -m http.server 8080
# http://localhost:8080
```

A server is not required, but on `file://` some browsers may restrict `localStorage` or block some features. If you have trouble saving progress, use a local server.

---

## Project structure

```text
excel-academy/
├─ index.html                  # landing page
├─ platform.html               # platform shell (sidebar, topbar, #view)
├─ README.md
├─ README.en.md
└─ assets/
   ├─ css/
   │  ├─ style.css             # tokens, themes, landing page
   │  └─ platform.css          # platform layout and all views
   └─ js/
      ├─ charts.js             # SVG chart generators
      ├─ i18n.js               # PL/EN layer: data, interface, switcher
      ├─ landing.js            # landing page logic
      ├─ app.js                # router, views, search, progress
      └─ data/
         ├─ functions-math.js
         ├─ functions-stats.js
         ├─ functions-logic-text.js
         ├─ functions-lookup-date.js
         ├─ functions-finance-info-array.js
         ├─ theory-foundations.js
         ├─ theory-craft.js
         ├─ theory-stats-apps.js
         ├─ reference.js
         └─ en/                # English counterparts of the same files
            ├─ functions-math.en.js
            ├─ functions-stats.en.js
            ├─ functions-logic-text.en.js
            ├─ functions-lookup-date.en.js
            ├─ functions-finance-info-array.en.js
            ├─ theory-foundations.en.js
            ├─ theory-craft.en.js
            ├─ theory-stats-apps.en.js
            └─ reference.en.js
```

Script loading order matters: `functions-math.js` creates `window.ARKUSZ`, categories and levels; the other files append data via `concat`. Files in `en/` load after the Polish ones and write to `ARKUSZ.en*`. Finally `i18n.js` snapshots the Polish version (`ARKUSZ.base`), selects the active language and translates the static interface. `reference.js` and `i18n.js` must come before `charts.js` and `app.js`.

---

## Language versions PL / EN

- The `PL | EN` switcher is in the landing header and in the platform top bar (also in the mobile menu).
- The selected language is saved in `localStorage` under `arkusz-lang` (`pl` or `en`).
- You can force it with the `?lang=en` or `?lang=pl` parameter — useful for sharing links and bypassing browser cache.
- After changing language the page reloads, so all content, document titles and charts are in one version.
- Polish data is the source of truth (`ARKUSZ.functions`, `ARKUSZ.tracks`, …). The English version consists of separate files in `data/en/` that write `ARKUSZ.enFunctions`, `ARKUSZ.enTracks`, `ARKUSZ.enRecipes`, `ARKUSZ.enChartTypes`, `ARKUSZ.enCheats`, `ARKUSZ.enStatsRef`, `ARKUSZ.enAppsRef`.
- In EN mode the tab title is the English function name (`fn.en`), and a small label shows the canonical Polish name. Routes (`#/funkcja/X.WYSZUKAJ`) and content identifiers stay unchanged in both languages.
- The interface is translated by `i18n.js`: a `PL → EN` dictionary for full texts and regular expressions for counters and labels with numbers (e.g. `8 typów` → `8 types`).

---

## Data model

### Function

```js
{
  name: "X.WYSZUKAJ",
  en: "XLOOKUP",
  cat: "lookup",              // math | stats | logic | text | lookup | date | finance | info | arrays
  level: 2,                   // 1 basics, 2 intermediate, 3 advanced
  since: "Excel 365 / 2021",
  tagline: "One sentence about what the function does.",
  about: ["Paragraph 1", "Paragraph 2"],
  syntax: "X.WYSZUKAJ(szukana_wartość; tabela_przeszukiwana; ...)",
  args: [{ n: "szukana_wartość", req: true, d: "What you are looking for." }],
  returns: "What the function returns.",
  examples: [{ t: "Title", f: "=X.WYSZUKAJ(...)", r: "result", n: "explanation" }],
  tips: ["Best practice"],
  watch: ["What to watch out for"],
  related: ["INDEKS", "PODAJ.POZYCJĘ"],
  tags: ["lookup", "tables"]
}
```

### Chapter

```js
{
  id: "anatomia",
  title: "Spreadsheet anatomy",
  minutes: 11,
  lead: "Short introduction.",
  blocks: [
    { t: "p", text: "Paragraph." },
    { t: "h", text: "Heading." },
    { t: "list", items: ["Point"] },
    { t: "steps", items: ["Step"] },
    { t: "tip", title: "Tip", text: "Content." },
    { t: "warn", title: "Warning", text: "Content." },
    { t: "info", title: "Context", text: "Content." },
    { t: "formula", code: "=SUMA(A1:A10)", caption: "Description" },
    { t: "table", head: ["Column"], rows: [["Value"]] },
    { t: "compare", left: { title: "Wrong", items: [] }, right: { title: "Right", items: [] } },
    { t: "cards", items: [{ title: "Title", desc: "Description" }] }
  ],
  keys: ["Something to remember", "..."]
}
```

### Path

```js
{
  id: "fundamenty",
  num: "01",
  title: "Spreadsheet foundations",
  subtitle: "How Excel works before it starts calculating",
  accent: "green",            // green | teal | amber | blue | violet | rust | olive
  level: "From scratch",
  minutes: 46,
  summary: "Path description.",
  chapters: [ /* chapters */ ]
}
```

---

## How to add content

### New function

1. Open a category file, e.g. `assets/js/data/functions-math.js`.
2. Add an object to the array passed to `ARKUSZ.functions`.
3. Fill in all fields. `related` may only contain names of functions that exist in the catalogue — the app filters out non-existent links.
4. Check the counter: `ARKUSZ.functions.length` and the category in `ARKUSZ.categories`.

### New chapter

1. Pick a theory file and find the right path in `ARKUSZ.tracks`.
2. Add the chapter to `chapters` with a unique `id` within the path.
3. Update the path's `minutes` and chapter counts in descriptions if they were hard-coded.
4. Use only block types supported in `renderBlocks()` in `app.js`.

### New recipe / chart / cheat sheet

- Recipes: `ARKUSZ.recipes` in `reference.js`.
- Charts: `ARKUSZ.chartTypes` and the generator in `charts.js`.
- Cheat sheets: `ARKUSZ.cheats` in `reference.js`.

---

## Shortcuts and behaviours

| Shortcut / action | Effect |
| --- | --- |
| `Ctrl+K` / `Cmd+K` | Opens global search |
| `↑` / `↓` | Navigate search results |
| `Enter` | Opens the selected result |
| `Esc` | Closes search or the mobile menu |
| Click a category | Filters the library and changes the URL to `#/funkcje/kategoria` |
| “Mark as read” | Saves progress in `localStorage` |

Local storage keys:

- `arkusz-theme` — `light` or `dark`
- `arkusz-progress-v1` — `{ read: { "path/chapter": timestamp }, recent: [...] }`

---

## Design principles

- **Pure theory** — no tests, closed questions or grades. Progress means chapters read.
- **Polish function names** and semicolon as argument separator in PL; English names and comma in EN.
- **Examples are static** — formula, result and a short explanation. No spreadsheet needed to understand them.
- **One accent colour** per view; the rest is neutral.
- **No external JS dependencies** — only Google Fonts.
- **No build step** — edit a file and refresh the page.

---

## Browsers

Tested in Chromium (OpenCode desktop). JavaScript required. Uses: CSS custom properties, `color-mix()` (with fallback), `aspect-ratio`, `localStorage`, `URLSearchParams`, `navigator.clipboard` (with `execCommand` fallback).

---

## Status

Version 1.1 — complete content in Polish and English. The interface contains no tests or grading mechanisms.
