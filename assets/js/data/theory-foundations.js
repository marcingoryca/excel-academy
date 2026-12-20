/* ============================================================
   ARKUSZ — ścieżki teoretyczne: fundamenty i dane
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

  const track1 = {
    id: "fundamenty",
    num: "01",
    title: "Fundamenty arkusza",
    subtitle: "Jak działa Excel, zanim zacznie liczyć",
    accent: "green",
    level: "Od zera",
    minutes: 46,
    summary: "Anatomia skoroszytu, adresowanie, budowa formuły i czytanie błędów. Cztery rozdziały, które porządkują sposób myślenia o arkuszu.",
    chapters: [
      {
        id: "anatomia",
        title: "Anatomia arkusza",
        minutes: 11,
        lead: "Excel wygląda jak tabelka, ale jest maszyną do przetwarzania danych. Zanim wpiszesz pierwszą formułę, warto wiedzieć, co jest czym — bo większość problemów bierze się z mylenia warstw.",
        blocks: [
          p("Na ekranie widzisz kilka obszarów, które mają różne zadania. Wstążka przechowuje polecenia, pasek formuły pokazuje prawdę o aktywnej komórce, a arkusz to siatka komórek. Karty na dole pozwalają mieć wiele arkuszy w jednym pliku — skoroszyt to cały plik, arkusz to pojedyncza kartka."),
          table(
            ["Element", "Do czego służy", "Dlaczego to ważne"],
            [
              ["Wstążka", "Polecenia i narzędzia", "Większość operacji ma skrót — warto go znać"],
              ["Pasek formuły", "Pokazuje wartość lub formułę", "Pokazuje prawdziwą treść, nie tylko wygląd"],
              ["Obszar roboczy", "Siatka komórek", "Miejsce danych, obliczeń i prezentacji"],
              ["Karty arkuszy", "Wiele arkuszy w pliku", "Pozwalają dzielić dane, logikę i raport"],
              ["Pasek stanu", "Suma, średnia, liczba", "Szybki podgląd bez pisania formuły"]
            ]
          ),
          h("Komórka ma trzy warstwy"),
          p("To jedno z najważniejszych pojęć w całym Excelu. W tej samej komórce mogą współistnieć trzy rzeczy, które łatwo pomylić."),
          list(
            "Wartość — to, co komórka faktycznie przechowuje: liczba, tekst, data, błąd.",
            "Formuła — przepis, który tę wartość wylicza. Widoczna tylko w pasku formuły.",
            "Format — sposób prezentacji. Nie zmienia wartości, tylko jej wygląd."
          ),
          tip("Szybki test", "Kliknij komórkę i spójrz na pasek formuły. Jeśli widzisz =, to formuła. Jeśli widzisz 1 234,56, a w komórce wyświetla się 1 235, to formatowanie, nie zaokrąglenie. F2 wchodzi w edycję, Esc wychodzi bez zmian."),
          h("Adres to nie to samo co nazwa"),
          p("Komórka ma adres, np. B7. Możesz też nadać jej nazwę, np. StawkaVAT. Nazwa jest czytelniejsza, odporna na wstawianie wierszy i pozwala pisać formuły, które rozumie człowiek, a nie tylko Excel."),
          steps(
            "Zaznacz komórkę lub zakres.",
            "Kliknij pole nazwy po lewej stronie paska formuły.",
            "Wpisz nazwę bez spacji, np. StawkaVAT, i zatwierdź Enter.",
            "W formule używaj nazwy: =B2*(1+StawkaVAT)."
          ),
          warn("Scalone komórki", "Scalanie wygląda ładnie w nagłówku, ale psuje sortowanie, filtrowanie, tabele przestawne i kopiowanie. Zamiast scalać, wyśrodkuj tekst w zaznaczeniu (Ctrl+1 → Wyrównanie → Wyśrodkuj w zaznaczeniu)."),
          p("Dobry arkusz czyta się jak zdanie: dane w jednym miejscu, logika w drugim, prezentacja w trzecim. Jeśli wszystko jest wszędzie, nawet poprawna formuła staje się nie do utrzymania."),
          info("Zasada trzech stref", "W praktyce sprawdza się podział: Dane (surowiec), Obliczenia (formuły, pomocnicze kolumny), Raport (to, co widzi odbiorca). Nie mieszaj ich w jednej tabeli.")
        ],
        keys: [
          "Skoroszyt to plik, arkusz to kartka — nie myl tych pojęć.",
          "Wartość, formuła i format to trzy różne warstwy komórki.",
          "Nazwy zakresów zwiększają czytelność i odporność formuł.",
          "Scalone komórki warto zastąpić wyśrodkowaniem w zaznaczeniu.",
          "Dziel arkusz na strefy: dane, obliczenia, raport."
        ]
      },
      {
        id: "adresowanie",
        title: "Adresowanie i referencje",
        minutes: 12,
        lead: "Kopiowanie formuły to najczęstsza czynność w Excelu. Od tego, czy dobrze rozumiesz znak $, zależy, czy formuła będzie działać w każdym wierszu, czy tylko w pierwszym.",
        blocks: [
          p("Odwołanie względne, np. B2, zmienia się przy kopiowaniu. Przesuwasz formułę o wiersz w dół — Excel przesuwa też odwołanie. To zachowanie jest zwykle pożądane: chcesz policzyć to samo dla kolejnego wiersza."),
          p("Odwołanie bezwzględne, np. $B$2, jest zablokowane. Kopiujesz formułę gdziekolwiek — nadal wskazuje B2. To przydaje się do stałych parametrów: stawki VAT, kursu waluty, progu."),
          table(
            ["Zapis", "Nazwa", "Co się dzieje przy kopiowaniu"],
            [
              ["B2", "względne", "Zmienia się i wiersz, i kolumna"],
              ["$B$2", "bezwzględne", "Nie zmienia się nic"],
              ["B$2", "mieszane (wiersz)", "Kolumna się zmienia, wiersz zostaje"],
              ["$B2", "mieszane (kolumna)", "Wiersz się zmienia, kolumna zostaje"]
            ]
          ),
          h("Jak to czytać w praktyce"),
          p("Wyobraź sobie tabliczkę mnożenia: nagłówki kolumn w pierwszym wierszu, nagłówki wierszy w pierwszej kolumnie, a w środku iloczyn. Formuła musi blokować odpowiednio wiersz i kolumnę."),
          formula("=B$1*$A2", "Wzorzec tabliczki mnożenia: wiersz nagłówka zablokowany, kolumna nagłówka zablokowana, a środek przesuwa się swobodnie."),
          formula("=B2*$F$1", "Typowy przypadek: kwota z bieżącego wiersza razy stała stawka z F1. Po skopiowaniu w dół B2 się przesuwa, F1 zostaje."),
          tip("Klawisz F4", "Podczas edycji formuły ustaw kursor na odwołaniu i naciskaj F4. Excel przełącza kolejno: B2 → $B$2 → B$2 → $B2. To najszybszy sposób na blokady."),
          h("Odwołania do innych arkuszy i skoroszytów"),
          p("Arkusz w tym samym pliku: =Suma!B2. Nazwa ze spacją wymaga apostrofów: ='Q1 2026'!B2. Odwołanie do wielu arkuszy naraz (3D) wygląda tak: =SUMA('Q1:Q4'!B2) — sumuje B2 z każdego arkusza w zakresie."),
          warn("Całe kolumny", "Odwołania typu B:B są wygodne, ale przy dużych plikach liczą milion wierszy. W tabelach i modelach używaj konkretnych zakresów lub odwołań strukturalnych."),
          cards(
            { title: "Kopiujesz w dół?", desc: "Zablokuj wiersz i kolumnę parametru: $F$1." },
            { title: "Kopiujesz w prawo?", desc: "Zablokuj kolumnę parametru: $F1." },
            { title: "Budujesz siatkę?", desc: "Mieszaj blokady: B$1*$A2." }
          ),
          p("Jeśli formuła działa w pierwszym wierszu, a w kolejnych daje bzdury, w 90% przypadków winne jest odwołanie, które nie powinno się przesuwać. Zanim zaczniesz szukać głębiej, sprawdź znaki $.")
        ],
        keys: [
          "B2 zmienia się przy kopiowaniu, $B$2 nie.",
          "F4 cyklicznie przełącza typ odwołania.",
          "Mieszane odwołania (B$2, $B2) są kluczem do siatek i tabel.",
          "Nazwy arkuszy ze spacjami wymagają apostrofów.",
          "Unikaj całych kolumn w dużych modelach."
        ]
      },
      {
        id: "formuly",
        title: "Formuły bez tajemnic",
        minutes: 12,
        lead: "Formuła to przepis: bierze dane, przetwarza je według reguł i zwraca wynik. Gdy zrozumiesz kolejność działań i nawiasy, przestanie być czarną magią.",
        blocks: [
          p("Każda formuła zaczyna się od znaku =. Dalej jest wyrażenie: liczby, teksty w cudzysłowach, odwołania do komórek, operatory i funkcje. Excel czyta je według ściśle określonej kolejności."),
          table(
            ["Operator", "Znaczenie", "Przykład"],
            [
              ["+ − * /", "dodawanie, odejmowanie, mnożenie, dzielenie", "=A2+B2"],
              ["^", "potęgowanie", "=A2^2"],
              ["%", "procent", "=A2*10%"],
              ["&", "sklejanie tekstu", "=A2&\" \"&B2"],
              ["= <> > < >= <=", "porównania", "=A2>=1000"],
              [": ;", "zakres i separator argumentów", "=SUMA(A2:A10; C2)"]
            ]
          ),
          h("Kolejność działań"),
          p("Excel najpierw liczy potęgowanie, potem mnożenie i dzielenie, na końcu dodawanie i odejmowanie. Nawiasy mają pierwszeństwo. Jeśli nie jesteś pewien, dodaj nawiasy — nie kosztują nic, a ratują wynik."),
          formula("=A2+B2*C2", "Najpierw B2*C2, potem dodanie A2. To nie to samo co (A2+B2)*C2."),
          formula("=(A2+B2)*C2", "Nawias wymusza najpierw dodawanie. Zawsze, gdy masz wątpliwość, stawiaj nawiasy."),
          h("Tekst, liczby i daty"),
          p("Tekst musi być w cudzysłowach: =\"Północ\". Liczby bez cudzysłowów: =1000. Data to liczba w przebraniu — =DATA(2026;12;14) jest bezpieczniejsza niż wpisywanie tekstu. Separator argumentów zależy od ustawień regionalnych: w polskim Excelu jest to średnik."),
          tip("Cudzysłowy to nie ozdoba", "Jeśli wpiszesz =Północ bez cudzysłowów, Excel uzna to za nazwę i zwróci #NAZWA?. Tekst zawsze w cudzysłowach, nawet gdy wygląda jak słowo."),
          h("Zagnieżdżanie funkcji"),
          p("Funkcje można wkładać jedna w drugą. Najpierw liczona jest najbardziej wewnętrzna. Czytaj formułę od środka na zewnątrz, a nie od lewej do prawej."),
          formula('=JEŻELI(ORAZ(D2>=1000; B2="Północ"); "priorytet"; "standard")', "Najpierw ORAZ sprawdza dwa warunki, potem JEŻELI wybiera wynik. Dwa poziomy, czytelne."),
          h("Jak debugować formułę"),
          steps(
            "Zaznacz fragment formuły w pasku formuły i naciśnij F9 — zobaczysz jego wartość. Esc cofa podgląd.",
            "Użyj Formuły → Szacuj formułę, aby przejść krok po kroku przez obliczenia.",
            "Włącz Formuły → Śledź poprzedników, aby zobaczyć, skąd biorą się dane.",
            "Sprawdź, czy nie ma ukrytych spacji i czy liczby nie są tekstem.",
            "Podziel długą formułę na kolumny pomocnicze — zobaczysz, który krok zawodzi."
          ),
          warn("Magiczne liczby", "Wpisanie 0,23 na sztywno w pięćdziesięciu formułach to proszenie się o kłopoty. Trzymaj parametry w jednej komórce lub nazwie i odwołuj się do nich."),
          p("Formuła jest dobra wtedy, gdy po miesiącu nadal rozumiesz, co robi. Jeśli nie — uprość ją. Excel nie nagradza za długość.")
        ],
        keys: [
          "Formuła zaczyna się od =, a tekst wymaga cudzysłowów.",
          "Nawiasy mają pierwszeństwo — używaj ich świadomie.",
          "Czytaj zagnieżdżenia od środka na zewnątrz.",
          "F9 i Szacuj formułę to najszybsze narzędzia debugowania.",
          "Parametry trzymaj w komórkach, nie w środku formuł."
        ]
      },
      {
        id: "bledy",
        title: "Błędy i ich naprawa",
        minutes: 11,
        lead: "Błąd w Excelu nie jest porażką — jest wskazówką. Każdy kod mówi, czego szukać. Naucz się ich czytać, zamiast od razu zakrywać je kolorem.",
        blocks: [
          p("Większość błędów wynika z jednej z pięciu przyczyn: zły typ danych, brak dopasowania, dzielenie przez zero, błędne odwołanie albo zbyt duża tablica. Sam kod podpowiada, która to kategoria."),
          table(
            ["Błąd", "Co oznacza", "Gdzie szukać"],
            [
              ["#DZIEL/0!", "Dzielenie przez zero lub pustą komórkę", "Mianownik formuły"],
              ["#N/D", "Nie znaleziono wartości", "Klucz wyszukiwania, spacje, typ danych"],
              ["#ARG!", "Zły argument funkcji", "Liczba i typ argumentów"],
              ["#NAZWA?", "Excel nie zna nazwy", "Literówka, brak cudzysłowów, brak funkcji"],
              ["#ADR!", "Odwołanie poza arkuszem", "Zakres, usunięte wiersze/kolumny"],
              ["#LICZBA!", "Nieprawidłowa liczba", "Data, procent, zbyt duża wartość"],
              ["#WARTOŚĆ!", "Zły typ wartości", "Tekst zamiast liczby, niezgodne zakresy"],
              ["#ROZMIAR!", "Tablica nie mieści się", "Obszar rozlania, sąsiednie dane"],
              ["#ROZLANIE!", "Coś blokuje wynik tablicy", "Puste miejsce wokół formuły"]
            ]
          ),
          h("Naprawiaj, nie zakrywaj"),
          p("JEŻELI.BŁĄD i I.BŁĄD są przydatne, ale nie są lekarstwem. Jeśli zamienisz każdy błąd na zero, raport będzie wyglądał czysto i będzie kłamał. Najpierw zrozum przyczynę, potem zdecyduj, co pokazać odbiorcy."),
          formula('=I.BŁĄD(X.WYSZUKAJ(A2; F:F; G:G); "brak w słowniku")', "Dobre użycie: brak dopasowania jest przewidywalny i chcemy go opisać. Złe błędy nadal będą widoczne."),
          formula('=JEŻELI.BŁĄD(A2/B2; 0)', "Ryzykowne: zero może znaczyć „brak sprzedaży” albo „zepsuta formuła”. Odbiorca nie odróżni."),
          h("Najczęstsze pułapki danych"),
          list(
            "Liczba zapisana jako tekst — wyrównana do lewej, nie wchodzi do SUMA.",
            "Data zapisana jako tekst — nie działa w DNI.ROBOCZE ani w osi czasu.",
            "Ukryta spacja na końcu — X.WYSZUKAJ zwraca #N/D, choć „wygląda tak samo”.",
            "Niełamliwa spacja (ZNAK(160)) — USUŃ.ZBĘDNE.ODSTĘPY jej nie widzi.",
            "Odwołanie cykliczne — formuła zależy od siebie samej."
          ),
          tip("Kontrola przed raportem", "Zrób kolumnę kontrolną: =ILE.LICZB(zakres) vs =ILE.NIEPUSTYCH(zakres). Jeśli liczby się różnią, masz tekst w kolumnie liczbowej. To 10 sekund, które ratuje raport."),
          warn("Odwołanie cykliczne", "Jeśli Excel ostrzega o odwołaniu cyklicznym, nie klikaj „Kontynuuj” bez myślenia. Znajdź komórkę, która pośrednio odwołuje się do siebie. Formuły → Sprawdź zależności pomagają to zlokalizować."),
          p("Dobry nawyk: najpierw reprodukuj błąd na małym przykładzie. Jeden wiersz, jedna formuła, jedna zmienna. Dopiero potem wracaj do dużego pliku.")
        ],
        keys: [
          "Kod błędu wskazuje kategorię problemu — czytaj go, zanim zakryjesz.",
          "JEŻELI.BŁĄD ukrywa wszystkie błędy, I.BŁĄD tylko #N/D.",
          "Najczęstsza przyczyna #N/D to spacje lub typ danych, nie zła funkcja.",
          "Kolumna kontrolna ILE.LICZB vs ILE.NIEPUSTYCH wykrywa tekst w liczbach.",
          "Odwołanie cykliczne wymaga naprawy, nie obejścia."
        ]
      }
    ]
  };

  const track2 = {
    id: "dane",
    num: "02",
    title: "Dane i porządek",
    subtitle: "Od surowego pliku do tabeli, na której można pracować",
    accent: "teal",
    level: "Podstawy",
    minutes: 39,
    summary: "Tabele Excela, zasady czystych danych i Power Query. Trzy rozdziały o tym, jak przygotować materiał, zanim zacznie się analiza.",
    chapters: [
      {
        id: "tabele",
        title: "Tabele Excela",
        minutes: 12,
        lead: "Tabela to nie zakres z ładnym kolorem. To obiekt, który sam się rozszerza, pamięta nagłówki i rozumie nazwy kolumn. Jeśli robisz cokolwiek więcej niż jednorazowe sumowanie, warto ją mieć.",
        blocks: [
          p("Zwykły zakres to po prostu prostokąt komórek. Tabela (Ctrl+T) to struktura z nazwą, nagłówkami, filtrami i automatycznym rozszerzaniem. Gdy dopiszesz wiersz pod spodem, tabela go wchłonie — razem z formułami i formatowaniem."),
          steps(
            "Zaznacz dowolną komórkę w danych.",
            "Naciśnij Ctrl+T (lub Wstaw → Tabela).",
            "Sprawdź, czy zaznaczono „Moja tabela ma nagłówki”.",
            "W Projekt tabeli nadaj jej czytelną nazwę, np. tblSprzedaz.",
            "Formuły pisz odwołaniami strukturalnymi: =SUMA(tblSprzedaz[Kwota])."
          ),
          formula("=SUMA.JEŻELI(tblSprzedaz[Region]; \"Północ\"; tblSprzedaz[Kwota])", "Odwołanie strukturalne czyta się jak zdanie. Nie musisz pamiętać, w której kolumnie jest kwota."),
          table(
            ["Cecha", "Zwykły zakres", "Tabela"],
            [
              ["Rozszerzanie", "ręczne", "automatyczne"],
              ["Formuły", "kopiowane", "kolumna obliczeniowa"],
              ["Nagłówki", "tekst", "nazwy kolumn w formułach"],
              ["Tabele przestawne", "trzeba odświeżać zakres", "widzą nowe wiersze"],
              ["Filtry", "osobne", "wbudowane"]
            ]
          ),
          tip("Nazwa zamiast adresu", "Nazwa tabeli jest widoczna w Menedżerze nazw i w autouzupełnianiu. Dzięki niej formuła przeżyje wstawienie kolumny, usunięcie wiersza i zmianę kolejności pól."),
          warn("Co psuje tabelę", "Scalone nagłówki, puste wiersze w środku, kilka tabel w jednym prostokącie i nieregularne nagłówki. Tabela potrzebuje jednego wiersza nagłówków i ciągłego bloku danych."),
          p("Tabele mają jeszcze jedną zaletę: wymuszają dyscyplinę. Jeśli dane nie mieszczą się w prostokącie, prawdopodobnie nie są jeszcze gotowe do analizy.")
        ],
        keys: [
          "Ctrl+T tworzy tabelę, która rozszerza się razem z danymi.",
          "Odwołania strukturalne są czytelniejsze i trwalsze niż adresy.",
          "Tabela wymaga jednego wiersza nagłówków i ciągłego bloku danych.",
          "Tabele przestawne i wykresy łatwiej podłączyć do tabeli niż do zakresu.",
          "Nadawaj tabelom krótkie, opisowe nazwy bez spacji."
        ]
      },
      {
        id: "czyszczenie",
        title: "Porządek w danych",
        minutes: 14,
        lead: "Najładniejszy wykres nie uratuje danych, których nie da się przetworzyć. Zasady czystych danych są nudne, ale to one decydują o tym, czy analiza zajmie minutę, czy cały dzień.",
        blocks: [
          p("Dane w formie tabelarycznej mają jedną żelazną zasadę: jeden wiersz to jeden rekord, jedna kolumna to jedna zmienna. Wszystko, co łamie tę zasadę, utrudnia filtrowanie, sumowanie i tabele przestawne."),
          compare(
            {
              title: "Tak wygląda raport",
              items: [
                "Nagłówek „Sprzedaż 2026” nad tabelą",
                "Scalone komórki regionów",
                "Wiersze sumy w środku danych",
                "Dwie wartości w jednej komórce: „Kawa / Herbata”",
                "Puste wiersze rozdzielające sekcje"
              ]
            },
            {
              title: "Tak wyglądają dane",
              items: [
                "Jeden wiersz nagłówków",
                "Każdy wiersz to jedno zamówienie",
                "Osobne kolumny: data, region, produkt, kwota",
                "Sumy liczone formułą lub w tabeli przestawnej",
                "Brak scalonych komórek i pustych wierszy"
              ]
            }
          ),
          h("Sześć zasad, które wystarczą"),
          list(
            "Jedna tabela = jeden temat. Nie łącz sprzedaży z budżetem w jednym prostokącie.",
            "Jeden wiersz = jeden rekord. Nie dodawaj wierszy „na ozdobę”.",
            "Jedna kolumna = jedna zmienna. Data w jednej kolumnie, nie rok i miesiąc osobno, jeśli mają tworzyć datę.",
            "Bez sum i podsumowań w danych. Od tego są tabele przestawne.",
            "Spójne typy: liczby jako liczby, daty jako daty, tekst jako tekst.",
            "Bez jednostek w komórkach. „1 200 zł” to tekst; jednostkę trzymaj w nagłówku."
          ),
          h("Typowy ciąg czyszczenia"),
          steps(
            "Usuń zbędne wiersze i kolumny, zostaw tylko potrzebne pola.",
            "Ujednolić nagłówki: krótkie, bez spacji, bez scalania.",
            "Wyczyść tekst: USUŃ.ZBĘDNE.ODSTĘPY, PODSTAW dla ZNAK(160), popraw wielkość liter.",
            "Zamień tekstowe liczby na liczby: WARTOŚĆ lub mnożenie przez 1.",
            "Zamień tekstowe daty na daty: DATA z części lub narzędzie Tekst na kolumny.",
            "Usuń duplikaty i sprawdź braki: ILE.PUSTYCH, UNIKAT.",
            "Zamień zakres w tabelę i dopiero wtedy analizuj."
          ),
          formula('=USUŃ.ZBĘDNE.ODSTĘPY(PODSTAW(A2; ZNAK(160); " "))', "Dwa kroki czyszczenia tekstu: najpierw niełamliwa spacja, potem zwykłe spacje."),
          formula("=JEŻELI(CZY.LICZBA(D2); D2; WARTOŚĆ(PODSTAW(D2; \" \"; \"\")))", "Awaryjna konwersja kwoty zapisanej jako tekst ze spacjami. Uważaj na separatory dziesiętne."),
          tip("Nie niszcz oryginału", "Zawsze zostaw arkusz z surowymi danymi. Czyszczenie rób na kopii lub w Power Query. Jeśli coś pójdzie nie tak, wracasz do źródła, a nie do backupu z zeszłego tygodnia."),
          warn("Wiodące zera", "Kody pocztowe, numery klientów i numery telefonów często mają wiodące zera. Jeśli zamienisz je na liczby, zera znikną. Takie pola trzymaj jako tekst — to jedyny sensowny wyjątek."),
          info("Dane a prezentacja", "Nie próbuj jednocześnie przechowywać danych i budować widoku. Arkusz „Raport” powinien czerpać z arkusza „Dane”, a nie być z nim tym samym.")
        ],
        keys: [
          "Jeden wiersz = jeden rekord, jedna kolumna = jedna zmienna.",
          "Sumy i podsumowania nie należą do tabeli danych.",
          "Liczby i daty muszą być prawdziwymi liczbami i datami.",
          "Czyść tekst z ukrytych spacji, w tym ZNAK(160).",
          "Kody z wiodącymi zerami trzymaj jako tekst."
        ]
      },
      {
        id: "power-query",
        title: "Power Query w pigułce",
        minutes: 13,
        lead: "Power Query to wbudowany ETL: pobiera dane, czyści je i ładuje w powtarzalny sposób. Zamiast robić te same czynności co tydzień, klikasz „Odśwież”.",
        blocks: [
          p("ETL to skrót od Extract, Transform, Load — pobierz, przekształć, załaduj. Power Query zapisuje każdy krok jako zapytanie. Gdy dane się zmienią, wystarczy odświeżyć, a wszystkie kroki wykonają się ponownie."),
          steps(
            "Dane → Pobierz dane → Z tabeli/zakresu (albo z pliku CSV, folderu, bazy).",
            "W edytorze Power Query usuń zbędne kolumny i wiersze.",
            "Ustaw typy danych: data jako data, kwota jako liczba dziesiętna.",
            "Wyczyść tekst i scal lub rozdziel kolumny według potrzeb.",
            "Zamknij i załaduj: do tabeli, do modelu danych lub tylko połączenie.",
            "Przy kolejnej aktualizacji kliknij Odśwież — kroki powtórzą się automatycznie."
          ),
          table(
            ["Zadanie", "Power Query", "Formuła w arkuszu"],
            [
              ["Usuń duplikaty", "krok „Usuń duplikaty”", "UNIKAT (kopia, nie zmiana)"],
              ["Podziel kolumnę", "Podziel kolumnę", "PODZIEL.TEKST"],
              ["Zmień typ", "Typ danych", "WARTOŚĆ / DATA"],
              ["Scal tabele", "Dołącz / Scal", "X.WYSZUKAJ (doraźnie)"],
              ["Filtruj", "Filtr wierszy", "FILTRUJ (kopia)"],
              ["Grupuj", "Grupuj według", "tabela przestawna"]
            ]
          ),
          tip("Kroki są audytowalne", "W panelu „Zastosowane kroki” widzisz całą historię przekształceń. Możesz kliknąć dowolny krok i zobaczyć stan danych w tym momencie. To znacznie lepsze niż szukanie, gdzie zniknęła kolumna."),
          warn("Nie edytuj wyniku ręcznie", "Jeśli po załadowaniu dopiszesz coś do tabeli wynikowej, przy odświeżeniu to zniknie. Wszystkie trwałe przekształcenia rób w zapytaniu, nie po fakcie."),
          p("Power Query nie zastępuje formuł — uzupełnia je. Formuły są świetne do obliczeń w raporcie, Power Query do przygotowania danych. Im większy i bardziej powtarzalny plik, tym większa przewaga PQ."),
          info("Kiedy przejść na PQ", "Gdy importujesz pliki regularnie, łączysz wiele źródeł, czyścisz więcej niż kilka kolumn albo plik zaczyna się ciągnąć. Wtedy ręczna robota przestaje się skalować.")
        ],
        keys: [
          "Power Query to powtarzalny ETL zapisany jako kroki.",
          "Odświeżenie wykonuje cały proces od nowa.",
          "Typy danych ustawiaj w zapytaniu, nie po załadowaniu.",
          "Nie edytuj ręcznie tabeli wynikowej — zmiany znikną.",
          "PQ przygotowuje dane, formuły liczą wynik."
        ]
      }
    ]
  };

  ARKUSZ.tracks = (ARKUSZ.tracks || []).concat([track1, track2]);
})();
