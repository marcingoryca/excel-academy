/* ============================================================
   ARKUSZ — katalog funkcji: wyszukiwanie i daty
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "X.WYSZUKAJ",
    en: "XLOOKUP",
    cat: "lookup",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Nowoczesne wyszukiwanie: szukaj w jednej kolumnie, zwracaj z dowolnej.",
    about: [
      "X.WYSZUKAJ to następca WYSZUKAJ.PIONOWO i WYSZUKAJ.POZIOMO. Podajesz wartość, zakres, w którym jej szukasz, oraz zakres z wynikiem — bez liczenia kolumn i bez zgadywania.",
      "Największa zaleta: domyślnie działa dokładnie, potrafi zwrócić cały wiersz wyników, a gdy nic nie znajdzie, możesz od razu podać komunikat. To jedno z tych narzędzi, które warto opanować jako pierwsze."
    ],
    syntax: "X.WYSZUKAJ(szukana_wartość; tablica_przeszukiwana; tablica_zwracana; [jeśli_nie_znaleziono]; [tryb_dopasowania]; [tryb_wyszukiwania])",
    args: [
      { n: "szukana_wartość", d: "Czego szukasz (tekst, liczba, data).", req: true },
      { n: "tablica_przeszukiwana", d: "Kolumna lub wiersz, w którym szukasz.", req: true },
      { n: "tablica_zwracana", d: "Zakres z wynikiem. Może być kilka kolumn — wtedy zwraca cały wiersz.", req: true },
      { n: "jeśli_nie_znaleziono", d: "Co zwrócić zamiast #N/D.", req: false },
      { n: "tryb_dopasowania", d: "0 = dokładnie (domyślnie), -1 = dokładnie lub mniejsze, 1 = dokładnie lub większe, 2 = wildcard.", req: false },
      { n: "tryb_wyszukiwania", d: "1 = od początku (domyślnie), -1 = od końca, 2/-2 = wyszukiwanie binarne.", req: false }
    ],
    returns: "Wartość lub wartości z zakresu zwracanego. Przy braku dopasowania — #N/D lub wartość zapasowa.",
    examples: [
      { t: "Klasyczne wyszukanie", f: '=X.WYSZUKAJ(A2; F2:F200; H2:H200; "brak")', r: "24,90 zł", n: "Szuka A2 w kolumnie F i zwraca odpowiadającą cenę z H. Gdy nie znajdzie — „brak”." },
      { t: "Cały wiersz danych", f: "=X.WYSZUKAJ(A2; F2:F200; G2:J200)", r: "nazwa | cena | stan | dostawca", n: "Zakres zwracany ma kilka kolumn, więc wynik rozlewa się w prawo." },
      { t: "Ostatnie wystąpienie", f: "=X.WYSZUKAJ(A2; F2:F200; H2:H200; \"\"; 0; -1)", r: "ostatnia cena", n: "Tryb wyszukiwania -1 przeszukuje od końca — przydatne przy historii zmian." },
      { t: "Wyszukiwanie po fragmencie", f: '=X.WYSZUKAJ("*"&A2&"*"; F2:F200; H2:H200; "brak"; 2)', r: "wynik", n: "Tryb dopasowania 2 włącza wildcardy. Uwaga na wydajność przy dużych zakresach." }
    ],
    tips: [
      "X.WYSZUKAJ nie wymaga sortowania danych ani kolumny klucza na początku.",
      "Możesz zwrócić kilka kolumn naraz — nie kopiuj formuły dla każdej z nich.",
      "Do wyszukiwania w dwóch kierunkach użyj X.WYSZUKAJ z X.WYSZUKAJ w argumencie tablicy.",
      "Jeśli chcesz tylko sprawdzić istnienie: =CZY.BŁĄD(X.WYSZUKAJ(...)) lub =NIE(CZY.BRAK(...))."
    ],
    watch: [
      "Zakresy przeszukiwany i zwracany muszą mieć ten sam rozmiar (liczba wierszy lub kolumn).",
      "Tryb dokładny jest domyślny — to odwrotność WYSZUKAJ.PIONOWO.",
      "Przy duplikatach zwraca pierwsze (lub ostatnie, jeśli ustawisz -1) dopasowanie."
    ],
    related: ["WYSZUKAJ.PIONOWO", "INDEKS", "PODAJ.POZYCJĘ", "I.BŁĄD"],
    tags: ["wyszukiwanie", "nowoczesne", "tabele"]
  },
  {
    name: "WYSZUKAJ.PIONOWO",
    en: "VLOOKUP",
    cat: "lookup",
    level: 1,
    since: "Każda wersja",
    tagline: "Szuka w pierwszej kolumnie tabeli i zwraca wartość z kolumny obok.",
    about: [
      "WYSZUKAJ.PIONOWO to klasyk. Szuka wartości w pierwszej kolumnie zakresu, a potem przesuwa się o wskazaną liczbę kolumn w prawo i zwraca tamtejszą wartość.",
      "Ma dwa tryby: dokładny (FAŁSZ) i przybliżony (PRAWDA). W praktyce prawie zawsze chcesz dokładnego — przybliżony wymaga posortowanych danych i łatwo o cichy błąd."
    ],
    syntax: "WYSZUKAJ.PIONOWO(szukana_wartość; tabela; numer_kolumny; [przybliżone])",
    args: [
      { n: "szukana_wartość", d: "Czego szukasz w pierwszej kolumnie tabeli.", req: true },
      { n: "tabela", d: "Zakres, którego pierwsza kolumna jest kluczem.", req: true },
      { n: "numer_kolumny", d: "Którą kolumnę zwrócić (1 = pierwsza).", req: true },
      { n: "przybliżone", d: "FAŁSZ = dokładnie (zalecane), PRAWDA = przybliżone.", req: false }
    ],
    returns: "Wartość z wskazanej kolumny lub #N/D.",
    examples: [
      { t: "Dokładne wyszukanie", f: "=WYSZUKAJ.PIONOWO(A2; $F$2:$J$200; 3; FAŁSZ)", r: "24,90 zł", n: "Klucz w F, cena w trzeciej kolumnie zakresu (H). Blokady $ chronią zakres przy kopiowaniu." },
      { t: "Z komunikatem", f: '=JEŻELI.BŁĄD(WYSZUKAJ.PIONOWO(A2; F:J; 3; FAŁSZ); "brak")', r: "brak", n: "Zamiast #N/D pojawia się czytelny tekst." },
      { t: "Przybliżone progi", f: "=WYSZUKAJ.PIONOWO(D2; $K$2:$L$5; 2; PRAWDA)", r: "rabat 10%", n: "Tabela progów musi być posortowana rosnąco. Dla 1200 zł znajdzie najwyższy próg ≤ 1200." }
    ],
    tips: [
      "Zawsze jawnie wpisuj FAŁSZ — pominięcie argumentu uruchamia tryb przybliżony.",
      "Klucz musi być w pierwszej kolumnie zakresu. Jeśli nie jest, użyj INDEKS + PODAJ.POZYCJĘ lub X.WYSZUKAJ.",
      "Do wielu kolumn wynikowych lepiej użyć X.WYSZUKAJ lub skopiować formułę z różnymi numerami kolumn."
    ],
    watch: [
      "Tryb przybliżony bez sortowania daje błędne wyniki bez ostrzeżenia.",
      "Numer kolumny liczy się względem początku zakresu, nie arkusza.",
      "Wstawienie kolumny w środku tabeli potrafi zepsuć numer_kolumny."
    ],
    related: ["X.WYSZUKAJ", "INDEKS", "PODAJ.POZYCJĘ"],
    tags: ["wyszukiwanie", "klasyka", "tabele"]
  },
  {
    name: "WYSZUKAJ.POZIOMO",
    en: "HLOOKUP",
    cat: "lookup",
    level: 2,
    since: "Każda wersja",
    tagline: "Szuka w pierwszym wierszu tabeli i zwraca wartość z wiersza poniżej.",
    about: [
      "WYSZUKAJ.POZIOMO to pozioma wersja WYSZUKAJ.PIONOWO. Klucz znajduje się w pierwszym wierszu, a wynik w jednym z kolejnych wierszy.",
      "W praktyce dane rzadko układa się poziomo, więc funkcja jest rzadsza. Jeśli masz wybór, ułóż dane pionowo — łatwiej je filtrować, sortować i analizować."
    ],
    syntax: "WYSZUKAJ.POZIOMO(szukana_wartość; tabela; numer_wiersza; [przybliżone])",
    args: [
      { n: "szukana_wartość", d: "Czego szukasz w pierwszym wierszu.", req: true },
      { n: "tabela", d: "Zakres, którego pierwszy wiersz jest kluczem.", req: true },
      { n: "numer_wiersza", d: "Który wiersz zwrócić (1 = pierwszy).", req: true },
      { n: "przybliżone", d: "FAŁSZ = dokładnie, PRAWDA = przybliżone.", req: false }
    ],
    returns: "Wartość z wskazanego wiersza lub #N/D.",
    examples: [
      { t: "Wartość z drugiego wiersza", f: "=WYSZUKAJ.POZIOMO(A2; $B$1:$M$5; 2; FAŁSZ)", r: "1 240", n: "Klucz w wierszu 1, wynik z wiersza 2." },
      { t: "Z błędem kontrolowanym", f: '=I.BŁĄD(WYSZUKAJ.POZIOMO(A2; B1:M5; 3; FAŁSZ); "—")', r: "—", n: "Bezpieczne wyszukiwanie w raporcie." }
    ],
    tips: [
      "Jeśli możesz, zamień układ poziomy na pionowy — zyskasz czytelność.",
      "Do nowych arkuszy wybierz X.WYSZUKAJ, który działa w obu kierunkach.",
      "Pamiętaj o FAŁSZ, jeśli potrzebujesz dokładnego dopasowania."
    ],
    watch: [
      "Numer wiersza jest liczony względem zakresu, nie arkusza.",
      "Tryb przybliżony wymaga posortowanego pierwszego wiersza.",
      "Poziome tabele trudniej rozszerzać i filtrować."
    ],
    related: ["WYSZUKAJ.PIONOWO", "X.WYSZUKAJ", "INDEKS"],
    tags: ["wyszukiwanie", "poziomo", "tabele"]
  },
  {
    name: "INDEKS",
    en: "INDEX",
    cat: "lookup",
    level: 2,
    since: "Każda wersja",
    tagline: "Zwraca wartość z przecięcia wskazanego wiersza i kolumny.",
    about: [
      "INDEKS działa jak współrzędne na mapie: podajesz tabelę, numer wiersza i numer kolumny, a dostajesz wartość z ich przecięcia. Może też zwrócić cały wiersz lub kolumnę, gdy podasz 0.",
      "W połączeniu z PODAJ.POZYCJĘ tworzy elastyczną alternatywę dla WYSZUKAJ.PIONOWO — klucz nie musi być w pierwszej kolumnie, a wstawianie kolumn nie psuje formuły."
    ],
    syntax: "INDEKS(tablica; numer_wiersza; [numer_kolumny])",
    args: [
      { n: "tablica", d: "Zakres lub tablica, z której bierzesz wartość.", req: true },
      { n: "numer_wiersza", d: "Który wiersz. 0 = cała kolumna.", req: true },
      { n: "numer_kolumny", d: "Która kolumna. 0 lub pominięte = cały wiersz.", req: false }
    ],
    returns: "Wartość, wiersz lub kolumnę z zakresu.",
    examples: [
      { t: "Konkretna komórka", f: "=INDEKS(A2:D20; 5; 3)", r: "24,90 zł", n: "Piąty wiersz zakresu, trzecia kolumna." },
      { t: "Cały wiersz", f: "=INDEKS(A2:D20; 5; 0)", r: "cały wiersz", n: "Zwraca wszystkie wartości z piątego wiersza — tablica rozlewa się w prawo." },
      { t: "Elastyczne wyszukiwanie", f: "=INDEKS(H2:H200; PODAJ.POZYCJĘ(A2; F2:F200; 0))", r: "24,90 zł", n: "PODAJ.POZYCJĘ znajduje pozycję, INDEKS bierze wartość z tej samej pozycji w innej kolumnie. Klucz nie musi być pierwszy." }
    ],
    tips: [
      "INDEKS + PODAJ.POZYCJĘ jest bardziej odporny na zmiany układu tabeli niż WYSZUKAJ.PIONOWO.",
      "Numer wiersza i kolumny są względne wobec zakresu, nie arkusza.",
      "W nowym Excelu X.WYSZUKAJ często zastępuje ten duet, ale INDEKS nadal jest niezastąpiony przy zwracaniu całych wierszy."
    ],
    watch: [
      "Numer 0 ma specjalne znaczenie — nie jest błędem.",
      "Zakres może być dwuwymiarowy; przy błędnych numerach dostaniesz #ADR!.",
      "INDEKS nie szuka sam — potrzebuje pozycji z innej funkcji."
    ],
    related: ["PODAJ.POZYCJĘ", "X.WYSZUKAJ", "WYBIERZ"],
    tags: ["wyszukiwanie", "elastyczność", "tabele"]
  },
  {
    name: "PODAJ.POZYCJĘ",
    en: "MATCH",
    cat: "lookup",
    level: 2,
    since: "Każda wersja",
    tagline: "Znajduje pozycję wartości w zakresie.",
    about: [
      "PODAJ.POZYCJĘ nie zwraca wartości — zwraca numer miejsca. To jak odpowiedź „twój samochód stoi na miejscu 7”, a nie „to czerwone auto”.",
      "Samo w sobie bywa mało użyteczne, ale w duecie z INDEKS tworzy jedno z najbardziej elastycznych narzędzi w Excelu. Trzeci argument decyduje, czy szukasz dokładnie, czy najbliższego progu."
    ],
    syntax: "PODAJ.POZYCJĘ(szukana_wartość; tablica_przeszukiwana; [typ_dopasowania])",
    args: [
      { n: "szukana_wartość", d: "Czego szukasz.", req: true },
      { n: "tablica_przeszukiwana", d: "Zakres jedno- lub dwuwymiarowy.", req: true },
      { n: "typ_dopasowania", d: "0 = dokładnie, 1 = największa ≤ (sortowanie rosnąco), -1 = najmniejsza ≥ (malejąco).", req: false }
    ],
    returns: "Pozycję wartości w zakresie lub #N/D.",
    examples: [
      { t: "Dokładna pozycja", f: "=PODAJ.POZYCJĘ(A2; F2:F200; 0)", r: "17", n: "A2 znajduje się w 17. wierszu zakresu F2:F200." },
      { t: "Próg przedziału", f: "=PODAJ.POZYCJĘ(1200; $K$2:$K$6; 1)", r: "3", n: "Zakres progów musi być posortowany rosnąco. Zwraca pozycję najwyższego progu ≤ 1200." },
      { t: "Z INDEKS", f: "=INDEKS($H$2:$H$200; PODAJ.POZYCJĘ(A2; $F$2:$F$200; 0))", r: "24,90 zł", n: "Pozycja z F, wartość z H. Klucz może leżeć w dowolnej kolumnie." }
    ],
    tips: [
      "Domyślny typ dopasowania to 1 — przy wyszukiwaniu dokładnym zawsze wpisuj 0.",
      "Obsługuje wildcardy przy typie 0: „*PRO*”.",
      "Do wyszukiwania od końca użyj X.WYSZUKAJ z trybem -1."
    ],
    watch: [
      "Brak dopasowania to #N/D.",
      "Typ 1 i -1 wymagają odpowiedniego sortowania.",
      "PODAJ.POZYCJĘ zwraca pozycję względem zakresu, nie numer wiersza arkusza."
    ],
    related: ["INDEKS", "X.WYSZUKAJ", "WYBIERZ"],
    tags: ["pozycja", "wyszukiwanie", "INDEKS"]
  },
  {
    name: "WYBIERZ",
    en: "CHOOSE",
    cat: "lookup",
    level: 2,
    since: "Każda wersja",
    tagline: "Wybiera wartość z listy na podstawie numeru.",
    about: [
      "WYBIERZ to prosty przełącznik: podajesz numer, a funkcja zwraca odpowiedni element z listy. Numer może pochodzić z innej formuły, np. MIESIĄC albo PODAJ.POZYCJĘ.",
      "Sprawdza się przy krótkich mapowaniach (1 = Q1, 2 = Q2…) i przy wyborze zestawu danych do wykresu. Do większych słowników lepsza będzie tabela + X.WYSZUKAJ."
    ],
    syntax: "WYBIERZ(numer_indeksu; wartość1; [wartość2]; …)",
    args: [
      { n: "numer_indeksu", d: "Liczba od 1 do 254 wskazująca element.", req: true },
      { n: "wartość1", d: "Pierwszy element listy.", req: true },
      { n: "wartość2…", d: "Kolejne elementy.", req: false }
    ],
    returns: "Element o wskazanym numerze lub #WARTOŚĆ!.",
    examples: [
      { t: "Miesiąc na kwartał", f: "=WYBIERZ(MIESIĄC(A2); \"Q1\"; \"Q1\"; \"Q1\"; \"Q2\"; \"Q2\"; \"Q2\"; \"Q3\"; \"Q3\"; \"Q3\"; \"Q4\"; \"Q4\"; \"Q4\")", r: "Q1", n: "Dwanaście elementów, po jednym na miesiąc." },
      { t: "Krótkie mapowanie", f: '=WYBIERZ(B2; "nowy"; "w toku"; "zamknięty")', r: "w toku", n: "Jeśli B2 = 2, wynik to „w toku”." },
      { t: "Wybór zakresu", f: "=SUMA(WYBIERZ(2; B2:B10; D2:D10; F2:F10))", r: "suma D2:D10", n: "WYBIERZ może zwrócić cały zakres — przydatne w małych modelach." }
    ],
    tips: [
      "Numer indeksu musi być liczbą całkowitą od 1.",
      "Do mapowania wielu wartości użyj tabeli pomocniczej, nie długiej listy w WYBIERZ.",
      "W połączeniu z PODAJ.POZYCJĘ możesz wybierać kolumny na podstawie nagłówka."
    ],
    watch: [
      "Zakres numerów jest ograniczony do 254.",
      "Błędny numer daje #WARTOŚĆ!.",
      "WYBIERZ nie przeszukuje danych — tylko wybiera z gotowej listy."
    ],
    related: ["PODAJ.POZYCJĘ", "INDEKS", "PRZEŁĄCZ"],
    tags: ["wybór", "mapowanie", "kwartały"]
  },
  {
    name: "ADR.POŚREDNIE",
    en: "INDIRECT",
    cat: "lookup",
    level: 3,
    since: "Każda wersja",
    tagline: "Zamienia tekst w odwołanie do komórki lub zakresu.",
    about: [
      "ADR.POŚREDNIE bierze tekst typu „B2” albo „Arkusz2!A1” i traktuje go jak prawdziwe odwołanie. Dzięki temu możesz budować adresy dynamicznie — np. wybierać arkusz z listy rozwijanej.",
      "To potężne, ale ryzykowne narzędzie. Jest zmienne (volatile), więc przelicza się przy każdej zmianie w skoroszycie, a odwołania do zamkniętych plików mogą przestać działać. Używaj świadomie."
    ],
    syntax: "ADR.POŚREDNIE(tekst_odwołania; [a1])",
    args: [
      { n: "tekst_odwołania", d: "Adres w formie tekstu, np. „B2” lub „'Q1'!A1”.", req: true },
      { n: "a1", d: "PRAWDA = styl A1 (domyślnie), FAŁSZ = styl R1C1.", req: false }
    ],
    returns: "Odwołanie wskazane przez tekst.",
    examples: [
      { t: "Odwołanie z komórki", f: '=ADR.POŚREDNIE("B"&F1)', r: "wartość z B7", n: "Jeśli F1 = 7, funkcja czyta B7." },
      { t: "Arkusz z listy", f: "=SUMA(ADR.POŚREDNIE(\"'\"&F2&\"'!B2:B100\"))", r: "suma z wybranego arkusza", n: "F2 zawiera nazwę arkusza, np. „Styczeń”. Apostrofy chronią nazwy ze spacjami." },
      { t: "Nazwa zakresu", f: '=SUMA(ADR.POŚREDNIE("Sprzedaz_"&F2))', r: "suma zakresu", n: "Jeśli istnieją nazwy Sprzedaz_2025, Sprzedaz_2026 itd." }
    ],
    tips: [
      "Do wyboru arkusza użyj listy danych z walidacją i nazw bez spacji.",
      "Sprawdź, czy nazwa arkusza nie wymaga apostrofów — bezpieczniej zawsze je dodawać.",
      "Jeśli zależy Ci na wydajności, zastąp ADR.POŚREDNIE strukturą tabel i zwykłymi odwołaniami."
    ],
    watch: [
      "Funkcja zmienna — może spowalniać duże skoroszyty.",
      "Nie działa niezawodnie z zamkniętymi plikami zewnętrznymi.",
      "Łatwo o literówkę w tekście, która da #ADR!.",
      "Może być wykorzystana do odwołań do niechcianych arkuszy — uważaj przy dystrybucji plików."
    ],
    related: ["PRZESUNIĘCIE", "INDEKS", "WYBIERZ"],
    tags: ["dynamiczne", "adresy", "arkusze"]
  },
  {
    name: "PRZESUNIĘCIE",
    en: "OFFSET",
    cat: "lookup",
    level: 3,
    since: "Każda wersja",
    tagline: "Zwraca zakres przesunięty o wskazaną liczbę wierszy i kolumn.",
    about: [
      "PRZESUNIĘCIE startuje od punktu odniesienia i przesuwa się w bok oraz w dół, a następnie może rozszerzyć wynik o podaną wysokość i szerokość. To sposób na dynamiczne zakresy „od komórki do końca danych”.",
      "Podobnie jak ADR.POŚREDNIE jest zmienne i wymaga ostrożności. W nowym Excelu wiele takich zadań rozwiązują tabele i tablice dynamiczne, które są szybsze i bezpieczniejsze."
    ],
    syntax: "PRZESUNIĘCIE(odwołanie; wiersze; kolumny; [wysokość]; [szerokość])",
    args: [
      { n: "odwołanie", d: "Punkt startowy.", req: true },
      { n: "wiersze", d: "O ile wierszy przesunąć (może być ujemne).", req: true },
      { n: "kolumny", d: "O ile kolumn przesunąć (może być ujemne).", req: true },
      { n: "wysokość", d: "Wysokość wynikowego zakresu. Domyślnie jak odwołanie.", req: false },
      { n: "szerokość", d: "Szerokość wynikowego zakresu.", req: false }
    ],
    returns: "Przesunięty zakres lub #ADR!.",
    examples: [
      { t: "Przesunięcie komórki", f: "=PRZESUNIĘCIE(A1; 4; 2)", r: "wartość z C5", n: "Cztery wiersze w dół i dwie kolumny w prawo od A1." },
      { t: "Zakres o stałej wysokości", f: "=SUMA(PRZESUNIĘCIE(A1; 1; 1; 10; 1))", r: "suma B2:B11", n: "Dziesięć wierszy w dół od B2." },
      { t: "Dynamiczny zakres", f: "=SUMA(PRZESUNIĘCIE($B$2; 0; 0; ILE.LICZB($B$2:$B$1000); 1))", r: "suma danych", n: "Wysokość równa liczbie liczb w kolumnie. Działa mimo dopisywania danych." }
    ],
    tips: [
      "W nowym Excelu zamiast tego użyj tabeli (Ctrl+T) — zakres sam się rozszerza.",
      "Do ostatniej niepustej komórki możesz użyć INDEKS z ILE.LICZB.",
      "Ograniczaj PRZESUNIĘCIE do małych modeli; w dużych plikach bywa kosztowne."
    ],
    watch: [
      "Wyjście poza arkusz daje #ADR!.",
      "Funkcja zmienna — przelicza się przy każdej zmianie.",
      "Ujemne przesunięcie może wskazać komórkę przed A1 i zwrócić błąd."
    ],
    related: ["ADR.POŚREDNIE", "INDEKS", "ILE.LICZB"],
    tags: ["dynamiczne", "zakresy", "ostrożnie"]
  }
]);

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "DZIŚ",
    en: "TODAY",
    cat: "date",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca dzisiejszą datę (bez godziny).",
    about: [
      "DZIŚ to najprostszy sposób na „dziś” w formule. Zwraca datę o północy, więc nadaje się do porównań dni, naliczania wieku i terminów.",
      "Funkcja jest zmienna: przelicza się przy każdym otwarciu lub zmianie skoroszytu. To dobrze, gdy chcesz aktualny raport, ale źle, gdy potrzebujesz zamrożonej daty historycznej."
    ],
    syntax: "DZIŚ()",
    args: [],
    returns: "Dzisiejszą datę jako numer seryjny (format zależny od komórki).",
    examples: [
      { t: "Wiek w latach", f: "=ZAOKR.DO.CZĘŚCI.CAŁKOWITEJ((DZIŚ()-A2)/365,25)", r: "34", n: "A2 to data urodzenia. Uproszczone, ale wystarczające do raportów." },
      { t: "Dni do terminu", f: "=A2-DZIŚ()", r: "12", n: "Dodatnia liczba = termin w przyszłości, ujemna = po terminie." },
      { t: "Data w nagłówku", f: '="Raport na "&TEKST(DZIŚ(); "rrrr-mm-dd")', r: "Raport na 2026-12-14", n: "Łączy opis z datą w formacie sortowalnym." }
    ],
    tips: [
      "Aby wstawić stałą datę, użyj Ctrl+; — nie zmieni się przy odświeżeniu.",
      "Do daty i godziny użyj TERAZ.",
      "Do porównań używaj DZIŚ(), a nie wpisanej na sztywno daty."
    ],
    watch: [
      "DZIŚ() nie ma argumentów, ale nawiasy są obowiązkowe.",
      "Data jest liczbą — jeśli komórka pokazuje 46300, zmień format na datę.",
      "Funkcja zmienna może spowalniać bardzo duże modele."
    ],
    related: ["TERAZ", "DATA", "DZIEŃ.ROBOCZY"],
    tags: ["data", "dziś", "terminy"]
  },
  {
    name: "TERAZ",
    en: "NOW",
    cat: "date",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca bieżącą datę i godzinę.",
    about: [
      "TERAZ to DZIŚ plus godzina. Zwraca pełny znacznik czasu, który Excel przechowuje jako liczbę: część całkowita to data, część po przecinku to godzina.",
      "Przydaje się do logów, znaczników „ostatnia aktualizacja” i obliczeń czasu trwania. Podobnie jak DZIŚ jest zmienna."
    ],
    syntax: "TERAZ()",
    args: [],
    returns: "Bieżącą datę i godzinę jako numer seryjny.",
    examples: [
      { t: "Znacznik aktualizacji", f: '="Zaktualizowano: "&TEKST(TERAZ(); "rrrr-mm-dd gg:mm")', r: "Zaktualizowano: 2026-12-14 18:30", n: "Czytelny znacznik czasu w komórce." },
      { t: "Czas trwania", f: "=(TERAZ()-A2)*24", r: "3,5", n: "Różnica w dniach × 24 = godziny. Format wyniku ustaw jako liczbę." },
      { t: "Czy po godzinie 18?", f: "=GODZINA(TERAZ())>=18", r: "PRAWDA", n: "Proste sterowanie komunikatem „po godzinach”." }
    ],
    tips: [
      "Do stałego znacznika czasu użyj Ctrl+Shift+;.",
      "TERAZ zmienia się przy każdym przeliczeniu — nie nadaje się do audytu historycznego.",
      "Aby zapisać moment, skopiuj i wklej jako wartości."
    ],
    watch: [
      "Format domyślny może pokazywać tylko datę — zmień go w Ctrl+1.",
      "Porównywanie TERAZ() z datą bez godziny wymaga ostrożności.",
      "Funkcja zmienna bywa kosztowna w dużych modelach."
    ],
    related: ["DZIŚ", "DATA", "DNI"],
    tags: ["czas", "znacznik", "logi"]
  },
  {
    name: "DATA",
    en: "DATE",
    cat: "date",
    level: 1,
    since: "Każda wersja",
    tagline: "Buduje datę z roku, miesiąca i dnia.",
    about: [
      "DATA składa poprawną datę z trzech liczb. To bezpieczniejszy sposób niż wpisywanie tekstu „2026-12-14”, bo Excel od razu rozumie wynik jako datę.",
      "Funkcja radzi sobie z nadmiarami: miesiąc 13 przechodzi na styczeń następnego roku, a dzień 0 cofa do ostatniego dnia poprzedniego miesiąca. To przydatne przy obliczaniu końców miesięcy."
    ],
    syntax: "DATA(rok; miesiąc; dzień)",
    args: [
      { n: "rok", d: "Rok, np. 2026.", req: true },
      { n: "miesiąc", d: "Miesiąc 1–12 (lub więcej — Excel przeliczy).", req: true },
      { n: "dzień", d: "Dzień 1–31 (lub więcej — Excel przeliczy).", req: true }
    ],
    returns: "Datę jako numer seryjny.",
    examples: [
      { t: "Pierwszy dzień miesiąca", f: "=DATA(2026; 3; 1)", r: "01.03.2026", n: "Prosta, czytelna data." },
      { t: "Ostatni dzień miesiąca", f: "=DATA(2026; 4; 0)", r: "31.03.2026", n: "Dzień 0 cofa do ostatniego dnia poprzedniego miesiąca." },
      { t: "Data z części", f: "=DATA(C2; D2; E2)", r: "14.12.2026", n: "Rok, miesiąc i dzień z osobnych kolumn — typowe po imporcie." },
      { t: "Przesunięcie o miesiące", f: "=DATA(2026; 3+6; 1)", r: "01.09.2026", n: "Miesiąc 9 jest poprawny; 15 przeszłoby na marzec następnego roku." }
    ],
    tips: [
      "Do ostatniego dnia miesiąca użyj DATA(rok; miesiąc+1; 0).",
      "Nie wpisuj dat jako tekstu — DATA jest odporna na ustawienia regionalne.",
      "Do przesuwania daty o miesiące służy DODAJ.MIESIĄCE, a do ostatniego dnia miesiąca KONIEC.MIESIĄCA."
    ],
    watch: [
      "Rok dwucyfrowy bywa interpretowany zgodnie z ustawieniami systemu — zawsze podawaj cztery cyfry.",
      "DATA nie waliduje sensowności biznesowej (np. 31 lutego przeliczy na marzec).",
      "Wynik może wyglądać jak liczba, jeśli format komórki nie jest datą."
    ],
    related: ["DZIŚ", "ROK", "MIESIĄC", "DZIEŃ"],
    tags: ["data", "budowanie", "miesiące"]
  },
  {
    name: "ROK",
    en: "YEAR",
    cat: "date",
    level: 1,
    since: "Każda wersja",
    tagline: "Wyciąga rok z daty.",
    about: [
      "ROK zwraca czterocyfrowy rok z daty. Działa na prawdziwych datach, nie na tekście — jeśli komórka zawiera „2026-12-14” jako tekst, najpierw przekonwertuj ją na datę.",
      "To podstawa grupowania: rok, kwartał, miesiąc. W tabelach przestawnych Excel zrobi to za Ciebie, ale w formułach ROK jest niezbędny."
    ],
    syntax: "ROK(data)",
    args: [
      { n: "data", d: "Data lub odwołanie do komórki z datą.", req: true }
    ],
    returns: "Rok jako liczbę całkowitą.",
    examples: [
      { t: "Rok z daty", f: "=ROK(A2)", r: "2026", n: "Dla 14.12.2026 zwraca 2026." },
      { t: "Grupowanie po roku", f: "=ROK(A2)&\"-Q\"&ZAOKR.DO.GÓRY(MIESIĄC(A2)/3;0)", r: "2026-Q4", n: "Rok i kwartał w jednym kluczu." },
      { t: "Czy rok przestępny?", f: '=JEŻELI(MIESIĄC(DATA(ROK(A2); 2; 29))=2; "przestępny"; "zwykły")', r: "przestępny", n: "Sprawdza, czy w roku z A2 istnieje 29 lutego. Data(…;2;29) w roku zwykłym przeskoczy na 1 marca." }
    ],
    tips: [
      "Do kwartału użyj ZAOKR.DO.GÓRY(MIESIĄC(data)/3; 0).",
      "ROK nie wymaga, by data była w formacie RRRR-MM-DD — liczy się wartość, nie wygląd.",
      "W tabelach przestawnych możesz grupować daty bez formuł."
    ],
    watch: [
      "Tekst „2026” nie jest datą — ROK może zwrócić błąd lub nieoczekiwany wynik.",
      "Rok 1900 ma w Excelu historyczny problem z dniem przestępnym.",
      "Nie myl ROK z numerem roku w kodzie — to po prostu liczba."
    ],
    related: ["MIESIĄC", "DZIEŃ", "DATA"],
    tags: ["rok", "grupowanie", "kwartały"]
  },
  {
    name: "MIESIĄC",
    en: "MONTH",
    cat: "date",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca numer miesiąca z daty (1–12).",
    about: [
      "MIESIĄC wyciąga miesiąc jako liczbę. To podstawa analiz sezonowych, budżetów i porównań rok do roku.",
      "Aby pokazać nazwę miesiąca, użyj TEKST(data; „mmmm”) lub WYBIERZ(MIESIĄC(data); „styczeń”; …). Pamiętaj, że nazwa to tekst — do sortowania lepszy jest numer."
    ],
    syntax: "MIESIĄC(data)",
    args: [
      { n: "data", d: "Data lub odwołanie.", req: true }
    ],
    returns: "Numer miesiąca 1–12.",
    examples: [
      { t: "Numer miesiąca", f: "=MIESIĄC(A2)", r: "12", n: "Dla 14.12.2026 zwraca 12." },
      { t: "Nazwa miesiąca", f: '=TEKST(A2; "mmmm")', r: "grudzień", n: "Nazwa zależy od ustawień regionalnych." },
      { t: "Kwartał", f: "=ZAOKR.DO.GÓRY(MIESIĄC(A2)/3; 0)", r: "4", n: "Grudzień należy do czwartego kwartału." }
    ],
    tips: [
      "Do porównań rok do roku używaj numeru miesiąca, nie nazwy.",
      "Nazwy miesięcy sortują się alfabetycznie, nie chronologicznie — uważaj.",
      "MIESIĄC(data)+1 przydaje się do wyznaczania granic okresów."
    ],
    watch: [
      "Zwraca liczbę, nie nazwę.",
      "Tekstowa data może dać błąd.",
      "Grudzień to 12, nie 0."
    ],
    related: ["ROK", "DZIEŃ", "DATA"],
    tags: ["miesiąc", "sezonowość", "kwartały"]
  },
  {
    name: "DZIEŃ",
    en: "DAY",
    cat: "date",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca numer dnia miesiąca (1–31).",
    about: [
      "DZIEŃ wyciąga dzień z daty. Sam w sobie bywa mało ekscytujący, ale w połączeniu z ROK i MIESIĄC pozwala rozłożyć datę na części i zbudować własne klucze.",
      "Przydaje się też do terminów: jeśli DZIEŃ(DZIŚ()) > 25, przypomnij o zamknięciu miesiąca."
    ],
    syntax: "DZIEŃ(data)",
    args: [
      { n: "data", d: "Data lub odwołanie.", req: true }
    ],
    returns: "Numer dnia 1–31.",
    examples: [
      { t: "Dzień z daty", f: "=DZIEŃ(A2)", r: "14", n: "Dla 14.12.2026 zwraca 14." },
      { t: "Czy koniec miesiąca?", f: "=DZIEŃ(A2+1)=1", r: "PRAWDA", n: "Jeśli następny dzień to pierwszy, bieżący jest ostatnim dniem miesiąca." },
      { t: "Klucz daty", f: "=ROK(A2)&\"-\"&TEKST(MIESIĄC(A2);\"00\")&\"-\"&TEKST(DZIEŃ(A2);\"00\")", r: "2026-12-14", n: "Sortowalny klucz tekstowy z części daty." }
    ],
    tips: [
      "Do ostatniego dnia miesiąca użyj DATA(ROK(data); MIESIĄC(data)+1; 0) — prościej niż sprawdzanie dni.",
      "DZIEŃ nie mówi, który to dzień tygodnia — do tego służy DZIEŃ.TYG.",
      "Formatowanie daty nie wpływa na wynik DZIEŃ."
    ],
    watch: [
      "Zwraca liczbę, nie nazwę dnia.",
      "Wartości tekstowe mogą dać błąd.",
      "Dzień 0 w DATA ma specjalne znaczenie — nie myl z DZIEŃ."
    ],
    related: ["ROK", "MIESIĄC", "DZIEŃ.TYG"],
    tags: ["dzień", "daty", "klucze"]
  },
  {
    name: "DZIEŃ.TYG",
    en: "WEEKDAY",
    cat: "date",
    level: 2,
    since: "Każda wersja",
    tagline: "Zwraca numer dnia tygodnia — z wyborem systemu liczenia.",
    about: [
      "DZIEŃ.TYG mówi, który to dzień tygodnia. Domyślnie niedziela = 1, poniedziałek = 2. Drugi argument pozwala zmienić początek tygodnia — w Polsce naturalny jest poniedziałek = 1.",
      "To klucz do harmonogramów, raportów tygodniowych i formatowania weekendów. W połączeniu z MOD i formatowaniem warunkowym potrafi podświetlić soboty i niedziele."
    ],
    syntax: "DZIEŃ.TYG(data; [typ])",
    args: [
      { n: "data", d: "Data lub odwołanie.", req: true },
      { n: "typ", d: "1 lub pominięte: niedziela=1; 2: poniedziałek=1; 3: poniedziałek=0.", req: false }
    ],
    returns: "Numer dnia tygodnia według wybranego systemu.",
    examples: [
      { t: "Poniedziałek jako 1", f: "=DZIEŃ.TYG(A2; 2)", r: "1", n: "Dla poniedziałku. Wtorek = 2, niedziela = 7." },
      { t: "Weekend?", f: "=DZIEŃ.TYG(A2; 2)>5", r: "PRAWDA", n: "Sobota i niedziela mają numery 6 i 7." },
      { t: "Nazwa dnia", f: '=TEKST(A2; "dddd")', r: "poniedziałek", n: "Nazwa zależy od ustawień regionalnych." }
    ],
    tips: [
      "W polskich raportach używaj typu 2 — poniedziałek jako pierwszy dzień jest intuicyjny.",
      "Do weekendów użyj warunku >5 przy typie 2.",
      "Do numeru tygodnia ISO użyj NUM.TYG.ISO, nie DZIEŃ.TYG."
    ],
    watch: [
      "Domyślny typ 1 zaczyna tydzień od niedzieli — częsta pomyłka.",
      "DZIEŃ.TYG nie zwraca nazwy dnia.",
      "System 1900 w Excelu ma historyczny błąd związany z 29 lutego 1900."
    ],
    related: ["NUM.TYG.ISO", "DNI.ROBOCZE", "DZIEŃ"],
    tags: ["tydzień", "weekend", "harmonogram"]
  },
  {
    name: "NUM.TYG.ISO",
    en: "ISOWEEKNUM",
    cat: "date",
    level: 2,
    since: "Excel 2013+",
    tagline: "Zwraca numer tygodnia według normy ISO 8601.",
    about: [
      "NUM.TYG.ISO liczy tygodnie tak, jak robi to większość systemów europejskich: tydzień zaczyna się w poniedziałek, a pierwszy tydzień roku to ten zawierający czwartek.",
      "To ważne, bo numer tygodnia „zwykły” i ISO mogą się różnić na przełomie roku. Jeśli raportujesz tygodnie w firmie międzynarodowej, używaj ISO konsekwentnie."
    ],
    syntax: "NUM.TYG.ISO(data)",
    args: [
      { n: "data", d: "Data lub odwołanie.", req: true }
    ],
    returns: "Numer tygodnia 1–53.",
    examples: [
      { t: "Numer tygodnia", f: "=NUM.TYG.ISO(A2)", r: "50", n: "Dla 14.12.2026. Wynik zależy od układu roku." },
      { t: "Klucz tygodnia", f: '=ROK(A2)&"-T"&TEKST(NUM.TYG.ISO(A2); "00")', r: "2026-T50", n: "Sortowalny klucz tygodnia do raportów." },
      { t: "Początek tygodnia", f: "=A2-DZIEŃ.TYG(A2;2)+1", r: "poniedziałek", n: "Cofnij się do poniedziałku bieżącego tygodnia." }
    ],
    tips: [
      "Do raportów tygodniowych używaj ISO, jeśli współpracujesz z innymi krajami.",
      "Numer tygodnia bez roku bywa mylący — zawsze łącz oba.",
      "W tabeli przestawnej możesz grupować daty po tygodniach, ale sprawdź, czy system jest zgodny z ISO."
    ],
    watch: [
      "Na przełomie roku numer tygodnia może należeć do innego roku kalendarzowego.",
      "NUM.TYG.ISO nie zwraca daty początku tygodnia.",
      "Nie myl z numerem tygodnia w systemie amerykańskim."
    ],
    related: ["DZIEŃ.TYG", "DNI.ROBOCZE", "DATA"],
    tags: ["tydzień", "ISO", "raporty"]
  },
  {
    name: "DNI.ROBOCZE",
    en: "NETWORKDAYS",
    cat: "date",
    level: 2,
    since: "Każda wersja",
    tagline: "Liczy dni robocze między dwiema datami, z pominięciem weekendów i świąt.",
    about: [
      "DNI.ROBOCZE odpowiada na pytanie „ile dni roboczych upłynie od A do B?”. Domyślnie pomija soboty i niedziele, a opcjonalnie także listę świąt.",
      "Wynik obejmuje zarówno dzień początkowy, jak i końcowy. To ważne przy liczeniu terminów — jeśli zaczynasz w poniedziałek, a kończysz we wtorek, to są dwa dni robocze."
    ],
    syntax: "DNI.ROBOCZE(data_początkowa; data_końcowa; [święta])",
    args: [
      { n: "data_początkowa", d: "Pierwszy dzień zakresu.", req: true },
      { n: "data_końcowa", d: "Ostatni dzień zakresu.", req: true },
      { n: "święta", d: "Zakres dat dodatkowych dni wolnych.", req: false }
    ],
    returns: "Liczbę dni roboczych (może być ujemna, jeśli data końcowa jest wcześniejsza).",
    examples: [
      { t: "Dni robocze w miesiącu", f: "=DNI.ROBOCZE(DATA(2026;12;1); DATA(2026;12;31); $H$2:$H$15)", r: "21", n: "H2:H15 to lista świąt. Wynik obejmuje oba końce zakresu." },
      { t: "Czas realizacji", f: "=DNI.ROBOCZE(A2; B2; Święta)", r: "5", n: "Jeśli A2 to poniedziałek, a B2 to piątek, wynik to 5 dni." },
      { t: "Dni robocze do dziś", f: "=DNI.ROBOCZE(DATA(2026;1;1); DZIŚ(); $H$2:$H$15)", r: "247", n: "Przydatne do wskaźników tempa roku." }
    ],
    tips: [
      "Zawsze trzymaj listę świąt w jednym zakresie i podawaj ją z blokadą $.",
      "Jeśli chcesz wykluczyć tylko weekend, pomiń trzeci argument.",
      "Do dodawania dni roboczych użyj DZIEŃ.ROBOCZY."
    ],
    watch: [
      "Funkcja liczy dni, nie godziny.",
      "Weekend jest stały (sobota–niedziela); niestandardowe grafiki obsługuje DNI.ROBOCZE.INTL.",
      "Święta muszą być prawdziwymi datami, nie tekstem."
    ],
    related: ["DZIEŃ.ROBOCZY", "DZIEŃ.TYG", "DATA"],
    tags: ["dni robocze", "terminy", "święta"]
  },
  {
    name: "DZIEŃ.ROBOCZY",
    en: "WORKDAY",
    cat: "date",
    level: 2,
    since: "Każda wersja",
    tagline: "Dodaje dni robocze do daty, pomijając weekendy i święta.",
    about: [
      "DZIEŃ.ROBOCZY odpowiada na pytanie „jaka data wypadnie po X dniach roboczych?”. To odwrotność DNI.ROBOCZE — zamiast liczyć dni między datami, przesuwa datę o zadaną liczbę dni roboczych.",
      "Klasyczne zastosowanie: terminy SLA, dostawy, płatności. Jeśli zamówienie wpływa w piątek i realizacja trwa 3 dni robocze, funkcja wskaże środę."
    ],
    syntax: "DZIEŃ.ROBOCZY(data_początkowa; liczba_dni; [święta])",
    args: [
      { n: "data_początkowa", d: "Data startowa.", req: true },
      { n: "liczba_dni", d: "Ile dni roboczych dodać. Ujemna cofa datę.", req: true },
      { n: "święta", d: "Lista dodatkowych dni wolnych.", req: false }
    ],
    returns: "Datę po dodaniu dni roboczych.",
    examples: [
      { t: "Termin 5 dni roboczych", f: "=DZIEŃ.ROBOCZY(A2; 5; $H$2:$H$15)", r: "21.12.2026", n: "Od daty w A2 dolicza pięć dni roboczych, pomijając weekendy i święta." },
      { t: "Termin 10 dni wstecz", f: "=DZIEŃ.ROBOCZY(DZIŚ(); -10)", r: "04.12.2026", n: "Ujemna liczba dni cofa datę." },
      { t: "SLA z godziną", f: "=DZIEŃ.ROBOCZY(A2; 2)+CZAS(17;0;0)", r: "16.12.2026 17:00", n: "Dodaje stałą godzinę końca dnia." }
    ],
    tips: [
      "Lista świąt powinna być zakresem nazwanym — łatwiej jej używać w wielu formułach.",
      "Do niestandardowego weekendu użyj DZIEŃ.ROBOCZY.INTL.",
      "W połączeniu z DNI.ROBOCZE budujesz pełny kalkulator terminów."
    ],
    watch: [
      "Dzień startowy nie jest liczony jako jeden z dni roboczych — funkcja zaczyna od następnego.",
      "Święta tekstowe nie działają.",
      "Przy ujemnych dniach wynik może wyjść przed 1900 rokiem i dać błąd."
    ],
    related: ["DNI.ROBOCZE", "DZIŚ", "DATA"],
    tags: ["terminy", "SLA", "dni robocze"]
  },
  {
    name: "DNI",
    en: "DAYS",
    cat: "date",
    level: 1,
    since: "Excel 2013+",
    tagline: "Liczy różnicę dni między dwiema datami.",
    about: [
      "DNI zwraca liczbę dni od daty początkowej do końcowej. To prostsze i bardziej czytelne niż odejmowanie dat, choć matematycznie daje ten sam wynik.",
      "Kolejność argumentów bywa myląca: najpierw data końcowa, potem początkowa. Jeśli podasz je odwrotnie, dostaniesz liczbę ujemną."
    ],
    syntax: "DNI(data_końcowa; data_początkowa)",
    args: [
      { n: "data_końcowa", d: "Późniejsza data.", req: true },
      { n: "data_początkowa", d: "Wcześniejsza data.", req: true }
    ],
    returns: "Liczbę dni (może być ujemna).",
    examples: [
      { t: "Dni między datami", f: "=DNI(B2; A2)", r: "45", n: "Od A2 do B2 mija 45 dni." },
      { t: "Wiek w dniach", f: "=DNI(DZIŚ(); A2)", r: "12 418", n: "Liczba dni od daty urodzenia do dziś." },
      { t: "Opóźnienie", f: "=DNI(DZIŚ(); A2)", r: "-3", n: "Ujemny wynik oznacza, że termin jeszcze nie minął (przy tej kolejności argumentów)." }
    ],
    tips: [
      "Do dni roboczych użyj DNI.ROBOCZE, nie DNI.",
      "Do różnicy w miesiącach lub latach użyj DATA.RÓŻNICA (DATEDIF) — jest dostępna, choć Excel nie podpowiada jej w autouzupełnianiu.",
      "Pamiętaj o kolejności: koniec, potem początek."
    ],
    watch: [
      "Wynik nie uwzględnia weekendów ani świąt.",
      "Daty muszą być prawdziwymi datami.",
      "Różnica w dniach nie jest tym samym co różnica w latach."
    ],
    related: ["DNI.ROBOCZE", "DATA", "DZIŚ"],
    tags: ["różnica", "dni", "wieku"]
  }
]);
