/* ============================================================
   ARKUSZ — ścieżki teoretyczne: formuły i wykresy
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

  const track3 = {
    id: "formuly",
    num: "03",
    title: "Formuły zaawansowane",
    subtitle: "Myślenie, tablice, LET i wydajność",
    accent: "amber",
    level: "Średnio zaawansowane",
    minutes: 52,
    summary: "Jak rozkładać problemy, korzystać z tablic dynamicznych, nazywać kroki w LET i pisać formuły, które nie zamulają skoroszytu.",
    chapters: [
      {
        id: "myslenie",
        title: "Myślenie formułą",
        minutes: 12,
        lead: "Dobra formuła nie zaczyna się od znaku =. Zaczyna się od pytania: co dokładnie ma pojawić się w komórce i z czego to wynika?",
        blocks: [
          p("Większość trudnych formuł powstaje przez próbę napisania wszystkiego naraz. Tymczasem każdy problem można rozłożyć na trzy części: dane wejściowe, przekształcenie i wynik. To samo robi programista, zanim napisze funkcję."),
          steps(
            "Zapisz po polsku, co ma zwrócić komórka. Np. „status: duże, jeśli kwota ≥ 1000 i region Północ, inaczej standard”.",
            "Wypisz dane wejściowe: kwota, region, próg.",
            "Zbuduj najmniejszy fragment, który działa: najpierw warunek, potem wynik.",
            "Sprawdź przypadki brzegowe: pusta komórka, zero, tekst, brak dopasowania.",
            "Dopiero na końcu upiększ formułę i dodaj obsługę błędów."
          ),
          h("Małe kroki biją wielką formułę"),
          p("Jedna długa formuła wygląda imponująco, ale trudno ją naprawić. Kolumna pomocnicza albo LET pozwala nazwać etapy i zobaczyć, gdzie coś się rozjeżdża. W raportach częściej wygrywa czytelność niż elegancja."),
          compare(
            {
              title: "Mega formuła",
              items: [
                "Wszystko w jednej linii",
                "Trudno wskazać, który warunek zawodzi",
                "Każda zmiana wymaga analizy całości",
                "Kopiowanie i testowanie jest ryzykowne"
              ]
            },
            {
              title: "Kroki z nazwami",
              items: [
                "LET lub kolumny pomocnicze",
                "Każdy etap można sprawdzić osobno",
                "Zmiana progu w jednym miejscu",
                "Formuła czyta się jak opis procesu"
              ]
            }
          ),
          h("Przykład: status zamówienia"),
          p("Załóżmy, że chcemy oznaczyć zamówienie jako „priorytet”, gdy kwota przekracza 1000 zł i region to Północ. W przeciwnym razie „standard”. Najpierw warunek, potem decyzja."),
          formula('=JEŻELI(ORAZ(D2>=1000; B2="Północ"); "priorytet"; "standard")', "Dwa warunki połączone ORAZ, jedna decyzja. Czytelne i łatwe do zmiany."),
          p("Teraz wersja z LET, w której progi mają nazwy. Nawet jeśli formuła jest dłuższa, zyskuje sens."),
          formula('=LET(kwota; D2; region; B2; prog; 1000; JEŻELI(ORAZ(kwota>=prog; region="Północ"); "priorytet"; "standard"))', "Te same obliczenia, ale z nazwanymi krokami. Zmiana progu to jedno miejsce."),
          tip("Czytaj na głos", "Spróbuj przeczytać formułę jak zdanie: „jeżeli kwota jest większa lub równa progowi i region to Północ, to priorytet, w przeciwnym razie standard”. Jeśli brzmi chaotycznie, formuła też będzie chaotyczna."),
          warn("Nie łap wszystkiego naraz", "JEŻELI.BŁĄD wokół całej formuły ukryje także literówki i złe odwołania. Obsługuj tylko te błędy, których się spodziewasz — reszta ma być widoczna."),
          cards(
            { title: "Wejście", desc: "Co masz? Kwota, data, region, status." },
            { title: "Reguła", desc: "Jak to przetworzyć? Próg, suma, wyszukanie." },
            { title: "Wyjście", desc: "Co ma zobaczyć odbiorca? Liczba, tekst, data." }
          )
        ],
        keys: [
          "Zacznij od pytania i oczekiwanego wyniku, nie od funkcji.",
          "Dziel problem na wejście, regułę i wyjście.",
          "Sprawdzaj przypadki brzegowe: puste, zero, tekst, brak dopasowania.",
          "LET i kolumny pomocnicze zwiększają czytelność.",
          "Nie ukrywaj błędów, których nie rozumiesz."
        ]
      },
      {
        id: "tablice",
        title: "Tablice dynamiczne",
        minutes: 14,
        lead: "Jedna formuła, wiele wyników. Tablice dynamiczne zmieniły sposób budowania raportów w Excelu — zamiast kopiować formułę w dół, pozwalasz jej rozlać się w prawo i w dół.",
        blocks: [
          p("W nowoczesnym Excelu funkcja może zwrócić całą tablicę: listę unikalnych wartości, przefiltrowane wiersze, posortowaną tabelę. Wynik „rozlewa się” na sąsiednie komórki. To właśnie obszar rozlania."),
          list(
            "FILTRUJ — zwraca wiersze spełniające warunek.",
            "SORTUJ — zwraca posortowaną kopię.",
            "UNIKAT — usuwa duplikaty.",
            "SEKWENCJA — generuje ciąg liczb.",
            "X.WYSZUKAJ — może zwrócić cały wiersz lub kolumnę."
          ),
          h("Jeden wynik, wiele komórek"),
          p("W nowym Excelu nie musisz zaznaczać całego zakresu ani naciskać Ctrl+Shift+Enter. Wystarczy zatwierdzić Enter, a Excel sam wyznaczy obszar rozlania. Jeśli klikniesz w dowolną komórkę wyniku, zobaczysz tę samą formułę."),
          formula('=SORTUJ(UNIKAT(B2:B200))', "Lista regionów bez duplikatów, posortowana alfabetycznie. Jedna formuła, zero kopiowania."),
          formula('=FILTRUJ(A2:D200; (B2:B200="Północ")*(D2:D200>1000); "brak danych")', "Filtr z dwoma warunkami. Mnożenie działa jak ORAZ; dodawanie dawałoby LUB."),
          formula('=SEKWENCJA(31; 1; DATA(2026;12;1))', "Trzydzieści jeden kolejnych dat — gotowy kalendarz grudnia w jednej formule."),
          h("Odwołanie do obszaru rozlania"),
          p("Możesz odwołać się do całego wyniku za pomocą znaku #. Jeśli formuła w F2 zwraca osiem wierszy, =SUMA(F2#) zsumuje cały obszar, nawet gdy jutro będzie miał dziesięć wierszy."),
          formula("=SUMA(F2#)", "Sumuje cały dynamiczny wynik zaczynający się w F2, niezależnie od jego rozmiaru."),
          table(
            ["Sytuacja", "Stary Excel", "Nowy Excel"],
            [
              ["Wiele wyników", "Ctrl+Shift+Enter", "Enter, wynik się rozlewa"],
              ["Odwołanie do całości", "ręczny zakres", "F2#"],
              ["Filtr", "filtr tabeli", "FILTRUJ"],
              ["Unikalne", "tabela przestawna", "UNIKAT"],
              ["Sortowanie", "ręczne", "SORTUJ"]
            ]
          ),
          warn("#ROZLANIE!", "Pojawia się, gdy coś blokuje miejsce na wynik: dane po prawej, scalona komórka, inna tablica. Usuń przeszkodę albo przenieś formułę. Nie nadpisuj obszaru rozlania — zniknie część wyniku."),
          tip("Zostaw margines", "Budując raport z tablicami dynamicznymi, zostaw wolne miejsce po prawej i pod spodem. To nie marnotrawstwo — to miejsce na przyszłe dane."),
          info("Tablice a wydajność", "Dynamiczne tablice są zwykle szybsze niż tysiące skopiowanych formuł, ale bardzo duże FILTRUJ na całych kolumnach może być kosztowne. Ograniczaj zakres do tabeli.")
        ],
        keys: [
          "Jedna formuła dynamiczna może zwrócić wiele komórek.",
          "Wynik rozlewa się automatycznie — nie kopiuj go w dół.",
          "F2# odwołuje się do całego obszaru rozlania.",
          "FILTRUJ + SORTUJ + UNIKAT to podstawowy zestaw raportowy.",
          "Zostaw wolne miejsce wokół formuły tablicowej."
        ]
      },
      {
        id: "let-lambda",
        title: "LET i LAMBDA",
        minutes: 12,
        lead: "LET nadaje nazwy fragmentom formuły. LAMBDA pozwala zapisać całą formułę jako własną funkcję. Razem zmieniają arkusz w coś, co przypomina mały język programowania — bez VBA.",
        blocks: [
          p("Wyobraź sobie, że liczysz cenę brutto w kilku miejscach. Zamiast powtarzać B2*(1+0,23), możesz nazwać cenę i stawkę, a potem użyć ich w obliczeniu. LET robi dokładnie to, wewnątrz jednej formuły."),
          formula("=LET(cena; B2; vat; 0,23; cena*(1+vat))", "Dwie zmienne i wynik. Czytelniej niż B2*(1+0,23), a przy dłuższej formule oszczędza sporo miejsca."),
          p("Największa korzyść z LET pojawia się wtedy, gdy ta sama wartość jest używana kilka razy. Zamiast liczyć filtr trzy razy, liczysz go raz i przypisujesz do nazwy."),
          formula('=LET(dane; FILTRUJ(A2:D200; B2:B200="Północ"); suma; SUMA(INDEKS(dane; 0; 4)); JEŻELI(suma>0; suma; "brak"))', "Filtr jest obliczany raz, a potem używany do sumy i decyzji. Krócej i szybciej."),
          h("Własna funkcja z LAMBDA"),
          p("LAMBDA przyjmuje parametry i zwraca wynik. Sama w sobie jest anonimowa — żeby używać jej w całym skoroszycie, zapisz ją w Menedżerze nazw (Ctrl+F3)."),
          steps(
            "Napisz funkcję: =LAMBDA(cena; vat; cena*(1+vat)).",
            "Sprawdź, czy działa, wywołując ją od razu: =LAMBDA(cena; vat; cena*(1+vat))(100; 0,23).",
            "Otwórz Menedżer nazw (Ctrl+F3) i dodaj nową nazwę, np. CENA_BRUTTO.",
            "W polu „Odwołuje się do” wklej formułę LAMBDA.",
            "Używaj jej jak zwykłej funkcji: =CENA_BRUTTO(A2; 0,23)."
          ),
          formula("=CENA_BRUTTO(A2; 0,23)", "Po zapisaniu LAMBDA w nazwie wygląda i działa jak wbudowana funkcja."),
          p("LAMBDA może też czyścić tekst, liczyć podatek, formatować numery i budować małe biblioteki funkcji firmowych. To szczególnie cenne, gdy wiele osób w organizacji powtarza te same, długie formuły."),
          warn("Rekurencja wymaga stopu", "LAMBDA może wywoływać samą siebie, ale bez warunku zakończenia Excel wpada w pętlę. Jeśli nie rozumiesz rekurencji, zacznij od prostych funkcji bez niej."),
          tip("Nazwy z przedrostkiem", "Zapisuj własne funkcje jako moj_... lub firma_..., np. moj_podatek. Łatwiej je znaleźć i odróżnić od funkcji wbudowanych."),
          info("Udokumentuj funkcję", "LAMBDA nie pokazuje podpowiedzi argumentów. Trzymaj krótką dokumentację w arkuszu „Biblioteka” — nazwa, parametry, przykłady. Inaczej po miesiącu nikt nie będzie wiedział, co robi.")
        ],
        keys: [
          "LET nazywa fragmenty formuły i eliminuje powtórzenia.",
          "LAMBDA tworzy własną funkcję bez VBA.",
          "Aby używać LAMBDA w całym pliku, zapisz ją w Menedżerze nazw.",
          "Nazwy powinny opisywać sens, nie kolejność (cena, nie x1).",
          "Rekurencja i własne funkcje wymagają dokumentacji."
        ]
      },
      {
        id: "wydajnosc",
        title: "Wydajność arkusza",
        minutes: 14,
        lead: "Excel nie jest bazą danych, ale potrafi liczyć miliony komórek. Problem zaczyna się wtedy, gdy formuły robią więcej, niż potrzeba. Wydajność to głównie higiena, nie magia.",
        blocks: [
          p("Najczęstsze przyczyny wolnego pliku to: odwołania do całych kolumn, funkcje zmienne, tysiące formuł tablicowych, formatowanie całych arkuszy i duże tabele przestawne odświeżane przy każdej zmianie. Zwykle jeden lub dwa winowajcy odpowiadają za większość opóźnień."),
          table(
            ["Drogo", "Dlaczego", "Taniej"],
            [
              ["B:B, A:A", "liczy milion wierszy", "tabela lub konkretny zakres"],
              ["DZIŚ(), TERAZ()", "przelicza przy każdej zmianie", "stała data, gdy to możliwe"],
              ["ADR.POŚREDNIE, PRZESUNIĘCIE", "funkcje zmienne", "INDEKS, X.WYSZUKAJ, tabele"],
              ["Tysiące X.WYSZUKAJ", "każdy szuka od nowa", "tabela przestawna lub słownik"],
              ["Formatowanie całych kolumn", "ogromny zakres reguł", "tylko zakres danych"],
              ["Odświeżanie przy każdej zmianie", "pełne przeliczenie", "odświeżanie ręczne"]
            ]
          ),
          h("Diagnoza krok po kroku"),
          steps(
            "Przełącz obliczenia na ręczne (Formuły → Opcje obliczeń → Ręcznie) i sprawdź, czy plik nadal jest wolny.",
            "Znajdź funkcje zmienne: DZIŚ, TERAZ, ADR.POŚREDNIE, PRZESUNIĘCIE, LOS, INFORMACJA. Jest ich dużo? To podejrzani.",
            "Sprawdź odwołania do całych kolumn i ogromnych zakresów.",
            "Ogranicz formatowanie warunkowe do zakresów danych, nie całych arkuszy.",
            "Zastąp powtarzalne formuły kolumną pomocniczą, LET lub tabelą przestawną.",
            "Dopiero potem myśl o VBA i optymalizacji na poziomie kodu."
          ),
          tip("Mierz, nie zgaduj", "Przed optymalizacją zapisz czas otwarcia lub przeliczenia. Po zmianie porównaj. Bez pomiaru łatwo „optymalizować” miejsce, które nie było problemem."),
          warn("Funkcje zmienne", "DZIŚ, TERAZ, ADR.POŚREDNIE, PRZESUNIĘCIE i LOS przeliczają się przy każdym przeliczeniu arkusza, nawet jeśli nic się nie zmieniło. W dużych modelach potrafią zabić wydajność."),
          p("Warto też pamiętać, że arkusz nie musi być jedynym narzędziem. Jeśli danych są setki tysięcy wierszy, Power Query i model danych będą znacznie lepsze niż tysiące formuł. Excel jest elastyczny, ale nie jest bazą danych."),
          info("Zasada 80/20", "Zwykle 20% formuł odpowiada za 80% czasu obliczeń. Znajdź je, zamiast przepisywać całego pliku. Optymalizacja bez pomiaru to zgadywanie.")
        ],
        keys: [
          "Unikaj całych kolumn i ogromnych zakresów w formułach.",
          "Funkcje zmienne przeliczają się przy każdej zmianie.",
          "Ograniczaj formatowanie warunkowe do danych, nie całych arkuszy.",
          "Tabele przestawne i Power Query są lepsze do dużych zbiorów.",
          "Mierz czas przed i po optymalizacji."
        ]
      }
    ]
  };

  const track4 = {
    id: "wykresy",
    num: "04",
    title: "Wykresy i wizualizacja",
    subtitle: "Jak zamienić dane w argument",
    accent: "blue",
    level: "Podstawy",
    minutes: 39,
    summary: "Dobór wykresu, anatomia formatowania i projektowanie dashboardu. Trzy rozdziały o tym, jak pokazać dane tak, żeby ktoś podjął decyzję.",
    chapters: [
      {
        id: "dobor",
        title: "Dobór wykresu",
        minutes: 12,
        lead: "Wykres nie jest dekoracją raportu. Jest argumentem. Zanim wybierzesz typ, odpowiedz na pytanie, jakie porównanie ma zobaczyć odbiorca.",
        blocks: [
          p("Większość złych wykresów bierze się z pytania „jaki wykres wygląda ładnie?”, a nie „na jakie pytanie ma odpowiedzieć?”. Kolumny, linie, punkty i histogramy odpowiadają na różne typy pytań."),
          table(
            ["Pytanie", "Najlepszy typ", "Uwaga"],
            [
              ["Który jest największy?", "wykres kolumnowy lub słupkowy", "sortuj według wartości"],
              ["Jak zmienia się w czasie?", "liniowy", "czas na osi X, równomierne odstępy"],
              ["Jaka jest struktura całości?", "skumulowany lub kołowy (mało kategorii)", "kołowy tylko dla 2–5 części"],
              ["Jak rozkładają się wartości?", "histogram lub pudełkowy", "sam średnia nie wystarczy"],
              ["Czy dwie zmienne są powiązane?", "punktowy (scatter)", "dodaj trendline, ale nie wnioskuj o przyczynie"],
              ["Gdzie jest odchylenie od celu?", "wykres waterfall lub odchyleń", "dobrze pokazuje wkład zmian"]
            ]
          ),
          h("Zasady, które prawie zawsze działają"),
          list(
            "Sortuj kategorie według wartości, jeśli kolejność nie ma znaczenia.",
            "Zaczynaj os Y od zera przy kolumnach i słupkach — inaczej porównanie kłamie.",
            "Nie używaj wykresu kołowego, gdy kategorii jest więcej niż pięć.",
            "Na osi czasu trzymaj równe odstępy; nie mieszaj dni, tygodni i miesięcy.",
            "Podkreśl jedną serię kolorem, resztę zostaw neutralną.",
            "Nie dodawaj 3D, cieni i gradientów, jeśli nie niosą informacji."
          ),
          p("Wykres liniowy jest dobry do trendu, ale tylko wtedy, gdy oś X jest naprawdę ciągła. Jeśli masz kategorie (regiony, produkty), kolumny będą czytelniejsze. Jeśli masz rozkład (wartości zamówień), histogram powie więcej niż średnia."),
          tip("Najpierw pytanie, potem typ", "Zapisz pytanie na kartce: „który region sprzedaje najwięcej?”, „czy sprzedaż rośnie?”, „czy reklama wiąże się ze sprzedażą?”. Odpowiedź sama wskaże wykres."),
          warn("Podwójna oś", "Dwie osie Y na jednym wykresie pozwalają pokazać niemal każdą zależność. Łatwo mimowolnie zasugerować związek, którego nie ma. Używaj tylko wtedy, gdy jednostki naprawdę się różnią i wyraźnie to oznacz."),
          compare(
            {
              title: "Wykres, który mówi",
              items: [
                "Jedno pytanie, jeden przekaz",
                "Posortowane kategorie",
                "Podkreślona jedna seria",
                "Bez zbędnych elementów",
                "Tytuł zdaniowy: „Północ rośnie najszybciej”"
              ]
            },
            {
              title: "Wykres, który zdobi",
              items: [
                "Wszystkie kolory tęczy",
                "Losowa kolejność",
                "Legenda zamiast etykiet",
                "Siatka, cień i 3D",
                "Tytuł „Wykres 1”"
              ]
            }
          ),
          info("Tytuł to teza", "Dobry tytuł wykresu nie mówi „Sprzedaż według regionu”, tylko „Północ odpowiada za 42% sprzedaży”. Nazwa zmiennej należy do osi, nie do tytułu.")
        ],
        keys: [
          "Najpierw pytanie, potem typ wykresu.",
          "Kolumny i słupki zaczynaj od zera.",
          "Kołowy tylko dla kilku kategorii.",
          "Linia do trendu, scatter do związku, histogram do rozkładu.",
          "Jeden wykres = jeden przekaz."
        ]
      },
      {
        id: "anatomia",
        title: "Anatomia i formatowanie",
        minutes: 13,
        lead: "Dobry wykres jest nudny w szczegółach i wyraźny w przekazie. Większość pracy polega na usuwaniu, nie dodawaniu.",
        blocks: [
          p("Wykres składa się z obszaru kreślenia, osi, siatki, etykiet, legendy i tytułu. Każdy element powinien mieć zadanie. Jeśli czegoś nie da się uzasadnić, prawdopodobnie można to usunąć."),
          table(
            ["Element", "Rola", "Kiedy usunąć"],
            [
              ["Tytuł", "przekaz lub kontekst", "gdy wykres jest w dashboardzie z własnym nagłówkiem"],
              ["Oś Y", "skala", "przy bezpośrednich etykietach wartości"],
              ["Siatka", "pomoc w odczycie", "gdy etykiety są przy punktach"],
              ["Legenda", "mapowanie serii", "gdy etykiety są bezpośrednio przy liniach"],
              ["Etykiety danych", "konkretne wartości", "gdy jest ich zbyt wiele"],
              ["Obramowanie", "oddzielenie", "prawie zawsze"]
            ]
          ),
          h("Mniej atramentu, więcej danych"),
          p("Edward Tufte nazwał to „data-ink ratio”: im większa część wykresu przedstawia dane, tym lepiej. W praktyce oznacza to jasne tło, cienkie linie, brak 3D i oszczędną paletę. Kolor ma wyróżniać, nie dekorować."),
          steps(
            "Usuń tytuł domyślny i wpisz tezę.",
            "Usuń legendę, jeśli możesz opisać serie bezpośrednio.",
            "Wyłącz siatkę lub znacząco ją rozjaśnij.",
            "Ustaw jedną serię w kolorze akcentu, resztę w szarości.",
            "Dodaj etykiety tylko dla kluczowych punktów.",
            "Sprawdź, czy oś Y zaczyna się od zera (kolumny) i czy jednostki są jasne.",
            "Przetestuj na osobie, która nie zna danych: czy w 5 sekund odczyta przekaz?"
          ),
          p("Kolor to narzędzie, nie ozdoba. Jeden akcent (np. zielony) wystarczy, żeby wskazać ważną serię. Reszta może być szara. Jeśli wszystko jest kolorowe, nic nie jest ważne."),
          warn("Ucięta oś", "Oś Y od 90 do 100 przy słupkach potrafi zamienić 2% różnicę w przepaść. Przy kolumnach zaczynaj od zera. Przy liniach przerwana oś bywa dopuszczalna, ale musi być wyraźnie oznaczona."),
          tip("Etykiety bezpośrednie", "Zamiast legendy i wzrokowego skakania po kolorach, połóż nazwę serii na końcu linii. Czytelnik nie musi mapować kolorów w głowie."),
          info("Dostępność", "Około 8% mężczyzn ma zaburzenia widzenia barw. Nie koduj znaczenia wyłącznie kolorem — dodaj etykietę, wzór lub kształt. Sprawdź kontrast na jasnym i ciemnym tle.")
        ],
        keys: [
          "Każdy element wykresu musi mieć zadanie.",
          "Usuwaj legendę, siatkę i obramowania, gdy nie pomagają.",
          "Jeden kolor akcentu wystarczy, żeby wskazać ważną serię.",
          "Kolumny zaczynaj od zera; przerwana oś wymaga oznaczenia.",
          "Tytuł powinien być tezą, nie nazwą danych."
        ]
      },
      {
        id: "dashboard",
        title: "Dashboard i historia",
        minutes: 14,
        lead: "Dashboard nie jest kolekcją wykresów. Jest odpowiedzią na pytanie „co mam zrobić?”. Dobry projekt prowadzi wzrok od najważniejszej liczby do szczegółu.",
        blocks: [
          p("Zanim wstawisz pierwszy wykres, ustal decyzję, którą ma wspierać dashboard. „Monitorowanie sprzedaży” to za mało. „Czy któryś region wymaga interwencji?” to pytanie, na które można odpowiedzieć."),
          h("Układ, który działa"),
          list(
            "Góra: tytuł, data aktualizacji i najważniejsze KPI.",
            "Środek: jeden główny wykres lub trend, który niesie główny przekaz.",
            "Dół: szczegóły, ranking, tabela wyjątków.",
            "Bok: filtry (region, okres, kategoria), najlepiej jako fragmentatory.",
            "Prawy górny róg: kontekst — cel, zmiana, odchylenie."
          ),
          p("KPI bez kontekstu jest bezużyteczne. Liczba „1,2 mln zł” nic nie mówi, dopóki nie wiesz, że cel to 1,5 mln, a poprzedni miesiąc dał 1,1 mln. Zawsze pokazuj wartość, cel lub zmianę."),
          steps(
            "Zdefiniuj 3–5 pytań, na które dashboard ma odpowiadać.",
            "Przygotuj dane w tabelach lub modelu — nie łącz surowych zakresów bezpośrednio z wykresami.",
            "Zbuduj KPI z kontekstem: wartość, cel, zmiana, trend.",
            "Dodaj jeden główny wykres i 2–3 wspierające.",
            "Dodaj filtry i sprawdź, czy wszystko się przelicza.",
            "Uporządkuj siatkę: wyrównaj krawędzie, ujednolić odstępy i rozmiary czcionek.",
            "Przetestuj z odbiorcą: czy w 5 sekund wskaże, co wymaga uwagi?"
          ),
          table(
            ["Zasada", "Dlaczego", "Przykład"],
            [
              ["5 sekund", "dashboard ma prowadzić wzrok", "najważniejsza liczba w lewym górnym rogu"],
              ["Jeden przekaz na wykres", "mniej poznawczego wysiłku", "nie łącz sprzedaży z pogodą na jednym wykresie"],
              ["Konsekwentna paleta", "kolor ma znaczenie", "zielony = dobrze, czerwony = uwaga"],
              ["Puste przestrzenie", "porządkują odbiór", "odstępy między sekcjami"],
              ["Bez przewijania", "całość na jednym ekranie", "1080p lub format A4"]
            ]
          ),
          warn("Śmieciowe metryki", "Liczba wyświetleń, liczba wierszy, liczba kliknięć — jeśli metryka nie prowadzi do decyzji, nie należy do dashboardu. Mniej KPI, ale każdy z kontekstem, jest lepsze niż dwadzieścia liczb bez znaczenia."),
          tip("Filtry jako fragmentatory", "Fragmentatory (slicery) są czytelniejsze niż lista rozwijana i działają na wiele tabel przestawnych naraz. Podłącz je do tabeli przestawnej lub modelu danych."),
          info("Wersja do druku", "Ustaw obszar wydruku, marginesy i skalę. Dashboard, który wygląda dobrze na ekranie, ale rozjeżdża się na A4, nie jest gotowy. Sprawdź podgląd wydruku przed wysłaniem.")
        ],
        keys: [
          "Dashboard odpowiada na decyzje, nie na „pokażmy dane”.",
          "KPI zawsze z kontekstem: cel, zmiana, trend.",
          "Jeden główny wykres, reszta wspiera.",
          "Filtry i fragmentatory powinny być widoczne i proste.",
          "Testuj czytelność w 5 sekund i na wydruku."
        ]
      }
    ]
  };

  ARKUSZ.tracks = (ARKUSZ.tracks || []).concat([track3, track4]);
})();
