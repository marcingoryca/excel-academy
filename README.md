# ARKUSZ — akademia Excela

Statyczna platforma do nauki Excela w dwóch wersjach językowych: **polskiej** i **angielskiej**. **Wyłącznie teoria** — bez quizów, testów i egzaminów. Zamiast sprawdzianów są krótkie rozdziały, karty funkcji z przykładami, gotowe przepisy, atlas wykresów oraz materiały o statystyce i projektowaniu aplikacji w arkuszu.

Projekt nie wymaga budowania ani serwera. Otwórz `index.html` w przeglądarce.

---

## Co jest w środku

| Część | Zawartość |
| --- | --- |
| Strona główna (`index.html`) | Prezentacja programu, kategorie funkcji, przykładowa karta, podglądy wykresów, rozkład normalny, FAQ |
| Platforma (`platform.html`) | Router hash, biblioteka funkcji, czytelnia rozdziałów, przepisy, wykresy, statystyka, aplikacje, ściągi |
| Ścieżki teorii | **7 ścieżek**, **24 rozdziały**, łącznie **312 minut** czytania |
| Biblioteka funkcji | **85 kart** w **9 kategoriach**, każda z opisem, składnią, argumentami, przykładami, praktykami i pułapkami |
| Przepisy | **10 gotowych rozwiązań** z krokami i formułą |
| Wykresy | **8 typów** z zasadami doboru i anatomią formatowania |
| Statystyka | Miary opisowe, rozkład normalny, kwartyle, regresja |
| Aplikacje | Warstwy, interfejs, walidacja, formatowanie warunkowe, ochrona |
| Ściągi | Skróty klawiaturowe, kody błędów, operatory, kody dat |

### Ścieżki

1. **Fundamenty arkusza** — anatomia, adresowanie, formuły, błędy
2. **Dane i porządek** — tabele, czyszczenie, Power Query
3. **Formuły zaawansowane** — myślenie formułą, tablice dynamiczne, LET/LAMBDA, wydajność
4. **Wykresy i wizualizacja** — dobór wykresu, formatowanie, dashboard
5. **Statystyka w Excelu** — opis, rozkłady, korelacja i regresja, wnioskowanie
6. **Aplikacje w Excelu** — interfejs, formanty, walidacja, ochrona
7. **Warsztat i estetyka** — typografia, kolor, klawiatura

---

## Funkcje platformy

- **Nawigacja hash** — `#/start`, `#/sciezki`, `#/funkcje`, `#/funkcja/NAZWA`, `#/rozdzial/sciezka/rozdzial` itd.
- **Wyszukiwarka globalna** — `Ctrl+K` / `Cmd+K`; szuka funkcji, rozdziałów i widoków, obsługuje strzałki i Enter.
- **Biblioteka funkcji** — filtr tekstowy na żywo, kategorie, poziom, sortowanie A–Z / po poziomie, kopiowanie składni.
- **Postęp lokalny** — oznaczanie rozdziałów jako przeczytane, licznik procentowy, ostatnio otwarte karty i rozdziały (`localStorage`).
- **Tryb jasny i ciemny** — przełącznik w nagłówku, zapamiętywany lokalnie, domyślnie zgodny z ustawieniem systemu.
- **Dwie wersje językowe PL / EN** — przełącznik `PL | EN` w nagłówku strony głównej i platformy. Wybór jest zapamiętywany, a cała treść i interfejs przełączają się w całości.
- **Wykresy SVG** — generowane w `assets/js/charts.js`, kolory z zmiennych CSS, więc działają w obu motywach.
- **Responsywność** — sidebar na desktopie, szuflada z tłem na węższych ekranach; strona główna ma menu mobilne.
- **Dostępność** — skip link, etykiety ARIA, widoczne focusy, obsługa klawiatury w wyszukiwarce, `prefers-reduced-motion`.
- **Bez backendu** — brak kont, logowania, analityki i zewnętrznych API. Czcionki pochodzą z Google Fonts.

---

## Uruchomienie

```text
Otwórz C:\developer\www\excel-academy\index.html
```

lub uruchom dowolny serwer statyczny w katalogu projektu:

```powershell
cd C:\developer\www\excel-academy
python -m http.server 8080
**Polski** | [English](README.en.md)

# http://localhost:8080
```

Serwer nie jest wymagany, ale przy `file://` niektóre przeglądarki mogą ograniczać `localStorage` lub blokować część funkcji. W razie problemów z zapisem postępu użyj serwera lokalnego.

---

## Struktura projektu

```text
excel-academy/
├─ index.html                  # strona główna
├─ platform.html               # szkielet platformy (sidebar, topbar, #view)
├─ README.md
└─ assets/
   ├─ css/
   │  ├─ style.css             # tokeny, motywy, strona główna
   │  └─ platform.css          # layout platformy i wszystkie widoki
   └─ js/
      ├─ charts.js             # generatory SVG wykresów
      ├─ i18n.js               # warstwa PL/EN: dane, interfejs, przełącznik
      ├─ landing.js            # logika strony głównej
      ├─ app.js                # router, widoki, wyszukiwarka, postęp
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
         └─ en/                # angielskie odpowiedniki tych samych plików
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

Kolejność ładowania skryptów ma znaczenie: `functions-math.js` tworzy `window.ARKUSZ`, kategorie i poziomy; pozostałe pliki dopisują dane przez `concat`. Pliki z katalogu `en/` ładują się po polskich i zapisują dane do `ARKUSZ.en*`. Na końcu `i18n.js` tworzy migawkę wersji polskiej (`ARKUSZ.base`), wybiera aktywny język i tłumaczy statyczny interfejs. `reference.js` i `i18n.js` muszą być przed `charts.js` oraz `app.js`.

---

## Wersje językowe PL / EN

- Przełącznik `PL | EN` znajduje się w nagłówku strony głównej oraz w górnym pasku platformy (także w mobilnym menu).
- Wybrany język zapisuje się w `localStorage` pod kluczem `arkusz-lang` (`pl` albo `en`).
- Adres można wymusić parametrem `?lang=en` lub `?lang=pl` — ułatwia to udostępnianie linków i omija cache przeglądarki.
- Po zmianie języka strona ładuje się ponownie, żeby cała treść, tytuły dokumentów i wykresy były w jednej wersji.
- Dane polskie są źródłem prawdy (`ARKUSZ.functions`, `ARKUSZ.tracks`, …). Wersja angielska to osobne pliki w `data/en/`, które zapisują `ARKUSZ.enFunctions`, `ARKUSZ.enTracks`, `ARKUSZ.enRecipes`, `ARKUSZ.enChartTypes`, `ARKUSZ.enCheats`, `ARKUSZ.enStatsRef`, `ARKUSZ.enAppsRef`.
- W trybie EN tytułem karty jest angielska nazwa funkcji (`fn.en`), a mała etykieta pokazuje polską nazwę kanoniczną. Trasy (`#/funkcja/X.WYSZUKAJ`) i identyfikatory treści pozostają niezmienione w obu językach.
- Interfejs tłumaczy `i18n.js`: słownik `PL → EN` dla pełnych tekstów oraz wyrażenia regularne dla liczników i etykiet z liczbami (np. `8 typów` → `8 types`).

---

## Model danych

### Funkcja

```js
{
  name: "X.WYSZUKAJ",
  en: "XLOOKUP",
  cat: "lookup",              // math | stats | logic | text | lookup | date | finance | info | arrays
  level: 2,                   // 1 podstawy, 2 średnio zaawansowane, 3 zaawansowane
  since: "Excel 365 / 2021",
  tagline: "Jedno zdanie o tym, co robi funkcja.",
  about: ["Akapit 1", "Akapit 2"],
  syntax: "X.WYSZUKAJ(szukana_wartość; tabela_przeszukiwana; ...)",
  args: [{ n: "szukana_wartość", req: true, d: "Co szukasz." }],
  returns: "Co zwraca funkcja.",
  examples: [{ t: "Tytuł", f: "=X.WYSZUKAJ(...)", r: "wynik", n: "wyjaśnienie" }],
  tips: ["Dobra praktyka"],
  watch: ["Na co uważać"],
  related: ["INDEKS", "PODAJ.POZYCJĘ"],
  tags: ["wyszukiwanie", "tabele"]
}
```

### Rozdział

```js
{
  id: "anatomia",
  title: "Anatomia arkusza",
  minutes: 11,
  lead: "Krótki wstęp.",
  blocks: [
    { t: "p", text: "Akapit." },
    { t: "h", text: "Nagłówek." },
    { t: "list", items: ["Punkt"] },
    { t: "steps", items: ["Krok"] },
    { t: "tip", title: "Wskazówka", text: "Treść." },
    { t: "warn", title: "Uwaga", text: "Treść." },
    { t: "info", title: "Kontekst", text: "Treść." },
    { t: "formula", code: "=SUMA(A1:A10)", caption: "Opis" },
    { t: "table", head: ["Kolumna"], rows: [["Wartość"]] },
    { t: "compare", left: { title: "Źle", items: [] }, right: { title: "Dobrze", items: [] } },
    { t: "cards", items: [{ title: "Tytuł", desc: "Opis" }] }
  ],
  keys: ["Rzecz do zapamiętania", "..."]
}
```

### Ścieżka

```js
{
  id: "fundamenty",
  num: "01",
  title: "Fundamenty arkusza",
  subtitle: "Jak działa Excel, zanim zacznie liczyć",
  accent: "green",            // green | teal | amber | blue | violet | rust | olive
  level: "Od zera",
  minutes: 46,
  summary: "Opis ścieżki.",
  chapters: [ /* rozdziały */ ]
}
```

---

## Jak dodać treść

### Nowa funkcja

1. Otwórz plik kategorii, np. `assets/js/data/functions-math.js`.
2. Dodaj obiekt do tablicy przekazywanej do `ARKUSZ.functions`.
3. Uzupełnij wszystkie pola. `related` może zawierać wyłącznie nazwy funkcji istniejących w katalogu — aplikacja filtruje nieistniejące odnośniki.
4. Sprawdź licznik: `ARKUSZ.functions.length` oraz kategorię w `ARKUSZ.categories`.

### Nowy rozdział

1. Wybierz plik teorii i znajdź właściwą ścieżkę w `ARKUSZ.tracks`.
2. Dodaj rozdział do `chapters` z unikalnym `id` w obrębie ścieżki.
3. Zaktualizuj `minutes` ścieżki oraz liczbę rozdziałów w opisach, jeśli były tam wpisane ręcznie.
4. Użyj wyłącznie typów bloków obsługiwanych w `renderBlocks()` w `app.js`.

### Nowy przepis / wykres / ściąga

- Przepisy: `ARKUSZ.recipes` w `reference.js`.
- Wykresy: `ARKUSZ.chartTypes` oraz generator w `charts.js`.
- Ściągi: `ARKUSZ.cheats` w `reference.js`.

---

## Skróty i zachowania

| Skrót / akcja | Efekt |
| --- | --- |
| `Ctrl+K` / `Cmd+K` | Otwiera wyszukiwarkę globalną |
| `↑` / `↓` | Nawigacja po wynikach wyszukiwania |
| `Enter` | Otwiera zaznaczony wynik |
| `Esc` | Zamyka wyszukiwarkę lub menu mobilne |
| Klik na kategorię | Filtruje bibliotekę i zmienia adres na `#/funkcje/kategoria` |
| „Oznacz jako przeczytane” | Zapisuje postęp w `localStorage` |

Klucze pamięci lokalnej:

- `arkusz-theme` — `light` albo `dark`
- `arkusz-progress-v1` — `{ read: { "sciezka/rozdzial": timestamp }, recent: [...] }`

---

## Zasady projektowe

- **Czysta teoria** — żadnych testów, pytań zamkniętych ani ocen. Postęp oznacza przeczytane rozdziały.
- **Polskie nazwy funkcji** i średnik jako separator argumentów w wersji PL; angielskie nazwy i przecinek w wersji EN.
- **Przykłady są statyczne** — formuła, wynik i krótkie wyjaśnienie. Nie wymagają arkusza, żeby je zrozumieć.
- **Jeden akcent kolorystyczny** na widok; reszta neutralna.
- **Bez zewnętrznych zależności JS** — tylko czcionki z Google Fonts.
- **Bez build stepu** — edytujesz plik i odświeżasz stronę.

---

## Przeglądarki

Testowane w Chromium (OpenCode desktop). Wymagany JavaScript. Wykorzystywane są: CSS custom properties, `color-mix()` (z fallbackiem), `aspect-ratio`, `localStorage`, `URLSearchParams`, `navigator.clipboard` (z fallbackiem `execCommand`).

---

## Status

Wersja 1.1 — komplet treści w wersji polskiej i angielskiej. Interfejs nie zawiera testów ani mechanizmów oceny.
