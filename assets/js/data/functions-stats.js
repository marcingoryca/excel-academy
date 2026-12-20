/* ============================================================
   ARKUSZ — katalog funkcji: statystyka
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

ARKUSZ.functions = (ARKUSZ.functions || []).concat([
  {
    name: "MEDIANA",
    en: "MEDIAN",
    cat: "stats",
    level: 1,
    since: "Każda wersja",
    tagline: "Wartość środkowa — odporna na wartości odstające.",
    about: [
      "MEDIANA ustawia wszystkie liczby od najmniejszej do największej i wskazuje tę w środku. Połowa obserwacji jest poniżej, połowa powyżej. Przy parzystej liczbie wartości bierze średnią dwóch środkowych.",
      "W przeciwieństwie do średniej nie przejmuje się skrajnościami. Jeśli w dziesięciu pensjach jedna jest dziesięć razy większa, średnia wystrzeli, a mediana ledwie drgnie. Dlatego mediana lepiej opisuje „typową” pensję, cenę mieszkania czy czas dojazdu."
    ],
    syntax: "MEDIANA(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres lub wartość.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Wartość środkową zbioru. Przy braku liczb — #LICZBA!.",
    examples: [
      { t: "Mediana pensji", f: "=MEDIANA(B2:B120)", r: "6 840,00 zł", n: "Połowa osób zarabia mniej, połowa więcej. Średnia w tym samym zbiorze może być znacznie wyższa." },
      { t: "Mediana czasu obsługi", f: "=MEDIANA(D2:D500)", r: "00:14:20", n: "Format czasu ustawisz w Ctrl+1. Mediana jest odporna na jedno bardzo długie zgłoszenie." },
      { t: "Porównanie ze średnią", f: "=MEDIANA(B2:B120)-ŚREDNIA(B2:B120)", r: "-2 340,00 zł", n: "Duża różnica oznacza asymetrię: ogon wysokich wartości ciągnie średnią w górę." }
    ],
    tips: [
      "Zawsze zestawiaj medianę ze średnią — razem opowiadają o rozkładzie więcej niż każda osobno.",
      "Do podziału na kwartyle użyj KWARTYL, nie mediany z połówek zakresu.",
      "MEDIANA ignoruje tekst i pustki, więc nie musisz czyścić kolumny z nagłówków."
    ],
    watch: [
      "MEDIANA nie działa na tekstowych liczbach.",
      "Przy parzystej liczbie obserwacji wynik może nie występować w danych — to normalne.",
      "Mediana nie mówi, jak bardzo wartości są rozrzucone."
    ],
    related: ["ŚREDNIA", "KWARTYL", "MODALNA"],
    tags: ["środkowa", "odporność", "rozkład"]
  },
  {
    name: "MODALNA",
    en: "MODE.SNGL",
    cat: "stats",
    level: 1,
    since: "Excel 2010+",
    tagline: "Najczęściej występująca wartość w zbiorze.",
    about: [
      "MODALNA wskazuje wartość, która pojawia się najczęściej. W danych jakościowych to często najciekawsza informacja: najpopularniejszy rozmiar, najczęstsza reklamacja, dominujący kanał sprzedaży.",
      "Jeśli każda wartość występuje tyle samo razy, funkcja zwróci #N/D. W nowszych wersjach MODALNA.WIELE zwraca wszystkie tryby naraz."
    ],
    syntax: "MODALNA(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres lub wartość.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Najczęstszą wartość. Gdy brak powtórzeń — #N/D.",
    examples: [
      { t: "Najpopularniejszy rozmiar", f: "=MODALNA(C2:C300)", r: "M", n: "Zwraca najczęściej zamawiany rozmiar, o ile jest zapisany jako liczba lub powtarzalny tekst." },
      { t: "Najczęstsza liczba zgłoszeń", f: "=MODALNA(E2:E500)", r: "3", n: "Większość klientów zgłasza po 3 problemy — to może być wskazówka do zmiany procesu." },
      { t: "Wszystkie tryby", f: "=MODALNA.WIELE(A2:A100)", r: "kilka wartości", n: "Nowa funkcja zwraca tablicę. Przydaje się, gdy mamy remis." }
    ],
    tips: [
      "Do danych tekstowych MODALNA też zadziała, jeśli wartości są dokładnie takie same (bez spacji i różnych wielkości liter).",
      "Tryb bywa kruchy: zmiana jednego rekordu może zmienić wynik. Zestawiaj go z rozkładem częstości.",
      "W tabeli przestawnej częstość policzysz jako liczbę wystąpień — to bardziej odporne niż MODALNA."
    ],
    watch: [
      "Brak powtórzeń oznacza błąd #N/D, nie zero.",
      "MODALNA nie rozpozna „kawa” i „Kawa” jako tej samej wartości w starszych wersjach — ujednolicaj tekst.",
      "Tryb nie musi leżeć blisko średniej; w rozkładach dwumodalnych może być mylący."
    ],
    related: ["MEDIANA", "ŚREDNIA", "ILE.JEŻELI"],
    tags: ["tryb", "częstość", "jakość"]
  },
  {
    name: "ODCHYLENIE.STANDARDOWE.PRÓBKI",
    en: "STDEV.S",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "Jak mocno wartości odchylają się od średniej (próba).",
    about: [
      "Odchylenie standardowe to „przeciętny dystans” wartości od średniej. Małe oznacza, że dane są skupione; duże — że rozrzucone. Jest w tych samych jednostkach co dane, więc łatwiej je interpretować niż wariancję.",
      "Wersja .PRÓBKI dzieli przez n-1 i służy wtedy, gdy dane są próbą większej populacji. W praktyce biznesowej prawie zawsze używamy właśnie jej. Jeśli masz komplet wszystkich obserwacji, sięgnij po .POPULACJI."
    ],
    syntax: "ODCHYLENIE.STANDARDOWE.PRÓBKI(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres lub wartość.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Odchylenie standardowe próby (pierwiastek z wariancji).",
    examples: [
      { t: "Rozrzut sprzedaży", f: "=ODCHYLENIE.STANDARDOWE.PRÓBKI(D2:D200)", r: "412,60 zł", n: "Przeciętne odchylenie od średniej to około 413 zł. Przy średniej 1 284 zł to spory rozrzut." },
      { t: "Zmienność czasu dostawy", f: "=ODCHYLENIE.STANDARDOWE.PRÓBKI(E2:E200)", r: "0,84 dnia", n: "Mniej niż dzień odchylenia oznacza w miarę przewidywalny proces." },
      { t: "Współczynnik zmienności", f: "=ODCHYLENIE.STANDARDOWE.PRÓBKI(D2:D200)/ŚREDNIA(D2:D200)", r: "32%", n: "Dzieląc odchylenie przez średnią, porównasz zmienność zbiorów o różnych skalach." }
    ],
    tips: [
      "Zestawiaj odchylenie ze średnią — samo 412 zł nic nie mówi bez punktu odniesienia.",
      "Współczynnik zmienności (SD/średnia) pozwala porównać np. sprzedaż w zł i liczbę sztuk.",
      "Do szybkiego podglądu użyj odchylenia z próbki, nawet gdy nie jesteś pewien populacji — różnica przy dużych n jest niewielka."
    ],
    watch: [
      "Dzielenie przez n zamiast n-1 zaniża wynik przy małych próbach.",
      "Odchylenie jest wrażliwe na wartości odstające — sprawdź wykres i medianę.",
      "Nie porównuj odchyleń między jednostkami bez normalizacji."
    ],
    related: ["WARIANCJA.PRÓBKI", "ŚREDNIA", "ROZKŁAD.NORMALNY"],
    tags: ["rozrzut", "zmienność", "próba"]
  },
  {
    name: "WARIANCJA.PRÓBKI",
    en: "VAR.S",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "Przeciętny kwadrat odchylenia od średniej.",
    about: [
      "Wariancja to odchylenie standardowe podniesione do kwadratu. Formalnie: średnia z kwadratów różnic między obserwacjami a średnią. Dzięki kwadratom dodatnie i ujemne odchylenia się nie znoszą.",
      "Jej jednostka jest „kwadratowa” (zł², dni²), więc rzadko pokazuje się ją na slajdzie. Za to jest matematycznym fundamentem ANOVA, regresji i testów istotności."
    ],
    syntax: "WARIANCJA.PRÓBKI(liczba1; [liczba2]; …)",
    args: [
      { n: "liczba1", d: "Zakres lub wartość.", req: true },
      { n: "liczba2…", d: "Kolejne zakresy lub wartości.", req: false }
    ],
    returns: "Wariancję próby (suma kwadratów odchyleń / (n-1)).",
    examples: [
      { t: "Wariancja sprzedaży", f: "=WARIANCJA.PRÓBKI(D2:D200)", r: "170 237,16", n: "Jednostka to zł². Pierwiastek z tej liczby daje odchylenie standardowe ok. 412,60 zł." },
      { t: "Kontrola obliczeń", f: "=WARIANCJA.PRÓBKI(D2:D200)=ODCHYLENIE.STANDARDOWE.PRÓBKI(D2:D200)^2", r: "PRAWDA", n: "Dobra kontrola zrozumienia: to naprawdę ta sama informacja w innej skali." }
    ],
    tips: [
      "Do komunikacji używaj odchylenia standardowego; wariancję zostaw do obliczeń.",
      "Wariancja próby jest nieobciążonym estymatorem wariancji populacji — dlatego n-1.",
      "Przy porównywaniu zespołów wariancja bywa wygodna w testach (np. ANOVA)."
    ],
    watch: [
      "Nie interpretuj wariancji w złotych — to złote do kwadratu.",
      "Wartości odstające mają ogromny wpływ, bo są podnoszone do kwadratu.",
      "Wariancja populacji (.POPULACJI) dzieli przez n, nie n-1."
    ],
    related: ["ODCHYLENIE.STANDARDOWE.PRÓBKI", "WSP.KORELACJI", "REGRESJA.LINIOWA"],
    tags: ["wariancja", "rozrzut", "matematyka"]
  },
  {
    name: "KWARTYL",
    en: "QUARTILE.INC",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "Dzieli dane na cztery równe części.",
    about: [
      "Kwartyle to punkty, które dzielą uporządkowane dane na cztery części po 25% obserwacji. Q1 to dolny kwartyl, Q2 to mediana, Q3 to górny kwartyl.",
      "Różnica Q3–Q1, czyli rozstęp międzykwartylowy (IQR), pokazuje, gdzie leży „środkowa połowa” danych. To odporna miara rozrzutu, używana do wykrywania wartości odstających."
    ],
    syntax: "KWARTYL(tablica; kwartyl)",
    args: [
      { n: "tablica", d: "Zakres z danymi liczbowymi.", req: true },
      { n: "kwartyl", d: "0, 1, 2, 3 lub 4. 0 = minimum, 2 = mediana, 4 = maksimum.", req: true }
    ],
    returns: "Wartość wskazanego kwartyla (metoda włącznie).",
    examples: [
      { t: "Dolny kwartyl", f: "=KWARTYL(B2:B200; 1)", r: "4 200,00 zł", n: "25% obserwacji ma wartość niższą niż 4 200 zł." },
      { t: "Górny kwartyl", f: "=KWARTYL(B2:B200; 3)", r: "8 900,00 zł", n: "75% obserwacji jest poniżej 8 900 zł." },
      { t: "Rozstęp międzykwartylowy", f: "=KWARTYL(B2:B200; 3)-KWARTYL(B2:B200; 1)", r: "4 700,00 zł", n: "Szerokość środkowej połowy danych. Odporna na skrajności." },
      { t: "Płot odstających", f: "=KWARTYL(B2:B200; 3)+1,5*(KWARTYL(B2:B200; 3)-KWARTYL(B2:B200; 1))", r: "15 950,00 zł", n: "Wartości powyżej tego progu uznaje się często za odstające (reguła 1,5 IQR)." }
    ],
    tips: [
      "Do wykresu pudełkowego Excel sam policzy kwartyle — nie musisz ich wypisywać.",
      "KWARTYL.WŁ (INC) i KWARTYL.WYŁ (EXC) różnią się metodą interpolacji. Do danych biznesowych zwykle wystarcza .WŁ.",
      "IQR jest odporny na wartości odstające, w przeciwieństwie do odchylenia standardowego."
    ],
    watch: [
      "Kwartyl nie jest średnią z ćwiartek — to interpolowany punkt na uporządkowanej liście.",
      "Przy małych próbach kwartyle są niestabilne.",
      "Nie myl kwartyla z percentylem: Q1 = 25. percentyl, Q3 = 75. percentyl."
    ],
    related: ["MEDIANA", "PROCENT.POZYCJI", "ODCHYLENIE.STANDARDOWE.PRÓBKI"],
    tags: ["kwartyle", "IQR", "rozrzut"]
  },
  {
    name: "PROCENT.POZYCJI",
    en: "PERCENTRANK.INC",
    cat: "stats",
    level: 2,
    since: "Excel 2010+",
    tagline: "Mówi, jaki procent zbioru jest poniżej danej wartości.",
    about: [
      "PROCENT.POZYCJI zamienia wartość na pozycję w rozkładzie. Wynik 0,75 oznacza, że 75% obserwacji jest niższych lub równych. To świetne narzędzie do oceny wyników bez znajomości skali.",
      "Zamiast mówić „klient czekał 14 minut”, możesz powiedzieć „to gorszy wynik niż 82% pozostałych”. Kontekst zmienia interpretację."
    ],
    syntax: "PROCENT.POZYCJI(tablica; x; [istotność])",
    args: [
      { n: "tablica", d: "Zakres z danymi.", req: true },
      { n: "x", d: "Wartość, której pozycję chcesz poznać.", req: true },
      { n: "istotność", d: "Liczba cyfr wyniku (domyślnie 3).", req: false }
    ],
    returns: "Udział (0–1) obserwacji mniejszych lub równych x.",
    examples: [
      { t: "Pozycja wyniku", f: "=PROCENT.POZYCJI(B2:B200; 8400)", r: "0,82", n: "Wynik 8 400 zł jest wyższy niż około 82% obserwacji." },
      { t: "Pozycja czasu obsługi", f: "=PROCENT.POZYCJI(D2:D500; 0,25)", r: "0,91", n: "Czas 6 godzin jest gorszy niż 91% zgłoszeń — dobry sygnał do analizy procesu." },
      { t: "Procent zamiast ułamka", f: "=PROCENT.POZYCJI(B2:B200; 8400)*100", r: "82", n: "Pomnóż przez 100, jeśli chcesz pokazać wynik jako liczbę, a nie procent." }
    ],
    tips: [
      "Aby wyznaczyć próg dla zadanego percentyla (np. 90. percentyl), użyj PROCENTYL.WŁ — PROCENT.POZYCJI działa w drugą stronę.",
      "PROCENT.POZYCJI jest odporna na skalę — możesz porównywać różne KPI.",
      "Przy remisach wynik może być niejednoznaczny; sprawdź, czy wartości się powtarzają."
    ],
    watch: [
      "Wartość spoza zakresu daje błąd #LICZBA!.",
      "Pozycja percentylowa nie mówi, jak duża jest różnica między wartościami.",
      "Nie myl „procentu pozycji” z „procentem wyniku” — to różne pojęcia."
    ],
    related: ["KWARTYL", "RANGA", "ROZKŁAD.NORMALNY"],
    tags: ["percentyle", "pozycja", "benchmark"]
  },
  {
    name: "RANGA",
    en: "RANK.EQ",
    cat: "stats",
    level: 1,
    since: "Excel 2010+",
    tagline: "Pozycja wartości w rankingu — od największej lub najmniejszej.",
    about: [
      "RANGA odpowiada na pytanie „które to miejsce?”. Domyślnie największa wartość dostaje 1. Możesz odwrócić kierunek, ustawiając trzeci argument na 1 (albo dowolną wartość różną od zera).",
      "Przy remisach RANGA.EQ daje obu zawodnikom tę samą lokatę, a kolejne miejsce zostaje pominięte. RANGA.AVG uśrednia lokaty, co bywa sprawiedliwsze w rankingach sprzedażowych."
    ],
    syntax: "RANGA(liczba; odwołanie; [kolejność])",
    args: [
      { n: "liczba", d: "Wartość, której miejsce szukasz.", req: true },
      { n: "odwołanie", d: "Zakres rankingu (najlepiej z blokadą $).", req: true },
      { n: "kolejność", d: "0 lub pominięte = malejąco; 1 = rosnąco.", req: false }
    ],
    returns: "Pozycję liczby w zakresie.",
    examples: [
      { t: "Miejsce w sprzedaży", f: "=RANGA(D2; $D$2:$D$200)", r: "7", n: "D2 ma siódmy najwyższy wynik w całym zespole. Blokada $ pozwala skopiować formułę w dół." },
      { t: "Ranking rosnący", f: "=RANGA(D2; $D$2:$D$200; 1)", r: "194", n: "Przy kolejności 1 najmniejsza wartość dostaje pierwsze miejsce — przydatne np. dla czasu." },
      { t: "Remis bez luk", f: "=RANGA.EQ(D2; $D$2:$D$200) + ILE.JEŻELI($D$2:D2; D2) - 1", r: "7", n: "Sztuczka na unikalne lokaty: pierwszy remisujący dostaje 7, drugi 8, a nie obaj 7." }
    ],
    tips: [
      "Blokuj zakres znakami $, inaczej po skopiowaniu ranking będzie się przesuwał.",
      "Do rankingu „top N” połącz RANGA z FILTRUJ: =FILTRUJ(dane; RANGA(...)<=10).",
      "W tabelach przestawnych ranking często liczysz miarą lub sortowaniem — RANGA bywa zbędna."
    ],
    watch: [
      "Remisy powodują luki w numeracji (1, 2, 2, 4).",
      "RANGA nie sortuje danych — tylko zwraca numer.",
      "Przy wielu identycznych wartościach ranking traci sens bez dodatkowego kryterium."
    ],
    related: ["PROCENT.POZYCJI", "MAX", "FILTRUJ"],
    tags: ["ranking", "pozycja", "sprzedaż"]
  },
  {
    name: "WSP.KORELACJI",
    en: "CORREL",
    cat: "stats",
    level: 2,
    since: "Każda wersja",
    tagline: "Siła i kierunek liniowego związku między dwiema zmiennymi.",
    about: [
      "Współczynnik korelacji Pearsona przyjmuje wartości od -1 do 1. 1 oznacza idealną zależność rosnącą, -1 idealną malejącą, 0 brak związku liniowego.",
      "To nie jest dowód przyczynowości. Lody i utonięcia rosną w tym samym czasie, bo oba zależą od pogody. Korelacja podpowiada, gdzie szukać zależności — nie odpowiada, dlaczego ona istnieje."
    ],
    syntax: "WSP.KORELACJI(tablica1; tablica2)",
    args: [
      { n: "tablica1", d: "Pierwszy zakres liczb (np. wydatki na reklamę).", req: true },
      { n: "tablica2", d: "Drugi zakres tej samej długości (np. sprzedaż).", req: true }
    ],
    returns: "Współczynnik korelacji od -1 do 1.",
    examples: [
      { t: "Reklama a sprzedaż", f: "=WSP.KORELACJI(B2:B60; C2:C60)", r: "0,78", n: "Silna dodatnia korelacja. Warto sprawdzić wykres rozrzutu, czy związek jest liniowy." },
      { t: "Cena a popyt", f: "=WSP.KORELACJI(B2:B200; D2:D200)", r: "-0,64", n: "Umiarkowana ujemna zależność: wyższa cena wiąże się z niższym popytem." },
      { t: "Brak związku", f: "=WSP.KORELACJI(B2:B100; E2:E100)", r: "0,04", n: "Praktycznie brak korelacji liniowej. To nie wyklucza zależności nieliniowej." }
    ],
    tips: [
      "Zawsze oglądaj wykres rozrzutu — pojedynczy punkt odstający potrafi stworzyć pozorną korelację.",
      "Wartość 0,7 bywa opisywana jako silna, 0,3–0,5 jako umiarkowana — ale kontekst ma znaczenie.",
      "Do zależności nieliniowych użyj wykresu i regresji innej niż liniowa."
    ],
    watch: [
      "Korelacja ≠ przyczynowość.",
      "Współczynnik Pearsona mierzy tylko związek liniowy.",
      "Zakresy muszą mieć tę samą długość i nie zawierać błędów."
    ],
    related: ["REGRESJA.LINIOWA", "NACHYLENIE", "WARIANCJA.PRÓBKI"],
    tags: ["korelacja", "związek", "rozkład"]
  },
  {
    name: "REGRESJA.LINIOWA",
    en: "LINEST",
    cat: "stats",
    level: 3,
    since: "Każda wersja",
    tagline: "Dopasowuje prostą do danych i zwraca jej parametry.",
    about: [
      "REGRESJA.LINIOWA szuka prostej y = a·x + b, która najlepiej opisuje dane. Zwraca tablicę: nachylenie, wyraz wolny oraz statystyki jakości dopasowania.",
      "To silnik pod trendline na wykresie. W nowym Excelu wynik rozlewa się dynamicznie; w starszym trzeba zaznaczyć zakres i zatwierdzić Ctrl+Shift+Enter. Aby wyciągnąć pojedynczą wartość, użyj INDEKS."
    ],
    syntax: "REGRESJA.LINIOWA(znane_y; znane_x; [stała]; [statystyki])",
    args: [
      { n: "znane_y", d: "Zakres zmiennej objaśnianej (np. sprzedaż).", req: true },
      { n: "znane_x", d: "Zakres zmiennej objaśniającej (np. budżet).", req: true },
      { n: "stała", d: "PRAWDA/1 = wyraz wolny liczony normalnie; FAŁSZ/0 = wymuś b=0.", req: false },
      { n: "statystyki", d: "PRAWDA = dodatkowe statystyki (R², błędy standardowe, F).", req: false }
    ],
    returns: "Tablicę {nachylenie; wyraz wolny} lub pełny blok statystyk.",
    examples: [
      { t: "Nachylenie i wyraz wolny", f: "=REGRESJA.LINIOWA(C2:C60; B2:B60)", r: "a = 4,21; b = 120,50", n: "Każdy dodatkowy 1 zł budżetu wiąże się ze wzrostem sprzedaży o około 4,21 zł." },
      { t: "Sam współczynnik R²", f: "=INDEKS(REGRESJA.LINIOWA(C2:C60; B2:B60;;PRAWDA); 3; 1)", r: "0,61", n: "Model wyjaśnia 61% zmienności sprzedaży. Reszta to inne czynniki i szum." },
      { t: "Predykcja", f: "=NACHYLENIE(C2:C60; B2:B60)*1000 + ODCIĘTA(C2:C60; B2:B60)", r: "4 330,50 zł", n: "Przewidywana sprzedaż przy budżecie 1000 zł. Pamiętaj o granicach sensowności." }
    ],
    tips: [
      "Zacznij od wykresu rozrzutu i trendline — zobaczysz, czy prosta ma sens.",
      "R² bliskie 1 nie oznacza dobrego modelu, jeśli dane są mało reprezentatywne.",
      "Do wielu zmiennych objaśniających użyj regresji wielorakiej lub Analysis ToolPak."
    ],
    watch: [
      "Regresja liniowa nie wyłapie zależności krzywoliniowej.",
      "Ekstrapolacja poza zakres danych bywa bardzo ryzykowna.",
      "Wartości odstające mogą całkowicie zmienić nachylenie prostej."
    ],
    related: ["NACHYLENIE", "ODCIĘTA", "WSP.KORELACJI"],
    tags: ["regresja", "trend", "predykcja"]
  },
  {
    name: "NACHYLENIE",
    en: "SLOPE",
    cat: "stats",
    level: 3,
    since: "Każda wersja",
    tagline: "Zwraca nachylenie prostej regresji — sam współczynnik kierunkowy.",
    about: [
      "NACHYLENIE to skrót do najważniejszej liczby z regresji: ile zmienia się y, gdy x rośnie o 1. Jeśli nachylenie wynosi 4,21, każda dodatkowa jednostka x daje przeciętnie +4,21 jednostki y.",
      "W przeciwieństwie do REGRESJA.LINIOWA zwraca jedną wartość, więc łatwiej wstawić ją do raportu lub dalszych obliczeń."
    ],
    syntax: "NACHYLENIE(znane_y; znane_x)",
    args: [
      { n: "znane_y", d: "Zakres y (wynik).", req: true },
      { n: "znane_x", d: "Zakres x (przyczyna / bodziec).", req: true }
    ],
    returns: "Nachylenie prostej regresji liniowej.",
    examples: [
      { t: "Wzrost sprzedaży na 1 zł budżetu", f: "=NACHYLENIE(C2:C60; B2:B60)", r: "4,21", n: "Interpretacja: +1 zł reklamy ≈ +4,21 zł sprzedaży (korelacja, nie dowód przyczynowości)." },
      { t: "Trend czasowy", f: "=NACHYLENIE(C2:C25; A2:A25)", r: "128,40", n: "Średni miesięczny przyrost, jeśli x to kolejne miesiące." },
      { t: "Porównanie dwóch kanałów", f: "=NACHYLENIE(C2:C60; B2:B60)/ŚREDNIA(C2:C60)", r: "0,18", n: "Nachylenie znormalizowane pozwala porównać kanały o różnej skali." }
    ],
    tips: [
      "Pamiętaj o jednostkach: nachylenie ma jednostkę y/x.",
      "Jeśli x i y zamienisz miejscami, nachylenie się zmieni — kolejność ma znaczenie.",
      "NACHYLENIE nie mówi, jak dobry jest model. Do tego potrzebujesz R²."
    ],
    watch: [
      "Brak zmienności x (wszystkie wartości takie same) daje #DZIEL/0!.",
      "Nachylenie samo w sobie nie świadczy o istotności statystycznej.",
      "Nie interpretuj nachylenia poza zakresem obserwowanych x."
    ],
    related: ["ODCIĘTA", "REGRESJA.LINIOWA", "WSP.KORELACJI"],
    tags: ["regresja", "trend", "nachylenie"]
  },
  {
    name: "ODCIĘTA",
    en: "INTERCEPT",
    cat: "stats",
    level: 3,
    since: "Każda wersja",
    tagline: "Punkt, w którym prosta regresji przecina oś Y.",
    about: [
      "ODCIĘTA zwraca wartość y dla x = 0. To punkt startowy prostej. Czasem ma sens biznesowy (stały koszt niezależny od produkcji), a czasem jest tylko matematyczną kotwicą bez interpretacji.",
      "Jeśli x = 0 leży daleko poza zakresem danych, odcięta może być bardzo duża lub ujemna i nie należy jej traktować jako realnej prognozy."
    ],
    syntax: "ODCIĘTA(znane_y; znane_x)",
    args: [
      { n: "znane_y", d: "Zakres y.", req: true },
      { n: "znane_x", d: "Zakres x.", req: true }
    ],
    returns: "Wyraz wolny prostej regresji.",
    examples: [
      { t: "Stały koszt", f: "=ODCIĘTA(C2:C60; B2:B60)", r: "120,50", n: "Przy zerowym budżecie model przewiduje 120,50 zł sprzedaży — sprawdź, czy to ma sens." },
      { t: "Pełna prosta", f: "=NACHYLENIE(C2:C60;B2:B60)*B2+ODCIĘTA(C2:C60;B2:B60)", r: "predykcja", n: "Ręczne odtworzenie wartości dopasowanej dla pierwszego wiersza." },
      { t: "Porównanie z zerem", f: "=ODCIĘTA(C2:C60; B2:B60)>0", r: "PRAWDA", n: "Dodatnia odcięta sugeruje bazowy poziom y nawet przy x = 0." }
    ],
    tips: [
      "Zawsze pytaj, czy x = 0 w ogóle występuje w rzeczywistości.",
      "Do prognoz używaj pełnej prostej (nachylenie × x + odcięta), nie samej odciętej.",
      "W raportach podawaj niepewność — odcięta bywa obarczona dużym błędem."
    ],
    watch: [
      "Odcięta może być ujemna, co często nie ma sensu biznesowego.",
      "Ekstrapolacja do x = 0 przy danych zaczynających się od x = 500 jest ryzykowna.",
      "Zmiana jednego punktu odstającego może mocno przesunąć odciętą."
    ],
    related: ["NACHYLENIE", "REGRESJA.LINIOWA"],
    tags: ["regresja", "wyraz wolny", "prognoza"]
  },
  {
    name: "ROZKŁAD.NORMALNY",
    en: "NORM.DIST",
    cat: "stats",
    level: 3,
    since: "Excel 2010+",
    tagline: "Gęstość lub dystrybuanta rozkładu normalnego.",
    about: [
      "Rozkład normalny to dzwon: większość obserwacji skupia się wokół średniej, a im dalej od niej, tym mniej wyników. Wiele zjawisk przyrodniczych i pomiarowych przypomina ten kształt.",
      "Funkcja ma dwa tryby. Gdy ostatni argument to FAŁSZ, zwraca gęstość (wysokość krzywej w punkcie). Gdy PRAWDA — dystrybuantę, czyli prawdopodobieństwo, że wartość będzie mniejsza lub równa x. W praktyce częściej używa się drugiego."
    ],
    syntax: "ROZKŁAD.NORMALNY(x; średnia; odchylenie_std; skumulowany)",
    args: [
      { n: "x", d: "Wartość, dla której liczysz rozkład.", req: true },
      { n: "średnia", d: "Średnia rozkładu.", req: true },
      { n: "odchylenie_std", d: "Odchylenie standardowe (dodatnie).", req: true },
      { n: "skumulowany", d: "PRAWDA = dystrybuanta, FAŁSZ = gęstość.", req: true }
    ],
    returns: "Prawdopodobieństwo (0–1) lub gęstość.",
    examples: [
      { t: "Prawdopodobieństwo poniżej progu", f: "=ROZKŁAD.NORMALNY(120; 100; 15; PRAWDA)", r: "0,9088", n: "Około 90,9% obserwacji jest poniżej 120 przy średniej 100 i SD 15." },
      { t: "Powyżej progu", f: "=1-ROZKŁAD.NORMALNY(120; 100; 15; PRAWDA)", r: "0,0912", n: "Około 9,1% wyników przekracza 120. Dystrybuanta zawsze sumuje się do 1." },
      { t: "Gęstość", f: "=ROZKŁAD.NORMALNY(100; 100; 15; FAŁSZ)", r: "0,0266", n: "Wysokość krzywej w średniej. To nie prawdopodobieństwo — dlatego rzadko pokazuje się ją w raportach." }
    ],
    tips: [
      "Do progów odwrotnych użyj ROZKŁAD.NORMALNY.ODW.",
      "Sprawdź normalność na histogramie, zanim użyjesz rozkładu normalnego.",
      "Reguła 68–95–99,7: około 68% danych mieści się w ±1 SD, 95% w ±2 SD, 99,7% w ±3 SD."
    ],
    watch: [
      "Odchylenie standardowe musi być większe od zera.",
      "Rozkład normalny nie pasuje do danych skośnych (np. dochodów) bez transformacji.",
      "Gęstość może być większa od 1 — to normalne."
    ],
    related: ["UFAJ.NORMALNY", "ODCHYLENIE.STANDARDOWE.PRÓBKI", "MEDIANA"],
    tags: ["rozkład", "prawdopodobieństwo", "normalny"]
  },
  {
    name: "UFAJ.NORMALNY",
    en: "CONFIDENCE.NORM",
    cat: "stats",
    level: 3,
    since: "Excel 2010+",
    tagline: "Połowa szerokości przedziału ufności dla średniej.",
    about: [
      "UFAJ.NORMALNY mówi, jak precyzyjnie oszacowaliśmy średnią. Zwraca wartość, którą dodajesz i odejmujesz od średniej, aby dostać przedział ufności.",
      "Przykład: średnia 100, wynik 3,92 → przedział 96,08–103,92. Przy poziomie ufności 95% oznacza to, że gdybyśmy powtarzali badanie wiele razy, około 95% takich przedziałów zawierałoby prawdziwą średnią populacji."
    ],
    syntax: "UFAJ.NORMALNY(alfa; odchylenie_std; liczebność)",
    args: [
      { n: "alfa", d: "1 - poziom ufności. Dla 95% podajesz 0,05.", req: true },
      { n: "odchylenie_std", d: "Odchylenie standardowe populacji (lub próby przy dużym n).", req: true },
      { n: "liczebność", d: "Liczba obserwacji.", req: true }
    ],
    returns: "Połowę szerokości przedziału ufności.",
    examples: [
      { t: "Przedział 95%", f: "=UFAJ.NORMALNY(0,05; 15; 100)", r: "2,94", n: "Przy średniej 100 przedział to 97,06–102,94." },
      { t: "Przedział 99%", f: "=UFAJ.NORMALNY(0,01; 15; 100)", r: "3,86", n: "Wyższy poziom ufności = szerszy przedział. Nic za darmo." },
      { t: "Gotowy przedział", f: "=ŚREDNIA(B2:B101)-UFAJ.NORMALNY(0,05;ODCHYLENIE.STANDARDOWE.PRÓBKI(B2:B101);ILE.LICZB(B2:B101))", r: "dolna granica", n: "Dolna granica przedziału. Górna to ta sama formuła z plusem." }
    ],
    tips: [
      "Przy małych próbach (n < 30) użyj raczej przedziału opartego na rozkładzie t.",
      "Zawsze raportuj przedział, nie tylko samą średnią — pokazuje niepewność.",
      "Szeroki przedział nie oznacza złych danych, tylko mało precyzyjne oszacowanie."
    ],
    watch: [
      "UFAJ.NORMALNY zakłada rozkład normalny i znane odchylenie populacji.",
      "Nie myl poziomu ufności z prawdopodobieństwem, że średnia jest w przedziale.",
      "Wzrost n zawęża przedział, ale nie usuwa obciążenia próby."
    ],
    related: ["ROZKŁAD.NORMALNY", "ŚREDNIA", "ODCHYLENIE.STANDARDOWE.PRÓBKI"],
    tags: ["przedział", "ufność", "estymacja"]
  }
]);
