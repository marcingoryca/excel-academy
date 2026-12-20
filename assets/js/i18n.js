/* ============================================================
   ARKUSZ — warstwa językowa PL/EN
   Przełącza całą platformę (dane + interfejs) między polskim
   a angielskim. Wybór jest zapamiętywany w localStorage.
   ============================================================ */
(function () {
  "use strict";

  var A = (window.ARKUSZ = window.ARKUSZ || {});
  var LANG_KEY = "arkusz-lang";

  var stored = "pl";
  try {
    stored = localStorage.getItem(LANG_KEY) === "en" ? "en" : "pl";
  } catch (error) {
    stored = "pl";
  }

  var fromQuery = null;
  try {
    fromQuery = new URLSearchParams(location.search).get("lang");
  } catch (error) {
    fromQuery = null;
  }
  var lang = fromQuery === "en" || fromQuery === "pl" ? fromQuery : stored;
  if (fromQuery === "en" || fromQuery === "pl") {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (error) {
      /* ignorujemy */
    }
  }
  A.lang = lang;
  A.isEN = lang === "en";

  /* ----------------------------------------------------------
     Słownik interfejsu: polski tekst -> angielski tekst
     ---------------------------------------------------------- */

  var DICT = {
    /* ---- Chrome / nawigacja ---- */
    "Przejdź do treści": "Skip to content",
    "akademia excela": "excel academy",
    "Szukaj…": "Search…",
    "Szukaj": "Search",
    "Nauka": "Learn",
    "Ścieżki": "Tracks",
    "Biblioteka": "Library",
    "Funkcje": "Functions",
    "Przepisy": "Recipes",
    "Wykresy": "Charts",
    "Tematy": "Topics",
    "Statystyka": "Statistics",
    "Aplikacje": "Apps",
    "Więcej": "More",
    "Ściągi": "Cheat sheets",
    "czysta teoria, bez testów": "pure theory, no tests",
    "Strona główna": "Home",
    "Otwórz menu": "Open menu",
    "Ścieżka nawigacji": "Breadcrumb",
    "Otwórz wyszukiwarkę": "Open search",
    "Zmień motyw": "Change theme",
    "Wróć na stronę główną": "Back to home",
    "Nawigacja platformy": "Platform navigation",
    "ARKUSZ wymaga JavaScriptu": "ARKUSZ requires JavaScript",
    "Platforma jest statyczna, ale nawigacja i wyszukiwarka potrzebują włączonego JavaScriptu w przeglądarce.":
      "The platform is static, but navigation and search need JavaScript enabled in your browser.",
    "Włącz jasny motyw": "Switch to light theme",
    "Włącz ciemny motyw": "Switch to dark theme",

    /* ---- Strona startowa platformy ---- */
    "Ścieżki teorii": "Theory tracks",
    "Kontynuuj naukę": "Continue learning",
    "Zacznij tutaj": "Start here",
    "Pierwszy rozdział czeka": "Your first chapter is waiting",
    "Tu pojawią się rozdziały i funkcje, które otworzysz. Zacznij od pierwszej ścieżki.":
      "Chapters and functions you open will appear here. Start with the first track.",
    "Czysta teoria · bez testów": "Pure theory · no tests",
    "Wracasz do ": "Welcome back to ",
    "Zacznijmy od ": "Let's start with ",
    "arkusza": "the sheet",
    "pierwszej formuły": "the first formula",
    "Cała wiedza jest w jednym miejscu: krótkie rozdziały, karty funkcji z przykładami i przepisy na konkretne zadania. Bez testów, bez egzaminów, bez sztucznej presji.":
      "All the knowledge in one place: short chapters, function cards with examples and recipes for real tasks. No tests, no exams, no artificial pressure.",
    "Zacznij od początku": "Start from the beginning",
    "Przeglądaj funkcje": "Browse functions",
    "Twój postęp": "Your progress",
    "Przeczytane rozdziały": "Chapters read",
    "Kolejny krok": "Next step",
    "Baza wiedzy": "Knowledge base",
    "Wszystkie ścieżki": "All tracks",
    "Ostatnio otwarte": "Recently opened",
    "zapis lokalny": "saved locally",
    "Postęp w ścieżkach": "Progress by track",
    "rozdziały": "chapters",
    "typów": "types",
    "przykłady": "examples",
    "przykład": "example",
    "przykładów": "examples",
    "skrótów": "shortcuts",
    "błędów": "errors",
    "miar": "measures",
    "zasad": "principles",
    "punktów": "items",
    "minut teorii": "minutes of theory",
    "ścieżek": "tracks",
    "Typy, anatomia i zasady doboru": "Types, anatomy and selection rules",
    "Miary, rozkłady, regresja": "Measures, distributions, regression",
    "Interfejs, walidacja, ochrona": "Interface, validation, protection",
    "Skróty, błędy, kody dat": "Shortcuts, errors, date codes",
    "Baza wiedzy ARKUSZ": "ARKUSZ knowledge base",

    /* ---- Ścieżki ---- */
    "Program": "Curriculum",
    "Siedem ścieżek. ": "Seven tracks. ",
    "Zero testów.": "Zero tests.",
    "Uporządkowana teoria od anatomii arkusza po projektowanie aplikacji. Każdy rozdział kończy się pięcioma rzeczami, które warto zapamiętać — bez quizu i bez oceny.":
      "Structured theory from worksheet anatomy to app design. Every chapter ends with five things worth remembering — no quiz, no grade.",
    "rozdziałów": "chapters",
    "Otwórz ścieżkę": "Open track",
    "min": "min",
    "Wszystkie ścieżki": "All tracks",
    "przeczytane": "read",
    "Kontynuuj": "Continue",
    "Zacznij": "Start",
    "W tej ścieżce": "In this track",

    /* ---- Czytelnia ---- */
    "Czysta teoria": "Pure theory",
    "Zapamiętaj z tego rozdziału": "Key takeaways",
    "Przeczytane": "Read",
    "Oznacz jako przeczytane": "Mark as read",
    "Nawigacja rozdziałów": "Chapter navigation",
    "Ścieżka": "Track",
    "Dobra praktyka": "Good practice",
    "Uwaga": "Warning",
    "Kontekst": "Context",

    /* ---- Biblioteka ---- */
    "Każda funkcja ma ": "Every function has ",
    "swoją kartę": "its own card",
    "kart": "cards",
    "kategorii": "categories",
    "bez testów": "no tests",
    "Szukaj funkcji, np. X.WYSZUKAJ, suma, data…":
      "Search functions, e.g. XLOOKUP, sum, date…",
    "Szukaj funkcji": "Search functions",
    "filtr na żywo": "live filter",
    "Wszystkie": "All",
    "Poziom": "Level",
    "Sortuj": "Sort",
    "wszystkie": "all",
    "podstawy": "beginner",
    "średnio zaawansowane": "intermediate",
    "zaawansowane": "advanced",
    "katalog": "catalog",
    "poziom": "level",
    "Filtruj po poziomie": "Filter by level",
    "Sortowanie funkcji": "Sort functions",
    "Wyczyść filtry": "Clear filters",
    "funkcji w katalogu": "functions in the catalog",
    "Otwórz kartę": "Open card",

    /* ---- Karta funkcji ---- */
    "wymagany": "required",
    "Dobre praktyki": "Good practices",
    "Na co uważać": "What to watch out for",
    "Wróć do biblioteki": "Back to the library",
    "Kopiuj": "Copy",
    "Jak działa": "How it works",
    "Argumenty": "Arguments",
    "W praktyce": "In practice",
    "Zobacz też": "See also",
    "Sąsiednie funkcje": "Adjacent functions",
    "Poprzednia": "Previous",
    "Następna": "Next",

    /* ---- Przepisy ---- */
    "Przepis zamiast ": "A recipe instead of ",
    "godziny prób": "hours of trial and error",
    "Konkretne zadania, które pojawiają się w pracy z arkuszem: unikalna lista, wyszukiwanie po dwóch kryteriach, lista zależna, SLA, ranking i alert budżetu. Każdy przepis ma kroki, formułę i wyjaśnienie.":
      "Real tasks that come up at work: a unique list, a two-criteria lookup, a dependent list, SLA, ranking and a budget alert. Every recipe has steps, a formula and an explanation.",
    "Gotowe rozwiązania": "Ready-made solutions",
    "kopiuj i wklej": "copy and paste",

    /* ---- Wykresy ---- */
    "Wykres jest ": "A chart is ",
    "argumentem": "an argument",
    ", nie ozdobą.": ", not decoration.",
    "Osiem typów wykresów z podpowiedzią, kiedy naprawdę działają, i anatomia formatowania, która usuwa wszystko, co zbędne. Najpierw pytanie, potem typ.":
      "Eight chart types with guidance on when they really work, plus the anatomy of formatting that removes everything unnecessary. Question first, type second.",
    "Wizualizacja": "Visualization",
    "zasady doboru": "selection rules",
    "Kiedy:": "When:",
    "Unikaj:": "Avoid:",
    "Anatomia wykresu": "Chart anatomy",
    "Rozdział o formatowaniu": "Chapter on formatting",
    "Zasady, które prawie zawsze działają": "Rules that almost always work",
    "checklist": "checklist",
    "Sortuj kategorie według wartości, jeśli kolejność nie ma znaczenia.":
      "Sort categories by value when order does not matter.",
    "Zaczynaj oś Y od zera przy kolumnach i słupkach — inaczej porównanie kłamie.":
      "Start the Y axis at zero for columns and bars — otherwise the comparison lies.",
    "Nie używaj wykresu kołowego, gdy kategorii jest więcej niż pięć.":
      "Do not use a pie chart when there are more than five categories.",
    "Na osi czasu trzymaj równe odstępy; nie mieszaj dni, tygodni i miesięcy.":
      "Keep even intervals on a time axis; do not mix days, weeks and months.",
    "Podkreśl jedną serię kolorem, resztę zostaw neutralną.":
      "Highlight one series with color and keep the rest neutral.",
    "Nie dodawaj 3D, cieni i gradientów, jeśli nie niosą informacji.":
      "Do not add 3D, shadows or gradients unless they carry information.",
    "Tytuł to teza": "The title is a claim",
    "Nie „Wykres 1”, tylko wniosek, który ma zapamiętać odbiorca.":
      "Not “Chart 1”, but the conclusion the reader should remember.",
    "Etykiety bezpośrednie": "Direct labels",
    "Wartość przy słupku zamiast legendy i szukania koloru.":
      "A value next to the bar instead of a legend and color hunting.",
    "Oś od zera": "Axis from zero",
    "Kolumny zawsze startują z 0 — inaczej różnice kłamią.":
      "Columns always start at 0 — otherwise differences lie.",
    "Jeden akcent": "One accent",
    "Wyróżnij najważniejszą serię, resztę zostaw neutralną.":
      "Highlight the most important series and keep the rest neutral.",
    "Bez siatki i 3D": "No grid, no 3D",
    "Usuń wszystko, co nie niesie informacji.":
      "Remove everything that carries no information.",

    /* ---- Statystyka ---- */
    "Dane bez magii": "Data without magic",
    "Najpierw opis. ": "Description first. ",
    "Potem wnioski.": "Conclusions second.",
    "Miary, które naprawdę coś mówią, kształt rozkładu i regresja bez udawania pewności. Wszystko z formułami gotowymi do wklejenia i listą pułapek, które kosztują najwięcej.":
      "Measures that actually say something, the shape of a distribution and regression without pretending to be certain. All with formulas ready to paste and a list of the costliest pitfalls.",
    "Miary opisowe": "Descriptive measures",
    "Rozdział o statystyce opisowej": "Chapter on descriptive statistics",
    "Kształt rozkładu": "Shape of the distribution",
    "Rozkład normalny": "Normal distribution",
    "Kwartyle i outliery": "Quartiles and outliers",
    "Mediana i kwartyle są odporne na skrajności. Pojedynczy outlier nie przesuwa ich tak mocno jak średniej.":
      "The median and quartiles resist extremes. A single outlier does not move them as much as the mean.",
    "Reguła 68–95–99,7": "The 68–95–99.7 rule",
    "rozkład normalny": "normal distribution",
    "Zakres": "Range",
    "Udział": "Share",
    "Interpretacja": "Interpretation",
    "Regresja bez magii": "Regression without magic",
    "Zanim policzysz średnią": "Before you compute the mean",
    "3 pytania": "3 questions",
    "Czy zero oznacza prawdziwy brak sprzedaży, czy brak danych? To dwie różne rzeczy.":
      "Does zero mean genuinely no sales, or missing data? Those are two different things.",
    "Czy w danych jest outlier, który sam przestawi średnią? Spójrz na medianę i histogram.":
      "Is there an outlier that shifts the mean on its own? Look at the median and the histogram.",
    "Czy porównujesz zbiory o tej samej skali i tym samym okresie? Inaczej wynik nie ma sensu.":
      "Are you comparing sets on the same scale and over the same period? Otherwise the result is meaningless.",
    "Czytaj o rozkładach": "Read about distributions",
    "Funkcje statystyczne": "Statistical functions",
    "rozkłady": "distributions",
    "regresja": "regression",

    /* ---- Aplikacje ---- */
    "Projektowanie narzędzi": "Designing tools",
    "Arkusz, którego ktoś ": "A worksheet someone ",
    "naprawdę użyje": "actually uses",
    "Jak rozdzielić warstwy, zaprojektować formularz, wymusić poprawność danych i zabezpieczyć logikę. Aplikacja w Excelu to nie makra — to porządek, który widać.":
      "How to separate layers, design a form, enforce data validity and protect the logic. An Excel app is not macros — it is visible order.",
    "walidacja": "validation",
    "ochrona": "protection",
    "Cztery warstwy": "Four layers",
    "od danych do raportu": "from data to report",
    "Sprzedaż · Q4": "Sales · Q4",
    "Przychód": "Revenue",
    "Marża": "Margin",
    "Cel": "Target",
    "Trend tygodniowy": "Weekly trend",
    "12 tyg.": "12 wks",
    "Północ": "North",
    "Zachód": "West",
    "Południe": "South",
    "Wschód": "East",
    "Zasady projektowania": "Design principles",
    "Rozdział o interfejsie": "Chapter on the interface",
    "Układ ekranu": "Screen layout",
    "od góry do dołu": "top to bottom",
    "Element": "Element",
    "Zawartość": "Content",
    "Kontrola przed oddaniem": "Pre-release check",
    "Najważniejsza decyzja": "The most important decision",
    "warstwy": "layers",
    "Użytkownik ma widzieć formularz i wynik, a nie tysiąc formuł w tle. Jeśli logika jest na tym samym arkuszu co przyciski, wcześniej czy później ktoś ją nadpisze. Rozdziel warstwy, zanim dodasz pierwszy wykres.":
      "The user should see a form and a result, not a thousand formulas in the background. If the logic sits on the same sheet as the buttons, someone will overwrite it sooner or later. Separate the layers before you add the first chart.",
    "Walidacja i formanty": "Validation and controls",
    "Ochrona i dystrybucja": "Protection and distribution",

    /* ---- Ściągi ---- */
    "Pod ręką": "At hand",
    "Ściągi, do których ": "Cheat sheets you will ",
    "wrócisz": "come back to",
    "Skróty klawiaturowe, kody błędów, operatory i kody formatowania dat. Wszystko w jednym miejscu, bez przewijania rozdziałów.":
      "Keyboard shortcuts, error codes, operators and date format codes. All in one place, without scrolling through chapters.",
    "Kody błędów — co naprawdę znaczą": "Error codes — what they really mean",
    "Kod": "Code",
    "Znaczenie": "Meaning",
    "Jak naprawić": "How to fix",
    "Operatory": "Operators",
    "Przykład": "Example",
    "Kody formatowania dat": "Date format codes",
    "Wynik": "Result",

    /* ---- Wyszukiwarka ---- */
    "Przegląd i postęp": "Overview and progress",
    "Gotowe rozwiązania": "Ready-made solutions",
    "Typy i anatomia": "Types and anatomy",
    "Miary i rozkłady": "Measures and distributions",
    "Skróty i błędy": "Shortcuts and errors",
    "Funkcja": "Function",
    "Rozdział": "Chapter",
    "Widok": "View",
    "Nic nie znaleziono. Spróbuj krótszej frazy albo nazwy funkcji.":
      "Nothing found. Try a shorter phrase or a function name.",
    "Szukaj funkcji, rozdziału lub widoku…": "Search functions, chapters or views…",
    "Szukaj w platformie": "Search the platform",
    "Wyszukiwarka platformy": "Platform search",
    "↑ ↓ nawigacja": "↑ ↓ navigate",
    "Enter otwiera · Esc zamyka": "Enter opens · Esc closes",

    /* ---- Komunikaty ---- */
    "Skopiowano do schowka": "Copied to clipboard",
    "Nie udało się skopiować": "Could not copy",
    "Rozdział oznaczony jako przeczytany": "Chapter marked as read",
    "Usunięto oznaczenie": "Mark removed",
    "Nie znaleziono": "Not found",
    "Ta strona nie istnieje": "This page does not exist",
    "Adres mógł się zmienić albo został wpisany z literówką. Wróć do początku platformy i wybierz ścieżkę lub funkcję z biblioteki.":
      "The address may have changed or contains a typo. Go back to the start and pick a track or a function from the library.",
    "Wróć na start": "Back to start",

    /* ---- Strona główna: hero ---- */
    "Akademia Excela · czysta teoria": "Excel academy · pure theory",
    "Excel to język.": "Excel is a language.",
    "Naucz się nim ": "Learn to ",
    "mówić": "speak it",
    "Krótkie rozdziały, karty funkcji z przykładami i przepisy na konkretne zadania. Wszystko po polsku, bez testów i bez zgadywania, od czego zacząć.":
      "Short chapters, function cards with examples and recipes for real tasks. All in English, with no tests and no guessing where to start.",
    "Otwórz platformę": "Open the platform",
    "Zacznij naukę": "Start learning",
    "Zobacz program": "See the curriculum",
    "raport_sprzedaz_2026.xlsx": "sales_report_2026.xlsx",
    "99,7%": "99.7%",
    "kart funkcji": "function cards",
    "rozdziały teorii": "theory chapters",
    "przepisów": "recipes",
    "Wzrost Q4": "Q4 growth",
    "cel: +12%": "target: +12%",
    "Teoria · przykłady · bez testów": "Theory · examples · no tests",
    "Plik": "File",
    "Region": "Region",
    "Kanał": "Channel",
    "Sprzedaż": "Sales",
    "Status": "Status",
    "Salon": "Store",
    "Partner": "Partner",
    "Razem": "Total",
    "Online": "Online",
    "wyszukiwanie": "lookup",
    "wiele warunków": "multiple criteria",
    "tablice dynamiczne": "dynamic arrays",
    "logika": "logic",
    "czytelne kroki": "readable steps",
    "pozycja": "position",
    "terminy": "deadlines",
    "statystyka": "statistics",
    "lista bez duplikatów": "duplicate-free list",
    "własne funkcje": "custom functions",
    "Od anatomii arkusza po projektowanie aplikacji. Każdy rozdział kończy się pięcioma rzeczami do zapamiętania — bez quizu i bez oceny.":
      "From worksheet anatomy to app design. Every chapter ends with five things worth remembering — no quiz, no grade.",
    "Biblioteka funkcji": "Function library",
    "Polskie nazwy, składnia, przykłady i lista pułapek. Bez skrótów, które trzeba zgadywać.":
      "English names, syntax, examples and a list of pitfalls. No shortcuts you have to guess.",
    "Szukaj po nazwie, zastosowaniu i kategorii. Filtruj poziom i kopiuj składnię.":
      "Search by name, use case and category. Filter by level and copy the syntax.",
    "Cała biblioteka": "Full library",
    "Karty funkcji": "Function cards",
    "Jedna funkcja.": "One function.",
    "Cała karta.": "A whole card.",
    "Zamiast zdania i składni: opis działania, argumenty, trzy lub cztery przykłady z wynikiem, dobre praktyki i to, na co naprawdę uważać.":
      "Instead of one sentence and syntax: how it works, its arguments, three or four examples with results, good practices and what to really watch out for.",
    "Składnia gotowa do skopiowania, z polskim separatorem.":
      "Syntax ready to copy, with the standard comma separator.",
    "Przykłady z konkretnym wynikiem, nie tylko opisem.":
      "Examples with concrete results, not just descriptions.",
    "Lista błędów, które psują wynik po cichu.":
      "A list of errors that quietly break the result.",
    "Powiązane funkcje, gdy trzeba pójść dalej.":
      "Related functions when you need to go further.",
    "Pełna karta funkcji": "Full function card",
    "Zobacz kartę": "See the card",
    "Wykres jest ": "A chart is ",
    "Najpierw pytanie, potem typ. Osiem wykresów z podpowiedzią, kiedy działają, i anatomia formatowania bez zbędnego atramentu.":
      "Question first, type second. Eight charts with guidance on when they work, plus formatting anatomy without wasted ink.",
    "Kolumnowy": "Column",
    "Porównanie": "Comparison",
    "Kategorie obok siebie, posortowane według wartości. Oś Y zawsze od zera.":
      "Categories side by side, sorted by value. The Y axis always starts at zero.",
    "Liniowy": "Line",
    "Trend": "Trend",
    "Ciągła oś czasu, jeden przekaz. Ostatni punkt podpisany bezpośrednio.":
      "A continuous time axis, one message. The last point labeled directly.",
    "Punktowy": "Scatter",
    "Związek": "Relationship",
    "Dwie zmienne i pytanie o korelację. Trendline nie dowodzi przyczyny.":
      "Two variables and a question about correlation. A trendline does not prove causation.",
    "Sortuj kategorie, jeśli kolejność nie ma znaczenia.":
      "Sort categories when order does not matter.",
    "Kolumny zaczynaj od zera — inaczej porównanie kłamie.":
      "Start columns at zero — otherwise the comparison lies.",
    "Kołowy tylko dla 2–5 części, które sumują się do całości.":
      "Pie only for 2–5 parts that add up to a whole.",
    "Jeden kolor akcentu. Reszta neutralna.": "One accent color. The rest neutral.",
    "Tytuł to teza, nie nazwa zmiennej.": "The title is a claim, not a variable name.",
    "Bez 3D, cieni i gradientów, jeśli nie niosą informacji.":
      "No 3D, shadows or gradients unless they carry information.",
    "Średnia kłamie, ": "The mean lies ",
    "gdy dane są krzywe": "when the data is skewed",
    "Mediana, rozrzut i kształt rozkładu opowiadają to, czego jedna liczba nie powie. Formuły, reguła 68–95–99,7 i korelacja bez wniosków o przyczynowości.":
      "The median, spread and shape of a distribution tell you what a single number cannot. Formulas, the 68–95–99.7 rule and correlation without causal claims.",
    "mediana": "median",
    "rozrzut": "spread",
    "w ±1σ": "within ±1σ",
    "w ±2σ": "within ±2σ",
    "w ±3σ": "within ±3σ",
    "Aplikacje w Excelu": "Excel apps",
    "Arkusz może być ": "A worksheet can be ",
    "narzędziem": "a tool",
    "Formularz, który prowadzi użytkownika. Walidacja, która nie pozwala wpisać błędu. Ochrona logiki i dashboard, który w pięć sekund mówi, co wymaga uwagi.":
      "A form that guides the user. Validation that prevents errors. Protected logic and a dashboard that tells you in five seconds what needs attention.",
    "Rozdzielone warstwy: wejście, logika, raport.":
      "Separated layers: input, logic, report.",
    "Walidacja, listy zależne i komunikaty zamiast instrukcji.":
      "Validation, dependent lists and messages instead of instructions.",
    "Formatowanie warunkowe, które podświetla wyjątki.":
      "Conditional formatting that highlights exceptions.",
    "Ochrona i dokumentacja, żeby plik przetrwał rok.":
      "Protection and documentation so the file survives a year.",
    "Zobacz zasady": "See the rules",
    "Pytania": "Questions",
    "Zanim ": "Before you ",
    "zaczniesz": "start",
    "Najkrótsza wersja: teoria, przykłady i przepisy. Bez testów, bez egzaminów, bez konta.":
      "The short version: theory, examples and recipes. No tests, no exams, no account.",
    "Czy platforma zawiera testy?": "Does the platform include tests?",
    "Nie. ARKUSZ jest czystą teorią: rozdziały, karty funkcji i przepisy. Postęp oznacza przeczytane rozdziały, a nie zdane quizy. Nie ma ocen ani egzaminów.":
      "No. ARKUSZ is pure theory: chapters, function cards and recipes. Progress means chapters read, not quizzes passed. There are no grades or exams.",
    "Dla kogo jest ta akademia?": "Who is this academy for?",
    "Dla osób, które zaczynają od zera, i dla tych, które znają Excela na tyle, by wiedzieć, że brakuje im systemu. Ścieżki mają poziomy od „od zera” do „średnio zaawansowane”.":
      "For people starting from scratch and for those who know Excel well enough to realize they lack a system. Tracks range from “from zero” to “intermediate”.",
    "Czy muszę mieć Excela, żeby korzystać?": "Do I need Excel to use it?",
    "Nie do czytania. Przykłady są gotowe do wklejenia, gdy otworzysz arkusz. Warto mieć Excel 365 lub nowszą wersję, jeśli chcesz testować tablice dynamiczne i LET.":
      "Not to read. The examples are ready to paste when you open a worksheet. Excel 365 or newer helps if you want to try dynamic arrays and LET.",
    "Jakie funkcje są opisane?": "Which functions are covered?",
    "Ponad osiemdziesiąt kart: matematyka, statystyka, logika, tekst, wyszukiwanie, daty, finanse, informacja i tablice dynamiczne. Wszystkie w polskich nazwach i z separatorem średnika.":
      "More than eighty cards: math, statistics, logic, text, lookup, dates, finance, information and dynamic arrays. All with English names and comma separators.",
    "Czy postęp się zapisuje?": "Is progress saved?",
    "Tak, lokalnie w przeglądarce. Oznaczone rozdziały i ostatnio otwarte karty zostają na tym urządzeniu. Nie wysyłamy ich na żaden serwer i nie wymagamy logowania.":
      "Yes, locally in your browser. Marked chapters and recently opened cards stay on this device. We do not send them to any server and require no login.",
    "Od czego zacząć?": "Where should I start?",
    "Od ścieżki „Fundamenty arkusza”, jeśli Excel jest dla Ciebie nowy. Jeśli pracujesz w nim codziennie, zajrzyj do „Formuł zaawansowanych” albo od razu do biblioteki funkcji.":
      "Start with the “Worksheet foundations” track if Excel is new to you. If you use it daily, try “Advanced formulas” or go straight to the function library.",
    "Zacznij teraz": "Start now",
    "Zacznij od jednej formuły.": "Start with one formula.",
    "Potem druga, trzecia i nagle arkusz przestaje być tabelką, a zaczyna odpowiadać na pytania. Bez presji, we własnym tempie.":
      "Then the second, the third, and suddenly the sheet stops being a table and starts answering questions. No pressure, at your own pace.",
    "Bez konta · bez testów · po polsku": "No account · no tests · in English",
    "Polska akademia Excela skoncentrowana na teorii i praktycznych przykładach. Bez testów, bez sztucznej presji.":
      "An Excel academy focused on theory and practical examples. No tests, no artificial pressure.",
    "Platforma": "Platform",
    "Informacje": "Information",
    "O statystyce": "About statistics",
    "Statyczna biblioteka teorii · bez testów": "A static theory library · no tests",

    /* ---- Etykiety wykresów SVG ---- */
    "Centrum": "Center",
    "sty": "Jan",
    "lut": "Feb",
    "mar": "Mar",
    "kwi": "Apr",
    "maj": "May",
    "cze": "Jun",
    "lip": "Jul",
    "kanał własny": "own channel",
    "partnerzy": "partners",
    "budżet →": "budget →",
    "sprzedaż": "sales",
    "przedziały kwot": "amount ranges",
    "częstość": "frequency",
    "szerokość środkowej połowy": "width of the middle half",
    "Północ rośnie najszybciej": "North is growing fastest",
    "Sprzedaż miesięczna, mln zł": "Monthly sales, PLN m",
    "Bez siatki, legendy i 3D - zostaje przekaz.": "No grid, no legend, no 3D — only the message remains.",
    "+1σ ≈ 68%": "±1σ ≈ 68%",
    "+2σ ≈ 95%": "±2σ ≈ 95%",
    "+3σ ≈ 99,7%": "±3σ ≈ 99.7%",
    "±3σ ≈ 99,7%": "±3σ ≈ 99.7%",
    "Krzywa rozkładu normalnego z zaznaczonymi odchyleniami standardowymi":
      "Normal distribution curve with standard deviations marked",
    "Wykres pudełkowy z kwartylami i wartością odstającą":
      "Box plot with quartiles and an outlier",
    "Przykładowy wykres kolumnowy z oznaczonymi elementami anatomii":
      "Example column chart with labeled anatomy elements",
    "14.12.2026": "12/14/2026",
    "68 · 95 · 99,7": "68 · 95 · 99.7",

    /* ---- Tytuły dokumentów / meta ---- */
    "ARKUSZ — akademia Excela. Teoria, funkcje, wykresy":
      "ARKUSZ — Excel academy. Theory, functions, charts",
    "Polska akademia Excela: 24 rozdziały czystej teorii, 85 kart funkcji z przykładami, przepisy, wykresy, statystyka i projektowanie aplikacji w arkuszu. Bez testów.":
      "An Excel academy: 24 chapters of pure theory, 85 function cards with examples, recipes, charts, statistics and app design in a worksheet. No tests.",
    "Platforma — ARKUSZ": "Platform — ARKUSZ",
    "Platforma ARKUSZ: ścieżki teorii Excela, karty funkcji, przepisy, wykresy, statystyka, aplikacje i ściągi. Czysta teoria bez testów.":
      "The ARKUSZ platform: Excel theory tracks, function cards, recipes, charts, statistics, apps and cheat sheets. Pure theory, no tests."
  };

  /* Wzorce dla tekstów z liczbami i nazwami w środku. */
  var RULES = [
    [/^Masz za sobą (\d+) (?:rozdział|rozdziały|rozdziałów)\. Wracaj tam, gdzie skończyłeś — albo wybierz temat, który teraz najbardziej Ci potrzebny\.$/,
      "You have finished $1 chapters. Pick up where you left off — or choose the topic you need most right now."],
    [/^(\d+) funkcji w polskich nazwach, z opisem działania, składnią, przykładami i listą pułapek\. Szukaj po nazwie, zastosowaniu albo kategorii\.$/,
      "$1 functions with a description, syntax, examples and a list of pitfalls. Search by name, use case or category."],
    [/^Brak funkcji dla podanych filtrów i frazy „(.+)”\.$/,
      "No functions match the selected filters and the phrase “$1”."],
    [/^Brak funkcji dla podanych filtrów\.$/, "No functions match the selected filters."],
    [/^(\d+) z (\d+) rozdziałów przeczytanych$/, "$1 of $2 chapters read"],
    [/^(\d+) z (\d+) rozdziałów$/, "$1 of $2 chapters"],
    [/^(\d+) z (\d+) funkcji$/, "$1 of $2 functions"],
    [/^(\d+) z (\d+) ścieżek$/, "$1 of $2 tracks"],
    [/^Przykład (\d+)$/, "Example $1"],
    [/^Przykłady \((\d+)\)$/, "Examples ($1)"],
    [/^Poziom (\d+) · (.+)$/, "Level $1 · $2"],
    [/^(.*) · poziom (\d+)$/, "$1 · level $2"],
    [/^Ścieżka (\d+) · (.+)$/, "Track $1 · $2"],
    [/^Ścieżka (\d+)$/, "Track $1"],
    [/^Rozdział (\d+) z (\d+)$/, "Chapter $1 of $2"],
    [/^Następny: (.+)$/, "Next: $1"],
    [/^(\d+) ścieżek teorii, (\d+) rozdziałów$/, "$1 theory tracks, $2 chapters"],
    [/^(\d+) ścieżek teorii$/, "$1 theory tracks"],
    [/^(\d+) kart funkcji$/, "$1 function cards"],
    [/^(\d+) kart z przykładami$/, "$1 cards with examples"],
    [/^(\d+) gotowych rozwiązań$/, "$1 ready-made solutions"],
    [/^(\d+) przepisów$/, "$1 recipes"],
    [/^(\d+) typów$/, "$1 types"],
    [/^(\d+) miar$/, "$1 measures"],
    [/^(\d+) zasad$/, "$1 principles"],
    [/^(\d+) punktów$/, "$1 items"],
    [/^(\d+) skrótów$/, "$1 shortcuts"],
    [/^(\d+) błędów$/, "$1 errors"],
    [/^(\d+) rozdziałów$/, "$1 chapters"],
    [/^(\d+) rozdziały$/, "$1 chapters"],
    [/^(\d+) ścieżek$/, "$1 tracks"],
    [/^(\d+) przykład$/, "$1 example"],
    [/^(\d+) przykłady$/, "$1 examples"],
    [/^(\d+) przykładów$/, "$1 examples"],
    [/^(\d+) kart$/, "$1 cards"],
    [/^\+(\d+),(\d+)%$/, "+$1.$2%"],
    [/^−(\d+),(\d+) pkt$/, "−$1.$2 pts"],
    [/^(\d+),(\d+) mln$/, "$$1.$2M"],
    [/^(\d{3}) (\d{3})$/, "$1,$2"],
    [/^(\d+) tyg\.$/, "$1 wks"],
    [/^=SUMA\.JEŻELI$/, "=SUMIF"],
    [/^=SUMA\.WARUNKÓW$/, "=SUMIFS"],
    [/^=X\.WYSZUKAJ$/, "=XLOOKUP"],
    [/^=FILTRUJ$/, "=FILTER"],
    [/^=JEŻELI$/, "=IF"],
    [/^=LET$/, "=LET"],
    [/^=INDEKS$/, "=INDEX"],
    [/^=DZIEŃ\.ROBOCZY$/, "=WORKDAY"],
    [/^=KWARTYL$/, "=QUARTILE"],
    [/^=UNIKAT$/, "=UNIQUE"],
    [/^=LAMBDA$/, "=LAMBDA"],
    [/^=MEDIANA\(B2:B120\)$/, "=MEDIAN(B2:B120)"],
    [/^=ODCHYLENIE\.STANDARDOWE\.PRÓBKI\(B2:B120\)$/, "=STDEV.S(B2:B120)"],
    [/^=\(B2-ŚREDNIA\(B2:B120\)\)\/ODCHYLENIE\.STANDARDOWE\.PRÓBKI\(B2:B120\)$/,
      "=(B2-AVERAGE(B2:B120))/STDEV.S(B2:B120)"],
    [/^\(Region; $/, "(Region, "],
    [/^; Sprzedaż\)$/, ", Sales)"],
    [/^"Północ"$/, "\"North\""]
  ];

  /* Klucze słownika są przycinane, bo text node'y też przycinamy. */
  var NORMALIZED = {};
  Object.keys(DICT).forEach(function (key) {
    NORMALIZED[key.trim()] = DICT[key];
  });

  function translate(text) {
    if (!text || A.lang !== "en") return text;
    var direct = NORMALIZED[text];
    if (typeof direct === "string") return direct;
    for (var i = 0; i < RULES.length; i += 1) {
      if (RULES[i][0].test(text)) return text.replace(RULES[i][0], RULES[i][1]);
    }
    return text;
  }

  A.tr = translate;

  /* ----------------------------------------------------------
     Podmiana danych na wersję angielską
     ---------------------------------------------------------- */

  var base = {
    functions: A.functions || [],
    tracks: A.tracks || [],
    categories: A.categories || [],
    levels: A.levels,
    recipes: A.recipes || [],
    chartTypes: A.chartTypes || [],
    cheats: A.cheats,
    statsRef: A.statsRef,
    appsRef: A.appsRef
  };
  A.base = base;

  A.localize = function () {
    var en = A.lang === "en";
    A.functions = en && A.enFunctions && A.enFunctions.length ? A.enFunctions : base.functions;
    A.tracks = en && A.enTracks && A.enTracks.length ? A.enTracks : base.tracks;
    A.categories = en && A.enCategories && A.enCategories.length ? A.enCategories : base.categories;
    A.levels = en && A.enLevels ? A.enLevels : base.levels;
    A.recipes = en && A.enRecipes && A.enRecipes.length ? A.enRecipes : base.recipes;
    A.chartTypes = en && A.enChartTypes && A.enChartTypes.length ? A.enChartTypes : base.chartTypes;
    A.cheats = en && A.enCheats ? A.enCheats : base.cheats;
    A.statsRef = en && A.enStatsRef ? A.enStatsRef : base.statsRef;
    A.appsRef = en && A.enAppsRef ? A.enAppsRef : base.appsRef;
  };
  A.localize();

  /* ----------------------------------------------------------
     Tłumaczenie statycznego DOM
     ---------------------------------------------------------- */

  var ATTRS = ["aria-label", "placeholder", "title", "alt"];
  var SKIP = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1, KBD: 1, TEXTAREA: 1 };

  function translateAttributes(el) {
    for (var i = 0; i < ATTRS.length; i += 1) {
      var name = ATTRS[i];
      var value = el.getAttribute && el.getAttribute(name);
      if (!value) continue;
      var trimmed = value.trim();
      var out = translate(trimmed);
      if (out !== trimmed) el.setAttribute(name, value.replace(trimmed, out));
    }
  }

  function walk(node) {
    var child = node.firstChild;
    while (child) {
      if (child.nodeType === 3) {
        var raw = child.nodeValue;
        var text = raw.trim();
        if (text) {
          var out = translate(text);
          if (out !== text) child.nodeValue = raw.replace(text, out);
        }
      } else if (child.nodeType === 1) {
        var tag = child.tagName;
        if (!SKIP[tag]) {
          translateAttributes(child);
          walk(child);
        }
      }
      child = child.nextSibling;
    }
  }

  A.translateDom = function (root) {
    if (A.lang !== "en") return;
    var node = root || document.body;
    if (!node) return;
    translateAttributes(node);
    walk(node);
  };

  A.translateMeta = function () {
    if (A.lang !== "en") return;
    var title = document.title.trim();
    var newTitle = translate(title);
    if (newTitle !== title) document.title = newTitle;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var content = (meta.getAttribute("content") || "").trim();
      var translated = translate(content);
      if (translated !== content) meta.setAttribute("content", translated);
    }
  };

  /* ----------------------------------------------------------
     Przełącznik języka
     ---------------------------------------------------------- */

  A.setLang = function (lang) {
    var next = lang === "en" ? "en" : "pl";
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch (error) {
      /* pamięć może być zablokowana */
    }
    A.lang = next;
    A.isEN = next === "en";
    try {
      var url = new URL(location.href);
      url.searchParams.set("lang", next);
      location.replace(url.toString());
    } catch (error) {
      location.reload();
    }
  };

  function syncSwitches() {
    var nodes = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < nodes.length; i += 1) {
      var node = nodes[i];
      var value = node.getAttribute("data-set-lang");
      var active = value === A.lang;
      node.classList.toggle("is-active", active);
      node.setAttribute("aria-pressed", String(active));
    }
    document.documentElement.setAttribute("lang", A.lang);
    document.documentElement.setAttribute("data-lang", A.lang);
  }

  A.syncLangSwitches = syncSwitches;

  function bind() {
    document.addEventListener("click", function (event) {
      var target = event.target.closest ? event.target.closest("[data-set-lang]") : null;
      if (!target) return;
      var value = target.getAttribute("data-set-lang");
      if (value === A.lang) return;
      event.preventDefault();
      A.setLang(value);
    });
    syncSwitches();
    A.translateMeta();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind);
  } else {
    bind();
  }
})();
