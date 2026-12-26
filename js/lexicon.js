/** Leksykon podstawki — reguły z instrukcji/FAQ (nie pełne teksty wszystkich kart). */

export const ATTRIBUTES = [
  {
    id: "atak",
    name: "Atak",
    body: "Ile kart dobierasz na koniec swojej tury walki (po kombinacji), ± modyfikatory z kart. Tor (poziomy I–V): +1, +2, +3, +4, +4. Limit kart akcji na ręce: 7.",
  },
  {
    id: "obrona",
    name: "Obrona",
    body: "Najwyższy poziom tarczy, jaki możesz osiągnąć. Tor (I–V): 1, 2, 3, 4, 4 — tarcza ma więc max 4 (tor tarczy na planszetce: 0–4). +1 obrona → natychmiast +1 tarcza. Tarcza nigdy > obrona. Po walce ustaw tarczę = obrona.",
  },
  {
    id: "alchemia",
    name: "Alchemia",
    body: "Tor (I–V): 1, 2, 3, 4, 4. +1 alchemia → dobierz 1 eliksir. W całej walce możesz zużyć łącznie tyle eliksirów, ile wynosi alchemia. Limit posiadania: 4 eliksiry (niezależnie od poziomu alchemii — jest wydrukowany na planszetce).",
  },
  {
    id: "zdolnosc",
    name: "Zdolność specjalna (szkoła)",
    body: "Unikalna dla szkoły. Raz na walkę (chyba że inaczej). Po podniesieniu poziomu nie używasz efektów niższych poziomów. Trening tylko w swojej szkole.",
  },
];

/** Skrót zdolności — patrz też ikony poziomów na planszetce. */
export const SCHOOL_SPECIALTIES = [
  {
    id: "wilk",
    hero: "Erim",
    name: "Szkoła Wilka — szermierka",
    body: "Raz na walkę, gdy zagrasz kombinację 3+ kart: możesz zadać dodatkowe obrażenia; od II poziomu także dobrać dodatkowe karty.",
    levels: "Symbole obrażeń (kreski na planszetce) / dobór kart: I: 1/0 · II: 1/1 · III: 1/2 · IV–V: 2/2.",
  },
  {
    id: "gryf",
    hero: "Godryk",
    name: "Szkoła Gryfa — magia",
    body: "Raz na walkę: dobierz 1 kartę z wierzchu stosu odrzuconych, potem możesz odrzucić część kart z ręki. Na IV–V: przejrzyj cały stos odrzuconych i weź dowolną 1 na rękę.",
    levels: "I: weź 1 kartę ze stosu i odrzuć 2 z ręki · II: weź 1 i odrzuć 1 · III: weź 1, nic nie odrzucasz · IV–V: przejrzyj stos odrzuconych i weź dowolną kartę.",
  },
  {
    id: "niedzwiedz",
    hero: "Ryfar",
    name: "Szkoła Niedźwiedzia — zbroja",
    body: "Raz na walkę, w Twojej turze walki, gdy tarcza = 0: natychmiast dobierz z talii wytrzymałości; od II także podnieś tarczę.",
    levels: "I: dobierasz 1 kartę · II: 1 karta i tarcza +1 · III: 2 karty i tarcza +1 · IV–V: 2 karty i tarcza +2.",
  },
  {
    id: "kot",
    hero: "Kylar",
    name: "Szkoła Kota — szybkość",
    body: "Raz na walkę, w pierwszej turze walki: podejrzyj wierzchnie karty talii wytrzymałości; część odłóż na wierzch w wybranej kolejności, resztę weź na rękę. Na I, IV i V: wszystkie podejrzane zostają na ręce.",
    levels: "Podglądasz / bierzesz na rękę: I: 1/1 · II: 3/1 · III: 3/2 · IV–V: 3/3.",
  },
  {
    id: "zmija",
    hero: "Jasper",
    name: "Szkoła Żmii — zatruta stal",
    body: "Raz na walkę, gdy przeciwnik odrzuca karty w wyniku Twojego ataku: podejrzyj/przestaw wierzchnie karty jego talii (liczba z toru); od II możesz też odrzucić wskazaną liczbę — wtedy musisz to zrobić.",
    levels: "Podglądasz / odrzucasz: I: 3/0 · II: 2/1 · III: 4/1 · IV–V: 4/2.",
  },
];

/** Skan planszetki szkoły (przycięty, ./img/planszetki/). */
export function schoolBoardScanSrc(id) {
  return `./img/planszetki/${id}.jpg`;
}

/** Rozwijany podgląd prawdziwej planszetki (leniwe ładowanie). */
export function schoolBoardScanHtml(s) {
  return `<details class="school-board-scan"><summary>Pokaż planszetkę${s.hero ? ` (${s.hero})` : ""}</summary><img src="${schoolBoardScanSrc(s.id)}" alt="Planszetka szkoły — ${s.name}" loading="lazy" decoding="async" style="max-width:100%;height:auto" /></details>`;
}

export const COMBAT_STEPS = `
  <h3>Tura walki wiedźmina (4 kroki)</h3>
  <ol class="checklist">
    <li><strong>1. Eliksiry / zdolność / ekwipunek i trofea</strong> — eliksiry łącznie ≤ alchemii w całej walce; zdolność raz na walkę; efekty „raz na walkę” opcjonalne.</li>
    <li><strong>2. Kombinacja</strong> — zagraj ≥1 kartę z ręki (obowiązkowe, jeśli masz karty). Kolejne muszą pasować przedłużeniami. 1 karta na ręce = grasz tę jedną.</li>
    <li><strong>3. Rozpatrzenie</strong> — suma symboli obrażeń: potwór zrzuca tyle kart ze swojej talii walki. Inne symbole (tarcza, ±dobór…) wg ikon.</li>
    <li><strong>4. Dobór</strong> — z talii wytrzymałości dobierz = poziom <strong>Ataku</strong> ± modyfikatory. Na rękę. Limit 7 w walce = stop. Wynik 0 lub mniej = nic nie dobierasz. Skończyła się talia? <strong>W walce jej nie tasujesz</strong> — po prostu przestajesz dobierać.</li>
  </ol>
  <p class="tip"><strong>Co liczyć?</strong> Obrażenia = liczba mieczy/symboli obrażeń na zagranych kartach (i eliksirach). Atak na planszetce = ile kart dobierasz po swoim ataku. Talia potwora = jego życie.</p>
  <p class="tip">Potwór: szarża albo ugryzienie → odkryj 1 kartę walki → efekty. Solo: kość 1–3 szarża / 4–6 ugryzienie.</p>
  <p class="warn">Obrażenia na Ciebie: najpierw tarcza, potem wierzch Twojej talii wytrzymałości, potem ręka (typowo; wyjątki na karcie potwora).</p>
`;

export const LEVEL_UP = `
  <h3>Awans poziomu wiedźmina</h3>
  <p>Gdy <strong>wszystkie 4</strong> znaczniki atrybutów są <em>powyżej</em> aktualnego poziomu wiedźmina → awans natychmiast.</p>
  <ul class="checklist">
    <li>Na poziom II lub III: dobierz <strong>1</strong> kartę z talii akcji.</li>
    <li>Na poziom IV lub V: dobierz <strong>2</strong> karty.</li>
    <li>Poziom wiedźmina nie spada, nawet gdy atrybuty spadną.</li>
    <li>Atrybut na V nie może być obniżony.</li>
  </ul>
`;

export const TRAIL_LEXICON = `
  <h3>Żeton obszaru vs żeton tropu</h3>
  <ul class="checklist">
    <li><strong>Żeton obszaru</strong> — żeton z puli las/góry/woda obok planszy. Jedna strona: nazwa lokacji, druga: symbol terenu.</li>
    <li><strong>Zadanie tropienia</strong> — żeton leży u Ciebie <em>nazwą do góry</em> + 1 złoto na nim. Cel: dojść ruchem na tę lokację.</li>
    <li><strong>Żeton tropu</strong> — po dojściu zbierasz złoto i odwracasz żeton na symbol terenu. Oznacza, że tropisz potwora z tego terenu → w walce z nim często <strong>zaczynasz pierwszy</strong>.</li>
    <li>Max <strong>1 trop na rodzaj terenu</strong>. Konflikt (nowy tego samego) → stare zadanie/trop znika bez złota z żetonu (FAQ #10).</li>
  </ul>
`;

export const WHAT_WE_DONT_HAVE = `
  <h3>Czego helper NIE zastąpi</h3>
  <p class="lead">Nie mam dostępu do pełnej bazy ilustracji ani pełnych tekstów wszystkich kart z pudełka.</p>
  <ul class="checklist">
    <li><strong>28 kart potworów</strong> — PW i zdolność czytaj z karty na stole (helper prowadzi procedurę walki).</li>
    <li><strong>90 kart akcji + startowe</strong> — teksty i symbole z kart fizycznych.</li>
    <li><strong>28 eliksirów, ekwipunek, towarzysze</strong> — efekty z karty / zdarzenia.</li>
    <li><strong>72 eksploracji + 56 zdarzeń</strong> — fabularne teksty zawsze z karty (helper mówi tylko <em>jak</em> czytać A/B).</li>
  </ul>
  <p class="tip">Tak ma być: przy stole karty = treść, telefon/laptop = kto kiedy co robi i FAQ. Pełne skopiowanie wszystkich kart do sieci łamałoby prawa CDPR/Go On Board.</p>
`;

export const FAQ_BASICS = `
  <h3>Drobiazgi z FAQ, o które łatwo się potknąć</h3>
  <ul class="checklist">
    <li><strong>Pusta talia akcji:</strong> kiedy musisz dobrać kartę, a talia jest pusta, zawsze tasujesz swoje odrzucone i dobierasz dalej — nie tylko w fazie III. <em>Wyjątek: w walce nigdy nie tasujesz</em>, wtedy po prostu przestajesz dobierać.</li>
    <li><strong>„Weź kartę z tym symbolem z powrotem na rękę”:</strong> jeśli zagrałeś w kombinacji kilka takich kart, bierzesz z powrotem wszystkie.</li>
    <li><strong>Kolejność efektów w kombinacji:</strong> możesz je rozpatrzyć w dowolnej kolejności.</li>
    <li><strong>Gdzie odkładać zużyte karty:</strong> odrzucone eliksiry idą na stos odrzuconych eliksirów obok talii eliksirów. Odrzucone karty zdarzeń, eksploracji i potworów odkładasz gdziekolwiek na stół. Tylko Twoje karty akcji lądują na Twoim stosie odrzuconych.</li>
    <li><strong>Nagroda „podnieś atrybut”, a atrybut jest już na V:</strong> po prostu nic się nie dzieje. Kością nie rzucasz drugi raz.</li>
    <li><strong>Koszt karty z eksploracji:</strong> liczy się koszt nadrukowany na karcie. Pola „−1 / +1” na planszy zmieniają koszt tylko przy kupowaniu w fazie III.</li>
    <li><strong>Limit 7 kart na ręce:</strong> jeśli dobranie ma Cię przekroczyć, najpierw odrzuć tyle kart, żebyś się zmieścił. W walce przy 7 kartach po prostu nie dobierasz.</li>
    <li><strong>Karty „raz na walkę”:</strong> zawsze możesz z nich nie skorzystać.</li>
  </ul>
`;

export function lexiconHtml() {
  const attrs = ATTRIBUTES.map(
    (a) => `<li><strong>${a.name}</strong><div>${a.body}</div></li>`
  ).join("");
  const schools = SCHOOL_SPECIALTIES.map(
    (s) =>
      `<li><strong>${s.name}</strong><div>${s.body}</div><div><em>Wg poziomów:</em> ${s.levels}</div>${schoolBoardScanHtml(s)}</li>`
  ).join("");

  return `
    ${WHAT_WE_DONT_HAVE}
    <h3>Atrybuty (wszyscy)</h3>
    <ul class="checklist">${attrs}</ul>
    ${LEVEL_UP}
    <h3>Zdolności szkół (podstawka)</h3>
    <ul class="checklist">${schools}</ul>
    <p class="note">Liczby przy zdolnościach szkół spisano ze skanów planszetek; przy ikonach na planszetce zawsze możesz je sprawdzić (rozwiń podgląd planszetki).</p>
    ${TRAIL_LEXICON}
    ${COMBAT_STEPS}
    ${FAQ_BASICS}
  `;
}
