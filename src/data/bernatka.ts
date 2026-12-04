/**
 * Dane merytoryczne projektu „Bernatka OdNowa” (etapy II, III, IV).
 * Źródło: opisy inicjatyw z budżetu obywatelskiego. Nie dodawaj tu parametrów,
 * których nie ma w opisach — braki wizualne oznaczaj jako placeholdery.
 */

export type StageId = 'II' | 'III' | 'IV';
export type ZoneId = 'plaza' | 'sport' | 'ogniska' | 'spacer' | 'dostepnosc';

export interface Zone {
  id: ZoneId;
  label: string;
  audience: string;
  description: string;
}

export interface Feature {
  stage: StageId;
  zone: ZoneId;
  title: string;
  detail: string;
}

export interface Stage {
  id: StageId;
  title: string;
  summary: string;
}

export interface Fact {
  value: string;
  label: string;
  stage: StageId;
}

export const meta = {
  name: 'Bernatka OdNowa',
  place: 'zalew Bernatka, Skarżysko-Kamienna',
  access: 'Czynne całodobowo, wstęp wolny — bez ograniczeń',
  disclaimer:
    'Nieoficjalny projekt koncepcyjny do portfolio: strona nie jest powiązana z Urzędem Miasta ani nie służy do głosowania.',
  author: '[TODO: imię i nazwisko autora koncepcji]',
  imagePlaceholder: '[TODO: zdjęcie / grafika]',
} as const;

export const stages: Stage[] = [
  {
    id: 'II',
    title: 'Etap II — rozbudowa strefy relaksu',
    summary: 'Większa plaża, strefa malucha z placem zabaw, mała architektura i pierwsze miejsca parkingowe.',
  },
  {
    id: 'III',
    title: 'Etap III — rozbudowa strefy relaksu',
    summary: 'Siłownia plenerowa i street workout, strefa ognisk i pikników, uzupełnienie strefy malucha, więcej parkingu.',
  },
  {
    id: 'IV',
    title: 'Etap IV',
    summary: 'Piramida linowa, kolejny fragment plaży, nowy chodnik do plaży i paleniska oraz rabata z zielenią.',
  },
];

export const zones: Zone[] = [
  {
    id: 'plaza',
    label: 'Plaża i strefa malucha',
    audience: 'Rodziny z dziećmi, dzieci i młodzież',
    description: 'Piasek płukany, bezpieczna nawierzchnia i urządzenia zabawowe w północnej części plaży.',
  },
  {
    id: 'sport',
    label: 'Sport i street workout',
    audience: 'Młodzież, dorośli, seniorzy',
    description: 'Siłownia plenerowa i zestaw street workout dla różnych poziomów sprawności.',
  },
  {
    id: 'ogniska',
    label: 'Ogniska i pikniki',
    audience: 'Grupy znajomych, rodziny, wszyscy',
    description: 'Miejsce na ogniska, stoły piknikowe, ławki i leżaki betonowe.',
  },
  {
    id: 'spacer',
    label: 'Spacer, rolki i rowery',
    audience: 'Spacerowicze, rolkarze, rowerzyści, hulajnogi',
    description: 'Nowy ciąg pieszy z kostki bezfazowej oraz zieleń wzdłuż ogrodzenia parku rozrywki.',
  },
  {
    id: 'dostepnosc',
    label: 'Dostępność i parkingi',
    audience: 'Osoby z niepełnosprawnościami i dojeżdżający samochodem',
    description: 'Miejsca parkingowe od strony wschodniej, w tym stanowiska dla osób z niepełnosprawnościami.',
  },
];

export const features: Feature[] = [
  // Etap II
  {
    stage: 'II',
    zone: 'plaza',
    title: 'Rozbudowa plaży i strefa malucha',
    detail:
      'Mechaniczne zdjęcie 20 cm ziemi, wydzielenie obrzeżami betonowymi, 780 m² piasku płukanego z ręcznym wyrównaniem (warstwa 20 cm).',
  },
  {
    stage: 'II',
    zone: 'plaza',
    title: 'Urządzenia zabawowe na bezpiecznej nawierzchni',
    detail:
      'Północna część plaży: huśtawka podwójna i bocianie gniazdo, huśtawka ważka podwójna, karuzela pojedyncza, karuzela platforma, bujak statek, bujak rybka (po 1 szt.).',
  },
  {
    stage: 'II',
    zone: 'plaza',
    title: 'Kosze i ławki betonowe',
    detail: 'Kosze betonowe: 7 szt. po 50 l i 2 szt. po 70 l. Półokrągłe ławki betonowe z drewnianymi siedziskami: 4 szt.',
  },
  {
    stage: 'II',
    zone: 'dostepnosc',
    title: 'Parking od strony wschodniej',
    detail: '6 miejsc przy drodze lokalnej, w tym 1 dla osób z niepełnosprawnościami. Płyta ażurowa i krawężnik betonowy.',
  },
  // Etap III
  {
    stage: 'III',
    zone: 'sport',
    title: 'Siłownia plenerowa',
    detail:
      'Twister + biegacz + wahadło (3w), rowerek, wiosło + pylon + orbitek (2w), wyciskanie siedząc + pylon + motyl (2w).',
  },
  {
    stage: 'III',
    zone: 'sport',
    title: 'Street workout',
    detail: 'Zestaw street workout. W jego miejscu: mechaniczne zdjęcie 30 cm ziemi i 100 m² piasku.',
  },
  {
    stage: 'III',
    zone: 'ogniska',
    title: 'Strefa integracji i wypoczynku',
    detail:
      'Miejsce na ogniska (kostka betonowa wokół paleniska, półokrągłe ławki betonowe), stoły piknikowe z siedziskami, 4 dodatkowe leżaki betonowe, kosze na śmieci.',
  },
  {
    stage: 'III',
    zone: 'plaza',
    title: 'Uzupełnienie strefy malucha',
    detail: 'Bujak rybka, huśtawka wagowa „ważka” podwójna, stożek mały.',
  },
  {
    stage: 'III',
    zone: 'dostepnosc',
    title: 'Kolejne 6 miejsc parkingowych',
    detail:
      'W tym 1 dla osób z niepełnosprawnościami. Nawierzchnia z kostki brukowej lub płyty ażurowej oraz krawężnik betonowy.',
  },
  // Etap IV
  {
    stage: 'IV',
    zone: 'plaza',
    title: 'Piramida linowa ze zjeżdżalnią',
    detail:
      'Wysokość ponad 4 m, wymiary zestawu 10,5 m × 6 m, strefa bezpieczeństwa 14 m × 10 m (zdjęcie 30 cm ziemi i piasek płukany).',
  },
  {
    stage: 'IV',
    zone: 'plaza',
    title: 'Modernizacja kolejnego fragmentu plaży',
    detail:
      'Usunięcie traw przy linii brzegowej (ok. 50 m szerokości i długości, zdjęcie 20 cm ziemi i trawy) oraz ok. 450 m² piasku płukanego.',
  },
  {
    stage: 'IV',
    zone: 'spacer',
    title: 'Nowy chodnik do plaży i paleniska',
    detail:
      'Przebudowa chodnika ze starych płyt betonowych: ok. 327 m, szerokość 1,5 m (490 m²), kostka bezfazowa — wygodna m.in. dla rolek, rowerów i hulajnóg.',
  },
  {
    stage: 'IV',
    zone: 'spacer',
    title: 'Rabata z zielenią',
    detail:
      'Między ogrodzeniem parku rozrywki a chodnikiem, ok. 200 m: wymiana ziemi, krzewy i krzewinki (3 szt./mb.).',
  },
];

/** Kluczowe liczby do sekcji „Szczegóły techniczne”. */
export const facts: Fact[] = [
  { value: '780 m²', label: 'piasku płukanego na rozbudowie plaży i strefie malucha', stage: 'II' },
  { value: '6 + 6', label: 'miejsc parkingowych (po 1 dla osób z niepełnosprawnościami w każdym etapie)', stage: 'III' },
  { value: '100 m²', label: 'piasku pod zestawem street workout', stage: 'III' },
  { value: '4 m+', label: 'wysokości piramidy linowej ze zjeżdżalnią', stage: 'IV' },
  { value: '450 m²', label: 'piasku płukanego na kolejnym fragmencie plaży', stage: 'IV' },
  { value: '327 m', label: 'nowego chodnika, szer. 1,5 m (490 m²), z kostki bezfazowej', stage: 'IV' },
  { value: '200 m', label: 'rabaty z krzewami i krzewinkami (3 szt./mb.)', stage: 'IV' },
];

export const infrastructure: { label: string; value: string }[] = [
  { label: 'Kosze betonowe (etap II)', value: '7 szt. × 50 l, 2 szt. × 70 l' },
  { label: 'Ławki betonowe z drewnianymi siedziskami (etap II)', value: '4 szt.' },
  { label: 'Leżaki betonowe (etap III)', value: '4 szt. dodatkowo' },
  { label: 'Nawierzchnia parkingów', value: 'płyta ażurowa lub kostka brukowa, krawężnik betonowy' },
  { label: 'Nawierzchnia chodnika (etap IV)', value: 'kostka bezfazowa, szer. 1,5 m' },
  { label: 'Piramida linowa — zestaw / strefa bezpieczeństwa', value: '10,5 × 6 m / 14 × 10 m' },
];
