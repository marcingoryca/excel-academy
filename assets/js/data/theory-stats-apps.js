/* ============================================================
   ARKUSZ — ścieżki teoretyczne: statystyka, aplikacje, warsztat
   ============================================================ */
window.ARKUSZ = window.ARKUSZ || {};

(function () {
  const p = (text) => ({ t: "p", text });
  const h = (text) => ({ t: "h", text });
  const list = (...items) => ({ t: "list", items });
  const steps = (...items) => ({ t: "steps", items });
  const tip = (title, text) => ({ t: "tip", title, text });
  const warn = (title, text) => ({ t: "warn", title, text });
  const info = (title, text) => ({ t: "info", title, text });
  const formula = (code, caption) => ({ t: "formula", code, caption });
  const table = (head, rows) => ({ t: "table", head, rows });
  const compare = (left, right) => ({ t: "compare", left, right });
  const cards = (...items) => ({ t: "cards", items });

  const track5 = {
    id: "statystyka",
    num: "05",
    title: "Statystyka w Excelu",
    subtitle: "Od opisu danych do wnioskowania",
    accent: "violet",
    level: "Średnio zaawansowane",
    minutes: 58,
    summary: "Miary opisowe, rozkłady, korelacja i regresja oraz podstawy wnioskowania. Cztery rozdziały, które pomagają czytać dane bez magicznych zaklęć.",
    chapters: [
      {
        id: "opisowa",
        title: "Statystyka opisowa",
        minutes: 14,
        lead: "Zanim zaczniesz testować hipotezy, opisz dane. Średnia, mediana, rozrzut i kształt rozkładu mówią, z czym naprawdę pracujesz.",
        blocks: [
          p("Statystyka opisowa odpowiada na pytanie „jak wyglądają te dane?”. Nie wyciąga wniosków o populacji, tylko porządkuje obserwacje. To fundament każdej analizy — bez niego łatwo porównać jabłka z gruszkami."),
          table(
            ["Miara", "Funkcja Excel", "Kiedy używać"],
            [
              ["Średnia", "ŚREDNIA", "dane symetryczne, bez skrajności"],
              ["Mediana", "MEDIANA", "dane skośne, z outlierami"],
              ["Modalna", "MODALNA", "najczęstsza kategoria lub wartość"],
              ["Odchylenie standardowe", "ODCHYLENIE.STANDARDOWE.PRÓBKI", "rozrzut wokół średniej"],
              ["Wariancja", "WARIANCJA.PRÓBKI", "obliczenia, testy, regresja"],
              ["Kwartyle", "KWARTYL", "środkowa połowa, outliery"],
              ["Minimum / maksimum", "MIN / MAX", "zakres i skrajne wartości"]
            ]
          ),
          h("Średnia to nie zawsze „typowa” wartość"),
          p("Średnia jest wrażliwa na wartości odstające. Jeśli dziewięć osób zarabia 5 000 zł, a jedna 50 000 zł, średnia wyniesie 9 500 zł i nie opisze nikogo. Mediana w tej samej grupie to 5 000 zł — i to ona lepiej pokazuje „typową” pensję."),
          formula("=MEDIANA(B2:B120)", "Licz wartość środkową, gdy rozkład jest skośny lub w danych są skrajności."),
          formula("=ODCHYLENIE.STANDARDOWE.PRÓBKI(B2:B120)/ŚREDNIA(B2:B120)", "Współczynnik zmienności: pozwala porównać rozrzut zbiorów o różnych skalach."),
          h("Rozrzut opowiada drugą połowę historii"),
          p("Dwie drużyny mogą mieć identyczną średnią sprzedaż, ale jedna będzie stabilna, a druga będzie skakać między rekordami i zerem. Odchylenie standardowe, rozstęp i kwartyle pokazują właśnie tę drugą część."),
          formula("=KWARTYL(B2:B120; 3)-KWARTYL(B2:B120; 1)", "Rozstęp międzykwartylowy (IQR) — szerokość środkowej połowy danych. Odporny na skrajności."),
          tip("Zestawiaj, nie wybieraj", "Średnia i mediana razem mówią więcej niż każda osobno. Duża różnica między nimi to sygnał skośności lub outlierów."),
          warn("Zera i braki", "Zero bywa prawdziwą wartością (brak sprzedaży), a bywa udawanym brakiem danych. Zanim policzysz średnią, ustal, co oznacza zero w Twojej tabeli. Inaczej wynik będzie precyzyjny i błędny."),
          info("Wykres przed liczbą", "Histogram lub wykres pudełkowy potrafi pokazać rzeczy, których nie widać w tabeli: dwie grupy, ogon, lukę. Zanim zaufasz jednej liczbie, zobacz kształt.")
        ],
        keys: [
          "Średnia i mediana opisują różne rzeczy — używaj obu.",
          "Odchylenie standardowe mierzy rozrzut w jednostkach danych.",
          "IQR jest odporny na wartości odstające.",
          "Zera i braki wymagają decyzji, nie automatycznego pomijania.",
          "Zawsze oglądaj rozkład, nie tylko jedną miarę."
        ]
      },
      {
        id: "rozklady",
        title: "Rozkłady i zmienność",
        minutes: 15,
        lead: "Rozkład normalny jest wygodnym modelem, nie prawem natury. Warto wiedzieć, kiedy pasuje, a kiedy opowiada bajkę.",
        blocks: [
          p("W rozkładzie normalnym większość obserwacji skupia się wokół średniej, a im dalej od niej, tym mniej wyników. Kształt dzwonu pozwala oszacować, jaka część danych leży w danym przedziale."),
          h("Reguła 68–95–99,7"),
          list(
            "Około 68% obserwacji mieści się w odległości ±1 odchylenia standardowego od średniej.",
            "Około 95% — w ±2 odchyleniach.",
            "Około 99,7% — w ±3 odchyleniach."
          ),
          p("To przybliżenie działa dobrze dla wielu pomiarów, ale nie dla dochodów, cen mieszkań, czasu oczekiwania i innych zjawisk z długim ogonem. Tam rozkład jest skośny i reguła 68–95–99,7 może mocno zmylić."),
          formula("=ROZKŁAD.NORMALNY(120; 100; 15; PRAWDA)", "Prawdopodobieństwo, że obserwacja będzie mniejsza lub równa 120, przy średniej 100 i SD 15. Wynik ok. 0,91."),
          formula("=(120-100)/15", "Wynik z = 1,33. To z-score: ile odchyleń standardowych dzieli wartość od średniej."),
          h("Próba a populacja"),
          p("Populacja to wszyscy, których dotyczy badanie. Próba to część, którą masz. Przy małej próbie średnia jest mniej precyzyjna — i właśnie tę niepewność opisuje błąd standardowy oraz przedział ufności."),
          table(
            ["Pojęcie", "Co mówi", "Excel"],
            [
              ["Odchylenie standardowe", "rozrzut obserwacji", "ODCHYLENIE.STANDARDOWE.PRÓBKI"],
              ["Błąd standardowy", "precyzja średniej", "SD / PIERWIASTEK(n)"],
              ["Przedział ufności", "zakres prawdopodobnych średnich", "UFAJ.NORMALNY"],
              ["Z-score", "pozycja w rozkładzie", "(x − średnia) / SD"]
            ]
          ),
          formula("=UFAJ.NORMALNY(0,05; ODCHYLENIE.STANDARDOWE.PRÓBKI(B2:B101); ILE.LICZB(B2:B101))", "Połowa szerokości 95-procentowego przedziału ufności dla średniej. Dodaj i odejmij od średniej, aby dostać granice."),
          warn("Rozkład normalny to założenie", "Nie zakładaj normalności automatycznie. Sprawdź histogram, skośność i wartości odstające. Przy małych próbach przedział normalny bywa zbyt wąski — lepszy jest rozkład t."),
          tip("Z-score do porównań", "Z-score pozwala porównać wyniki z różnych skal. Klient czekający 14 minut w procesie o średniej 10 i SD 2 ma z-score 2 — gorzej niż 97% typowych przypadków."),
          info("Nie myl SD z SE", "Odchylenie standardowe opisuje rozrzut pojedynczych obserwacji. Błąd standardowy opisuje niepewność średniej. Im większa próba, tym mniejszy SE, ale SD się nie zmienia.")
        ],
        keys: [
          "Reguła 68–95–99,7 dotyczy rozkładu normalnego, nie każdego zbioru.",
          "Z-score mówi, ile odchyleń standardowych dzieli wartość od średniej.",
          "Przedział ufności pokazuje niepewność oszacowania.",
          "SD opisuje obserwacje, SE opisuje średnią.",
          "Sprawdzaj kształt rozkładu, zanim użyjesz modelu normalnego."
        ]
      },
      {
        id: "korelacja",
        title: "Korelacja i regresja",
        minutes: 15,
        lead: "Korelacja mówi, że dwie rzeczy idą razem. Regresja próbuje opisać, jak jedna zależy od drugiej. Ani jedna, ani druga nie dowodzi przyczyny.",
        blocks: [
          p("Współczynnik korelacji Pearsona przyjmuje wartości od -1 do 1. Znak mówi o kierunku, wartość bezwzględna o sile związku liniowego. Zero oznacza brak związku liniowego — ale nie brak jakiegokolwiek związku."),
          table(
            ["Wartość r", "Interpretacja", "Ostrożnie"],
            [
              ["0,0–0,2", "bardzo słaby lub brak", "może istnieć związek nieliniowy"],
              ["0,2–0,4", "słaby", "kontekst ma znaczenie"],
              ["0,4–0,6", "umiarkowany", "sprawdź wykres rozrzutu"],
              ["0,6–0,8", "silny", "uważaj na outliery"],
              ["0,8–1,0", "bardzo silny", "może być sztuczny lub tautologiczny"]
            ]
          ),
          h("Najpierw wykres rozrzutu"),
          p("Pojedynczy punkt odstający potrafi stworzyć korelację tam, gdzie jej nie ma. Dlatego zawsze zaczynaj od scatter plotu. Dopiero potem licz r. Wykres pokaże też, czy związek jest liniowy, czy zakrzywiony."),
          formula("=WSP.KORELACJI(B2:B60; C2:C60)", "Korelacja między dwiema kolumnami. Wynik 0,78 oznacza silny dodatni związek liniowy."),
          h("Regresja: prosta, która minimalizuje błędy"),
          p("Regresja liniowa szuka prostej y = a·x + b, która najlepiej przechodzi przez punkty. Nachylenie a mówi, o ile zmienia się y przy wzroście x o jednostkę. R² mówi, jaką część zmienności y wyjaśnia model."),
          formula("=NACHYLENIE(C2:C60; B2:B60)", "Nachylenie: wzrost sprzedaży na jednostkę budżetu reklamowego."),
          formula("=INDEKS(REGRESJA.LINIOWA(C2:C60; B2:B60;;PRAWDA); 3; 1)", "Współczynnik R². 0,61 oznacza, że model wyjaśnia 61% zmienności — reszta to inne czynniki."),
          warn("Korelacja to nie przyczynowość", "Lody i utonięcia rosną w tym samym czasie, bo oba zależą od pogody. Jeśli dwie zmienne są skorelowane, możliwe są co najmniej cztery wyjaśnienia: A powoduje B, B powoduje A, trzecia zmienna powoduje oba, albo to przypadek."),
          tip("Reszty opowiadają historię", "Po dopasowaniu prostej sprawdź, czy reszty (różnice między danymi a modelem) nie układają się w wzór. Jeśli tak, związek prawdopodobnie nie jest liniowy."),
          info("Nie ekstrapoluj daleko", "Prosta dopasowana do budżetów 0–10 tys. zł nie musi działać przy 100 tys. zł. Model jest ważny tylko w zakresie danych, na których został zbudowany.")
        ],
        keys: [
          "Korelacja mierzy związek liniowy, nie przyczynowość.",
          "Zawsze oglądaj wykres rozrzutu przed interpretacją r.",
          "Nachylenie mówi, jak szybko zmienia się y wraz z x.",
          "R² pokazuje udział wyjaśnionej zmienności, nie jakość decyzji.",
          "Nie ekstrapoluj modelu poza zakres danych."
        ]
      },
      {
        id: "wnioskowanie",
        title: "Wnioskowanie i pułapki",
        minutes: 14,
        lead: "Wnioskowanie statystyczne to sztuka mówienia o całości na podstawie części — z uczciwym uwzględnieniem niepewności.",
        blocks: [
          p("Masz próbę, chcesz wyciągnąć wniosek o populacji. Test statystyczny pomaga ocenić, czy obserwowany efekt jest większy niż losowy szum. To nie jest dowód, tylko argument z prawdopodobieństwem."),
          h("Hipoteza i p-value"),
          p("Hipoteza zerowa zwykle mówi „nie ma różnicy”. Test liczy p-value: prawdopodobieństwo uzyskania takiego wyniku (lub bardziej skrajnego), gdyby hipoteza zerowa była prawdziwa. Małe p-value to sygnał, że dane są mało prawdopodobne pod założeniem „brak efektu”."),
          p("Próg alfa (często 0,05) ustalasz przed badaniem. Jeśli p < alfa, odrzucasz hipotezę zerową. To wszystko. p-value nie jest prawdopodobieństwem, że hipoteza jest prawdziwa, ani miarą wielkości efektu."),
          table(
            ["Pytanie", "Test", "Kiedy"],
            [
              ["Czy dwie średnie się różnią?", "test t", "dwie grupy, zmienna ciągła"],
              ["Czy trzy lub więcej średnich się różni?", "ANOVA", "więcej grup"],
              ["Czy dwie zmienne są zależne?", "chi-kwadrat", "dane kategoryczne"],
              ["Jaka jest siła i kierunek związku?", "korelacja / regresja", "zmienne ciągłe"],
              ["Jaki jest przedział dla średniej?", "przedział ufności", "estymacja"]
            ]
          ),
          formula("=TEST.T(B2:B31; C2:C31; 2; 3)", "Test t dla dwóch prób. Ostatni argument określa typ testu. Wynik to p-value — interpretuj go razem z wielkością efektu."),
          formula("=UFAJ.NORMALNY(0,05; ODCHYLENIE.STANDARDOWE.PRÓBKI(B2:B101); ILE.LICZB(B2:B101))", "Połowa szerokości przedziału ufności. Przedział mówi więcej niż samo „istotne / nieistotne”."),
          h("Pułapki, które kosztują najwięcej"),
          list(
            "p-hacking: testowanie wielu hipotez i raportowanie tylko tej istotnej.",
            "Brak korekty na wielokrotne porównania — przy 20 testach jeden „istotny” może być przypadkiem.",
            "Mylenie istotności statystycznej z praktyczną — mały efekt przy dużej próbie bywa istotny, ale nieistotny biznesowo.",
            "Selekcja próby: badanie tylko tych, którzy odpowiedzieli, może dać fałszywy obraz.",
            "Paradoks Simpsona: związek w całości może odwrócić się po podziale na grupy.",
            "Przyczynowość z obserwacji: bez eksperymentu lub dobrego projektu quasi-eksperymentalnego wnioski są ograniczone."
          ),
          warn("p-value nie jest tym, co myślisz", "p = 0,03 nie znaczy „3% szans, że hipoteza jest prawdziwa”. Znaczy: „gdyby nie było efektu, taki wynik zdarzyłby się w 3% przypadków”. To subtelna, ale kluczowa różnica."),
          tip("Raportuj efekt i niepewność", "Zamiast „istotne” napisz: „średnia wyższa o 4,2 pkt (95% CI: 1,1–7,3)”. Czytelnik sam oceni, czy to dużo. W Excelu użyj średnich, SD, n i przedziału ufności."),
          info("Analysis ToolPak", "Wbudowany dodatek daje szybki dostęp do testów t, ANOVA, korelacji i regresji. Włącz go w Plik → Opcje → Dodatki → Narzędzia analizy. Nadal musisz rozumieć, co liczysz.")
        ],
        keys: [
          "p-value mierzy niezgodność danych z hipotezą zerową, nie prawdziwość hipotezy.",
          "Istotność statystyczna ≠ istotność biznesowa.",
          "Raportuj wielkość efektu i przedział ufności.",
          "Wiele testów wymaga korekty lub ostrożności.",
          "Obserwacja nie dowodzi przyczynowości bez odpowiedniego projektu."
        ]
      }
    ]
  };

  const track6 = {
    id: "aplikacje",
    num: "06",
    title: "Aplikacje w Excelu",
    subtitle: "Projektowanie interfejsu, formanty i ochrona",
    accent: "rust",
    level: "Średnio zaawansowane",
    minutes: 52,
    summary: "Jak z arkusza zrobić narzędzie, którego ktoś inny może użyć bez instrukcji: układ, walidacja, formatowanie warunkowe i bezpieczeństwo.",
    chapters: [
      {
        id: "interfejs",
        title: "Projektowanie interfejsu",
        minutes: 13,
        lead: "Dobra aplikacja w Excelu wygląda jak narzędzie, nie jak arkusz. Użytkownik widzi pola do wypełnienia i wynik, a nie tysiąc formuł w tle.",
        blocks: [
          p("Najważniejsza decyzja projektowa to rozdział warstw. Dane wejściowe, logika obliczeniowa i prezentacja powinny być rozdzielone — najlepiej na osobnych arkuszach. Dzięki temu zmiana formuły nie psuje widoku, a użytkownik nie nadpisuje danych przez pomyłkę."),
          table(
            ["Warstwa", "Co zawiera", "Kto widzi"],
            [
              ["Wejście", "formularz, listy, parametry", "użytkownik"],
              ["Logika", "formuły, tabele pomocnicze, mapowania", "tylko autor"],
              ["Wyjście", "raport, dashboard, podsumowanie", "odbiorca"],
              ["Dane", "surowa tabela, historia", "autor / administrator"]
            ]
          ),
          h("Układ, który prowadzi wzrok"),
          list(
            "Lewy górny róg: tytuł i krótka instrukcja.",
            "Pola wejściowe zgrupowane w logiczne sekcje.",
            "Wynik obok lub pod formularzem, bez przewijania.",
            "Kolor tylko jako znaczenie: zielony = poprawnie, czerwony = uwaga.",
            "Jedna ścieżka nawigacji: przyciski lub hiperłącza do arkuszy."
          ),
          p("Użytkownik nie powinien zastanawiać się, co wpisać. Etykiety, przykłady i komunikaty walidacji robią więcej niż instrukcja na końcu pliku. Jeśli pole wymaga daty, pokaż format. Jeśli lista jest ograniczona, użyj listy rozwijanej."),
          steps(
            "Naszkicuj na papierze, co użytkownik ma zrobić w trzech krokach.",
            "Zdecyduj, które komórki są wejściowe, a które wyliczane.",
            "Zbuduj prosty formularz na osobnym arkuszu „Start”.",
            "Dodaj walidację i komunikaty błędów.",
            "Ukryj arkusze techniczne i zablokuj komórki wyliczane.",
            "Przetestuj na osobie, która nie zna pliku: czy poradzi sobie bez pytania?"
          ),
          warn("Scalone komórki i ukryte kolumny", "Scalenia psują nawigację i kopiowanie. Ukryte kolumny z logiką są trudne w utrzymaniu — lepiej przenieść logikę na osobny arkusz i zabezpieczyć go. Estetyka nie może kosztować funkcjonalności."),
          tip("Zasada jednego ekranu", "Formularz i wynik powinny mieścić się na jednym ekranie lub jednej stronie A4. Jeśli trzeba przewijać w tę i z powrotem, interfejs jest za duży."),
          info("Nawigacja", "Hiperłącza do arkuszy i przycisk „Wróć” działają bez VBA. Wystarczy Wstaw → Hiperłącze → Miejsce w tym dokumencie. To prostsze i bezpieczniejsze niż makra.")
        ],
        keys: [
          "Rozdziel wejście, logikę i wyjście na osobne warstwy.",
          "Formularz powinien mieścić się na jednym ekranie.",
          "Etykiety i walidacja zastępują instrukcję.",
          "Kolor ma znaczenie, nie dekorację.",
          "Testuj interfejs na osobie spoza projektu."
        ]
      },
      {
        id: "formanty",
        title: "Formanty i walidacja",
        minutes: 13,
        lead: "Walidacja danych to niewidzialny strażnik formularza. Zamiast poprawiać błędy po fakcie, nie pozwalasz im powstać.",
        blocks: [
          p("Walidacja danych (Dane → Sprawdzanie poprawności danych) ogranicza to, co można wpisać w komórkę. Może wymuszać listę, zakres liczbowy, datę, długość tekstu albo własną formułę. Do tego dochodzą komunikaty wejściowe i alerty błędów."),
          table(
            ["Formant", "Do czego", "Uwaga"],
            [
              ["Lista rozwijana", "wybór z zamkniętego zbioru", "źródło w jednym zakresie lub nazwie"],
              ["Zakres liczbowy", "kwoty, wiek, oceny", "pamiętaj o wartościach granicznych"],
              ["Data", "terminy, okresy", "Excel może przyjąć tekst, jeśli nie zablokujesz"],
              ["Własna formuła", "logika zależna od innych komórek", "formuła musi zwracać PRAWDA/FAŁSZ"],
              ["Pole wyboru", "tak/nie, włącz/wyłącz", "formant ActiveX lub komórka z PRAWDA/FAŁSZ"],
              ["Przycisk opcji", "jeden z kilku wariantów", "wymaga grupowania"],
              ["Fragmentator", "filtr dashboardu", "działa z tabelami przestawnymi"],
              ["Pokrętło", "regulacja parametru", "wygodne, ale wymaga formantu"]
            ]
          ),
          h("Lista rozwijana krok po kroku"),
          steps(
            "Przygotuj listę wartości w jednej kolumnie, bez pustych wierszy.",
            "Zaznacz komórkę formularza i wejdź w Dane → Sprawdzanie poprawności danych.",
            "Wybierz „Lista” i wskaż zakres źródłowy lub wpisz wartości po przecinku.",
            "Włącz komunikat wejściowy: „Wybierz region z listy”.",
            "Włącz alert błędu i opisz, co jest nie tak.",
            "Sprawdź, czy lista rozszerza się po dodaniu wartości (tabela lub nazwa dynamiczna)."
          ),
          formula('=FILTRUJ($A$2:$A$200; $B$2:$B$200=$F$2)', "Dynamiczna lista zależna: najpierw wybierasz region w F2, a lista pokazuje tylko pasujące wartości. W nowym Excelu można wskazać taki wynik jako źródło walidacji."),
          formula('=ADR.POŚREDNIE("Lista_"&$F$2)', "Klasyczna lista zależna z nazwami zakresów. Działa też w starszych wersjach, ale jest zmienna i mniej odporna."),
          warn("Walidacja nie chroni przed wklejeniem", "Jeśli użytkownik wklei dane z innego pliku, walidacja może zostać pominięta. Do krytycznych pól dodaj dodatkową kontrolę formułą i widoczny status. Walidacja to podpowiedź, nie twierdza."),
          tip("Nie krzycz", "Alert błędu powinien mówić, co zrobić, a nie tylko „nieprawidłowa wartość”. „Wybierz region z listy N/P/S/W” jest lepsze niż „Błąd walidacji”."),
          info("Formanty a nowy Excel", "Formanty ActiveX bywają problematyczne przy dystrybucji i na Macu. Jeśli wystarczy lista rozwijana i PRAWDA/FAŁSZ w komórce, wybierz prostsze rozwiązanie. Fragmentatory są bezpieczniejsze niż przyciski ActiveX.")
        ],
        keys: [
          "Walidacja zapobiega błędom, zamiast je naprawiać.",
          "Listy rozwijane najlepiej podłączyć do tabeli lub nazwy.",
          "Dynamiczne listy zależne buduje FILTRUJ albo nazwy + ADR.POŚREDNIE.",
          "Walidacja nie chroni przed wklejeniem danych.",
          "Komunikaty powinny mówić, jak poprawić wartość."
        ]
      },
      {
        id: "formatowanie-warunkowe",
        title: "Formatowanie warunkowe",
        minutes: 13,
        lead: "Formatowanie warunkowe zamienia dane w sygnały. Dobre reguły podświetlają to, co wymaga uwagi — złe malują arkusz tęczą.",
        blocks: [
          p("Formatowanie warunkowe to reguła: jeśli warunek jest prawdziwy, zmień wygląd komórki. Reguła może sprawdzać wartość, tekst, datę, duplikaty, średnią albo dowolną formułę. Kluczowe jest to, że nie zmienia danych — tylko ich prezentację."),
          table(
            ["Reguła", "Kiedy", "Przykład"],
            [
              ["Większe/mniejsze niż", "progi liczbowe", "sprzedaż poniżej celu"],
              ["Tekst zawiera", "statusy, kategorie", "status = „anulowane”"],
              ["Data", "terminy", "data przed dziś"],
              ["Duplikaty", "kontrola jakości", "powtórzony identyfikator"],
              ["Paski danych", "szybkie porównanie", "długość paska = wartość"],
              ["Skale kolorów", "mapa cieplna", "sprzedaż według regionu"],
              ["Zestawy ikon", "statusy", "strzałki w górę/dół"],
              ["Formuła", "dowolna logika", "wiersz parzysty, termin, wiele warunków"]
            ]
          ),
          h("Formuła w formatowaniu warunkowym"),
          p("Największa moc tkwi w regułach opartych na formule. Piszesz warunek tak, jak w JEŻELI, ale bez JEŻELI — reguła sama ocenia PRAWDA/FAŁSZ. Odwołania względne działają inaczej niż w zwykłej komórce: reguła jest liczona dla lewego górnego rogu zakresu, a potem przesuwana."),
          formula("=MOD(NR.WIERSZA(); 2)=0", "Pasy zebry: podświetla parzyste wiersze zaznaczonego zakresu. NR.WIERSZA() bez argumentu odnosi się do bieżącego wiersza."),
          formula('=ORAZ($D2<>""; $D2<DZIŚ())', "Podświetla przeterminowane wiersze, ale tylko te, które mają datę. Blokada $D2 jest kluczowa — kolumna ma stać, wiersz ma się zmieniać."),
          formula("=$D2=MAX($D$2:$D$200)", "Wyróżnia najlepszy wynik w kolumnie. Zakres z blokadami, porównywana komórka względna."),
          h("Kolejność i wydajność"),
          p("Reguły są sprawdzane po kolei. Możesz włączyć „Zatrzymaj, jeśli prawda”, żeby kolejne reguły nie nadpisywały wyniku. To ważne, gdy jedna reguła ma pierwszeństwo nad inną."),
          warn("Nie koduj znaczenia tylko kolorem", "Osoby z zaburzeniami widzenia barw mogą nie odróżnić czerwonego od zielonego. Dodaj ikonę, tekst statusu lub pogrubienie. Kolor ma wspierać, nie zastępować informacji."),
          tip("Ogranicz zakres", "Formatowanie warunkowe na całych kolumnach (A:A) potrafi spowolnić arkusz. Stosuj je do zakresu danych lub tabeli. Jeśli reguła jest skomplikowana, użyj kolumny pomocniczej z PRAWDA/FAŁSZ."),
          info("Formatowanie to nie walidacja", "Kolor nie blokuje wpisu. Jeśli chcesz wymusić poprawność, użyj walidacji danych. Formatowanie ma zwracać uwagę, nie chronić.")
        ],
        keys: [
          "Formatowanie warunkowe zmienia wygląd, nie wartość.",
          "Reguły oparte na formule są najbardziej elastyczne.",
          "W formułach reguł blokuj kolumnę, a wiersz zostaw względny.",
          "Kolejność reguł i „Zatrzymaj, jeśli prawda” mają znaczenie.",
          "Nie polegaj wyłącznie na kolorze — dodaj drugi sygnał."
        ]
      },
      {
        id: "ochrona",
        title: "Ochrona i dystrybucja",
        minutes: 13,
        lead: "Aplikacja w Excelu żyje dłużej niż jeden raport. Ochrona, dokumentacja i wersjonowanie decydują, czy przetrwa kontakt z użytkownikami.",
        blocks: [
          p("Ochrona arkusza nie jest zabezpieczeniem kryptograficznym — to bariera przed przypadkową edycją. Hasło do arkusza można obejść, więc nie traktuj jej jak sejfu. Do poufnych danych użyj szyfrowania pliku."),
          table(
            ["Mechanizm", "Co robi", "Kiedy"],
            [
              ["Ochrona arkusza", "blokuje edycję wskazanych komórek", "formularze, raporty"],
              ["Ochrona skoroszytu", "blokuje dodawanie/usuwanie arkuszy", "szablony"],
              ["Blokada komórek", "wskazuje, co można edytować", "przed włączeniem ochrony"],
              ["Ukrycie formuł", "formuła niewidoczna w pasku", "logika techniczna"],
              ["Szyfrowanie pliku", "wymaga hasła do otwarcia", "dane wrażliwe"],
              ["Oznacz jako ostateczną", "tylko do odczytu", "wersja do publikacji"]
            ]
          ),
          h("Kolejność ma znaczenie"),
          steps(
            "Odblokuj komórki, które użytkownik ma wypełniać (Ctrl+1 → Ochrona → usuń zaznaczenie „Zablokowana”).",
            "Zablokuj komórki wyliczane i techniczne.",
            "Włącz ochronę arkusza i ustaw dozwolone operacje (np. zaznaczanie, sortowanie).",
            "Sprawdź, czy formularz nadal działa — ochrona potrafi zablokować tabele przestawne i filtry.",
            "Ustaw obszar wydruku i sprawdź podgląd.",
            "Zapisz wersję „do dystrybucji” jako kopię, a roboczą zostaw dla siebie."
          ),
          warn("Hasło to nie szyfrowanie", "Ochrona arkusza z hasłem nie chroni danych przed kimś, kto naprawdę chce je zobaczyć. Jeśli w pliku są dane osobowe lub finansowe, użyj szyfrowania (Plik → Informacje → Chroń skoroszyt → Szyfruj hasłem) i ogranicz dostęp do pliku."),
          tip("Dokumentacja w pliku", "Dodaj arkusz „Info”: wersja, autor, data, źródło danych, opis logiki, lista zmian. To nudne, ale ratuje przy przekazaniu pliku lub powrocie po pół roku."),
          info("Dystrybucja", "Wysyłaj plik z nazwą zawierającą wersję i datę, np. raport_sprzedaz_2026-12-14_v3.xlsx. Trzymaj kopię w chmurze z historią wersji. Excel ma historię wersji, ale tylko dla plików zapisanych w OneDrive/SharePoint.")
        ],
        keys: [
          "Ochrona arkusza chroni przed pomyłką, nie przed atakiem.",
          "Najpierw odblokuj pola wejściowe, potem włącz ochronę.",
          "Dane wrażliwe wymagają szyfrowania pliku, nie tylko hasła arkusza.",
          "Dokumentuj wersję, źródło i logikę w arkuszu „Info”.",
          "Dystrybuuj kopię z datą i numerem wersji."
        ]
      }
    ]
  };

  const track7 = {
    id: "warsztat",
    num: "07",
    title: "Warsztat i estetyka",
    subtitle: "Typografia, kolor i klawiatura",
    accent: "olive",
    level: "Dla każdego",
    minutes: 26,
    summary: "Dwa rozdziały o tym, co sprawia, że arkusz wygląda profesjonalnie i pracuje się w nim szybciej: typografia, kolor, siatka i skróty.",
    chapters: [
      {
        id: "typografia",
        title: "Typografia i kolor",
        minutes: 13,
        lead: "Profesjonalny arkusz nie potrzebuje wielu kolorów ani ozdobnych czcionek. Potrzebuje hierarchii, kontrastu i konsekwencji.",
        blocks: [
          p("Najczęstszy błąd estetyczny to próba zmieszczenia wszystkiego: pięć kolorów, trzy czcionki, obramowania wokół każdej komórki i pogrubienie wszędzie. Oko nie wie, na co patrzeć. Dobra typografia zaczyna się od decyzji, co jest najważniejsze."),
          table(
            ["Poziom", "Rozmiar", "Zastosowanie"],
            [
              ["Tytuł raportu", "18–24 pkt", "nagłówek arkusza, jeden na stronę"],
              ["Sekcja", "12–14 pkt", "podział na bloki"],
              ["Treść", "10–11 pkt", "dane i opisy"],
              ["Przypis", "8–9 pkt", "źródło, data, zastrzeżenia"]
            ]
          ),
          h("Czcionka"),
          p("Wybierz jedną rodzinę i trzymaj się jej. Do liczb dobrze sprawdzają się czcionki o równych cyfrach (tabular figures), np. Arial, Calibri, Segoe UI. Do tytułów możesz użyć drugiej, ale nie więcej. Konsekwencja wygląda lepiej niż eksperyment."),
          h("Liczby mają format"),
          list(
            "Waluta: 1 234,50 zł — z separatorem tysięcy i dwoma miejscami.",
            "Procent: 12,5% — jedno miejsce po przecinku, jeśli nie potrzebujesz więcej.",
            "Data: 14.12.2026 lub 2026-12-14 — konsekwentnie w całym raporcie.",
            "Liczby ujemne: minus lub nawiasy, ale nie oba naraz.",
            "Puste wartości: „—” zamiast zera, jeśli zero znaczy „brak danych”."
          ),
          formula('=TEKST(D2; "# ##0,00 zł")', "Formatowanie w formule przydaje się w komunikatach i etykietach. W zwykłej komórce lepiej użyć Ctrl+1."),
          h("Paleta, która nie krzyczy"),
          p("Wystarczą trzy grupy: neutralne (tło, tekst, siatka), jeden akcent (np. zielony) i kolory semantyczne (czerwony = uwaga, żółty = ostrzeżenie). Reszta to odcienie szarości. Kolor ma prowadzić wzrok do najważniejszego elementu, nie zajmować każdą komórkę."),
          warn("Za dużo formatowania", "Pogrubienie, kolor, obramowanie i wypełnienie naraz w każdej komórce daje efekt choinki. Wybierz jeden sposób wyróżnienia nagłówka i jeden sposób wyróżnienia wyniku. Reszta ma być cicha."),
          tip("Kontrast", "Tekst na kolorowym tle musi mieć wystarczający kontrast. Jasnoszary tekst na białym tle wygląda elegancko na slajdzie, ale w arkuszu bywa nieczytelny. Sprawdź na wydruku i na telefonie."),
          info("Siatka", "Jeśli chcesz uzyskać czysty wygląd, wyłącz linie siatki (Widok → Linie siatki) i dodaj obramowania tylko tam, gdzie naprawdę porządkują: pod nagłówkiem, wokół sekcji. Mniej linii = więcej spokoju.")
        ],
        keys: [
          "Jedna czcionka, jedna paleta, jasna hierarchia.",
          "Tytuł większy, treść 10–11 pkt, przypisy mniejsze.",
          "Formatuj liczby konsekwentnie: waluta, procent, data.",
          "Kolor akcentu tylko dla najważniejszego elementu.",
          "Wyłącz siatkę i używaj obramowań oszczędnie."
        ]
      },
      {
        id: "skroty",
        title: "Klawiatura i warsztat",
        minutes: 13,
        lead: "Szybkość w Excelu nie bierze się z talentu, tylko z klawiatury. Kilka skrótów potrafi skrócić pracę o połowę.",
        blocks: [
          p("Mysz jest świetna do wybierania, ale klawiatura do powtarzalnych operacji. Jeśli robisz coś więcej niż dwa razy, prawdopodobnie istnieje skrót. Nie ucz się wszystkich naraz — wybierz pięć i używaj ich przez tydzień."),
          table(
            ["Skrót", "Działanie", "Kiedy"],
            [
              ["Ctrl+Strzałka", "skok do krawędzi danych", "nawigacja w dużej tabeli"],
              ["Ctrl+Shift+Strzałka", "zaznaczenie do krawędzi", "zakresy bez myszy"],
              ["Ctrl+Spacja", "zaznacz całą kolumnę", "operacje na kolumnie"],
              ["Shift+Spacja", "zaznacz cały wiersz", "operacje na wierszu"],
              ["Ctrl+T", "utwórz tabelę", "zamiana zakresu w tabelę"],
              ["Ctrl+1", "formatowanie komórek", "każda zmiana formatu"],
              ["Alt+=", "autosumowanie", "szybka suma"],
              ["F4", "powtórz / przełącz $", "kopiowanie i blokady"],
              ["F2", "edycja komórki", "poprawianie formuły"],
              ["Ctrl+Enter", "wpisz do całego zaznaczenia", "wypełnianie wielu komórek"],
              ["Ctrl+;", "wstaw dzisiejszą datę", "stała data"],
              ["Ctrl+Shift+;", "wstaw aktualną godzinę", "znacznik czasu"],
              ["Ctrl+Shift+L", "włącz/wyłącz filtr", "szybkie filtrowanie"],
              ["Ctrl+PageUp/PageDown", "przełączanie arkuszy", "nawigacja w skoroszycie"],
              ["Ctrl+F3", "Menedżer nazw", "nazwy i LAMBDA"],
              ["Ctrl+`", "pokaż formuły", "audyt arkusza"]
            ]
          ),
          h("Nawigacja bez myszy"),
          p("Ctrl+Strzałka przenosi do ostatniej niepustej komórki w danym kierunku. Ctrl+Shift+Strzałka zaznacza wszystko po drodze. To najszybszy sposób pracy z tabelami, które mają tysiące wierszy. Jeśli skok zatrzymuje się w środku, masz pustą komórkę lub lukę w danych."),
          h("Warsztat, nie tylko skróty"),
          list(
            "Dodaj najczęstsze polecenia do paska szybkiego dostępu (Alt+1, Alt+2…).",
            "Włącz Autosave i historię wersji, jeśli pracujesz w chmurze.",
            "Trzymaj szablony w jednym folderze i zaczynaj od kopii, nie od zera.",
            "Zapisuj pliki z datą i wersją, np. model_2026-12-14_v2.xlsx.",
            "Raz w tygodniu usuń nieużywane arkusze i nazwy — porządek to też wydajność."
          ),
          warn("Nie ucz się wszystkiego naraz", "Lista skrótów wygląda imponująco, ale pamięć działa przez powtarzanie. Wybierz pięć, które odpowiadają Twojej codziennej pracy, i dopiero po ich opanowaniu dodaj kolejne."),
          tip("Alt prowadzi do wstążki", "Naciśnij Alt i zobacz litery na wstążce. Możesz przejść do prawie każdego polecenia bez myszy, np. Alt → N → V do wklejania specjalnego. To ratunek, gdy mysz odmawia współpracy."),
          info("Własny rytm", "Najlepszy zestaw skrótów to ten, którego naprawdę używasz. Nie ma sensu uczyć się makr, jeśli nie potrzebujesz automatyzacji. Najpierw usuwaj tarcie, potem automatyzuj.")
        ],
        keys: [
          "Ctrl+Strzałka i Ctrl+Shift+Strzałka to podstawa nawigacji.",
          "F4 przełącza blokady i powtarza ostatnią czynność.",
          "Ctrl+1 to najważniejszy skrót formatowania.",
          "Ucz się pięciu skrótów naraz, nie pięćdziesięciu.",
          "Porządek w plikach i nazwach to część wydajności."
        ]
      }
    ]
  };

  ARKUSZ.tracks = (ARKUSZ.tracks || []).concat([track5, track6, track7]);
})();
