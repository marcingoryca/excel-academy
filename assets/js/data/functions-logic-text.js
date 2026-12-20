/* ============================================================
   ARKUSZ — katalog funkcji: logika i tekst
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "JEŻELI",
    en: "IF",
    cat: "logic",
    level: 1,
    since: "Każda wersja",
    tagline: "Podejmuje decyzję: jeśli warunek, to jedno, w przeciwnym razie drugie.",
    about: [
      "JEŻELI to rozgałęzienie na skrzyżowaniu. Sprawdza warunek, a potem wybiera jedną z dwóch ścieżek. Warunek musi dawać PRAWDA albo FAŁSZ — Excel sam zamienia liczby i teksty na wartości logiczne.",
      "Można je zagnieżdżać, ale każdy poziom utrudnia czytanie. W nowszych wersjach zamiast pięciu JEŻELI w środku lepiej użyć WARUNKI albo PRZEŁĄCZ."
    ],
    syntax: "JEŻELI(test_logiczny; wartość_jeżeli_prawda; [wartość_jeżeli_fałsz])",
    args: [
      { n: "test_logiczny", d: "Warunek, np. A2>100 albo B2=\"Północ\".", req: true },
      { n: "wartość_jeżeli_prawda", d: "Co zwrócić, gdy warunek jest spełniony.", req: true },
      { n: "wartość_jeżeli_fałsz", d: "Co zwrócić w przeciwnym razie. Domyślnie FAŁSZ.", req: false }
    ],
    returns: "Jedną z dwóch wartości — dowolnego typu.",
    examples: [
      { t: "Próg sprzedaży", f: '=JEŻELI(D2>=1000; "cel"; "poniżej")', r: "cel", n: "Jeśli kwota w D2 to co najmniej 1000, pojawi się „cel”." },
      { t: "Dwa progi (zagnieżdżenie)", f: '=JEŻELI(D2>=2000; "A"; JEŻELI(D2>=1000; "B"; "C"))', r: "B", n: "Działa, ale przy trzech i więcej progach WARUNKI będzie czytelniejsze." },
      { t: "Pusty wynik zamiast zera", f: '=JEŻELI(A2=""; ""; A2*1,23)', r: "24,60", n: "Zanim policzysz, sprawdź, czy komórka nie jest pusta. Unikniesz mylących zer." },
      { t: "Warunek tekstowy", f: '=JEŻELI(B2="Północ"; "priorytet"; "standard")', r: "priorytet", n: "Porównanie tekstów nie rozróżnia wielkości liter." }
    ],
    tips: [
      "Warunki łącz przez ORAZ / LUB, zamiast zagnieżdżać kolejne JEŻELI.",
      "Nie pisz =JEŻELI(A2>0;PRAWDA;FAŁSZ) — wystarczy =A2>0.",
      "W nowym Excelu WARUNKI czyta się jak listę przypadków: warunek1 → wynik1, warunek2 → wynik2."
    ],
    watch: [
      "Cudzysłowy wokół tekstu są obowiązkowe, wokół liczb — nie.",
      "„100” (tekst) i 100 (liczba) to nie to samo.",
      "Zbyt głębokie zagnieżdżenia trudno utrzymać — podziel formułę na kolumny pomocnicze lub użyj LET."
    ],
    related: ["WARUNKI", "PRZEŁĄCZ", "ORAZ", "JEŻELI.BŁĄD"],
    tags: ["warunki", "decyzje", "podstawy"]
  },
  {
    name: "WARUNKI",
    en: "IFS",
    cat: "logic",
    level: 2,
    since: "Excel 2019 / 365",
    tagline: "Wiele warunków w jednej formule — bez zagnieżdżania JEŻELI.",
    about: [
      "WARUNKI sprawdza warunki po kolei i zwraca wynik pierwszego spełnionego. To jak lista przypadków w instrukcji obsługi: „jeśli A, zrób to; jeśli B, zrób tamto”.",
      "Kolejność ma ogromne znaczenie. Jeśli najpierw sprawdzisz „>0”, to warunek „>1000” nigdy nie zdąży zadziałać dla wartości 1200. Zawsze ustawiaj progi od najbardziej szczegółowego do najbardziej ogólnego."
    ],
    syntax: "WARUNKI(warunek1; wynik1; [warunek2; wynik2]; …; [PRAWDA; wynik_domyślny])",
    args: [
      { n: "warunek1", d: "Pierwszy test logiczny.", req: true },
      { n: "wynik1", d: "Wynik, jeśli warunek1 jest prawdziwy.", req: true },
      { n: "warunek2…", d: "Kolejne pary warunek–wynik (do 127).", req: false },
      { n: "PRAWDA; wynik", d: "Ostatnia para jako zabezpieczenie domyślne.", req: false }
    ],
    returns: "Wynik pierwszego spełnionego warunku lub #N/D, jeśli żaden nie pasuje.",
    examples: [
      { t: "Progi sprzedaży", f: '=WARUNKI(D2>=2000; "A"; D2>=1000; "B"; PRAWDA; "C")', r: "B", n: "Kolejność od najwyższego progu. Ostatnia para PRAWDA łapie wszystko pozostałe." },
      { t: "Status zamówienia", f: '=WARUNKI(F2="zrealizowane"; "OK"; F2="anulowane"; "STOP"; PRAWDA; "w toku")', r: "OK", n: "Czytelniejsze niż trzy zagnieżdżone JEŻELI." },
      { t: "Brak zabezpieczenia", f: '=WARUNKI(D2>1000; "duże")', r: "#N/D", n: "Gdy żaden warunek nie pasuje, wynikiem jest błąd. Dodaj parę PRAWDA; „małe”, jeśli to możliwe." }
    ],
    tips: [
      "Zawsze dodawaj ostatnią parę PRAWDA; wynik_domyślny, chyba że błąd jest zamierzony.",
      "Jeśli warunków jest bardzo dużo lub dotyczą jednej wartości, użyj PRZEŁĄCZ.",
      "Progi trzymaj w komórkach — WARUNKI(D2>=$F$2; …) łatwiej zmienić."
    ],
    watch: [
      "Kolejność warunków zmienia wynik.",
      "Brak dopasowania daje #N/D.",
      "W starszych wersjach Excela funkcja może być niedostępna — wtedy zostaje JEŻELI."
    ],
    related: ["JEŻELI", "PRZEŁĄCZ", "LUB"],
    tags: ["warunki", "progi", "czytelność"]
  },
  {
    name: "PRZEŁĄCZ",
    en: "SWITCH",
    cat: "logic",
    level: 2,
    since: "Excel 2019 / 365",
    tagline: "Wybiera wynik na podstawie dokładnej wartości wyrażenia.",
    about: [
      "PRZEŁĄCZ działa jak rozdzielnia: bierze jedną wartość i porównuje ją z listą możliwości. To wygodniejsze niż kilka JEŻELI, gdy sprawdzasz konkretne kody, kategorie czy nazwy.",
      "W przeciwieństwie do WARUNKI nie budujesz porównań („>=1000”), tylko podajesz wartość i jej wynik. Na końcu możesz dodać wartość domyślną."
    ],
    syntax: "PRZEŁĄCZ(wyrażenie; wartość1; wynik1; [wartość2; wynik2]; …; [wartość_domyślna])",
    args: [
      { n: "wyrażenie", d: "Wartość lub formuła, którą porównujesz.", req: true },
      { n: "wartość1", d: "Pierwszy możliwy wariant.", req: true },
      { n: "wynik1", d: "Co zwrócić, gdy wyrażenie równa się wartości1.", req: true },
      { n: "wartość_domyślna", d: "Ostatni, opcjonalny argument — wynik bez dopasowania.", req: false }
    ],
    returns: "Wynik dopasowanego wariantu, wartość domyślną lub #N/D.",
    examples: [
      { t: "Kod regionu", f: '=PRZEŁĄCZ(B2; "N"; "Północ"; "S"; "Południe"; "W"; "Zachód"; "inny")', r: "Północ", n: "Ostatni argument to wartość domyślna dla nieznanych kodów." },
      { t: "Miesiąc na kwartał", f: '=PRZEŁĄCZ(MIESIĄC(A2); 1; "Q1"; 2; "Q1"; 3; "Q1"; 4; "Q2"; 5; "Q2"; 6; "Q2"; "Q3/Q4")', r: "Q1", n: "Działa, ale przy większej liczbie wariantów lepsza będzie tabela mapująca." },
      { t: "Brak dopasowania", f: '=PRZEŁĄCZ(B2; "N"; "Północ"; "S"; "Południe")', r: "#N/D", n: "Bez wartości domyślnej nieznany kod zwraca błąd." }
    ],
    tips: [
      "Do mapowania wielu wartości użyj tabeli słownikowej + X.WYSZUKAJ — łatwiej ją rozszerzać.",
      "Wartości muszą być dokładne; PRZEŁĄCZ nie obsługuje wildcardów.",
      "Wartość domyślna jest opcjonalna, ale w praktyce prawie zawsze warto ją dodać."
    ],
    watch: [
      "To nie jest „switch” z programowania — nie ma fall-through ani zakresów.",
      "Porównania tekstowe nie rozróżniają wielkości liter.",
      "Bardzo długie listy utrudniają utrzymanie — rozważ tabelę mapującą."
    ],
    related: ["WARUNKI", "JEŻELI", "X.WYSZUKAJ"],
    tags: ["kategorie", "mapowanie", "kody"]
  },
  {
    name: "ORAZ",
    en: "AND",
    cat: "logic",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca PRAWDA tylko wtedy, gdy wszystkie warunki są spełnione.",
    about: [
      "ORAZ to logika „i”. Wszystkie warunki muszą być prawdziwe naraz. Jeśli choć jeden zawiedzie, wynikiem jest FAŁSZ.",
      "Najczęściej używa się jej wewnątrz JEŻELI, WARUNKI lub formatowania warunkowego. Sama w sobie zwraca tylko PRAWDA/FAŁSZ — czasem to wystarcza, np. w kolumnie kontrolnej."
    ],
    syntax: "ORAZ(warunek1; [warunek2]; …)",
    args: [
      { n: "warunek1", d: "Test logiczny lub wartość logiczna.", req: true },
      { n: "warunek2…", d: "Kolejne warunki (do 255).", req: false }
    ],
    returns: "PRAWDA, gdy wszystkie warunki są prawdziwe; w przeciwnym razie FAŁSZ.",
    examples: [
      { t: "Dwa warunki", f: "=ORAZ(D2>=1000; B2=\"Północ\")", r: "PRAWDA", n: "Kwota co najmniej 1000 i region Północ — dopiero razem dają PRAWDA." },
      { t: "W JEŻELI", f: '=JEŻELI(ORAZ(D2>=1000; B2="Północ"); "priorytet"; "standard")', r: "priorytet", n: "ORAZ odpowiada za warunek, JEŻELI za wybór wyniku." },
      { t: "Zakres dat", f: "=ORAZ(A2>=DATA(2026;1;1); A2<=DATA(2026;3;31))", r: "PRAWDA", n: "Data mieści się w pierwszym kwartale 2026." }
    ],
    tips: [
      "W nowym Excelu możesz mnożyć warunki: (D2>=1000)*(B2=\"Północ\") — to też AND, przydatne w tablicach.",
      "Do formatowania warunkowego używaj ORAZ bez JEŻELI — reguła sama ocenia PRAWDA/FAŁSZ.",
      "Pamiętaj, że ORAZ z pustą komórką może dać FAŁSZ — sprawdzaj puste wartości."
    ],
    watch: [
      "ORAZ nie działa poprawnie z zakresami w starszych wersjach Excela bez tablicy.",
      "Wszystkie argumenty muszą być warunkami; liczby 0/1 też są akceptowane.",
      "Nie myl ORAZ (wszystko) z LUB (cokolwiek)."
    ],
    related: ["LUB", "NIE", "JEŻELI"],
    tags: ["logika", "warunki", "AND"]
  },
  {
    name: "LUB",
    en: "OR",
    cat: "logic",
    level: 1,
    since: "Każda wersja",
    tagline: "Zwraca PRAWDA, gdy choć jeden warunek jest spełniony.",
    about: [
      "LUB to logika „albo”. Wystarczy jeden prawdziwy warunek, żeby wynik był PRAWDA. FAŁSZ pojawia się dopiero, gdy wszystkie warunki zawiodą.",
      "Przydaje się do alternatyw: region Północ lub Południe, status nowy lub w toku, data przed terminem lub bez terminu."
    ],
    syntax: "LUB(warunek1; [warunek2]; …)",
    args: [
      { n: "warunek1", d: "Test logiczny lub wartość logiczna.", req: true },
      { n: "warunek2…", d: "Kolejne warunki (do 255).", req: false }
    ],
    returns: "PRAWDA, gdy co najmniej jeden warunek jest prawdziwy; inaczej FAŁSZ.",
    examples: [
      { t: "Dwa regiony", f: '=LUB(B2="Północ"; B2="Południe")', r: "PRAWDA", n: "Wystarczy, że region jest jednym z dwóch." },
      { t: "Statusy wymagające uwagi", f: '=LUB(F2="nowe"; F2="w toku")', r: "PRAWDA", n: "Zaznacza zamówienia, które nie są jeszcze zamknięte." },
      { t: "W JEŻELI", f: '=JEŻELI(LUB(D2=""; D2<DZIŚ()); "sprawdź"; "OK")', r: "sprawdź", n: "Brak daty lub data przeszła — w obu przypadkach trzeba zareagować." }
    ],
    tips: [
      "W tablicach alternatywę zbudujesz dodawaniem warunków: (B2=\"Północ\")+(B2=\"Południe\").",
      "Przy wielu wariantach tekstowych wygodniejszy bywa X.WYSZUKAJ z tabelą dopasowań.",
      "Uważaj na podwójne liczenie, gdy łączysz LUB z sumowaniem warunkowym."
    ],
    watch: [
      "LUB nie zwraca „pierwszego prawdziwego” — tylko PRAWDA/FAŁSZ.",
      "Puste komórki bywają traktowane jak FAŁSZ, nie jak brak danych.",
      "Zbyt szeroka alternatywa może sprawić, że warunek będzie zawsze prawdziwy."
    ],
    related: ["ORAZ", "NIE", "JEŻELI"],
    tags: ["logika", "alternatywa", "OR"]
  },
  {
    name: "NIE",
    en: "NOT",
    cat: "logic",
    level: 1,
    since: "Każda wersja",
    tagline: "Odwraca wartość logiczną: PRAWDA staje się FAŁSZEM i odwrotnie.",
    about: [
      "NIE to najprostsza funkcja logiczna — negacja. Przydaje się, gdy chcesz powiedzieć „wszystko poza tym” albo odwrócić istniejący warunek.",
      "Często da się ją zastąpić operatorem <>, ale NIE bywa czytelniejsze przy złożonych warunkach: NIE(ORAZ(...)) znaczy „nieprawda, że oba naraz”."
    ],
    syntax: "NIE(wartość_logiczna)",
    args: [
      { n: "wartość_logiczna", d: "Warunek lub wartość PRAWDA/FAŁSZ.", req: true }
    ],
    returns: "Przeciwną wartość logiczną.",
    examples: [
      { t: "Negacja warunku", f: "=NIE(D2>1000)", r: "PRAWDA", n: "D2 nie jest większe od 1000 (czyli jest mniejsze lub równe)." },
      { t: "Nie oba naraz", f: '=NIE(ORAZ(B2="Północ"; F2="anulowane"))', r: "PRAWDA", n: "Wyklucza jednocześnie Północ i anulowane, ale pozwala na każdą inną kombinację." },
      { t: "W JEŻELI", f: '=JEŻELI(NIE(CZY.BRAK(X.WYSZUKAJ(A2;F:F;G:G))); "jest"; "brak")', r: "jest", n: "Czytelniejsze niż podwójna negacja w głowie." }
    ],
    tips: [
      "Do prostych nierówności używaj <>, NIE zostaw do złożonych warunków.",
      "NIE(CZY.BŁĄD(...)) to klasyczny sposób „jeśli nie ma błędu”.",
      "Pamiętaj o kolejności: NIE wiąże się mocniej niż porównania w niektórych kontekstach — stawiaj nawiasy."
    ],
    watch: [
      "NIE przyjmuje jeden argument.",
      "Negacja tekstu lub liczby może dać nieoczekiwany wynik — najpierw upewnij się, że wartość jest logiczna.",
      "Podwójna negacja jest legalna, ale rzadko czytelna."
    ],
    related: ["ORAZ", "LUB", "JEŻELI"],
    tags: ["negacja", "logika", "warunki"]
  },
  {
    name: "JEŻELI.BŁĄD",
    en: "IFERROR",
    cat: "logic",
    level: 2,
    since: "Excel 2007+",
    tagline: "Podmienia każdy błąd formuły na wskazaną wartość.",
    about: [
      "JEŻELI.BŁĄD sprawdza, czy formuła zwróciła błąd, i jeśli tak — pokazuje alternatywę. Dzięki temu raport nie straszy czerwonymi #N/D i #DZIEL/0!.",
      "To narzędzie prezentacji, nie naprawy. Jeśli ukryjesz błąd pustym tekstem, nadal musisz wiedzieć, dlaczego powstał. W przeciwnym razie zamiast widocznego problemu dostaniesz ciche zero."
    ],
    syntax: "JEŻELI.BŁĄD(wartość; wartość_jeżeli_błąd)",
    args: [
      { n: "wartość", d: "Formuła lub odwołanie do sprawdzenia.", req: true },
      { n: "wartość_jeżeli_błąd", d: "Co pokazać zamiast błędu (tekst, liczba, puste „”).", req: true }
    ],
    returns: "Wynik formuły albo wartość zapasową.",
    examples: [
      { t: "Brak wyniku wyszukiwania", f: '=JEŻELI.BŁĄD(X.WYSZUKAJ(A2;F:F;G:G); "nie znaleziono")', r: "nie znaleziono", n: "Zamiast #N/D pojawia się czytelny komunikat." },
      { t: "Dzielenie przez zero", f: '=JEŻELI.BŁĄD(D2/E2; 0)', r: "0", n: "Jeśli E2 jest zerem lub puste, wynik to 0. Uważaj, czy zero na pewno jest poprawną odpowiedzią." },
      { t: "Pusty tekst", f: '=JEŻELI.BŁĄD(X.WYSZUKAJ(A2;F:F;G:G); "")', r: "(puste)", n: "Częste w formularzach — komórka wygląda na pustą, dopóki nie ma danych." }
    ],
    tips: [
      "Stosuj tylko tam, gdzie błąd jest przewidywalny i akceptowalny.",
      "Do wychwytywania wyłącznie #N/D użyj I.BŁĄD — nie ukryjesz innych problemów.",
      "Podczas debugowania zdejmij JEŻELI.BŁĄD, żeby zobaczyć prawdziwy błąd."
    ],
    watch: [
      "Ukrywa wszystkie błędy, także literówki w nazwach i błędne odwołania.",
      "Może maskować problemy z danymi przez wiele miesięcy.",
      "Zwracanie 0 zamiast błędu bywa gorsze niż widoczny #N/D."
    ],
    related: ["I.BŁĄD", "CZY.BŁĄD", "X.WYSZUKAJ"],
    tags: ["błędy", "raporty", "czyszczenie"]
  },
  {
    name: "I.BŁĄD",
    en: "IFNA",
    cat: "logic",
    level: 2,
    since: "Excel 2013+",
    tagline: "Podmienia tylko błąd #N/D — resztę błędów zostawia widoczną.",
    about: [
      "I.BŁĄD to precyzyjniejsze narzędzie niż JEŻELI.BŁĄD. Reaguje wyłącznie na #N/D, czyli klasyczny „nie znaleziono” z funkcji wyszukujących.",
      "Dzięki temu literówka w nazwie funkcji, dzielenie przez zero czy zły typ danych nadal będą widoczne. W praktyce to bezpieczniejszy wybór przy wyszukiwaniu w tabelach."
    ],
    syntax: "I.BŁĄD(wartość; wartość_jeżeli_ND)",
    args: [
      { n: "wartość", d: "Formuła lub odwołanie.", req: true },
      { n: "wartość_jeżeli_ND", d: "Wartość zwracana, gdy wynikiem jest #N/D.", req: true }
    ],
    returns: "Wynik formuły albo wartość zapasową dla #N/D.",
    examples: [
      { t: "Wyszukiwanie bez #N/D", f: '=I.BŁĄD(X.WYSZUKAJ(A2;F:F;G:G); "brak")', r: "brak", n: "Tylko brak dopasowania jest maskowany. Inne błędy pozostają widoczne." },
      { t: "Ochrona raportu", f: '=I.BŁĄD(WYSZUKAJ.PIONOWO(A2;F:G;2;FAŁSZ); "—")', r: "—", n: "W starym raporcie z WYSZUKAJ.PIONOWO też się przyda." },
      { t: "Kontrola", f: "=CZY.BŁĄD(I.BŁĄD(1/0; 0))", r: "PRAWDA", n: "Dzielenie przez zero nie jest #N/D, więc I.BŁĄD go nie łapie — i dobrze." }
    ],
    tips: [
      "Przy wyszukiwaniu w tabelach prawie zawsze wybieraj I.BŁĄD zamiast JEŻELI.BŁĄD.",
      "Jeśli chcesz łapać wszystkie błędy, użyj JEŻELI.BŁĄD — ale świadomie.",
      "Do testowania, czy wynik jest błędem, użyj CZY.BŁĄD."
    ],
    watch: [
      "Nie obsłuży #DZIEL/0!, #ARG! itd.",
      "Nazwa I.BŁĄD bywa mylona z JEŻELI.BŁĄD — zwróć uwagę na brak „JEŻELI”.",
      "Maskowanie #N/D nie zastępuje poprawności danych."
    ],
    related: ["JEŻELI.BŁĄD", "CZY.BRAK", "X.WYSZUKAJ"],
    tags: ["błędy", "wyszukiwanie", "precyzja"]
  }
]);

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "ZŁĄCZ.TEKSTY",
    en: "TEXTJOIN",
    cat: "text",
    level: 2,
    since: "Excel 2019 / 365",
    tagline: "Skleja wiele tekstów z separatorem i pomija puste komórki.",
    about: [
      "ZŁĄCZ.TEKSTY to elegancki następca łańcucha A2&\" \"&B2&\" \"&C2. Podajesz separator raz, decydujesz, czy pomijać puste komórki, i wskazujesz zakres.",
      "Świetnie działa z tablicami: potrafi zamienić kolumnę imion w jeden ciąg „Ania, Bartek, Celina” bez ręcznego sklejania."
    ],
    syntax: "ZŁĄCZ.TEKSTY(separator; ignoruj_puste; tekst1; [tekst2]; …)",
    args: [
      { n: "separator", d: "Tekst wstawiany między elementy, np. „, ”.", req: true },
      { n: "ignoruj_puste", d: "PRAWDA = pomiń puste komórki; FAŁSZ = zostaw separatory.", req: true },
      { n: "tekst1", d: "Zakres lub pierwszy tekst.", req: true },
      { n: "tekst2…", d: "Kolejne zakresy lub teksty (do 252).", req: false }
    ],
    returns: "Jeden tekst złożony z elementów połączonych separatorem.",
    examples: [
      { t: "Lista imion", f: '=ZŁĄCZ.TEKSTY(", "; PRAWDA; A2:A10)', r: "Ania, Bartek, Celina", n: "Puste komórki są pomijane, więc nie pojawiają się podwójne przecinki." },
      { t: "Adres z części", f: '=ZŁĄCZ.TEKSTY(" "; PRAWDA; A2; B2; C2; D2)', r: "ul. Lipowa 12 Warszawa", n: "Skleja kilka komórek z odstępem. Puste części nie zostawiają luk." },
      { t: "Bez pomijania", f: '=ZŁĄCZ.TEKSTY("-"; FAŁSZ; A2:C2)', r: "Ania--Celina", n: "Gdy FAŁSZ, puste komórki nadal generują separator. Rzadko potrzebne, ale bywa użyteczne." }
    ],
    tips: [
      "Do sklejania dwóch–trzech elementów wystarczy operator &.",
      "ZŁĄCZ.TEKSTY z zakresem działa jak tablica — nie potrzebujesz Ctrl+Shift+Enter w nowym Excelu.",
      "Do rozdzielania tekstu służy PODZIEL.TEKST — to operacja odwrotna."
    ],
    watch: [
      "Separator „” jest dozwolony i skleja bez przerw.",
      "PRAWDA/FAŁSZ w drugim argumencie jest obowiązkowe — nie można go pominąć.",
      "W starszych wersjach Excela funkcja jest niedostępna."
    ],
    related: ["PODZIEL.TEKST", "LEWY", "PODSTAW"],
    tags: ["sklejanie", "listy", "tekst"]
  },
  {
    name: "LEWY",
    en: "LEFT",
    cat: "text",
    level: 1,
    since: "Każda wersja",
    tagline: "Wycina pierwsze znaki tekstu od lewej.",
    about: [
      "LEWY bierze początek tekstu. Podajesz, ile znaków chcesz — domyślnie jeden. To podstawa wyciągania prefiksów, kodów i inicjałów.",
      "Jeśli poprosisz o więcej znaków, niż jest w tekście, funkcja zwróci cały tekst bez błędu. To wygodne, ale bywa pułapką przy walidacji długości."
    ],
    syntax: "LEWY(tekst; [liczba_znaków])",
    args: [
      { n: "tekst", d: "Tekst lub odwołanie do komórki.", req: true },
      { n: "liczba_znaków", d: "Ile znaków od lewej. Domyślnie 1.", req: false }
    ],
    returns: "Fragment tekstu od początku.",
    examples: [
      { t: "Kod złożony z 3 znaków", f: '=LEWY(A2; 3)', r: "KRA", n: "Z „KRA-2026” wyciąga „KRA”." },
      { t: "Inicjał", f: '=LEWY(B2; 1)', r: "A", n: "Pierwsza litera imienia. Świetne do awatarów i grupowania." },
      { t: "Prefiks roku", f: '=LEWY(TEKST(A2; "rrrr-mm-dd"); 4)', r: "2026", n: "Najpierw zmień datę na tekst, potem wytnij rok." }
    ],
    tips: [
      "Do wycinania od prawej użyj PRAWY, a od środka — FRAGMENT.TEKSTU.",
      "Liczba znaków mniejsza od zera daje #WARTOŚĆ!.",
      "Jeśli potrzebujesz fragmentu do pierwszego separatora, połącz LEWY z ZNAJDŹ."
    ],
    watch: [
      "LEWY liczy znaki, nie bajty — polskie znaki też są jednym znakiem.",
      "Nie wycinaj liczb jako tekstu, jeśli potem chcesz je sumować; użyj WARTOŚĆ.",
      "Wiodące zera znikną, jeśli wynik zostanie potraktowany jako liczba."
    ],
    related: ["PRAWY", "FRAGMENT.TEKSTU", "ZNAJDŹ"],
    tags: ["wycinanie", "kody", "tekst"]
  },
  {
    name: "PRAWY",
    en: "RIGHT",
    cat: "text",
    level: 1,
    since: "Każda wersja",
    tagline: "Wycina ostatnie znaki tekstu.",
    about: [
      "PRAWY bierze końcówkę tekstu: rozszerzenie pliku, ostatnie cyfry kodu, nazwę po separatorze. Działa analogicznie do LEWY, tylko od drugiej strony.",
      "Przy nieregularnych danych lepiej połączyć ją z ZNAJDŹ lub PODZIEL.TEKST, bo liczba znaków bywa zmienna."
    ],
    syntax: "PRAWY(tekst; [liczba_znaków])",
    args: [
      { n: "tekst", d: "Tekst lub odwołanie.", req: true },
      { n: "liczba_znaków", d: "Ile znaków od prawej. Domyślnie 1.", req: false }
    ],
    returns: "Fragment tekstu od końca.",
    examples: [
      { t: "Ostatnie 4 znaki", f: '=PRAWY(A2; 4)', r: "2026", n: "Z „KRA-2026” wyciąga „2026”." },
      { t: "Rozszerzenie pliku", f: '=PRAWY(A2; DŁUGOŚĆ(A2)-ZNAJDŹ("."; A2))', r: "xlsx", n: "Wytnij wszystko po kropce — długość dynamiczna." },
      { t: "Trzy ostatnie cyfry", f: '=PRAWY(TEKST(A2; "000"); 3)', r: "042", n: "Najpierw formatuje liczbę z zerami, potem wycina końcówkę." }
    ],
    tips: [
      "Do wyciągania domeny z e-maila użyj PRAWY z DŁUGOŚĆ i ZNAJDŹ(\"@\").",
      "PRAWY nie usuwa spacji — najpierw USUŃ.ZBĘDNE.ODSTĘPY.",
      "W nowym Excelu wygodniejsze bywa TEKST.PO lub PODZIEL.TEKST, jeśli dzielisz po separatorze."
    ],
    watch: [
      "Liczba znaków większa od długości tekstu zwraca cały tekst.",
      "Polskie znaki są liczone jako jeden znak.",
      "Wynik jest tekstem — do dalszych obliczeń użyj WARTOŚĆ."
    ],
    related: ["LEWY", "FRAGMENT.TEKSTU", "DŁUGOŚĆ"],
    tags: ["wycinanie", "pliki", "tekst"]
  },
  {
    name: "FRAGMENT.TEKSTU",
    en: "MID",
    cat: "text",
    level: 1,
    since: "Każda wersja",
    tagline: "Wycina fragment tekstu od wskazanej pozycji.",
    about: [
      "FRAGMENT.TEKSTU pozwala wyciąć środek: znaki od pozycji X, długość Y. To funkcja do kodów o stałej strukturze, numerów PESEL, numerów dokumentów.",
      "Jeśli znasz separator, lepiej użyć ZNAJDŹ do obliczenia pozycji startowej niż wpisywać ją na sztywno."
    ],
    syntax: "FRAGMENT.TEKSTU(tekst; pozycja_początkowa; liczba_znaków)",
    args: [
      { n: "tekst", d: "Tekst źródłowy.", req: true },
      { n: "pozycja_początkowa", d: "Od którego znaku zacząć (1 = pierwszy).", req: true },
      { n: "liczba_znaków", d: "Ile znaków wyciąć.", req: true }
    ],
    returns: "Fragment tekstu.",
    examples: [
      { t: "Środek kodu", f: '=FRAGMENT.TEKSTU(A2; 5; 4)', r: "2026", n: "Z „KRA-2026-01” wycina znaki 5–8." },
      { t: "Miesiąc z daty tekstowej", f: '=FRAGMENT.TEKSTU(A2; 6; 2)', r: "03", n: "Dla formatu RRRR-MM-DD. Pamiętaj, że wynik jest tekstem." },
      { t: "Po separatorze", f: '=FRAGMENT.TEKSTU(A2; ZNAJDŹ("-"; A2)+1; 4)', r: "2026", n: "Pozycja startowa liczona dynamicznie, więc zadziała dla różnych prefiksów." }
    ],
    tips: [
      "Pozycja startowa jest liczona od 1, nie od 0.",
      "Jeśli liczba znaków wykracza poza tekst, funkcja zwróci to, co zostało — bez błędu.",
      "Do wycinania między dwoma separatorami użyj dwóch ZNAJDŹ i odejmowania."
    ],
    watch: [
      "Pozycja 0 lub ujemna daje #WARTOŚĆ!.",
      "Wynik jest zawsze tekstem, nawet jeśli wygląda jak liczba.",
      "Przy zmiennej strukturze tekstu lepszy będzie PODZIEL.TEKST."
    ],
    related: ["LEWY", "PRAWY", "ZNAJDŹ"],
    tags: ["wycinanie", "kody", "PESEL"]
  },
  {
    name: "DŁUGOŚĆ",
    en: "LEN",
    cat: "text",
    level: 1,
    since: "Każda wersja",
    tagline: "Liczy znaki w tekście, łącznie ze spacjami.",
    about: [
      "DŁUGOŚĆ zwraca liczbę znaków. Spacje się liczą, polskie znaki też (jako jeden znak). Puste komórki mają długość 0.",
      "To funkcja kontrolna i pomocnicza: wykrywa zbyt długie wpisy, ukryte spacje, różnice między „Kawa” a „Kawa ”."
    ],
    syntax: "DŁUGOŚĆ(tekst)",
    args: [
      { n: "tekst", d: "Tekst lub odwołanie.", req: true }
    ],
    returns: "Liczbę znaków.",
    examples: [
      { t: "Długość kodu", f: "=DŁUGOŚĆ(A2)", r: "9", n: "„KRA-2026” ma 8 znaków, „KRA-2026 ” z ukrytą spacją — 9." },
      { t: "Walidacja długości", f: "=JEŻELI(DŁUGOŚĆ(A2)=11; \"OK\"; \"sprawdź\")", r: "OK", n: "NIP ma 10 cyfr, PESEL 11 — łatwo sprawdzić długość przed importem." },
      { t: "Ukryte spacje", f: "=DŁUGOŚĆ(A2)<>DŁUGOŚĆ(USUŃ.ZBĘDNE.ODSTĘPY(A2))", r: "PRAWDA", n: "Sygnał, że w komórce są zbędne spacje." }
    ],
    tips: [
      "Porównuj DŁUGOŚĆ przed i po USUŃ.ZBĘDNE.ODSTĘPY, żeby znaleźć ukryte spacje.",
      "DŁUGOŚĆ(\"\") = 0, więc łatwo odróżnić pusty tekst od braku danych.",
      "Nie myl liczby znaków z liczbą bajtów — w Unicode to nie to samo."
    ],
    watch: [
      "Spacje na końcu są liczone.",
      "Nie usunie spacji — do tego służy USUŃ.ZBĘDNE.ODSTĘPY.",
      "DŁUGOŚĆ liczby zamienia ją na tekst i liczy cyfry, a nie wartość."
    ],
    related: ["USUŃ.ZBĘDNE.ODSTĘPY", "LEWY", "PRAWY"],
    tags: ["kontrola", "długość", "spacje"]
  },
  {
    name: "ZNAJDŹ",
    en: "FIND",
    cat: "text",
    level: 2,
    since: "Każda wersja",
    tagline: "Podaje pozycję fragmentu w tekście — z rozróżnianiem wielkości liter.",
    about: [
      "ZNAJDŹ mówi, na którym miejscu zaczyna się szukany fragment. Liczy od 1. Jeśli fragmentu nie ma, zwraca #WARTOŚĆ!.",
      "To klucz do dynamicznego wycinania: zamiast zgadywać, ile znaków ma prefiks, pytasz ZNAJDŹ, gdzie kończy się separator, i dodajesz 1."
    ],
    syntax: "ZNAJDŹ(tekst_znajdowany; tekst_źródłowy; [pozycja_początkowa])",
    args: [
      { n: "tekst_znajdowany", d: "Czego szukasz.", req: true },
      { n: "tekst_źródłowy", d: "W jakim tekście szukasz.", req: true },
      { n: "pozycja_początkowa", d: "Od którego znaku zacząć (domyślnie 1).", req: false }
    ],
    returns: "Pozycję pierwszego wystąpienia lub #WARTOŚĆ!.",
    examples: [
      { t: "Pozycja myślnika", f: '=ZNAJDŹ("-"; A2)', r: "4", n: "W „KRA-2026” myślnik jest czwartym znakiem." },
      { t: "Fragment po myślniku", f: '=FRAGMENT.TEKSTU(A2; ZNAJDŹ("-"; A2)+1; 4)', r: "2026", n: "Pozycja + 1, bo chcemy zacząć po separatorze." },
      { t: "Brak fragmentu", f: '=ZNAJDŹ("@"; A2)', r: "#WARTOŚĆ!", n: "Jeśli w tekście nie ma małpy. Opakuj w JEŻELI.BŁĄD, jeśli to normalna sytuacja." }
    ],
    tips: [
      "ZNAJDŹ rozróżnia wielkość liter; jeśli nie chcesz — użyj SZUKAJ.TEKST.",
      "Pozycja startowa pozwala znaleźć drugie wystąpienie: ZNAJDŹ(\"-\"; A2; ZNAJDŹ(\"-\"; A2)+1).",
      "Do wycinania po separatorze zawsze dodawaj 1 do pozycji."
    ],
    watch: [
      "Brak dopasowania to błąd, nie 0.",
      "ZNAJDŹ nie obsługuje wildcardów.",
      "Polskie znaki są liczone jako jeden znak."
    ],
    related: ["FRAGMENT.TEKSTU", "PODSTAW", "DŁUGOŚĆ"],
    tags: ["pozycja", "separator", "wycinanie"]
  },
  {
    name: "PODSTAW",
    en: "SUBSTITUTE",
    cat: "text",
    level: 2,
    since: "Każda wersja",
    tagline: "Zamienia fragment tekstu na inny — wszystkie wystąpienia lub wybrane.",
    about: [
      "PODSTAW podmienia tekst: „ul.” na „ulica”, przecinek na kropkę, niełamliwą spację na zwykłą. W przeciwieństwie do ZNAJDŹ nie interesuje go pozycja — szuka wzorca.",
      "W nowszych wersjach można wskazać, które wystąpienie zamienić. To przydatne, gdy w numerze telefonu chcesz usunąć tylko drugi myślnik."
    ],
    syntax: "PODSTAW(tekst; stary_tekst; nowy_tekst; [numer_wystąpienia])",
    args: [
      { n: "tekst", d: "Tekst źródłowy.", req: true },
      { n: "stary_tekst", d: "Co zamienić.", req: true },
      { n: "nowy_tekst", d: "Na co zamienić. Pusty „” usuwa fragment.", req: true },
      { n: "numer_wystąpienia", d: "Które wystąpienie zmienić. Pominięte = wszystkie.", req: false }
    ],
    returns: "Tekst po zamianie.",
    examples: [
      { t: "Usuń spacje", f: '=PODSTAW(A2; " "; "")', r: "KRA2026", n: "Zamienia każdą spację na nic — czyści identyfikatory." },
      { t: "Zamiana separatora", f: '=PODSTAW(A2; ","; ".")', r: "12.50", n: "Przecinek na kropkę. Pamiętaj, że wynik nadal jest tekstem." },
      { t: "Tylko drugie wystąpienie", f: '=PODSTAW(A2; "-"; "/"; 2)', r: "KRA-2026/01", n: "Pierwszy myślnik zostaje, drugi się zmienia." },
      { t: "Niełamliwa spacja", f: '=PODSTAW(A2; ZNAK(160); " ")', r: "Kawa", n: "ZNAK(160) to spacja, której USUŃ.ZBĘDNE.ODSTĘPY nie widzi. Klasyczny problem po imporcie z sieci." }
    ],
    tips: [
      "PODSTAW jest wrażliwy na wielkość liter.",
      "Aby usunąć wszystkie znaki poza cyframi, łańcuch PODSTAW bywa skuteczniejszy niż wyrażenia regularne (których Excel nie ma w formułach).",
      "Do zamiany tekstu w środku użyj FRAGMENT.TEKSTU + PODSTAW."
    ],
    watch: [
      "Zamienia wszystkie wystąpienia, jeśli nie podasz numeru.",
      "Wynik jest tekstem — liczby trzeba przekonwertować.",
      "PODSTAW nie obsługuje wildcardów, w przeciwieństwie do niektórych funkcji wyszukujących."
    ],
    related: ["ZNAJDŹ", "USUŃ.ZBĘDNE.ODSTĘPY", "TEKST"],
    tags: ["zamiana", "czyszczenie", "separatory"]
  },
  {
    name: "Z.WIELKIEJ.LITERY",
    en: "UPPER",
    cat: "text",
    level: 1,
    since: "Każda wersja",
    tagline: "Zamienia wszystkie litery na wielkie.",
    about: [
      "Z.WIELKIEJ.LITERY ujednolica tekst do wielkich liter. Przydaje się przy porównywaniu danych z różnych systemów, gdzie „KRA” i „kra” powinny znaczyć to samo.",
      "Nie zmienia cyfr ani znaków specjalnych. Polskie litery są obsługiwane poprawnie.",
      "Do estetyki nagłówków lepiej użyć formatowania lub stylu — funkcja zmienia wartość, nie wygląd."
    ],
    syntax: "Z.WIELKIEJ.LITERY(tekst)",
    args: [
      { n: "tekst", d: "Tekst lub odwołanie.", req: true }
    ],
    returns: "Tekst zapisany wielkimi literami.",
    examples: [
      { t: "Kod kraju", f: '=Z.WIELKIEJ.LITERY(A2)', r: "PL", n: "Ujednolica „pl”, „Pl” i „PL” do jednej postaci." },
      { t: "Porównanie bez wielkości liter", f: '=Z.WIELKIEJ.LITERY(A2)=Z.WIELKIEJ.LITERY(B2)', r: "PRAWDA", n: "Sposób na porównanie tekstów odporny na wielkość liter." },
      { t: "Inicjały", f: '=LEWY(Z.WIELKIEJ.LITERY(A2); 1)&LEWY(Z.WIELKIEJ.LITERY(B2); 1)', r: "AK", n: "Pierwsze litery imienia i nazwiska, zawsze wielkie." }
    ],
    tips: [
      "Do porównań tekstów użyj raczej Z.WIELKIEJ.LITERY po obu stronach niż liczenia na nieczułość operatora =.",
      "Nie używaj wielkich liter do całych akapitów — pogarsza czytelność.",
      "Wynik jest nowym tekstem; oryginał pozostaje bez zmian."
    ],
    watch: [
      "Nie zmienia formatowania komórki.",
      "Może zaskoczyć przy skrótach, które powinny mieć określoną wielkość (np. „iPhone”).",
      "Nie usuwa spacji."
    ],
    related: ["Z.MAŁEJ.LITERY", "USUŃ.ZBĘDNE.ODSTĘPY", "PODSTAW"],
    tags: ["litery", "ujednolicanie", "tekst"]
  },
  {
    name: "Z.MAŁEJ.LITERY",
    en: "LOWER",
    cat: "text",
    level: 1,
    since: "Każda wersja",
    tagline: "Zamienia wszystkie litery na małe.",
    about: [
      "Z.MAŁEJ.LITERY to odwrotność Z.WIELKIEJ.LITERY. Ujednolica adresy e-mail, nazwy użytkowników i tagi, które powinny być zapisane małymi literami.",
      "W połączeniu z USUŃ.ZBĘDNE.ODSTĘPY daje prosty standard czyszczenia tekstu: trim + lower. To podstawa dopasowywania danych z różnych źródeł."
    ],
    syntax: "Z.MAŁEJ.LITERY(tekst)",
    args: [
      { n: "tekst", d: "Tekst lub odwołanie.", req: true }
    ],
    returns: "Tekst zapisany małymi literami.",
    examples: [
      { t: "E-mail", f: "=Z.MAŁEJ.LITERY(A2)", r: "anna.kowalska@firma.pl", n: "Adresy e-mail są praktycznie zawsze pisane małymi literami." },
      { t: "Czyszczenie tagów", f: '=Z.MAŁEJ.LITERY(USUŃ.ZBĘDNE.ODSTĘPY(A2))', r: "premium", n: "Dwa kroki: usuń spacje i ujednolić wielkość liter." },
      { t: "Klucz dopasowania", f: '=Z.MAŁEJ.LITERY(A2)&"|"&B2', r: "kawa|północ", n: "Buduje klucz do wyszukiwania odpornego na wielkość liter." }
    ],
    tips: [
      "Do e-maili i loginów stosuj konsekwentnie małe litery.",
      "Nie zmieniaj tak nazw własnych, które mają znaczenie marketingowe.",
      "W połączeniu z PODSTAW możesz zbudować prosty slug: małe litery, myślniki zamiast spacji."
    ],
    watch: [
      "Nie usuwa spacji ani znaków specjalnych.",
      "Może zmniejszyć czytelność nagłówków.",
      "Oryginalna wartość nie zmienia się — wynik jest nowym tekstem."
    ],
    related: ["Z.WIELKIEJ.LITERY", "USUŃ.ZBĘDNE.ODSTĘPY", "PODSTAW"],
    tags: ["litery", "e-mail", "ujednolicanie"]
  },
  {
    name: "USUŃ.ZBĘDNE.ODSTĘPY",
    en: "TRIM",
    cat: "text",
    level: 1,
    since: "Każda wersja",
    tagline: "Usuwa spacje z początku i końca oraz redukuje wielokrotne spacje w środku.",
    about: [
      "USUŃ.ZBĘDNE.ODSTĘPY czyści tekst ze zbędnych spacji: obcina te na brzegach i zamienia ciągi spacji w środku na pojedynczą spację. To pierwszy krok niemal każdego czyszczenia danych.",
      "Uwaga: funkcja radzi sobie ze zwykłą spacją (kod 32), ale nie z niełamliwą spacją (kod 160), która często trafia do Excela z plików HTML i PDF."
    ],
    syntax: "USUŃ.ZBĘDNE.ODSTĘPY(tekst)",
    args: [
      { n: "tekst", d: "Tekst do oczyszczenia.", req: true }
    ],
    returns: "Oczyszczony tekst.",
    examples: [
      { t: "Czyszczenie nazwy", f: "=USUŃ.ZBĘDNE.ODSTĘPY(A2)", r: "Kawa Arabica", n: "„  Kawa   Arabica  ” zmienia się w „Kawa Arabica”." },
      { t: "Klucz bez spacji", f: '=USUŃ.ZBĘDNE.ODSTĘPY(Z.MAŁEJ.LITERY(A2))', r: "kawa arabica", n: "Standardowy duet czyszczenia: trim + lower." },
      { t: "Niełamliwa spacja", f: '=USUŃ.ZBĘDNE.ODSTĘPY(PODSTAW(A2; ZNAK(160); " "))', r: "Kawa Arabica", n: "Najpierw zamień znak 160 na zwykłą spację, potem wyczyść." }
    ],
    tips: [
      "Zawsze czyść dane przed wyszukiwaniem — ukryta spacja to najczęstsza przyczyna #N/D.",
      "Do wykrywania różnic użyj DŁUGOŚĆ przed i po.",
      "W Power Query odpowiednikiem jest Polecenie „Przytnij” i „Wyczyść”."
    ],
    watch: [
      "Nie usuwa spacji niełamliwych (CHAR(160)).",
      "Nie zmienia pozostałych białych znaków, np. tabulatorów.",
      "Nie naprawi literówek ani różnych kodów tego samego produktu."
    ],
    related: ["DŁUGOŚĆ", "PODSTAW", "Z.MAŁEJ.LITERY"],
    tags: ["czyszczenie", "spacje", "import"]
  },
  {
    name: "TEKST",
    en: "TEXT",
    cat: "text",
    level: 2,
    since: "Każda wersja",
    tagline: "Formatuje liczbę lub datę i zamienia ją w tekst.",
    about: [
      "TEKST pozwala kontrolować wygląd wartości wewnątrz formuły: „24,90 zł”, „03/2026”, „12%”. Wynik jest tekstem, więc nie nadaje się już do obliczeń bez konwersji.",
      "Kody formatu są takie same jak w oknie Formatowanie komórek (Ctrl+1), ale zależne od ustawień regionalnych. W polskim Excelu rok to „rrrr”, miesiąc „mm”, dzień „dd”."
    ],
    syntax: "TEKST(wartość; kod_formatu)",
    args: [
      { n: "wartość", d: "Liczba, data lub wynik formuły.", req: true },
      { n: "kod_formatu", d: "Format w cudzysłowie, np. „# ##0,00 zł”, „rrrr-mm-dd”.", req: true }
    ],
    returns: "Tekst sformatowany według kodu.",
    examples: [
      { t: "Waluta w komunikacie", f: '="Sprzedaż: "&TEKST(D2; "# ##0,00 zł")', r: "Sprzedaż: 12 340,50 zł", n: "Łączy opis z ładnie sformatowaną kwotą." },
      { t: "Data w nazwie pliku", f: '="raport_"&TEKST(DZIŚ(); "rrrr-mm-dd")&".xlsx"', r: "raport_2026-12-14.xlsx", n: "Kod daty w formacie sortowalnym — idealny do plików." },
      { t: "Procent z jednym miejscem", f: '=TEKST(0,256; "0,0%")', r: "25,6%", n: "0,256 zamienia się w tekst „25,6%”." },
      { t: "Numer z zerami", f: '=TEKST(42; "0000")', r: "0042", n: "Wiodące zera są możliwe tylko w tekście. Do wyświetlania lepiej użyć formatu komórki." }
    ],
    tips: [
      "Jeśli tylko wyświetlasz wartość, użyj formatowania komórki — zachowasz liczbę.",
      "TEKST przydaje się w komunikatach, nazwach plików i etykietach wykresów.",
      "Kody formatów zależą od locale; nie zakładaj, że „mmmm” wszędzie znaczy to samo."
    ],
    watch: [
      "Wynik jest tekstem i nie wejdzie do SUMA bez konwersji.",
      "Zły kod formatu może dać dziwny wynik, np. same zera.",
      "Nie formatuj liczb przed obliczeniami — stracisz precyzję."
    ],
    related: ["DATA", "ZŁĄCZ.TEKSTY", "Z.WIELKIEJ.LITERY"],
    tags: ["format", "tekst", "raporty"]
  },
  {
    name: "PODZIEL.TEKST",
    en: "TEXTSPLIT",
    cat: "text",
    level: 3,
    since: "Excel 365",
    tagline: "Dzieli tekst na kolumny lub wiersze po separatorze.",
    about: [
      "PODZIEL.TEKST to dynamiczna alternatywa dla kreatora „Tekst na kolumny”. Podajesz separator i otrzymujesz tablicę fragmentów, która rozlewa się na sąsiednie komórki.",
      "Możesz podać różne separatory dla kolumn i wierszy, a także decydować, czy pomijać puste fragmenty. To wygodne przy parsowaniu adresów, CSV i parametrów."
    ],
    syntax: "PODZIEL.TEKST(tekst; separator_kolumny; [separator_wiersza]; [ignoruj_puste])",
    args: [
      { n: "tekst", d: "Tekst do podziału.", req: true },
      { n: "separator_kolumny", d: "Separator lub tablica separatorów dla kolumn.", req: true },
      { n: "separator_wiersza", d: "Separator dla wierszy (opcjonalny).", req: false },
      { n: "ignoruj_puste", d: "PRAWDA/1 = pomiń puste fragmenty.", req: false }
    ],
    returns: "Tablicę fragmentów tekstu.",
    examples: [
      { t: "Podział po przecinku", f: '=PODZIEL.TEKST(A2; ",")', r: "Kawa | Arabica | 250 g", n: "Wynik rozlewa się na trzy komórki w prawo." },
      { t: "Dwa separatory", f: '=PODZIEL.TEKST(A2; {",", ";"})', r: "cztery fragmenty", n: "Tablica separatorów pozwala obsłużyć różne warianty zapisu." },
      { t: "Adres na części", f: '=PODZIEL.TEKST(A2; " "; PRAWDA)', r: "ul. | Lipowa | 12", n: "Czwarty argument PRAWDA pomija puste fragmenty po wielokrotnych spacjach." }
    ],
    tips: [
      "Do wyciągnięcia tylko pierwszej lub ostatniej części użyj TEKST.PRZED / TEKST.PO, jeśli są dostępne.",
      "Wynik jest tablicą — zaplanuj miejsce po prawej stronie lub użyj indeksowania.",
      "Do trwałego czyszczenia dużych plików użyj Power Query, nie formuły."
    ],
    watch: [
      "W starszych wersjach Excela funkcja nie istnieje.",
      "Wynik może nadpisać dane po prawej — sprawdź, czy jest miejsce.",
      "Separator jest wrażliwy na znaki; przecinek to nie średnik."
    ],
    related: ["ZŁĄCZ.TEKSTY", "FRAGMENT.TEKSTU", "UNIKAT"],
    tags: ["podział", "CSV", "tablice"]
  }
]);
