/* ============================================================
   ARKUSZ — katalog funkcji: matematyka i liczenie
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.categories = [
  { id: "math", label: "Matematyka", en: "Math", icon: "sigma", color: "#0f6b4f", desc: "Liczenie, sumowanie warunkowe, zaokrąglanie." },
  { id: "stats", label: "Statystyka", en: "Statistics", icon: "chart", color: "#31649b", desc: "Średnie, rozrzut, korelacja, rozkłady." },
  { id: "logic", label: "Logika", en: "Logical", icon: "branch", color: "#8a5a2b", desc: "Decyzje, warunki, obsługa błędów." },
  { id: "text", label: "Tekst", en: "Text", icon: "type", color: "#76569b", desc: "Sklejanie, wycinanie, czyszczenie tekstu." },
  { id: "lookup", label: "Wyszukiwanie", en: "Lookup", icon: "target", color: "#b4552d", desc: "Znajdowanie danych w tabelach." },
  { id: "date", label: "Daty i czas", en: "Date & time", icon: "clock", color: "#2c7375", desc: "Daty, tygodnie, dni robocze." },
  { id: "finance", label: "Finanse", en: "Financial", icon: "coins", color: "#8a741f", desc: "Ratonomy, odsetki, wartość pieniądza." },
  { id: "info", label: "Informacja", en: "Information", icon: "info", color: "#5b6b63", desc: "Sprawdzanie typów i błędów." },
  { id: "arrays", label: "Tablice dynamiczne", en: "Dynamic arrays", icon: "grid", color: "#0e6f8a", desc: "Nowoczesne formuły zwracające zakresy." }
];

ARKUSZ.levels = {
  1: { label: "Podstawy", short: "01" },
  2: { label: "Średnio zaawansowane", short: "02" },
  3: { label: "Zaawansowane", short: "03" }
};

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "SUMA",
    en: "SUM",
    cat: "math",
    level: 1,
    since: "Każda wersja",
    tagline: "Dodaje liczby z zakresów, komórek i wartości wpisanych wprost.",
    about: [
      "SUMA to pierwsza funkcja, jaką poznaje większość osób — i słusznie. W praktyce jest jednak czymś więcej niż przyciskiem „autosumowanie”. Potrafi dodać kilka niepołączonych zakresów, pominąć komórki tekstowe i policzyć wartości podane bezpośrednio w formule.",
      "Wyobraź sobie, że zbierasz paragony. SUMA to kasjer, który bierze tylko te z kwotą, a kartki z notatkami „do sprawdzenia” po prostu odkłada na bok. W zakresach ignoruje tekst i puste komórki, ale błędy (np. #DZIEL/0!) nadal psują wynik."
    ],
    syntax: "SUMA(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres, komórka lub liczba. Wymagany.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub liczby — maksymalnie 255 argumentów.", req: false }
    ],
    returns: "Sumę wszystkich wartości liczbowych. Tekst i puste komórki w zakresach są pomijane.",
    examples: [
      { t: "Suma kolumny", f: "=SUMA(B2:B13)", r: "48 320,00 zł", n: "Najczęstszy przypadek: jeden zakres i gotowy wynik. Wciśnij Alt+=, a Excel sam zaproponuje zakres nad aktywną komórką." },
      { t: "Dwa osobne zakresy", f: "=SUMA(B2:B13; E2:E13)", r: "61 480,00 zł", n: "Argumenty rozdzielamy średnikiem. Zakresy nie muszą leżeć obok siebie." },
      { t: "Suma z obliczeniem w środku", f: "=SUMA(B2:B13; C2*0,23)", r: "48 320,00 zł + VAT", n: "SUMA przyjmuje też wynik działania. Pamiętaj tylko, że najpierw liczone jest C2*0,23." }
    ],
    tips: [
      "Alt+= wstawia SUMA z automatycznie wykrytym zakresem — działa też na wielu zaznaczonych wierszach naraz.",
      "Zaznacz zakres bez klikania formuły: suma, średnia i liczba elementów pojawią się na pasku stanu.",
      "W tabeli Excela użyj wiersza sumy (Projekt tabeli → Wiersz sumy). Będzie się rozszerzał razem z danymi."
    ],
    watch: [
      "Błąd w jednej komórce zakresu psuje całą sumę — SUMA nie pomija błędów.",
      "Liczby zapisane jako tekst (np. z importu) nie zostaną dodane. Sprawdź, czy są wyrównane do prawej.",
      "Nie sumuj wiersza sumy razem z danymi — klasyczny błąd podwójnego liczenia."
    ],
    related: ["SUMA.JEŻELI", "SUMA.WARUNKÓW", "SUMA.ILOCZYNÓW"],
    tags: ["podstawy", "sumowanie", "zakresy"]
  },
  {
    name: "SUMA.JEŻELI",
    en: "SUMIF",
    cat: "math",
    level: 1,
    since: "Excel 2007+",
    tagline: "Sumuje tylko te wartości, które spełniają jeden warunek.",
    about: [
      "SUMA.JEŻELI odpowiada na pytanie: „ile łącznie, ale tylko dla…?”. Podajesz zakres, w którym szukasz warunku, sam warunek i — opcjonalnie — zakres, z którego ma pochodzić suma.",
      "To jak policzenie tylko tych paragonów, na których widnieje napis „Północ”. Reszta zostaje w pudełku. Jeśli warunków jest więcej niż jeden, przechodzisz do SUMA.WARUNKÓW."
    ],
    syntax: "SUMA.JEŻELI(zakres; kryteria; [zakres_sumowania])",
    args: [
      { n: "zakres", d: "Zakres, w którym sprawdzany jest warunek (np. kolumna regionów).", req: true },
      { n: "kryteria", d: "Warunek: liczba, tekst, porównanie („>100”), data lub odwołanie do komórki.", req: true },
      { n: "zakres_sumowania", d: "Co sumować. Jeśli pominięty, Excel sumuje zakres z pierwszego argumentu.", req: false }
    ],
    returns: "Sumę wartości z zakresu sumowania dla wierszy spełniających kryterium.",
    examples: [
      { t: "Suma dla regionu", f: '=SUMA.JEŻELI(B2:B200; "Północ"; D2:D200)', r: "18 940,00 zł", n: "W kolumnie B szukamy „Północ”, a sumujemy kwoty z kolumny D." },
      { t: "Wartości powyżej progu", f: '=SUMA.JEŻELI(D2:D200; ">1000")', r: "42 300,00 zł", n: "Gdy trzeci argument pominiemy, suma liczy się z tego samego zakresu, w którym sprawdzany jest warunek." },
      { t: "Warunek z komórki", f: '=SUMA.JEŻELI(B2:B200; F1; D2:D200)', r: "zależy od F1", n: "W F1 wpisz „Północ”. Zmiana komórki natychmiast zmienia wynik — nie edytujesz formuły." },
      { t: "Fragment tekstu", f: '=SUMA.JEŻELI(A2:A200; "*PRO*"; D2:D200)', r: "7 120,00 zł", n: "Gwiazdka zastępuje dowolny ciąg znaków. „*PRO*” złapie „PRO-2026”, „projekt” i „apro”. Wielkość liter nie ma znaczenia." }
    ],
    tips: [
      "Warunek liczbowy z komórki buduj łącznikiem: „>”&F1. Samo „>F1” zostanie potraktowane jako tekst.",
      "Daty porównuj przez DATA(): „>=”&DATA(2026;1;1), bo Excel trzyma daty jako liczby.",
      "Kryterium „<>” (różne od pustego) liczy wszystkie niepuste komórki."
    ],
    watch: [
      "Zakres sumowania jest dopasowywany po pozycji, nie po nagłówku. Oba zakresy powinny mieć ten sam rozmiar.",
      "SUMA.JEŻELI obsługuje tylko jeden warunek. Dwa warunki wymagają SUMA.WARUNKÓW.",
      "Odwołania do całych kolumn (A:A) działają, ale przy dużych plikach są wolniejsze niż zakres tabeli."
    ],
    related: ["SUMA.WARUNKÓW", "ILE.JEŻELI", "ŚREDNIA.JEŻELI"],
    tags: ["warunki", "sumowanie", "raporty"]
  },
  {
    name: "SUMA.WARUNKÓW",
    en: "SUMIFS",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "Sumuje wartości spełniające wiele warunków jednocześnie (AND).",
    about: [
      "SUMA.WARUNKÓW to starsza, wielokryteriowa siostra SUMA.JEŻELI. Wszystkie pary warunków muszą być spełnione naraz — to logika ORAZ, a nie LUB.",
      "Kolejność argumentów jest inna niż w SUMA.JEŻELI: najpierw mówisz, co sumować, a dopiero potem podajesz warunki. To częste źródło pomyłek, więc zapamiętaj zasadę „najpierw wynik, potem filtry”."
    ],
    syntax: "SUMA.WARUNKÓW(zakres_sumowania; zakres1; kryteria1; [zakres2; kryteria2]; …)",
    args: [
      { n: "zakres_sumowania", d: "Kolumna lub zakres z wartościami do zsumowania.", req: true },
      { n: "zakres1", d: "Pierwszy zakres sprawdzania warunku.", req: true },
      { n: "kryteria1", d: "Warunek dla pierwszego zakresu.", req: true },
      { n: "zakres2…", d: "Kolejne pary zakres–warunek (do 127 par).", req: false }
    ],
    returns: "Sumę wartości, dla których spełnione są wszystkie podane warunki.",
    examples: [
      { t: "Region + miesiąc", f: '=SUMA.WARUNKÓW(D2:D500; B2:B500; "Północ"; C2:C500; "sty")', r: "6 240,00 zł", n: "Sumujemy kolumnę D tylko tam, gdzie region to Północ, a miesiąc to sty." },
      { t: "Zakres dat", f: '=SUMA.WARUNKÓW(D2:D500; A2:A500; ">="&DATA(2026;1;1); A2:A500; "<="&DATA(2026;3;31))', r: "31 800,00 zł", n: "Dwa warunki na tej samej kolumnie działają jak przedział od–do." },
      { t: "Wykluczenie", f: '=SUMA.WARUNKÓW(D2:D500; B2:B500; "<>Północ")', r: "42 010,00 zł", n: "„<>” oznacza „różne od”. Świetne do sum „wszystko poza…”." }
    ],
    tips: [
      "Warunki można trzymać w komórkach i budować progi: „>=”&F2 oraz „<=”&F3.",
      "Do przedziałów dat używaj jednej kolumny dwa razy — to legalne i czytelne.",
      "Jeśli potrzebujesz logiki LUB, użyj SUMA(SUMA.WARUNKÓW(...); SUMA.WARUNKÓW(...)) albo SUMA.ILOCZYNÓW."
    ],
    watch: [
      "Wszystkie pary zakresów muszą mieć identyczny rozmiar, inaczej #WARTOŚĆ!.",
      "Nie zamieniaj kolejności: zakres sumowania jest zawsze pierwszy.",
      "Kryteria tekstowe nie rozróżniają wielkości liter, ale porównania tekstowe bywają wrażliwe na spacje — czyść dane."
    ],
    related: ["SUMA.JEŻELI", "ILE.WARUNKÓW", "ŚREDNIA.WARUNKÓW"],
    tags: ["warunki", "raporty", "daty"]
  },
  {
    name: "ILE.LICZB",
    en: "COUNT",
    cat: "math",
    level: 1,
    since: "Każda wersja",
    tagline: "Liczy komórki zawierające liczby — i tylko liczby.",
    about: [
      "ILE.LICZB nie liczy „wszystkiego”, tylko komórki z wartością liczbową. Data też jest liczbą, więc zostanie policzona. Tekst, pustka i błąd — nie.",
      "To funkcja kontrolna: gdy po imporcie danych ILE.LICZB zwraca mniej wyników niż ILE.NIEPUSTYCH, masz sygnał, że część liczb zapisano jako tekst."
    ],
    syntax: "ILE.LICZB(wartość1; [wartość2]; …)",
    args: [
      { n: "wartość1", d: "Zakres, tablica lub pojedyncza wartość.", req: true },
      { n: "wartość2…", d: "Kolejne zakresy lub wartości (do 255).", req: false }
    ],
    returns: "Liczbę komórek zawierających liczby (daty i godziny również się liczą).",
    examples: [
      { t: "Ile jest wyników liczbowych?", f: "=ILE.LICZB(D2:D200)", r: "186", n: "Spośród 200 wierszy tylko 186 ma liczbę. Pozostałe 14 to puste lub tekst." },
      { t: "Kontrola importu", f: "=ILE.LICZB(D2:D200) / ILE.NIEPUSTYCH(D2:D200)", r: "186 / 200", n: "Jeśli mianownik jest większy, 14 komórek nie jest liczbami — sprawdź, czy kwoty nie przyszły jako tekst." }
    ],
    tips: [
      "Daty są liczbami — ILE.LICZB policzy je bez problemu.",
      "Aby policzyć niepuste komórki (także tekst), użyj ILE.NIEPUSTYCH.",
      "Do liczenia według warunku służy ILE.JEŻELI, a nie ILE.LICZB."
    ],
    watch: [
      "Liczba zapisana jako tekst („1 200”) nie zostanie policzona.",
      "Wartości logiczne PRAWDA/FAŁSZ w zakresie nie są liczone; podane bezpośrednio jako argument — tak.",
      "Błędy w zakresie nie przeszkadzają ILE.LICZB, ale mogą psuć inne obliczenia."
    ],
    related: ["ILE.NIEPUSTYCH", "ILE.JEŻELI", "CZY.LICZBA"],
    tags: ["liczenie", "kontrola", "import"]
  },
  {
    name: "ILE.JEŻELI",
    en: "COUNTIF",
    cat: "math",
    level: 1,
    since: "Excel 2007+",
    tagline: "Liczy komórki spełniające jeden warunek.",
    about: [
      "ILE.JEŻELI to licznik z filtrem. Zamiast sumować kwoty, liczysz wystąpienia: ile zamówień z regionu Północ, ile ocen powyżej 4, ile razy powtórzył się ten sam e-mail.",
      "Świetnie nadaje się do szybkich kontroli jakości danych — duplikatów, pustych wartości, nietypowych wpisów."
    ],
    syntax: "ILE.JEŻELI(zakres; kryteria)",
    args: [
      { n: "zakres", d: "Zakres, w którym szukasz warunku.", req: true },
      { n: "kryteria", d: "Liczba, tekst, porównanie lub odwołanie.", req: true }
    ],
    returns: "Liczbę komórek spełniających kryterium.",
    examples: [
      { t: "Liczba zamówień regionu", f: '=ILE.JEŻELI(B2:B200; "Północ")', r: "54", n: "Liczy wystąpienia tekstu „Północ” w kolumnie B." },
      { t: "Oceny powyżej 4", f: '=ILE.JEŻELI(E2:E200; ">4")', r: "71", n: "Warunek liczbowy zapisujemy w cudzysłowie." },
      { t: "Duplikaty", f: "=ILE.JEŻELI($A$2:$A$200; A2)>1", r: "PRAWDA", n: "Formuła do sprawdzania, czy dany identyfikator pojawia się więcej niż raz. Wklej ją obok danych i filtruj PRAWDA." },
      { t: "Puste komórki", f: '=ILE.JEŻELI(A2:A200; "")', r: "8", n: "Pusty cudzysłów liczy komórki puste oraz te, których formuła zwraca „”." }
    ],
    tips: [
      "Gwiazdki działają jak w SUMA.JEŻELI: „*@gmail.com” policzy adresy Gmaila.",
      "Znak zapytania „?” zastępuje dokładnie jeden znak.",
      "Aby policzyć unikalne wartości, połącz to z UNIKAT i ILE.LICZB."
    ],
    watch: [
      "Kryterium tekstowe nie rozróżnia wielkości liter.",
      "„>”&F1 jest bezpieczniejsze niż wpisywanie progu na sztywno.",
      "Zakres z błędami może zaburzyć wynik — najpierw oczyść dane."
    ],
    related: ["ILE.WARUNKÓW", "SUMA.JEŻELI", "UNIKAT"],
    tags: ["liczenie", "warunki", "duplikaty"]
  },
  {
    name: "ILE.WARUNKÓW",
    en: "COUNTIFS",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "Liczy wiersze spełniające kilka warunków naraz.",
    about: [
      "ILE.WARUNKÓW działa jak filtr z kilkoma polami: region = Północ ORAZ status = zrealizowane ORAZ data w tym kwartale. Zwraca liczbę wierszy, które przechodzą wszystkie sito.",
      "To funkcja kontrolna w raportach: zanim zaufasz sumie, sprawdź, na ilu rekordach została policzona."
    ],
    syntax: "ILE.WARUNKÓW(zakres1; kryteria1; [zakres2; kryteria2]; …)",
    args: [
      { n: "zakres1", d: "Pierwszy zakres sprawdzania.", req: true },
      { n: "kryteria1", d: "Warunek dla pierwszego zakresu.", req: true },
      { n: "zakres2…", d: "Kolejne pary zakres–warunek (do 127).", req: false }
    ],
    returns: "Liczbę wierszy spełniających wszystkie warunki.",
    examples: [
      { t: "Dwa warunki", f: '=ILE.WARUNKÓW(B2:B500; "Północ"; F2:F500; "zrealizowane")', r: "38", n: "Tylko wiersze, które mają jednocześnie Północ i status zrealizowane." },
      { t: "Przedział dat", f: '=ILE.WARUNKÓW(A2:A500; ">="&DATA(2026;1;1); A2:A500; "<="&DATA(2026;1;31))', r: "112", n: "Styczeń 2026. Dwa warunki na tej samej kolumnie to normalna praktyka." },
      { t: "Kontrola kompletności", f: '=ILE.WARUNKÓW(D2:D500; "<>"; E2:E500; "<>")', r: "476", n: "Liczy wiersze, w których dwie kluczowe kolumny nie są puste." }
    ],
    tips: [
      "W połączeniu z ILE.LICZB daje szybki audyt: ile rekordów, ile kompletnych, ile wykluczonych.",
      "Do logiki LUB użyj sumy dwóch ILE.WARUNKÓW (uwaga na podwójne liczenie części wspólnej).",
      "W tabelach Excela używaj odwołań strukturalnych — same się rozszerzą."
    ],
    watch: [
      "Wszystkie zakresy muszą mieć ten sam rozmiar.",
      "Puste komórki i komórki z „” bywają liczone różnie w zależności od źródła danych — sprawdź to na próbce.",
      "Kryteria tekstowe ignorują wielkość liter."
    ],
    related: ["ILE.JEŻELI", "SUMA.WARUNKÓW", "FILTRUJ"],
    tags: ["liczenie", "warunki", "audyt"]
  },
  {
    name: "ŚREDNIA",
    en: "AVERAGE",
    cat: "math",
    level: 1,
    since: "Każda wersja",
    tagline: "Liczy średnią arytmetyczną z wartości liczbowych.",
    about: [
      "ŚREDNIA dodaje liczby i dzieli przez ich liczbę — ale tylko te, które są liczbami. Puste komórki i tekst są pomijane, więc mianownik bywa mniejszy, niż wygląda.",
      "To najprostsza miara „typowego poziomu”, ale wrażliwa na wartości odstające. Jedna bardzo duża kwota potrafi zawyżyć średnią bardziej niż dziesięć typowych."
    ],
    syntax: "ŚREDNIA(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres lub wartość.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Sumę liczb podzieloną przez ich liczbę. Jeśli brak liczb — #DZIEL/0!.",
    examples: [
      { t: "Średnia sprzedaż", f: "=ŚREDNIA(D2:D200)", r: "1 284,50 zł", n: "Dzieli przez liczbę komórek z liczbami, nie przez liczbę wierszy." },
      { t: "Średnia z pominięciem zera", f: '=ŚREDNIA.JEŻELI(D2:D200; ">0")', r: "1 402,10 zł", n: "Zera są liczbami i zwykła ŚREDNIA je uwzględni. Jeśli zero oznacza „brak danych”, użyj warunku." },
      { t: "Średnia ważona", f: "=SUMA.ILOCZYNÓW(C2:C10; D2:D10)/SUMA(D2:D10)", r: "3,84", n: "Gdy każda ocena ma inną wagę, zwykła średnia kłamie." }
    ],
    tips: [
      "Sprawdź, czy w danych nie ma zer udających brak danych — to najczęstszy błąd średniej.",
      "Do porównania z medianą użyj MEDIANA; jeśli różnią się mocno, rozkład jest skośny.",
      "ŚREDNIA.JEŻELI i ŚREDNIA.WARUNKÓW pozwalają liczyć średnie w segmentach."
    ],
    watch: [
      "Błąd w zakresie psuje wynik.",
      "Średnia nie mówi nic o rozrzucie — dwie osoby mogą mieć tę samą średnią i zupełnie inne wyniki.",
      "Zaokrąglaj dopiero wynik końcowy, nie składniki."
    ],
    related: ["MEDIANA", "ŚREDNIA.JEŻELI", "ODCHYLENIE.STANDARDOWE.PRÓBKI"],
    tags: ["średnie", "statystyka", "raporty"]
  },
  {
    name: "ŚREDNIA.JEŻELI",
    en: "AVERAGEIF",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "Liczy średnią tylko dla wierszy spełniających jeden warunek.",
    about: [
      "ŚREDNIA.JEŻELI najpierw filtruje, potem uśrednia. Działa jak SUMA.JEŻELI, ale zamiast sumy zwraca średnią z wybranych wartości.",
      "Przydaje się, gdy chcesz porównać segmenty: średnia wartość zamówienia w regionie, średnia ocena w zespole, średni czas realizacji dla kategorii."
    ],
    syntax: "ŚREDNIA.JEŻELI(zakres; kryteria; [zakres_uśredniania])",
    args: [
      { n: "zakres", d: "Zakres, w którym sprawdzany jest warunek.", req: true },
      { n: "kryteria", d: "Warunek (tekst, liczba, porównanie).", req: true },
      { n: "zakres_uśredniania", d: "Wartości do uśrednienia. Domyślnie ten sam co zakres.", req: false }
    ],
    returns: "Średnią wartości spełniających warunek. Jeśli brak dopasowań — #DZIEL/0!.",
    examples: [
      { t: "Średnia w regionie", f: '=ŚREDNIA.JEŻELI(B2:B200; "Północ"; D2:D200)', r: "1 356,00 zł", n: "Uśrednia tylko zamówienia z Północy." },
      { t: "Średnia ocen powyżej 3", f: '=ŚREDNIA.JEŻELI(E2:E200; ">3")', r: "4,12", n: "Pomija oceny 1–3, ale nadal dzieli przez liczbę ocen spełniających warunek." },
      { t: "Bez pustych", f: '=ŚREDNIA.JEŻELI(D2:D200; "<>"; D2:D200)', r: "1 290,00 zł", n: "Warunek „<>” odrzuca puste komórki. Czasem to jedyny sposób, by średnia nie skakała." }
    ],
    tips: [
      "Do dwóch lub więcej warunków użyj ŚREDNIA.WARUNKÓW.",
      "Pamiętaj, że kryterium może być odwołaniem do komórki — zbuduj mały panel filtrów.",
      "Jeśli wynikiem ma być 0 zamiast błędu, opakuj formułę w JEŻELI.BŁĄD."
    ],
    watch: [
      "Zakres uśredniania jest dopasowywany po pozycji, nie po nazwie kolumny.",
      "Zera w danych zostaną uśrednione, jeśli nie wykluczysz ich warunkiem.",
      "Brak dopasowań daje błąd, nie zero."
    ],
    related: ["ŚREDNIA.WARUNKÓW", "SUMA.JEŻELI", "ILE.JEŻELI"],
    tags: ["średnie", "warunki", "segmenty"]
  },
  {
    name: "ŚREDNIA.WARUNKÓW",
    en: "AVERAGEIFS",
    cat: "math",
    level: 2,
    since: "Excel 2007+",
    tagline: "Średnia dla wierszy spełniających wiele warunków jednocześnie.",
    about: [
      "To wielokryteriowa wersja ŚREDNIA.JEŻELI. Najpierw podajesz zakres uśredniania, potem pary warunków — podobnie jak w SUMA.WARUNKÓW.",
      "Sprawdza się w analizie segmentów: średni koszt dostawy dla konkretnego regionu i miesiąca, średni czas obsługi dla priorytetu i zespołu."
    ],
    syntax: "ŚREDNIA.WARUNKÓW(zakres_uśredniania; zakres1; kryteria1; [zakres2; kryteria2]; …)",
    args: [
      { n: "zakres_uśredniania", d: "Wartości, z których liczona jest średnia.", req: true },
      { n: "zakres1", d: "Pierwszy zakres warunku.", req: true },
      { n: "kryteria1", d: "Warunek dla pierwszego zakresu.", req: true },
      { n: "zakres2…", d: "Kolejne pary zakres–warunek.", req: false }
    ],
    returns: "Średnią wartości spełniających wszystkie warunki.",
    examples: [
      { t: "Region + kategoria", f: '=ŚREDNIA.WARUNKÓW(D2:D500; B2:B500; "Północ"; C2:C500; "Kawa")', r: "842,00 zł", n: "Średnia kwota zamówień kawy na Północy." },
      { t: "Przedział dat", f: '=ŚREDNIA.WARUNKÓW(D2:D500; A2:A500; ">="&DATA(2026;1;1); A2:A500; "<="&DATA(2026;3;31))', r: "1 102,00 zł", n: "Średnia w pierwszym kwartale 2026." },
      { t: "Powyżej progu", f: '=ŚREDNIA.WARUNKÓW(D2:D500; D2:D500; ">1000"; B2:B500; "Południe")', r: "2 410,00 zł", n: "Średnia tylko dużych zamówień z Południa." }
    ],
    tips: [
      "Trzymaj progi w komórkach i buduj kryteria przez „>=”&F2 — raport staje się sterowany.",
      "Do sprawdzenia, na ilu wierszach liczysz, użyj ILE.WARUNKÓW z tymi samymi warunkami.",
      "Nie uśredniaj procentów bez wagi — użyj SUMA.ILOCZYNÓW."
    ],
    watch: [
      "Wszystkie zakresy muszą mieć ten sam rozmiar.",
      "Brak dopasowań zwraca #DZIEL/0!.",
      "Puste komórki w zakresie uśredniania są pomijane — to zwykle dobrze, ale nie zawsze."
    ],
    related: ["ŚREDNIA.JEŻELI", "SUMA.WARUNKÓW", "ILE.WARUNKÓW"],
    tags: ["średnie", "warunki", "kwartały"]
  },
  {
    name: "MAX",
    en: "MAX",
    cat: "math",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca największą liczbę z zakresu.",
    about: [
      "MAX znajduje rekord: największą sprzedaż, najdłuższy czas, najwyższą ocenę. W zakresach ignoruje tekst i pustki, więc nie musisz ich usuwać.",
      "Warto pamiętać, że jeśli w zakresie nie ma ani jednej liczby, MAX zwraca 0 — a nie błąd. To częsty powód zdziwienia przy pustych raportach."
    ],
    syntax: "MAX(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres lub wartość.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Największą wartość liczbową. Przy braku liczb — 0.",
    examples: [
      { t: "Najwyższa sprzedaż", f: "=MAX(D2:D500)", r: "9 840,00 zł", n: "Zwraca wartość, nie cały wiersz. Aby znaleźć, kto osiągnął wynik, użyj X.WYSZUKAJ." },
      { t: "Maksimum z kilku kolumn", f: "=MAX(B2:B50; D2:D50; F2:F50)", r: "12 400,00 zł", n: "MAX przyjmuje wiele zakresów." },
      { t: "Maksimum z warunkiem", f: '=MAX.JEŻELI(D2:D500; B2:B500; "Północ")', r: "7 200,00 zł", n: "MAX.JEŻELI (Excel 365) filtruje przed szukaniem maksimum." }
    ],
    tips: [
      "MAX zamiast sortowania malejąco — szybciej i bez zmiany kolejności danych.",
      "Do znajdowania największej daty użyj MAX na kolumnie dat; wynik sformatuj jako datę.",
      "Jeśli potrzebujesz drugiego wyniku, użyj NAJWIĘKSZA(zakres; 2)."
    ],
    watch: [
      "Puste zakresy dają 0, nie błąd.",
      "Tekstowe liczby są ignorowane.",
      "MAX nie znajdzie wiersza — zwraca tylko wartość."
    ],
    related: ["MIN", "RANGA", "X.WYSZUKAJ"],
    tags: ["minimum", "maksimum", "ranking"]
  },
  {
    name: "MIN",
    en: "MIN",
    cat: "math",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca najmniejszą liczbę z zakresu.",
    about: [
      "MIN to lustrzane odbicie MAX: najniższy koszt, najkrótszy czas, najmniejsza rezerwa. Ignoruje tekst i puste komórki.",
      "Podobnie jak MAX zwraca 0, gdy w zakresie nie ma liczb. Przy kontroli stanów magazynowych potrafi to ukryć brak danych — sprawdzaj ILE.LICZB."
    ],
    syntax: "MIN(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres lub wartość.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Najmniejszą wartość liczbową. Przy braku liczb — 0.",
    examples: [
      { t: "Najniższy koszt", f: "=MIN(D2:D500)", r: "18,90 zł", n: "Najtańsza pozycja w kolumnie kosztów." },
      { t: "Minimum z warunkiem", f: '=MIN.JEŻELI(D2:D500; B2:B500; "Północ")', r: "24,00 zł", n: "MIN.JEŻELI dostępne w Excelu 365." },
      { t: "Minimalna data", f: "=MIN(A2:A500)", r: "02.01.2026", n: "Format daty zmień w Ctrl+1. Wartość nadal jest liczbą." }
    ],
    tips: [
      "Do drugiej najmniejszej wartości użyj MNIEJSZA(zakres; 2).",
      "MIN z datami świetnie sprawdza się do wyznaczania początku okresu.",
      "Jeśli minimum wynosi 0, a spodziewasz się liczb dodatnich, sprawdź, czy w danych nie ma pustych komórek z formułą zwracającą 0."
    ],
    watch: [
      "Puste zakresy dają 0.",
      "Tekstowe liczby są ignorowane.",
      "MIN nie odróżnia zera od braku danych — to Twoja decyzja analityczna."
    ],
    related: ["MAX", "RANGA", "ŚREDNIA"],
    tags: ["minimum", "maksimum", "kontrola"]
  },
  {
    name: "ZAOKR",
    en: "ROUND",
    cat: "math",
    level: 1,
    since: "Każda wersja",
    tagline: "Zaokrągla liczbę do wskazanej liczby miejsc dziesiętnych.",
    about: [
      "ZAOKR zmienia wartość, a nie tylko wygląd. To kluczowa różnica względem formatowania: sformatowana liczba nadal ma pełną precyzję, zaokrąglona — nie.",
      "Drugi argument mówi, ile miejsc po przecinku zostawić. Wartość ujemna zaokrągla do dziesiątek, setek itd. Excel zaokrągla połówki od zera (2,5 → 3; -2,5 → -3)."
    ],
    syntax: "ZAOKR(liczba; liczba_cyfr)",
    args: [
      { n: "liczba", d: "Wartość do zaokrąglenia.", req: true },
      { n: "liczba_cyfr", d: "Liczba miejsc po przecinku. 0 = całość, -1 = dziesiątki, -2 = setki.", req: true }
    ],
    returns: "Zaokrągloną wartość liczbową.",
    examples: [
      { t: "Dwa miejsca", f: "=ZAOKR(1234,5678; 2)", r: "1234,57", n: "Zostają dwa miejsca po przecinku." },
      { t: "Do setek", f: "=ZAOKR(1234,5678; -2)", r: "1200", n: "Ujemna liczba cyfr zaokrągla w lewo od przecinka." },
      { t: "Cena z VAT", f: "=ZAOKR(A2*1,23; 2)", r: "24,59 zł", n: "Najpierw policz pełną wartość, potem zaokrąglij do groszy." },
      { t: "Zaokrąglenie w górę", f: "=ZAOKR.DO.GÓRY(A2; 0)", r: "25", n: "Gdy musisz zmieścić się w pełnych jednostkach — użyj ZAOKR.DO.GÓRY." }
    ],
    tips: [
      "Do wyświetlania lepiej użyć formatu liczbowego (Ctrl+1) niż ZAOKR — zachowasz precyzję.",
      "Przy kosztach zaokrąglaj dopiero końcowy wynik, nie każdy składnik.",
      "ZAOKR.DO.GÓRY, ZAOKR.W.DÓŁ i ZAOKR.DO.CZĘŚCI.CAŁKOWITEJ to osobne funkcje o innych zasadach."
    ],
    watch: [
      "Formatowanie „2 miejsca” nie zmienia wartości w obliczeniach.",
      "Błędy zmiennoprzecinkowe (0,1+0,2) mogą dziwić — to nie wina ZAOKR.",
      "Nie zaokrąglaj stawek podatkowych przed mnożeniem, bo narastają błędy."
    ],
    related: ["MOD", "SEKWENCJA", "MAX"],
    tags: ["zaokrąglanie", "pieniądze", "precyzja"]
  },
  {
    name: "MOD",
    en: "MOD",
    cat: "math",
    level: 2,
    since: "Każda wersja",
    tagline: "Zwraca resztę z dzielenia — niezastąpiony przy parzystości i cyklach.",
    about: [
      "MOD odpowiada na pytanie „co zostaje po podzieleniu?”. 7 podzielone przez 3 daje 2 reszty. To prosty mechanizm, który w arkuszach rozwiązuje zaskakująco wiele problemów.",
      "Dzięki MOD sprawdzisz, czy wiersz jest parzysty, czy minął pełny tydzień, czy numer okresu się powtarza. W Excelu wynik ma znak dzielnika — MOD(-1;3) da 2, nie -1."
    ],
    syntax: "MOD(liczba; dzielnik)",
    args: [
      { n: "liczba", d: "Liczba, której resztę chcesz poznać.", req: true },
      { n: "dzielnik", d: "Przez co dzielisz. Nie może być zerem.", req: true }
    ],
    returns: "Resztę z dzielenia o znaku zgodnym z dzielnikiem.",
    examples: [
      { t: "Parzystość wiersza", f: "=MOD(NR.WIERSZA(); 2)=0", r: "PRAWDA / FAŁSZ", n: "Klasyczna formuła do pasów zebry w formatowaniu warunkowym." },
      { t: "Reszta z podziału na paczki", f: "=MOD(17; 5)", r: "2", n: "17 sztuk w paczkach po 5: trzy pełne paczki i 2 sztuki reszty." },
      { t: "Czy mija pełna godzina?", f: "=MOD(GODZINA(A2); 1)=0", r: "PRAWDA", n: "GODZINA wyciąga godzinę; MOD sprawdza, czy to pełna godzina." }
    ],
    tips: [
      "Pasy zebry: =MOD(NR.WIERSZA();2)=0 jest lżejsze niż liczenie ręczne.",
      "Do cyklicznych numerów (1,2,3,1,2,3) użyj MOD(n-1;3)+1.",
      "MOD z wartościami czasu świetnie sprawdza się przy harmonogramach."
    ],
    watch: [
      "Dzielnik 0 daje #DZIEL/0!.",
      "Znak wyniku zależy od dzielnika — to nie błąd, tylko definicja.",
      "MOD nie zastępuje zaokrąglania."
    ],
    related: ["ZAOKR", "SEKWENCJA", "SUMA.WARUNKÓW"],
    tags: ["reszta", "parzystość", "cykle"]
  },
  {
    name: "SUMA.ILOCZYNÓW",
    en: "SUMPRODUCT",
    cat: "math",
    level: 3,
    since: "Każda wersja",
    tagline: "Mnoży odpowiadające sobie elementy tablic i sumuje wyniki.",
    about: [
      "SUMA.ILOCZYNÓW robi dwie rzeczy naraz: mnoży kolejne pary wartości, a potem sumuje iloczyny. Klasyczne zastosowanie to średnia ważona i sumowanie z wieloma warunkami bez tworzenia kolumn pomocniczych.",
      "W nowoczesnym Excelu wiele z tych zadań przejmują tablice dynamiczne i LET, ale SUMA.ILOCZYNÓW nadal jest bezbłędna, gdy trzeba policzyć coś „w miejscu”, bez rozlewania pomocniczych zakresów."
    ],
    syntax: "SUMA.ILOCZYNÓW(tablica1; [tablica2]; …)",
    args: [
      { n: "tablica1", d: "Pierwsza tablica lub zakres.", req: true },
      { n: "tablica2…", d: "Kolejne tablice o tym samym rozmiarze.", req: false }
    ],
    returns: "Sumę iloczynów odpowiadających sobie elementów.",
    examples: [
      { t: "Średnia ważona", f: "=SUMA.ILOCZYNÓW(C2:C6; D2:D6)/SUMA(D2:D6)", r: "3,84", n: "C = oceny, D = wagi. Dzielimy przez sumę wag, żeby wynik miał sens." },
      { t: "Suma z dwoma warunkami (AND)", f: '=SUMA.ILOCZYNÓW((B2:B100="Północ")*(C2:C100="Kawa")*D2:D100)', r: "4 820,00 zł", n: "PRAWDA/FAŁSZ zamienia się na 1/0, więc mnożenie działa jak filtr." },
      { t: "Suma z logiką OR", f: '=SUMA.ILOCZYNÓW(((B2:B100="Północ")+(B2:B100="Południe"))*D2:D100)', r: "12 300,00 zł", n: "Dodawanie warunków daje LUB. Uwaga: wiersz spełniający oba warunki zostałby policzony dwa razy." },
      { t: "Iloczyn skalarny", f: "=SUMA.ILOCZYNÓW({1;2;3}; {4;5;6})", r: "32", n: "1*4 + 2*5 + 3*6 = 32. Czysta matematyka tablic." }
    ],
    tips: [
      "Wszystkie tablice muszą mieć identyczny rozmiar — inaczej #WARTOŚĆ!.",
      "Zamiast mnożyć przez warunki, w nowych wersjach możesz użyć FILTRUJ i SUMA — będzie czytelniej.",
      "Do średniej ważonej zawsze dziel przez sumę wag, nie przez liczbę obserwacji."
    ],
    watch: [
      "Logika OR przez dodawanie może podwójnie liczyć część wspólną.",
      "Puste komórki traktowane są jak 0 — to zwykle pomaga, ale bywa mylące.",
      "SUMA.ILOCZYNÓW nie jest limitowana znakiem @ jak zwykłe formuły tablicowe."
    ],
    related: ["SUMA", "ŚREDNIA", "FILTRUJ"],
    tags: ["tablice", "średnia ważona", "warunki"]
  }
]);
