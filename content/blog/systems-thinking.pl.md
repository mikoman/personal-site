---
date: 2025-06-10
description: How understanding systems helps us build better software and make better
  decisions
tags:
- systems-thinking
- philosophy
- architecture
- dotnet
- cqrs
- mediatr
title: 'Systems Thinking: Beyond the Code'
---

Rozwój oprogramowania często jest nauczany jako seria izolowanych umiejętności: nauka języka, opanowanie frameworka lub zrozumienie wzorców projektowych. Uważam, że umiejętność myślenia systemowego jest najbardziej wartościową i trwałą umiejętnością.

Frameworki się zmieniają, a API ewoluują. Umiejętność spojrzenia z szerszej perspektywy, dostrzegania kształtu problemu i rozumienia, jak wszystko się ze sobą łączy, to umiejętność, która trwa i skaluje się.

---

## 🧠 Czym jest myślenie systemowe?

Myślenie systemowe to praktyka rozumienia, jak rzeczy wpływają na siebie w ramach całości. Polega na analizowaniu **relacji**, **przepływów**, **pętli sprzężenia zwrotnego** i **emergentnych zachowań**, które wynikają z interakcji części.

Pionierska analityk systemowy **Donella H. Meadows** opisała system jako "połączony zestaw elementów, który jest spójnie zorganizowany w sposób, który osiąga coś". W kontekście oprogramowania oznacza to, że patrzymy na cały kontekst naszego kodu. Zadajemy pytania:

* Skąd pochodzą dane wejściowe do tej funkcji?
* Jakie są konsekwencje, jeśli to API zawiedzie?
* Kto zależy od tych danych i jakie są ich wzorce użycia?
* Jak ta decyzja architektoniczna umożliwia lub ogranicza przyszły rozwój?

Takie podejście pomaga nam budować kod, który dobrze funkcjonuje **w żywym ekosystemie**.

* **Źródło**: Aby uzyskać podstawowe zrozumienie, zapoznaj się z książką Donelli H. Meadows, *"Myślenie systemowe: Wprowadzenie."*

---

## 🧱 Od kodu do architektury: Przykład CV Wallet

W projekcie **CV Wallet** celem było zbudowanie zaufanej platformy rekrutacyjnej, na której kandydaci mogliby zweryfikować swoje kwalifikacje, dając rekruterom pewność co do ich aplikacji. System składał się z aplikacji klienckiej .NET MAUI dla użytkowników oraz backendu .NET Web API, który obsługiwał logikę podstawową. Zastosowanie perspektywy myślenia systemowego od samego początku było kluczowe dla jego projektu.

Architektura została zbudowana przy użyciu wzorców takich jak **CQRS (Command Query Responsibility Segregation)** z biblioteką **MediatR**, aby odseparować komponenty w API. Był to zamierzony wybór, aby poradzić sobie z różnymi naciskami na system.

* **Komendy (Strona 'Zapis'):** Gdy kandydat przesłał swoje CV lub zainicjował sprawdzenie tożsamości, system wykonywał 'Komendę'. Jego zadaniem było niezawodne obsłużenie żądania i rozpoczęcie procesu.
* **Zapytania (Strona 'Odczyt'):** Gdy rekruter wyszukiwał kandydatów lub przeglądał profil, system wykonywał 'Zapytanie'. Musiało to być szybkie i efektywne, pokazując zgrupowany widok zweryfikowanych danych kandydata.

CQRS pozwoliło nam niezależnie optymalizować te dwa ścieżki. Strona 'zapis' mogła skupić się na spójności danych, podczas gdy strona 'odczyt' mogła korzystać z uproszczonego modelu danych dostosowanego do szybkich wyszukiwań.

Najbardziej złożonym przepływem była weryfikacja tożsamości użytkownika. Użyliśmy usługi zewnętrznej, gdzie użytkownicy przesyłali dokument tożsamości i selfie. Podejście systemowe z użyciem MediatR uczyniło to zarządzalnym i odpornym w ramach jednego procesu aplikacji:

1. Użytkownik w aplikacji .NET MAUI przesyła swoje dokumenty do weryfikacji.
2. Kontroler .NET Web API odbiera to żądanie i wysyła `SubmitVerificationCommand` za pomocą MediatR. Natychmiast odpowiada użytkownikowi, informując go, że proces się rozpoczął.
3. Asynchroniczny `IRequestHandler` dla tej komendy przejmuje *w ramach tego samego procesu*. Obsługuje całą wieloetapową komunikację z zewnętrznym API weryfikacyjnym, używając nieblokujących wywołań `async/await`.
4. To logiczne odseparowanie oznaczało, że wątek użytkownika i początkowe żądanie webowe nie były zablokowane w oczekiwaniu na odpowiedź wolnej usługi zewnętrznej.

To podejście uczyniło również system rozszerzalnym. Już zaplanowaliśmy przyszłą weryfikację dyplomów i stopni. Z tą architekturą dodanie nowego przepływu `DiplomaVerification` oznaczałoby stworzenie nowego zestawu komend i handlerów MediatR, które mogłyby być wdrażane i testowane w izolacji przed integracją z głównym systemem.

---

## 🌐 Poza techniką

Myślenie systemowe obejmuje całe środowisko społeczno-techniczne projektu. Pomaga nam dostrzegać, jak:

* **Zasady biznesowe** kształtują ograniczenia techniczne.
* **Wzorce użycia** wywierają presję na niektóre usługi.
* **Struktury zespołowe** wpływają na architekturę.
* **Zewnętrzni dostawcy lub API** wprowadzają ryzyko i inercję.

Często opisuje to **Prawo Conwaya**, które zauważa, że organizacje projektują systemy, które odzwierciedlają ich własne struktury komunikacyjne. W projekcie CV Wallet posiadanie dedykowanego, odseparowanego przepływu dla weryfikacji zewnętrznej uznawało jego znaczenie i ryzyko, izolując go, aby konkretna część bazy kodu mogła zarządzać tą relacją.

* **Źródło**: Melvin Conway po raz pierwszy opisał tę koncepcję w swoim artykule z 1968 roku, *"Jak komitety wynajdują?"*

---

## 🛠️ Praktyczne zastosowania

Oto jak myślenie systemowe pojawia się w moim codziennym workflow:

1. **Przed napisaniem kodu** mapuję, co musi się wydarzyć, w tym przepływ danych, ograniczenia i ryzyka. Jeśli funkcja wydaje się zbyt prosta, pytam *dlaczego* i sprawdzam, czy nie ma ukrytej złożoności lub nieujawnionych założeń.

2. **Podczas przeglądów kodu** patrzę na różnice i pytam: "Jakie inne moduły to dotyka? Czy to zakłada coś delikatnego? Co innego może być dotknięte, jeśli to się zmieni później?" To pomaga zidentyfikować potencjalne efekty kaskadowe.

3. **Podczas debugowania** przeprowadzam analizę przyczyn źródłowych w różnych warstwach, śledząc problemy od objawów frontendowych do wyzwalaczy backendowych i wąskich gardeł infrastrukturalnych. Patrzę na logi z wielu usług, aby zrozumieć pełną sekwencję zdarzeń.

4. **Podczas projektowania architektury** staram się przewidzieć, czego będziemy żałować za sześć miesięcy. Oceniam, czy dzisiejsze wybory ułatwiają lub utrudniają osiągnięcie tego przyszłego stanu, preferując opcje, które zachowują elastyczność.

---

## 🔁 Pętle sprzężenia zwrotnego i kruchość

Kluczowym spostrzeżeniem z myślenia systemowego jest to, że **każdy system ma pętle sprzężenia zwrotnego**. Te pętle są często niewidoczne, dopóki nie spowodują problemu. W przepływie weryfikacji CV Wallet, jeśli API zewnętrzne spowolniło, naiwna, synchroniczna konstrukcja spowodowałaby zablokowanie wątków żądań API. Pod obciążeniem mogłoby to prowadzić do wyczerpania puli wątków, co uczyniłoby całe API nieodpowiadającym.

Nasza asynchroniczna konstrukcja w ramach procesu stworzyła **mechanizm stabilizujący**. Dzięki użyciu MediatR do przekazania długoterminowej pracy do asynchronicznego handlera, początkowy wątek żądania HTTP został zwolniony niemal natychmiast. To zapobiega spowolnieniu jednego zewnętrznego zależności od powodowania kaskadowej awarii w całym naszym systemie, utrzymując API responsywnym dla innych użytkowników.

---

## 🧭 Filozofia spotyka inżynierię

Ta perspektywa systemowa łączy się bezpośrednio z moimi zainteresowaniami filozoficznymi. Filozofia, w swojej istocie, dotyczy **rozumienia, jak pojęcia się łączą i tworzą spójną całość**.

Dobre projektowanie oprogramowania dzieli ten cel. Spójny system to taki, w którym:
* Dane mają wyraźne miejsce i cel.
* Decyzje są zrozumiałe i możliwe do prześledzenia.
* Zachowania są przewidywalne w różnych warunkach.
* Niespodzianki są rzadkie, a system jest wystarczająco odporny, aby się z nich odbudować.

Prawdziwa elegancja tkwi w relacjach między komponentami i klarowności całego systemu.

---

## 🔚 Podsumowanie

Myślenie systemowe uczyniło mnie lepszym programistą, ponieważ rozumiem kontekst, w którym żyje mój kod. Niezależnie od tego, czy projektuję asynchroniczny przepływ pracy, optymalizuję zapytanie do bazy danych, czy przeglądam komponent Blazor, zadaję to samo pytanie:

**"Jak to wpisuje się w szerszy obraz?"**

Kiedy myślisz w kategoriach przepływów i efektów, twoja perspektywa się zmienia. Zaczynasz rozwiązywać problemy w ich kontekście i **projektować zmiany z zamiarem**.

---

*Jak podchodzisz do myślenia systemowego w swojej pracy? Co pomogło ci zacząć dostrzegać szerszy obraz?*