/* ============================================================
   ARKUSZ — katalog funkcji: finanse, informacja, tablice
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "PŁATNOŚĆ",
    en: "PMT",
    cat: "finance",
    level: 2,
    since: "Każda wersja",
    tagline: "Liczy stałą ratę kredytu lub pożyczki.",
    about: [
      "PŁATNOŚĆ odpowiada na pytanie „ile miesięcznie?”. Bierze oprocentowanie, liczbę okresów i kwotę kredytu, a zwraca równą ratę annuitetową.",
      "Domyślnie wynik jest ujemny, bo z punktu widzenia kredytobiorcy to wypływ gotówki. Możesz albo zaakceptować minus, albo otoczyć formułę znakiem minus, albo podać kwotę kredytu jako ujemną.",
      "Pamiętaj o spójności okresów: jeśli rata jest miesięczna, stopa musi być miesięczna (roczna / 12), a liczba okresów — w miesiącach."
    ],
    syntax: "PŁATNOŚĆ(stopa; liczba_okresów; wartość_bieżąca; [wartość_przyszła]; [typ])",
    args: [
      { n: "stopa", d: "Oprocentowanie w danym okresie (np. 7%/12 dla miesięcznej raty).", req: true },
      { n: "liczba_okresów", d: "Łączna liczba rat.", req: true },
      { n: "wartość_bieżąca", d: "Kwota kredytu (dodatnia) lub inwestycji.", req: true },
      { n: "wartość_przyszła", d: "Saldo po ostatniej racie. Domyślnie 0.", req: false },
      { n: "typ", d: "0 = rata na koniec okresu, 1 = na początku.", req: false }
    ],
    returns: "Stałą kwotę raty (ujemną przy dodatnim kredycie).",
    examples: [
      { t: "Rata kredytu", f: "=PŁATNOŚĆ(7%/12; 60; 100000)", r: "-1 980,12 zł", n: "Kredyt 100 000 zł na 5 lat, 7% rocznie, rata miesięczna. Minus oznacza wypływ gotówki." },
      { t: "Wartość dodatnia", f: "=-PŁATNOŚĆ(7%/12; 60; 100000)", r: "1 980,12 zł", n: "Minus przed funkcją odwraca znak, żeby w raporcie pokazać koszt jako liczbę dodatnią." },
      { t: "Rata na początku okresu", f: "=PŁATNOŚĆ(7%/12; 60; 100000; 0; 1)", r: "-1 968,63 zł", n: "Płatność z góry jest nieco niższa, bo pieniądze pracują o okres dłużej." }
    ],
    tips: [
      "Zawsze dziel stopę roczną przez liczbę rat w roku, a lata mnóż przez tę samą liczbę.",
      "Do porównania kredytów użyj sumy rat: PŁATNOŚĆ × liczba_okresów pokaże całkowity koszt.",
      "Typ 1 przydaje się przy najmie płatnym z góry i niektórych produktach oszczędnościowych."
    ],
    watch: [
      "Mieszanie stopy miesięcznej z liczbą lat daje absurdalne wyniki.",
      "Znaki przepływów muszą być spójne: wpływy dodatnie, wypływy ujemne.",
      "PŁATNOŚĆ nie uwzględnia prowizji, ubezpieczeń ani zmiennej stopy."
    ],
    related: ["LICZBA.OKRESÓW", "STOPA", "WAR.BIEŻĄCA"],
    tags: ["kredyt", "rata", "finanse"]
  },
  {
    name: "WAR.BIEŻĄCA",
    en: "PV",
    cat: "finance",
    level: 2,
    since: "Każda wersja",
    tagline: "Wartość bieżąca przyszłych płatności — ile to jest warte dziś.",
    about: [
      "WAR.BIEŻĄCA odpowiada na pytanie „ile dziś warte są przyszłe pieniądze?”. Przyszła kwota jest dyskontowana, bo pieniądze dziś można zainwestować.",
      "Klasyczne zastosowanie: wycena inwestycji, porównanie ofert leasingu, obliczenie kwoty, jaką trzeba dziś odłożyć, by po latach mieć określone saldo."
    ],
    syntax: "WAR.BIEŻĄCA(stopa; liczba_okresów; płatność; [wartość_przyszła]; [typ])",
    args: [
      { n: "stopa", d: "Stopa dyskontowa w okresie.", req: true },
      { n: "liczba_okresów", d: "Liczba okresów.", req: true },
      { n: "płatność", d: "Stała płatność w każdym okresie (może być 0).", req: true },
      { n: "wartość_przyszła", d: "Kwota na koniec. Domyślnie 0.", req: false },
      { n: "typ", d: "0 = koniec okresu, 1 = początek.", req: false }
    ],
    returns: "Wartość bieżącą (znak zależy od kierunku przepływów).",
    examples: [
      { t: "Ile odłożyć dziś?", f: "=WAR.BIEŻĄCA(5%/12; 120; 0; 50000)", r: "-30 326,00 zł", n: "Aby po 10 latach mieć 50 000 zł przy 5% rocznie, dziś trzeba wpłacić około 30 326 zł." },
      { t: "Wycena serii płatności", f: "=WAR.BIEŻĄCA(6%; 5; -10000)", r: "42 123,00 zł", n: "Pięć płatności po 10 000 zł przy 6% jest warte dziś około 42 123 zł." },
      { t: "Porównanie z kosztem", f: "=WAR.BIEŻĄCA(6%; 5; -10000)-40000", r: "2 123,00 zł", n: "Dodatnia różnica oznacza, że inwestycja jest opłacalna przy przyjętej stopie." }
    ],
    tips: [
      "Stopa dyskontowa to Twoje „ile mogę zarobić gdzie indziej” — nie zawsze stopa kredytu.",
      "Do porównania projektów użyj NPV, które sumuje wiele różnych przepływów.",
      "Pamiętaj o spójności okresów, tak jak w PŁATNOŚĆ."
    ],
    watch: [
      "Wynik jest wrażliwy na stopę — małe zmiany mogą mocno zmienić wycenę.",
      "Znaki przepływów muszą być spójne.",
      "WAR.BIEŻĄCA nie uwzględnia ryzyka ani inflacji wprost."
    ],
    related: ["WAR.PRZYSZŁA", "NPV", "PŁATNOŚĆ"],
    tags: ["wartość", "dyskonto", "inwestycje"]
  },
  {
    name: "WAR.PRZYSZŁA",
    en: "FV",
    cat: "finance",
    level: 2,
    since: "Każda wersja",
    tagline: "Wartość przyszła oszczędności lub inwestycji.",
    about: [
      "WAR.PRZYSZŁA mówi, ile będzie warte dziś odłożone pieniądze po określonym czasie i stopie. To funkcja do planowania celów: „ile uzbieram, odkładając 500 zł miesięcznie przez 10 lat?”.",
      "Podobnie jak inne funkcje finansowe wymaga spójności okresów i konsekwencji znaków. Wpłaty własne najczęściej podaje się jako ujemne, a wynik wychodzi dodatni."
    ],
    syntax: "WAR.PRZYSZŁA(stopa; liczba_okresów; płatność; [wartość_bieżąca]; [typ])",
    args: [
      { n: "stopa", d: "Stopa w okresie.", req: true },
      { n: "liczba_okresów", d: "Liczba okresów.", req: true },
      { n: "płatność", d: "Stała wpłata w każdym okresie.", req: true },
      { n: "wartość_bieżąca", d: "Kwota startowa. Domyślnie 0.", req: false },
      { n: "typ", d: "0 = koniec okresu, 1 = początek.", req: false }
    ],
    returns: "Przyszłą wartość inwestycji.",
    examples: [
      { t: "Oszczędzanie miesięczne", f: "=WAR.PRZYSZŁA(4%/12; 120; -500)", r: "73 481,00 zł", n: "Odkładając 500 zł miesięcznie przez 10 lat przy 4% rocznie, uzbierasz około 73 481 zł." },
      { t: "Kapitał startowy", f: "=WAR.PRZYSZŁA(5%; 10; 0; -20000)", r: "32 578,00 zł", n: "20 000 zł ulokowane na 10 lat przy 5% wzrośnie do około 32 578 zł." },
      { t: "Wpłaty z góry", f: "=WAR.PRZYSZŁA(4%/12; 120; -500; 0; 1)", r: "73 726,00 zł", n: "Wpłaty na początku miesiąca dają nieco więcej." }
    ],
    tips: [
      "Do planowania celów użyj raczej „ile muszę odkładać” — to PŁATNOŚĆ z wartością przyszłą.",
      "Stopa realna = stopa nominalna minus inflacja (w przybliżeniu).",
      "Wynik to prognoza, nie gwarancja — rynki nie rosną równo."
    ],
    watch: [
      "Mieszanie okresów psuje wynik.",
      "Podatki i prowizje nie są uwzględniane.",
      "Przy stopie 0 funkcja zwróci po prostu sumę wpłat."
    ],
    related: ["WAR.BIEŻĄCA", "PŁATNOŚĆ", "STOPA"],
    tags: ["oszczędzanie", "prognoza", "inwestycje"]
  },
  {
    name: "STOPA",
    en: "RATE",
    cat: "finance",
    level: 3,
    since: "Każda wersja",
    tagline: "Oblicza stopę zwrotu lub oprocentowanie na podstawie przepływów.",
    about: [
      "STOPA szuka stopy, przy której bieżąca wartość przepływów równa się zero. Przydaje się, gdy znasz ratę i kwotę kredytu, ale nie znasz efektywnego oprocentowania.",
      "To funkcja iteracyjna: Excel próbuje kolejnych wartości, aż znajdzie rozwiązanie. Czasem potrzebuje podpowiedzi w postaci szacunku — szczególnie przy nietypowych przepływach."
    ],
    syntax: "STOPA(liczba_okresów; płatność; wartość_bieżąca; [wartość_przyszła]; [typ]; [szacunek])",
    args: [
      { n: "liczba_okresów", d: "Liczba rat.", req: true },
      { n: "płatność", d: "Rata w każdym okresie (ze znakiem).", req: true },
      { n: "wartość_bieżąca", d: "Kwota kredytu lub inwestycji.", req: true },
      { n: "wartość_przyszła", d: "Saldo końcowe. Domyślnie 0.", req: false },
      { n: "typ", d: "0 = koniec okresu, 1 = początek.", req: false },
      { n: "szacunek", d: "Punkt startowy iteracji. Domyślnie 10%.", req: false }
    ],
    returns: "Stopę w okresie lub #LICZBA!, jeśli iteracja nie zbiegnie.",
    examples: [
      { t: "Efektywne oprocentowanie", f: "=STOPA(60; -1980,12; 100000)*12", r: "7,00%", n: "Skoro rata wynosi 1 980,12 zł przy 100 000 zł na 60 miesięcy, roczne oprocentowanie to około 7%." },
      { t: "Stopa oszczędności", f: "=STOPA(120; -500; 0; 73481)", r: "0,33% miesięcznie", n: "Odkładając 500 zł przez 10 lat do 73 481 zł, miesięczna stopa to około 0,33%." },
      { t: "Z szacunkiem", f: "=STOPA(60; -1980,12; 100000; 0; 0; 0,01)*12", r: "7,00%", n: "Podanie szacunku pomaga, gdy domyślna iteracja nie znajduje rozwiązania." }
    ],
    tips: [
      "Pomnóż wynik przez liczbę okresów w roku, aby dostać stopę roczną.",
      "Jeśli dostajesz #LICZBA!, zmień szacunek lub sprawdź znaki przepływów.",
      "Do nieregularnych przepływów użyj XIRR, a nie STOPA."
    ],
    watch: [
      "Iteracja może nie zbiec się przy nierealistycznych danych.",
      "Znaki przepływów muszą być spójne.",
      "Wynik jest stopą nominalną w okresie, nie efektywną roczną."
    ],
    related: ["PŁATNOŚĆ", "LICZBA.OKRESÓW", "IRR"],
    tags: ["stopa", "oprocentowanie", "iteracja"]
  },
  {
    name: "LICZBA.OKRESÓW",
    en: "NPER",
    cat: "finance",
    level: 2,
    since: "Każda wersja",
    tagline: "Liczy, ile rat lub okresów potrzeba, aby osiągnąć cel.",
    about: [
      "LICZBA.OKRESÓW odpowiada na pytanie „jak długo?”. Znając ratę, stopę i kwotę, zwraca liczbę okresów potrzebnych do spłaty lub uzbierania celu.",
      "Wynik może być ułamkowy — Excel nie zaokrągla do pełnych miesięcy. W praktyce zwykle zaokrąglasz w górę, bo ostatnia rata musi być pełna."
    ],
    syntax: "LICZBA.OKRESÓW(stopa; płatność; wartość_bieżąca; [wartość_przyszła]; [typ])",
    args: [
      { n: "stopa", d: "Stopa w okresie.", req: true },
      { n: "płatność", d: "Stała rata lub wpłata.", req: true },
      { n: "wartość_bieżąca", d: "Kwota kredytu lub inwestycji.", req: true },
      { n: "wartość_przyszła", d: "Cel końcowy. Domyślnie 0.", req: false },
      { n: "typ", d: "0 = koniec okresu, 1 = początek.", req: false }
    ],
    returns: "Liczbę okresów (może być ułamkowa).",
    examples: [
      { t: "Spłata kredytu", f: "=LICZBA.OKRESÓW(7%/12; -1980,12; 100000)", r: "60", n: "Przy racie 1 980,12 zł kredyt spłaci się w 60 miesiącach." },
      { t: "Czas do celu", f: "=LICZBA.OKRESÓW(4%/12; -500; 0; 73481)", r: "120", n: "Odkładając 500 zł miesięcznie, cel 73 481 zł osiągniesz po 120 miesiącach." },
      { t: "Zaokrąglenie w górę", f: "=ZAOKR.DO.GÓRY(LICZBA.OKRESÓW(7%/12; -1980,12; 100000); 0)", r: "60", n: "W praktyce zawsze zaokrąglaj do pełnych okresów w górę." }
    ],
    tips: [
      "Pamiętaj o spójności stopy i okresów.",
      "Ułamkowy wynik oznacza, że ostatnia rata będzie inna.",
      "Do porównania wariantów użyj PŁATNOŚĆ i LICZBA.OKRESÓW razem."
    ],
    watch: [
      "Przy zbyt niskiej racie w stosunku do odsetek funkcja może nie mieć rozwiązania.",
      "Znaki przepływów muszą być spójne.",
      "Wynik nie uwzględnia nadpłat ani zmiennej stopy."
    ],
    related: ["PŁATNOŚĆ", "STOPA", "WAR.BIEŻĄCA"],
    tags: ["okresy", "spłata", "planowanie"]
  },
  {
    name: "NPV",
    en: "NPV",
    cat: "finance",
    level: 3,
    since: "Każda wersja",
    tagline: "Wartość bieżąca netto serii przyszłych przepływów.",
    about: [
      "NPV sumuje przyszłe przepływy pieniężne po zdyskontowaniu ich do dziś. Dodatni wynik oznacza, że projekt zwraca więcej, niż kosztuje kapitał.",
      "Ważny szczegół: NPV zakłada, że pierwszy przepływ występuje po pierwszym okresie. Nakład początkowy (zwykle w okresie 0) dodaje się osobno, poza funkcją."
    ],
    syntax: "NPV(stopa; wartość1; [wartość2]; …)",
    args: [
      { n: "stopa", d: "Stopa dyskontowa w okresie.", req: true },
      { n: "wartość1", d: "Przepływ w pierwszym okresie.", req: true },
      { n: "wartość2…", d: "Kolejne przepływy (do 254).", req: false }
    ],
    returns: "Wartość bieżącą netto przepływów.",
    examples: [
      { t: "Prosty projekt", f: "=NPV(10%; 30000; 40000; 50000)-100000", r: "-1 157,00 zł", n: "Nakład 100 000 zł, trzy przepływy. Ujemna NPV oznacza, że przy stopie 10% projekt się nie opłaca." },
      { t: "Bez nakładu", f: "=NPV(8%; B2:B6)", r: "wartość bieżąca", n: "Zakres przepływów z kolejnych okresów. Nakład dodaj osobno." },
      { t: "Porównanie stóp", f: "=NPV(12%; B2:B6)-C2", r: "decyzja", n: "Im wyższa stopa dyskontowa, tym niższa wartość przyszłych przepływów." }
    ],
    tips: [
      "Stopa dyskontowa powinna odzwierciedlać koszt kapitału lub wymaganą stopę zwrotu.",
      "Dodatnia NPV to argument za projektem, ale nie jedyny — liczy się też ryzyko.",
      "Do nieregularnych dat użyj XNPV."
    ],
    watch: [
      "NPV nie uwzględnia nakładu początkowego, jeśli go nie dodasz.",
      "Kolejność przepływów ma znaczenie.",
      "Nie porównuj NPV projektów o różnych skalach bez kontekstu."
    ],
    related: ["IRR", "WAR.BIEŻĄCA", "STOPA"],
    tags: ["NPV", "projekt", "dyskonto"]
  },
  {
    name: "IRR",
    en: "IRR",
    cat: "finance",
    level: 3,
    since: "Każda wersja",
    tagline: "Wewnętrzna stopa zwrotu — stopa, przy której NPV wynosi zero.",
    about: [
      "IRR to stopa zwrotu inwestycji liczona z przepływów. Mówi, ile procent „zarabia” projekt, zakładając reinwestycję przepływów po tej samej stopie.",
      "Porównujesz IRR z kosztem kapitału: jeśli IRR jest wyższe, projekt ma sens. Funkcja wymaga co najmniej jednego przepływu ujemnego i jednego dodatniego."
    ],
    syntax: "IRR(wartości; [szacunek])",
    args: [
      { n: "wartości", d: "Zakres przepływów, z co najmniej jedną wartością ujemną i dodatnią.", req: true },
      { n: "szacunek", d: "Punkt startowy iteracji. Domyślnie 10%.", req: false }
    ],
    returns: "Stopę zwrotu w okresie lub #LICZBA!.",
    examples: [
      { t: "IRR projektu", f: "=IRR(B2:B6)", r: "14,2%", n: "Przepływy: -100 000, 30 000, 40 000, 50 000, 20 000. Projekt zwraca około 14,2%." },
      { t: "Decyzja", f: '=JEŻELI(IRR(B2:B6)>8%; "inwestuj"; "odrzuć")', r: "inwestuj", n: "Porównanie z wymaganą stopą zwrotu 8%." },
      { t: "Z szacunkiem", f: "=IRR(B2:B6; 0,2)", r: "14,2%", n: "Szacunek pomaga, gdy iteracja nie chce zbiec." }
    ],
    tips: [
      "IRR zakłada reinwestycję po tej samej stopie — to mocne założenie.",
      "Do projektów o nieregularnych datach użyj XIRR.",
      "Zawsze zestawiaj IRR z NPV; sama stopa nie pokazuje skali zysku."
    ],
    watch: [
      "Może istnieć wiele IRR przy nietypowych przepływach.",
      "Brak przepływu ujemnego lub dodatniego daje błąd.",
      "Wysokie IRR przy małym nakładzie może wyglądać lepiej niż jest."
    ],
    related: ["NPV", "STOPA", "WAR.BIEŻĄCA"],
    tags: ["IRR", "zwrot", "projekty"]
  }
]);

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "CZY.BŁĄD",
    en: "ISERROR",
    cat: "info",
    level: 2,
    since: "Każda wersja",
    tagline: "Sprawdza, czy wynik jest dowolnym błędem.",
    about: [
      "CZY.BŁĄD zwraca PRAWDA dla każdego błędu: #N/D, #DZIEL/0!, #ARG!, #NAZWA?, #ADR!, #LICZBA!, #WARTOŚĆ!, #ROZMIAR! i nowszych.",
      "To funkcja diagnostyczna. W przeciwieństwie do JEŻELI.BŁĄD nie maskuje błędu — pozwala go wykryć, policzyć i pokazać w raporcie kontrolnym."
    ],
    syntax: "CZY.BŁĄD(wartość)",
    args: [
      { n: "wartość", d: "Formuła, odwołanie lub wartość do sprawdzenia.", req: true }
    ],
    returns: "PRAWDA lub FAŁSZ.",
    examples: [
      { t: "Wykryj błąd", f: "=CZY.BŁĄD(A2/B2)", r: "PRAWDA", n: "Jeśli B2 jest zerem lub puste, wynikiem będzie błąd i CZY.BŁĄD to potwierdzi." },
      { t: "Licz błędy w raporcie", f: "=SUMA.ILOCZYNÓW(--CZY.BŁĄD(B2:B100))", r: "3", n: "Podwójna negacja zamienia PRAWDA/FAŁSZ na 1/0." },
      { t: "Kontrola wyszukiwania", f: "=CZY.BŁĄD(X.WYSZUKAJ(A2; F:F; G:G))", r: "FAŁSZ", n: "FAŁSZ oznacza, że wartość została znaleziona." }
    ],
    tips: [
      "Do samego #N/D użyj CZY.BRAK — będzie precyzyjniej.",
      "CZY.BŁĄD obejmuje #N/D, CZY.BRAK tylko #N/D.",
      "Do liczenia błędów w zakresie użyj SUMA.ILOCZYNÓW lub ILE.JEŻELI z tablicą błędów."
    ],
    watch: [
      "Nie mówi, jaki to błąd — tylko że jakiś jest.",
      "Nie zastępuje naprawy danych.",
      "W nowym Excelu działa też na tablicach, zwracając tablicę PRAWDA/FAŁSZ."
    ],
    related: ["CZY.BRAK", "JEŻELI.BŁĄD", "I.BŁĄD"],
    tags: ["błędy", "kontrola", "diagnostyka"]
  },
  {
    name: "CZY.BRAK",
    en: "ISNA",
    cat: "info",
    level: 2,
    since: "Każda wersja",
    tagline: "Sprawdza, czy wynikiem jest konkretnie #N/D.",
    about: [
      "CZY.BRAK reaguje wyłącznie na #N/D — czyli „nie znaleziono”. Nie złapie dzielenia przez zero ani literówki w nazwie funkcji.",
      "To przydatne, gdy chcesz odróżnić „brak danych” od „błąd obliczeń”. W raportach sprzedażowych brak klienta w słowniku to inna sytuacja niż zepsuta formuła."
    ],
    syntax: "CZY.BRAK(wartość)",
    args: [
      { n: "wartość", d: "Formuła lub odwołanie.", req: true }
    ],
    returns: "PRAWDA dla #N/D, w przeciwnym razie FAŁSZ.",
    examples: [
      { t: "Brak w wyszukiwaniu", f: "=CZY.BRAK(X.WYSZUKAJ(A2; F:F; G:G))", r: "PRAWDA", n: "A2 nie występuje w kolumnie F." },
      { t: "Czytelny komunikat", f: '=JEŻELI(CZY.BRAK(X.WYSZUKAJ(A2;F:F;G:G)); "nowy klient"; X.WYSZUKAJ(A2;F:F;G:G))', r: "nowy klient", n: "Rozróżnia brak dopasowania od błędu w formule." },
      { t: "Inne błędy", f: "=CZY.BRAK(1/0)", r: "FAŁSZ", n: "Dzielenie przez zero to nie #N/D, więc funkcja mówi FAŁSZ." }
    ],
    tips: [
      "W duecie z I.BŁĄD daje precyzyjną kontrolę nad brakami.",
      "Do wszystkich błędów użyj CZY.BŁĄD.",
      "Nie myl CZY.BRAK z CZY.BŁĄD — nazwy są podobne, działanie różne."
    ],
    watch: [
      "Nie wykryje innych błędów.",
      "Może być mylone z „czy komórka jest pusta” — do pustki użyj warunku A2=\"\" albo ILE.PUSTYCH.",
      "Wynik #N/D musi faktycznie powstać — nie da się go wpisać jako tekst i wykryć."
    ],
    related: ["CZY.BŁĄD", "I.BŁĄD", "X.WYSZUKAJ"],
    tags: ["błędy", "brak", "wyszukiwanie"]
  },
  {
    name: "CZY.LICZBA",
    en: "ISNUMBER",
    cat: "info",
    level: 1,
    since: "Każda wersja",
    tagline: "Sprawdza, czy wartość jest liczbą.",
    about: [
      "CZY.LICZBA zwraca PRAWDA dla liczb, w tym dat i godzin, bo Excel przechowuje je jako liczby. Dla tekstu, wartości logicznych i błędów — FAŁSZ.",
      "To szybki sposób na wykrycie „liczb udających tekst” po imporcie. Jeśli CZY.LICZBA zwraca FAŁSZ dla kolumny kwot, wiesz, że SUMA ich nie policzy."
    ],
    syntax: "CZY.LICZBA(wartość)",
    args: [
      { n: "wartość", d: "Wartość, odwołanie lub formuła.", req: true }
    ],
    returns: "PRAWDA lub FAŁSZ.",
    examples: [
      { t: "Kontrola kwoty", f: "=CZY.LICZBA(D2)", r: "PRAWDA", n: "D2 zawiera prawdziwą liczbę, więc można ją sumować." },
      { t: "Data jest liczbą", f: "=CZY.LICZBA(A2)", r: "PRAWDA", n: "Data 14.12.2026 to liczba 46368 — dlatego CZY.LICZBA daje PRAWDA." },
      { t: "Liczba jako tekst", f: '=CZY.LICZBA("1200")', r: "FAŁSZ", n: "Tekst „1200” nie jest liczbą. Konwertuj przez WARTOŚĆ lub mnożenie przez 1." }
    ],
    tips: [
      "Do sprawdzania, czy komórka nie jest pusta, użyj A2<>\"\" lub ILE.NIEPUSTYCH.",
      "CZY.LICZBA bywa używana w walidacji i formatowaniu warunkowym.",
      "Do wykrywania dat użyj CZY.LICZBA — nie ma osobnej funkcji „CZY.DATA”."
    ],
    watch: [
      "PRAWDA/FAŁSZ nie są liczbami dla tej funkcji, choć Excel czasem traktuje je jak 1/0.",
      "Liczby zapisane jako tekst zwracają FAŁSZ.",
      "Błędy zwracają FAŁSZ, nie błąd."
    ],
    related: ["ILE.LICZB", "CZY.BŁĄD", "CZY.BRAK"],
    tags: ["typy", "kontrola", "import"]
  },
  {
    name: "ILE.NIEPUSTYCH",
    en: "COUNTA",
    cat: "info",
    level: 1,
    since: "Każda wersja",
    tagline: "Liczy niepuste komórki — tekst, liczby, daty, błędy.",
    about: [
      "ILE.NIEPUSTYCH liczy wszystko, co nie jest puste. W odróżnieniu od ILE.LICZB nie interesuje się typem. To funkcja do sprawdzania kompletności: ile wierszy ma wpisaną nazwę, ile odpowiedzi przyszło w ankiecie.",
      "Uwaga: komórka z formułą zwracającą „” jest technicznie niepusta, więc ILE.NIEPUSTYCH ją policzy, mimo że wygląda na pustą."
    ],
    syntax: "ILE.NIEPUSTYCH(wartość1; [wartość2]; …)",
    args: [
      { n: "wartość1", d: "Zakres lub wartość.", req: true },
      { n: "wartość2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Liczbę niepustych komórek.",
    examples: [
      { t: "Kompletność formularza", f: "=ILE.NIEPUSTYCH(B2:B200)", r: "187", n: "187 wierszy ma wpisaną nazwę. Pozostałe 13 jest pustych." },
      { t: "Różnica typów", f: "=ILE.NIEPUSTYCH(D2:D200)-ILE.LICZB(D2:D200)", r: "14", n: "14 komórek zawiera coś, co nie jest liczbą — prawdopodobnie tekst." },
      { t: "Liczenie nagłówków", f: "=ILE.NIEPUSTYCH(A1:Z1)", r: "12", n: "Szybka kontrola, ile kolumn ma nagłówek." }
    ],
    tips: [
      "Do liczenia tylko liczb użyj ILE.LICZB.",
      "Do liczenia pustych użyj ILE.PUSTYCH.",
      "W tabelach przestawnych liczba niepustych to domyślna agregacja tekstu."
    ],
    watch: [
      "Formuły zwracające „” są liczone jako niepuste.",
      "Spacje też są niepuste.",
      "Błędy są liczone — to nie jest licznik poprawnych wartości."
    ],
    related: ["ILE.LICZB", "ILE.PUSTYCH", "CZY.LICZBA"],
    tags: ["liczenie", "kompletność", "ankiety"]
  },
  {
    name: "ILE.PUSTYCH",
    en: "COUNTBLANK",
    cat: "info",
    level: 1,
    since: "Excel 2007+",
    tagline: "Liczy puste komórki w zakresie.",
    about: [
      "ILE.PUSTYCH zlicza komórki, które są puste lub zawierają formułę zwracającą „”. To funkcja kontrolna do wykrywania braków w danych.",
      "W przeciwieństwie do ILE.NIEPUSTYCH patrzy na wynik, a nie na „czy jest formuła”. Dzięki temu pokaże luki również w kolumnach wyliczanych."
    ],
    syntax: "ILE.PUSTYCH(zakres)",
    args: [
      { n: "zakres", d: "Zakres do sprawdzenia.", req: true }
    ],
    returns: "Liczbę pustych komórek.",
    examples: [
      { t: "Braki w danych", f: "=ILE.PUSTYCH(D2:D200)", r: "14", n: "Czternaście wierszy nie ma kwoty." },
      { t: "Kontrola jakości", f: '=JEŻELI(ILE.PUSTYCH(A2:F200)>0; "są braki"; "komplet")', r: "są braki", n: "Prosty audyt przed raportem." },
      { t: "Pustka z formuły", f: '=ILE.PUSTYCH(A2:A10)', r: "3", n: "Liczy też komórki, których formuła zwraca „”. To ważne przy kolumnach wyliczanych." }
    ],
    tips: [
      "Aby sprawdzić pojedynczą komórkę, użyj warunku =A2=\"\"; do całego zakresu — ILE.PUSTYCH.",
      "Puste komórki w tabeli mogą psuć wykresy i tabele przestawne.",
      "W Power Query braki są reprezentowane jako null — czyść je przed załadowaniem."
    ],
    watch: [
      "Spacja to nie pustka.",
      "Formuła zwracająca „” jest liczona jako pusta.",
      "Zakres musi być prawidłowy; funkcja nie przyjmuje wielu zakresów."
    ],
    related: ["ILE.NIEPUSTYCH", "CZY.LICZBA", "USUŃ.ZBĘDNE.ODSTĘPY"],
    tags: ["pustki", "kontrola", "dane"]
  }
]);

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "FILTRUJ",
    en: "FILTER",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Zwraca tylko wiersze spełniające warunek — żywy filtr w formule.",
    about: [
      "FILTRUJ tworzy dynamiczną tablicę z wierszy, które spełniają warunek. Wynik rozlewa się na sąsiednie komórki i aktualizuje się, gdy zmienią się dane.",
      "To jak filtr w tabeli, ale bez klikania i z możliwością dalszego przetwarzania. Świetnie nadaje się do paneli, list „top” i raportów sterowanych komórką.",
      "Jeśli nic nie pasuje, możesz podać komunikat zamiast błędu #KALK!."
    ],
    syntax: "FILTRUJ(tablica; warunek; [jeśli_puste])",
    args: [
      { n: "tablica", d: "Zakres lub tablica do przefiltrowania.", req: true },
      { n: "warunek", d: "Tablica PRAWDA/FAŁSZ o tej samej wysokości co tablica.", req: true },
      { n: "jeśli_puste", d: "Co zwrócić, gdy nic nie pasuje.", req: false }
    ],
    returns: "Przefiltrowaną tablicę.",
    examples: [
      { t: "Wiersze dla regionu", f: '=FILTRUJ(A2:D200; B2:B200="Północ"; "brak danych")', r: "tabela", n: "Zwraca wszystkie kolumny A:D tylko dla wierszy, gdzie B = Północ." },
      { t: "Dwa warunki", f: '=FILTRUJ(A2:D200; (B2:B200="Północ")*(D2:D200>1000); "brak")', r: "tabela", n: "Mnożenie warunków działa jak ORAZ. Do LUB użyj dodawania." },
      { t: "Tylko wybrane kolumny", f: "=FILTRUJ(INDEKS(A2:D200; 0; {1;4}); B2:B200=\"Północ\"; \"\")", r: "dwie kolumny", n: "INDEKS z numerem wiersza 0 i tablicą kolumn zawęża wynik do kolumn A i D." }
    ],
    tips: [
      "Warunek musi mieć tyle samo wierszy co tablica; przy niezgodności dostaniesz #WARTOŚĆ!.",
      "Do sortowania wyniku opakuj FILTRUJ w SORTUJ.",
      "Zostaw wolne miejsce po prawej i pod spodem — wynik się rozlewa."
    ],
    watch: [
      "Wynik jest dynamiczny; nadpisanie komórek w obszarze rozlania da #ROZLANIE!.",
      "Nie działa w starszych wersjach Excela.",
      "Bardzo duże tablice mogą spowalniać skoroszyt."
    ],
    related: ["SORTUJ", "UNIKAT", "SORTUJ.WG"],
    tags: ["filtrowanie", "tablice", "raporty"]
  },
  {
    name: "SORTUJ",
    en: "SORT",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Sortuje zakres formułą, bez zmieniania danych źródłowych.",
    about: [
      "SORTUJ zwraca posortowaną kopię tablicy. Dane źródłowe pozostają nietknięte, a wynik aktualizuje się automatycznie.",
      "Możesz sortować po wybranej kolumnie, rosnąco lub malejąco, a także sortować wiersze zamiast kolumn. To wygodne w dashboardach, gdzie kolejność ma znaczenie, a nie chcesz ruszać bazy."
    ],
    syntax: "SORTUJ(tablica; [indeks_sortowania]; [kolejność]; [według_kolumny])",
    args: [
      { n: "tablica", d: "Zakres lub tablica do posortowania.", req: true },
      { n: "indeks_sortowania", d: "Numer kolumny/wiersza, po którym sortować. Domyślnie 1.", req: false },
      { n: "kolejność", d: "1 = rosnąco, -1 = malejąco.", req: false },
      { n: "według_kolumny", d: "FAŁSZ = sortuj wiersze (domyślnie), PRAWDA = sortuj kolumny.", req: false }
    ],
    returns: "Posortowaną tablicę.",
    examples: [
      { t: "Sortowanie po kwocie", f: "=SORTUJ(A2:D200; 4; -1)", r: "tabela", n: "Sortuje wiersze malejąco po czwartej kolumnie zakresu." },
      { t: "Sortowanie po nazwie", f: "=SORTUJ(A2:D200; 1; 1)", r: "tabela", n: "Rosnąco po pierwszej kolumnie." },
      { t: "Z filtrem", f: '=SORTUJ(FILTRUJ(A2:D200; B2:B200="Północ"); 4; -1)', r: "tabela", n: "Najpierw filtruj, potem sortuj — klasyczny duet raportowy." }
    ],
    tips: [
      "Numer kolumny liczony jest względem tablicy, nie arkusza.",
      "Do sortowania po kolumnie spoza wyniku użyj SORTUJ.WG.",
      "Sortowanie tekstu zależy od ustawień regionalnych — polskie znaki mogą wypaść inaczej niż oczekujesz."
    ],
    watch: [
      "To kopia, nie zmiana źródła.",
      "Obszar rozlania musi być pusty.",
      "Przy duplikatach kolejność może być nieprzewidywalna."
    ],
    related: ["SORTUJ.WG", "FILTRUJ", "UNIKAT"],
    tags: ["sortowanie", "tablice", "raporty"]
  },
  {
    name: "SORTUJ.WG",
    en: "SORTBY",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Sortuje tablicę według innej tablicy lub kilku kluczy.",
    about: [
      "SORTUJ.WG pozwala sortować dane po kolumnie, której nie ma w wyniku — albo po kilku kluczach naraz. Podajesz tablicę do zwrócenia i tablice kluczy.",
      "To odpowiednik sortowania wielopoziomowego w tabeli, ale w formule. Klucze muszą mieć tyle samo wierszy co sortowana tablica."
    ],
    syntax: "SORTUJ.WG(tablica; tablica_kluczy1; [kolejność1]; [tablica_kluczy2; kolejność2]; …)",
    args: [
      { n: "tablica", d: "Co zwrócić (może być wycinek kolumn).", req: true },
      { n: "tablica_kluczy1", d: "Wartości, po których sortować.", req: true },
      { n: "kolejność1", d: "1 = rosnąco, -1 = malejąco.", req: false },
      { n: "tablica_kluczy2…", d: "Kolejne klucze sortowania.", req: false }
    ],
    returns: "Posortowaną tablicę.",
    examples: [
      { t: "Sortuj po kolumnie poza wynikiem", f: "=SORTUJ.WG(A2:B200; D2:D200; -1)", r: "tabela", n: "Zwraca kolumny A:B, ale sortuje po D." },
      { t: "Dwa klucze", f: "=SORTUJ.WG(A2:D200; B2:B200; 1; D2:D200; -1)", r: "tabela", n: "Najpierw region rosnąco, a w ramach regionu kwota malejąco." },
      { t: "Z filtrem", f: '=SORTUJ.WG(FILTRUJ(A2:D200; D2:D200>1000); D2:D200; -1)', r: "tabela", n: "Filtruj duże zamówienia i posortuj je od największego." }
    ],
    tips: [
      "Używaj tego, gdy kolejność wyniku ma zależeć od kolumny, której nie chcesz pokazywać.",
      "Klucze muszą mieć ten sam rozmiar co tablica.",
      "Do prostego sortowania po kolumnie w wyniku wystarczy SORTUJ."
    ],
    watch: [
      "Nie pomyl kolejności argumentów: najpierw wynik, potem klucz.",
      "Zbyt wiele kluczy utrudnia czytanie formuły — rozważ LET.",
      "Obszar rozlania musi być wolny."
    ],
    related: ["SORTUJ", "FILTRUJ", "UNIKAT"],
    tags: ["sortowanie", "klucze", "tablice"]
  },
  {
    name: "UNIKAT",
    en: "UNIQUE",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Zwraca unikalne wartości z zakresu — listę bez duplikatów.",
    about: [
      "UNIKAT buduje listę wartości, które występują tylko raz w sensie unikalności: każde po raz pierwszy. To najszybszy sposób na listę regionów, kategorii czy klientów bez tabeli przestawnej.",
      "Wynik jest dynamiczny — gdy pojawi się nowa kategoria, lista sama się wydłuży. Możesz też poprosić tylko o wartości występujące dokładnie raz."
    ],
    syntax: "UNIKAT(tablica; [według_kolumny]; [tylko_jednorazowe])",
    args: [
      { n: "tablica", d: "Zakres lub tablica.", req: true },
      { n: "według_kolumny", d: "FAŁSZ = unikalne wiersze (domyślnie), PRAWDA = unikalne kolumny.", req: false },
      { n: "tylko_jednorazowe", d: "PRAWDA = tylko wartości, które występują dokładnie raz.", req: false }
    ],
    returns: "Tablicę unikalnych wartości.",
    examples: [
      { t: "Lista regionów", f: "=UNIKAT(B2:B200)", r: "Północ | Południe | Zachód", n: "Każdy region pojawia się raz, w kolejności pierwszego wystąpienia." },
      { t: "Posortowana lista", f: "=SORTUJ(UNIKAT(B2:B200))", r: "alfabetycznie", n: "Połączenie z SORTUJ daje listę bez duplikatów i w porządku." },
      { t: "Tylko jednorazowe", f: "=UNIKAT(B2:B200; FAŁSZ; PRAWDA)", r: "rzadkie wartości", n: "Zwraca wyłącznie wartości, które występują dokładnie raz — przydatne do wykrywania anomalii." }
    ],
    tips: [
      "Do listy rozwijanej użyj UNIKAT + SORTUJ i wskaż wynik jako źródło walidacji (jeśli wersja na to pozwala).",
      "UNIKAT nie liczy częstości — do tego użyj ILE.JEŻELI lub tabeli przestawnej.",
      "Pamiętaj o wolnym miejscu na wynik."
    ],
    watch: [
      "Wynik nie jest sortowany automatycznie.",
      "Wartości tekstowe różniące się spacją lub wielkością liter są traktowane jako różne.",
      "Starsze wersje Excela nie obsługują tej funkcji."
    ],
    related: ["SORTUJ", "FILTRUJ", "ILE.JEŻELI"],
    tags: ["unikalne", "listy", "duplikaty"]
  },
  {
    name: "SEKWENCJA",
    en: "SEQUENCE",
    cat: "arrays",
    level: 2,
    since: "Excel 365 / 2021",
    tagline: "Generuje ciąg liczb — wiersze, kolumny lub siatkę.",
    about: [
      "SEKWENCJA tworzy tablicę liczb: 1, 2, 3… albo 10, 20, 30… Możesz określić liczbę wierszy, kolumn, wartość startową i krok.",
      "To funkcja pomocnicza do budowy kalendarzy, numeracji, siatek i testów. W połączeniu z DATA i DZIEŃ.TYG potrafi zbudować cały kalendarz miesięczny."
    ],
    syntax: "SEKWENCJA(wiersze; [kolumny]; [start]; [krok])",
    args: [
      { n: "wiersze", d: "Ile wierszy wygenerować.", req: true },
      { n: "kolumny", d: "Ile kolumn. Domyślnie 1.", req: false },
      { n: "start", d: "Pierwsza wartość. Domyślnie 1.", req: false },
      { n: "krok", d: "O ile zwiększać. Domyślnie 1.", req: false }
    ],
    returns: "Tablicę liczb.",
    examples: [
      { t: "1 do 10", f: "=SEKWENCJA(10)", r: "1…10", n: "Pionowa lista dziesięciu liczb." },
      { t: "Parzyste do 20", f: "=SEKWENCJA(10; 1; 2; 2)", r: "2, 4, 6…20", n: "Start 2, krok 2." },
      { t: "Siatka 3×3", f: "=SEKWENCJA(3; 3)", r: "1 2 3 / 4 5 6 / 7 8 9", n: "Wypełnia wiersze kolejnymi liczbami." },
      { t: "Kalendarz", f: "=DATA(2026;12;1)+SEKWENCJA(31)-1", r: "daty grudnia", n: "Jedna formuła generuje wszystkie dni miesiąca." }
    ],
    tips: [
      "SEKWENCJA świetnie współpracuje z INDEKS: =INDEKS(lista; SEKWENCJA(5)) zwraca pierwsze pięć elementów.",
      "Do numeracji przefiltrowanych wyników użyj SEKWENCJA(ILE.WIERSZY(wynik)).",
      "Krok może być ułamkowy lub ujemny."
    ],
    watch: [
      "Zbyt duża sekwencja może zalać arkusz — uważaj z rozmiarem.",
      "Liczba wierszy musi być dodatnia.",
      "Wynik jest tablicą; nie nadpisuj obszaru rozlania."
    ],
    related: ["FILTRUJ", "SORTUJ", "DATA"],
    tags: ["ciągi", "kalendarz", "tablice"]
  },
  {
    name: "LET",
    en: "LET",
    cat: "arrays",
    level: 3,
    since: "Excel 365 / 2021",
    tagline: "Nadaje nazwy fragmentom formuły, żeby nie powtarzać obliczeń.",
    about: [
      "LET pozwala zdefiniować zmienne wewnątrz formuły. Zamiast pisać to samo odwołanie pięć razy, nazywasz je raz i używasz dalej. Formuła staje się krótsza, szybsza i czytelniejsza.",
      "To jak notatki na marginesie: „niech cena oznacza B2, a VAT oznacza 23%”. Potem liczysz z tych nazw. Zakres nazw jest lokalny — nie koliduje z nazwami w skoroszycie."
    ],
    syntax: "LET(nazwa1; wartość1; [nazwa2; wartość2]; …; obliczenie)",
    args: [
      { n: "nazwa1", d: "Dowolna nazwa zmiennej (bez spacji).", req: true },
      { n: "wartość1", d: "Wartość lub formuła przypisana do nazwy.", req: true },
      { n: "nazwa2…", d: "Kolejne pary nazwa–wartość.", req: false },
      { n: "obliczenie", d: "Ostatni argument — wynik całej formuły.", req: true }
    ],
    returns: "Wynik obliczenia.",
    examples: [
      { t: "Cena z VAT", f: "=LET(cena; B2; stawka; 0,23; cena*(1+stawka))", r: "24,60", n: "Dwie nazwy i wynik. Czytelniej niż B2*(1+0,23)." },
      { t: "Koniec powtórzeń", f: '=LET(dane; FILTRUJ(A2:D200; B2:B200="Północ"); suma; SUMA(INDEKS(dane; 0; 4)); JEŻELI(suma>0; suma; "brak"))', r: "18 940,00 zł", n: "Filtrujesz raz, a potem używasz wyniku dwa razy." },
      { t: "Czytelny próg", f: '=LET(kwota; D2; prog; 1000; JEŻELI(kwota>=prog; "duże"; "małe"))', r: "duże", n: "Nazwy opisują sens, a nie adresy komórek." }
    ],
    tips: [
      "Nazywaj zmienne rzeczownikami: cena, prog, data_startu — nie a, b, x.",
      "LET nie może odwoływać się do nazwy zdefiniowanej później.",
      "W połączeniu z LAMBDA buduje czytelne funkcje własne."
    ],
    watch: [
      "Wymaga Excela 365/2021 — w starszych wersjach formuła nie zadziała.",
      "Nazwy nie mogą zawierać spacji ani zaczynać się od cyfry.",
      "Nie nadużywaj LET do ukrywania złożoności — czasem lepszy jest helper column."
    ],
    related: ["LAMBDA", "FILTRUJ", "X.WYSZUKAJ"],
    tags: ["czytelność", "zmienne", "wydajność"]
  },
  {
    name: "LAMBDA",
    en: "LAMBDA",
    cat: "arrays",
    level: 3,
    since: "Excel 365",
    tagline: "Tworzy własną funkcję bez VBA.",
    about: [
      "LAMBDA pozwala zdefiniować funkcję z parametrami i zapisać ją w Menedżerze nazw. Potem używasz jej jak wbudowanej: =MOJ_PODATEK(A2) zamiast powtarzania długiej formuły.",
      "To duży krok w stronę „programowania” w Excelu bez makr. Funkcja może przyjmować wiele argumentów, a w nowszych wersjach nawet wywoływać samą siebie (rekurencja).",
      "Bez zapisania w nazwie LAMBDA jest tylko anonimową funkcją — od razu wywołujesz ją w nawiasach."
    ],
    syntax: "LAMBDA(parametr1; [parametr2]; …; obliczenie)",
    args: [
      { n: "parametr1", d: "Nazwa pierwszego argumentu.", req: true },
      { n: "parametr2…", d: "Kolejne parametry (do 253).", req: false },
      { n: "obliczenie", d: "Formuła zwracająca wynik, używająca parametrów.", req: true }
    ],
    returns: "Funkcję, którą można wywołać lub zapisać jako nazwę.",
    examples: [
      { t: "Anonimowe wywołanie", f: "=LAMBDA(x; x*2)(5)", r: "10", n: "Definiujesz funkcję i od razu ją wywołujesz. Wynik to 10." },
      { t: "Zapis w nazwie", f: "=LAMBDA(cena; vat; cena*(1+vat))", r: "funkcja CENA_BRUTTO", n: "W Menedżerze nazw (Ctrl+F3) utwórz nazwę CENA_BRUTTO i wklej tę formułę. Potem używaj =CENA_BRUTTO(A2; 0,23)." },
      { t: "Własny trim", f: '=LAMBDA(t; USUŃ.ZBĘDNE.ODSTĘPY(PODSTAW(t; ZNAK(160); " ")))', r: "funkcja CZYSTY_TEKST", n: "Funkcja czyści zwykłe i niełamliwe spacje." }
    ],
    tips: [
      "Zapisuj funkcje w nazwach z przedrostkiem, np. moj_ — łatwiej je znaleźć.",
      "Dokumentuj parametry w komentarzu lub osobnym arkuszu — LAMBDA nie ma podpowiedzi.",
      "Testuj na małych danych; błąd w LAMBDA trudniej zlokalizować."
    ],
    watch: [
      "LAMBDA bez zapisania w nazwie nie może być użyta gdzie indziej.",
      "Rekurencja wymaga warunku stopu, inaczej Excel się zapętli.",
      "Nie wszystkie funkcje kontekstu (np. odwołania do arkusza) działają w LAMBDA tak, jak oczekujesz."
    ],
    related: ["LET", "FILTRUJ", "SEKWENCJA"],
    tags: ["własne funkcje", "bez VBA", "zaawansowane"]
  }
]);
