/* ============================================================
   ARKUSZ — przepisy, galeria wykresów, ściągi
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.recipes = [
  {
    id: "unikalne",
    title: "Lista bez duplikatów",
    kicker: "Porządki",
    problem: "Masz kolumnę z powtarzającymi się regionami i potrzebujesz czystej listy do raportu lub listy rozwijanej.",
    steps: [
      "Zostaw wolne miejsce po prawej i pod spodem — wynik się rozleje.",
      "Wpisz formułę w pustej komórce.",
      "Jeśli chcesz kolejność alfabetyczną, opakuj wynik w SORTUJ.",
      "Do listy rozwijanej wskaż obszar wyniku lub nazwij go."
    ],
    formula: '=SORTUJ(UNIKAT(B2:B200))',
    note: "UNIKAT zwraca każdą wartość raz, SORTUJ porządkuje alfabetycznie. Gdy pojawi się nowy region, lista sama się wydłuży.",
    tags: ["UNIKAT", "SORTUJ", "listy"]
  },
  {
    id: "wiele-kryteriow",
    title: "Wyszukiwanie po dwóch kryteriach",
    kicker: "Wyszukiwanie",
    problem: "Klucz składa się z dwóch kolumn (np. klient + produkt) i nie chcesz dodawać kolumny pomocniczej.",
    steps: [
      "Zbuduj warunek na obu kolumnach jednocześnie.",
      "Użyj FILTRUJ, jeśli chcesz zobaczyć całe wiersze.",
      "Użyj X.WYSZUKAJ z kluczem złożonym, jeśli potrzebujesz jednej wartości.",
      "Pamiętaj o jednakowej długości zakresów."
    ],
    formula: '=FILTRUJ(D2:D200; (A2:A200=F2)*(B2:B200=G2); "brak")',
    note: "Mnożenie warunków działa jak ORAZ. Wynik to ceny wszystkich wierszy spełniających oba warunki — jeśli klucz jest unikalny, dostaniesz jedną wartość.",
    tags: ["FILTRUJ", "warunki", "klucze"]
  },
  {
    id: "lista-zalezna",
    title: "Lista rozwijana zależna",
    kicker: "Formularze",
    problem: "Użytkownik najpierw wybiera region, a lista produktów ma pokazywać tylko produkty z tego regionu.",
    steps: [
      "Region wybierz w komórce F2 (lista rozwijana).",
      "Obok zbuduj listę produktów filtrowaną po regionie.",
      "Wynik FILTRUJ wskaż jako źródło walidacji (Excel 365) lub użyj nazw i ADR.POŚREDNIE.",
      "Dodaj komunikat, gdy lista jest pusta."
    ],
    formula: '=FILTRUJ($B$2:$B$200; $A$2:$A$200=$F$2; "brak produktów")',
    note: "W nowym Excelu walidacja może wskazywać na wynik formuły dynamicznej. W starszych wersjach użyj nazw zakresów i ADR.POŚREDNIE.",
    tags: ["FILTRUJ", "walidacja", "formularze"]
  },
  {
    id: "top-n",
    title: "Top 5 z filtrem",
    kicker: "Rankingi",
    problem: "Chcesz pokazać pięć największych zamówień dla wybranego regionu, bez sortowania źródła.",
    steps: [
      "Najpierw przefiltruj dane po regionie.",
      "Posortuj wynik malejąco po kwocie.",
      "Wytnij pierwsze pięć wierszy za pomocą INDEKS i SEKWENCJA.",
      "Całość zamknij w LET, żeby nie powtarzać filtrów."
    ],
    formula: '=LET(dane; SORTUJ(FILTRUJ(A2:D200; B2:B200=F2); 4; -1); INDEKS(dane; SEKWENCJA(5); 0))',
    note: "INDEKS z numerem kolumny 0 zwraca cały wiersz. SEKWENCJA(5) wskazuje pierwsze pięć wierszy. Gdy danych jest mniej niż pięć, wynik będzie krótszy.",
    tags: ["FILTRUJ", "SORTUJ", "LET", "SEKWENCJA"]
  },
  {
    id: "szukaj-fragment",
    title: "Wyszukiwarka po fragmencie",
    kicker: "Wyszukiwanie",
    problem: "Chcesz wpisać fragment nazwy w komórce i zobaczyć wszystkie pasujące pozycje — jak w wyszukiwarce.",
    steps: [
      "Przygotuj komórkę na frazę (np. F2).",
      "Zbuduj warunek z gwiazdkami: „*”&F2&„*”.",
      "Użyj FILTRUJ, aby zwrócić pasujące wiersze.",
      "Dodaj SORTUJ, jeśli kolejność ma znaczenie."
    ],
    formula: '=FILTRUJ(A2:D200; CZY.LICZBA(ZNAJDŹ(Z.MAŁEJ.LITERY(F2); Z.MAŁEJ.LITERY(C2:C200)))>0; "brak wyników")',
    note: "ZNAJDŹ jest wrażliwy na wielkość liter, więc obie strony sprowadzamy do małych. Gwiazdki w FILTRUJ zadziałają tylko w niektórych funkcjach — ZNAJDŹ jest pewniejsze.",
    tags: ["FILTRUJ", "ZNAJDŹ", "wyszukiwarka"]
  },
  {
    id: "terminy",
    title: "Termin realizacji SLA",
    kicker: "Daty",
    problem: "Zamówienie wpływa w piątek, realizacja trwa 3 dni robocze. Chcesz znać datę dostawy z pominięciem weekendów i świąt.",
    steps: [
      "Przygotuj listę świąt w osobnym zakresie.",
      "Użyj DZIEŃ.ROBOCZY z datą startową i liczbą dni.",
      "Dodaj walidację, aby data startowa była prawdziwą datą.",
      "Sformatuj wynik jako datę."
    ],
    formula: "=DZIEŃ.ROBOCZY(A2; 3; $H$2:$H$15)",
    note: "Dzień startowy nie jest liczony jako jeden z trzech. Jeśli A2 to piątek, wynikiem będzie środa (poniedziałek i wtorek to dwa dni, środa trzeci).",
    tags: ["DZIEŃ.ROBOCZY", "DNI.ROBOCZE", "SLA"]
  },
  {
    id: "narastajaco",
    title: "Suma narastająca",
    kicker: "Raporty",
    problem: "Chcesz widzieć, jak sprzedaż narasta dzień po dniu, bez tabeli przestawnej.",
    steps: [
      "Posortuj dane po dacie (lub upewnij się, że są w kolejności).",
      "W pierwszym wierszu zacznij od kwoty z tego wiersza.",
      "W kolejnych sumuj od początku do bieżącego wiersza.",
      "Zablokuj początek zakresu znakiem $."
    ],
    formula: "=SUMA($D$2:D2)",
    note: "Po skopiowaniu w dół zakres rośnie: D2, D2:D3, D2:D4… To najprostsza suma narastająca. W tabeli użyj =SUMA.WARUNKÓW(D$2:D2; A$2:A2; \"<=\"&A2).",
    tags: ["SUMA", "narastająco", "trend"]
  },
  {
    id: "duplikaty",
    title: "Wykrywanie duplikatów",
    kicker: "Kontrola",
    problem: "Chcesz oznaczyć identyfikatory, które występują więcej niż raz, zanim dane trafią do raportu.",
    steps: [
      "Dodaj kolumnę kontrolną obok danych.",
      "Policz wystąpienia identyfikatora w całej kolumnie.",
      "Zwróć PRAWDA, jeśli jest ich więcej niż jeden.",
      "Filtruj po PRAWDA lub użyj formatowania warunkowego."
    ],
    formula: "=ILE.JEŻELI($A$2:$A$200; A2)>1",
    note: "Blokada całego zakresu jest konieczna. W nowym Excelu możesz też użyć UNIKAT z trzecim argumentem PRAWDA, aby zobaczyć wartości występujące dokładnie raz.",
    tags: ["ILE.JEŻELI", "duplikaty", "kontrola"]
  },
  {
    id: "kpi",
    title: "KPI z kontekstem",
    kicker: "Dashboard",
    problem: "Chcesz pokazać nie tylko wartość, ale też cel i odchylenie — żeby liczba coś znaczyła.",
    steps: [
      "Oblicz bieżącą wartość (SUMA lub ŚREDNIA).",
      "Oblicz cel i odchylenie procentowe.",
      "Dodaj status tekstowy lub ikonę.",
      "Sformatuj wynik kolorem dopiero na końcu."
    ],
    formula: '=LET(wartosc; SUMA(D2:D200); cel; F2; odchylenie; (wartosc-cel)/cel; status; JEŻELI(odchylenie>=0; "na celu"; "poniżej"); TEKST(odchylenie; "+0,0%;-0,0%")&" · "&status)',
    note: "KPI bez celu i zmiany jest tylko liczbą. Pokazuj wartość, odniesienie i kierunek. Kolor dodaj dopiero, gdy sama liczba jest zrozumiała.",
    tags: ["LET", "KPI", "dashboard"]
  },
  {
    id: "budzet",
    title: "Alert budżetu",
    kicker: "Kontrola",
    problem: "Chcesz, aby wydatki powyżej 90% budżetu podświetlały się na czerwono, a powyżej 100% — jeszcze mocniej.",
    steps: [
      "Zaznacz zakres wydatków.",
      "Dodaj regułę formatowania warunkowego opartą na formule.",
      "Porównaj wydatek z budżetem w tej samej kolumnie.",
      "Ustaw kolejność reguł i „Zatrzymaj, jeśli prawda”."
    ],
    formula: "=$D2>=$F2",
    note: "To warunek do formatowania warunkowego, nie do zwykłej komórki. $F2 blokuje kolumnę budżetu, a wiersz pozostaje względny, więc reguła działa dla każdego wiersza osobno.",
    tags: ["formatowanie warunkowe", "budżet", "alert"]
  }
];

ARKUSZ.chartTypes = [
  {
    id: "column",
    name: "Kolumnowy",
    family: "Porównanie",
    when: "Porównujesz wartości między kategoriami: regiony, produkty, kanały. Kategorie mieszczą się na osi X.",
    avoid: "Zbyt wiele kategorii (ponad 10–12) i długie nazwy — wtedy lepszy będzie słupek poziomy.",
    tips: ["Sortuj malejąco, jeśli kolejność nie jest ważna.", "Zaczynaj oś Y od zera.", "Podkreśl jedną kolumnę kolorem akcentu."]
  },
  {
    id: "bar",
    name: "Słupkowy",
    family: "Porównanie",
    when: "Nazwy kategorii są długie albo jest ich dużo. Poziomy układ daje więcej miejsca na etykiety.",
    avoid: "Trendy w czasie — do tego służy linia.",
    tips: ["Sortuj od największej wartości u góry.", "Nie obracaj etykiet, jeśli możesz użyć słupków.", "Zostaw odstęp między słupkami."]
  },
  {
    id: "line",
    name: "Liniowy",
    family: "Trend",
    when: "Pokazujesz zmianę w czasie: dni, tygodnie, miesiące, lata. Oś X jest ciągła.",
    avoid: "Kategorie, które nie mają naturalnej kolejności. Nie łącz różnych jednostek na jednej osi.",
    tips: ["Podpisz ostatni punkt bezpośrednio.", "Nie dodawaj punktów, jeśli jest ich zbyt wiele.", "Zaznacz okresy lub zdarzenia, jeśli pomagają interpretować."]
  },
  {
    id: "area",
    name: "Obszarowy",
    family: "Trend i struktura",
    when: "Chcesz pokazać trend i jednocześnie udział części w całości (np. sprzedaż według kanałów w czasie).",
    avoid: "Wiele nachodzących serii — obszary zasłaniają się nawzajem. Do porównania trendów lepsza linia.",
    tips: ["Używaj maksymalnie 3–4 serii.", "Zacznij od największej lub najważniejszej.", "Nie używaj 3D."]
  },
  {
    id: "scatter",
    name: "Punktowy",
    family: "Związek",
    when: "Sprawdzasz, czy dwie zmienne są powiązane: budżet a sprzedaż, cena a popyt, staż a wynik.",
    avoid: "Dane kategoryczne i niewielkie zbiory z wieloma remisami.",
    tips: ["Dodaj trendline tylko po obejrzeniu punktów.", "Zwróć uwagę na outliery.", "Nie wnioskuj o przyczynowości."]
  },
  {
    id: "pie",
    name: "Kołowy",
    family: "Struktura",
    when: "Pokazujesz udział kilku części w całości — najlepiej 2–5 kategorii, które sumują się do 100%.",
    avoid: "Więcej niż 5 kategorii, porównywanie podobnych udziałów i dane, które nie sumują się do całości.",
    tips: ["Zacznij od największego wycinka u góry.", "Podpisz wartości bezpośrednio.", "Nie używaj 3D ani rozstrzelenia."]
  },
  {
    id: "histogram",
    name: "Histogram",
    family: "Rozkład",
    when: "Pokazujesz rozkład wartości: ile zamówień mieści się w danym przedziale kwot, jak rozkładają się czasy dostaw.",
    avoid: "Małe zbiory (poniżej 30 obserwacji) i kategorie zamiast przedziałów.",
    tips: ["Dobierz sensowne przedziały.", "Zaznacz średnią i medianę jako linie.", "Opisz, co oznacza słupek."]
  },
  {
    id: "waterfall",
    name: "Kaskadowy",
    family: "Zmiana",
    when: "Pokazujesz, jak kolejne składniki składają się na wynik: od zysku początkowego do końcowego, przez przychody i koszty.",
    avoid: "Dane, które nie mają logicznej sumy lub kolejności.",
    tips: ["Ustaw kolejność od największego wpływu.", "Wyraźnie oznacz wzrosty i spadki.", "Podpisz wartości przy słupkach."]
  }
];

ARKUSZ.cheats = {
  shortcuts: [
    {
      group: "Nawigacja",
      items: [
        { keys: "Ctrl + strzałka", desc: "Skok do krawędzi danych" },
        { keys: "Ctrl + Shift + strzałka", desc: "Zaznaczenie do krawędzi" },
        { keys: "Ctrl + Home", desc: "Początek arkusza (A1)" },
        { keys: "Ctrl + PageUp / PageDown", desc: "Poprzedni / następny arkusz" },
        { keys: "Ctrl + G / F5", desc: "Przejdź do komórki lub zakresu" }
      ]
    },
    {
      group: "Zaznaczanie",
      items: [
        { keys: "Ctrl + Spacja", desc: "Cała kolumna" },
        { keys: "Shift + Spacja", desc: "Cały wiersz" },
        { keys: "Ctrl + A", desc: "Bieżący zakres / cały arkusz" },
        { keys: "Ctrl + Shift + +", desc: "Wstaw komórki, wiersze lub kolumny" },
        { keys: "Ctrl + -", desc: "Usuń komórki, wiersze lub kolumny" }
      ]
    },
    {
      group: "Formuły",
      items: [
        { keys: "Alt + =", desc: "Autosumowanie" },
        { keys: "F2", desc: "Edycja aktywnej komórki" },
        { keys: "F4", desc: "Przełączanie typu odwołania / powtórzenie" },
        { keys: "Ctrl + Enter", desc: "Wpisz do całego zaznaczenia" },
        { keys: "Ctrl + `", desc: "Pokaż formuły zamiast wyników" },
        { keys: "Ctrl + Shift + Enter", desc: "Formuła tablicowa (starsze wersje)" }
      ]
    },
    {
      group: "Formatowanie",
      items: [
        { keys: "Ctrl + 1", desc: "Formatowanie komórek" },
        { keys: "Ctrl + B / I / U", desc: "Pogrubienie / kursywa / podkreślenie" },
        { keys: "Ctrl + Shift + $", desc: "Format walutowy" },
        { keys: "Ctrl + Shift + %", desc: "Format procentowy" },
        { keys: "Ctrl + Shift + #", desc: "Format daty" },
        { keys: "Alt + Enter", desc: "Nowy wiersz w komórce" }
      ]
    },
    {
      group: "Dane i pliki",
      items: [
        { keys: "Ctrl + T", desc: "Utwórz tabelę" },
        { keys: "Ctrl + Shift + L", desc: "Filtr" },
        { keys: "Ctrl + ;", desc: "Dzisiejsza data (stała)" },
        { keys: "Ctrl + Shift + ;", desc: "Aktualna godzina (stała)" },
        { keys: "Ctrl + S", desc: "Zapisz" },
        { keys: "Ctrl + F3", desc: "Menedżer nazw" }
      ]
    }
  ],
  errors: [
    { code: "#DZIEL/0!", meaning: "Dzielenie przez zero lub pustą komórkę.", fix: "Sprawdź mianownik; użyj JEŻELI lub ILE.LICZB, zanim podzielisz." },
    { code: "#N/D", meaning: "Nie znaleziono wartości.", fix: "Sprawdź klucz, spacje, typ danych i zakres. Rozważ I.BŁĄD z komunikatem." },
    { code: "#ARG!", meaning: "Zły argument funkcji.", fix: "Sprawdź liczbę i typ argumentów; zajrzyj do składni." },
    { code: "#NAZWA?", meaning: "Excel nie rozpoznaje nazwy.", fix: "Cudzysłowy wokół tekstu, literówka, brak funkcji w wersji." },
    { code: "#ADR!", meaning: "Odwołanie poza arkuszem.", fix: "Sprawdź usunięte wiersze/kolumny i zakresy." },
    { code: "#LICZBA!", meaning: "Nieprawidłowa liczba.", fix: "Sprawdź daty, procenty i zbyt duże wartości." },
    { code: "#WARTOŚĆ!", meaning: "Zły typ wartości.", fix: "Zamień tekst na liczbę lub wyrównaj rozmiary zakresów." },
    { code: "#ROZMIAR!", meaning: "Wynik nie mieści się w arkuszu.", fix: "Przenieś formułę lub zmniejsz tablicę." },
    { code: "#ROZLANIE!", meaning: "Coś blokuje obszar rozlania.", fix: "Usuń dane lub scalenia po prawej i pod spodem." },
    { code: "#CYRK!", meaning: "Odwołanie cykliczne.", fix: "Znajdź komórkę, która pośrednio odwołuje się do siebie." }
  ],
  operators: [
    { op: "+", desc: "Dodawanie", ex: "=A2+B2" },
    { op: "-", desc: "Odejmowanie", ex: "=A2-B2" },
    { op: "*", desc: "Mnożenie", ex: "=A2*B2" },
    { op: "/", desc: "Dzielenie", ex: "=A2/B2" },
    { op: "^", desc: "Potęgowanie", ex: "=A2^2" },
    { op: "%", desc: "Procent", ex: "=A2*10%" },
    { op: "&", desc: "Sklejanie tekstu", ex: "=A2&\" \"&B2" },
    { op: "= <> > < >= <=", desc: "Porównania", ex: "=A2>=1000" }
  ],
  dateCodes: [
    { code: "rrrr", desc: "Rok czterocyfrowy", ex: "2026" },
    { code: "rr", desc: "Rok dwucyfrowy", ex: "26" },
    { code: "mm", desc: "Miesiąc dwucyfrowy", ex: "12" },
    { code: "m", desc: "Miesiąc bez zera", ex: "12" },
    { code: "mmmm", desc: "Pełna nazwa miesiąca", ex: "grudzień" },
    { code: "mmm", desc: "Skrót miesiąca", ex: "gru" },
    { code: "dd", desc: "Dzień dwucyfrowy", ex: "14" },
    { code: "dddd", desc: "Pełna nazwa dnia", ex: "poniedziałek" },
    { code: "gg", desc: "Godzina", ex: "18" },
    { code: "mm:ss", desc: "Minuty i sekundy", ex: "30:00" }
  ]
};

ARKUSZ.statsRef = {
  measures: [
    { name: "Średnia", formula: "=ŚREDNIA(zakres)", use: "Poziom typowy przy symetrycznym rozkładzie.", watch: "Wrażliwa na skrajności." },
    { name: "Mediana", formula: "=MEDIANA(zakres)", use: "Typowa wartość przy skośności i outlierach.", watch: "Nie pokazuje rozrzutu." },
    { name: "Odchylenie standardowe", formula: "=ODCHYLENIE.STANDARDOWE.PRÓBKI(zakres)", use: "Przeciętny dystans od średniej.", watch: "Wrażliwe na outliery; jednostka jak dane." },
    { name: "IQR", formula: "=KWARTYL(zakres;3)-KWARTYL(zakres;1)", use: "Szerokość środkowej połowy danych.", watch: "Nie obejmuje ogonów." },
    { name: "Współczynnik zmienności", formula: "=ODCHYLENIE.STANDARDOWE.PRÓBKI(z)/ŚREDNIA(z)", use: "Porównanie zmienności różnych skal.", watch: "Nie ma sensu przy średniej bliskiej zeru." },
    { name: "Korelacja", formula: "=WSP.KORELACJI(x;y)", use: "Siła związku liniowego od -1 do 1.", watch: "Nie dowodzi przyczynowości." }
  ],
  normal: [
    ["±1 SD", "≈ 68%", "większość typowych obserwacji"],
    ["±2 SD", "≈ 95%", "prawie wszystkie typowe obserwacje"],
    ["±3 SD", "≈ 99,7%", "granica wartości skrajnych"],
    ["z = 2", "≈ 97,7% poniżej", "wynik wysoki względem średniej"],
    ["z = -1", "≈ 15,9% poniżej", "wynik niski względem średniej"]
  ],
  regression: [
    "Zawsze zaczynaj od wykresu rozrzutu.",
    "Sprawdź, czy związek wygląda na liniowy.",
    "Policz korelację i R², ale nie interpretuj ich w oderwaniu od skali.",
    "Sprawdź reszty i wartości odstające.",
    "Nie ekstrapoluj poza zakres danych.",
    "Pamiętaj: regresja opisuje związek, nie dowodzi przyczyny."
  ]
};

ARKUSZ.appsRef = {
  principles: [
    { title: "Rozdziel warstwy", desc: "Wejście, logika i raport na osobnych arkuszach. Użytkownik nie powinien widzieć formuł." },
    { title: "Jeden ekran", desc: "Formularz i wynik bez przewijania. Jeśli się nie mieści, uprość." },
    { title: "Prowadź użytkownika", desc: "Etykiety, przykłady, walidacja i komunikaty zamiast instrukcji na końcu." },
    { title: "Kolor ma znaczenie", desc: "Jeden akcent i kolory semantyczne. Nie tęcza." },
    { title: "Chroń logikę", desc: "Zablokuj komórki wyliczane, zostaw otwarte tylko pola wejściowe." },
    { title: "Dokumentuj", desc: "Arkusz „Info” z wersją, źródłem i opisem logiki. Zawsze." }
  ],
  layout: [
    ["Nagłówek", "Tytuł, data, wersja, krótka instrukcja"],
    ["Panel filtrów", "Region, okres, kategoria — najlepiej fragmentatory"],
    ["KPI", "3–5 liczb z celem lub zmianą"],
    ["Główny wykres", "Jeden przekaz, reszta wspiera"],
    ["Szczegóły", "Tabela wyjątków lub ranking"],
    ["Stopka", "Źródło danych, zastrzeżenia, autor"]
  ],
  checklist: [
    "Czy formularz mieści się na jednym ekranie?",
    "Czy pola wejściowe są odblokowane, a logika zabezpieczona?",
    "Czy każda lista ma walidację i komunikat błędu?",
    "Czy KPI mają kontekst (cel, zmianę, trend)?",
    "Czy kolory mają znaczenie, a nie tylko dekorują?",
    "Czy wykresy mają tezę w tytule?",
    "Czy plik działa po otwarciu na innym komputerze?",
    "Czy jest arkusz „Info” z wersją i źródłem?",
    "Czy sprawdzono wydruk lub widok mobilny?",
    "Czy użytkownik spoza projektu poradził sobie bez pytania?"
  ],
  layers: [
    { name: "Start / formularz", desc: "To, co widzi użytkownik: pola, listy, przyciski, wynik." },
    { name: "Logika", desc: "Formuły, mapowania, tabele pomocnicze. Arkusz ukryty lub chroniony." },
    { name: "Dane", desc: "Surowa tabela, historia, źródło. Nie edytuj ręcznie." },
    { name: "Raport", desc: "Dashboard, zestawienie, wydruk. Tylko odczyt." }
  ]
};
