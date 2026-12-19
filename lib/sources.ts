import type { BronArtikel, BronUitspraak } from "./types";

/**
 * VERIFIEERDE SNAPSHOTS (geraadpleegd 18-11-2026 via wetten.overheid.nl).
 * Alleen tekst die daadwerkelijk is gezien staat hier. Wat niet gezien is, is weggelaten
 * of gemarkeerd als fragment (volledig: false). De app probeert bij elke weergave eerst
 * live op te halen (zie /api/wet) en vergelijkt dat met deze snapshot.
 */

export const wettenUrl = (bwb: string, artikel: string) =>
  `https://wetten.overheid.nl/jci1.3:c:${bwb}&artikel=${artikel}`;

const SV = "BWBR0001903";
const AWBI = "BWBR0006763";
const OW = "BWBR0001941";
const GW = "BWBR0005416";
const WWM = "BWBR0008804";
const WVW = "BWBR0006622";
const WID = "BWBR0006297";
const PW = "BWBR0031788";
const ALCW = "BWBR0002458";
const SR = "BWBR0001854";

export const BRONNEN: BronArtikel[] = [
  // ---------- Wetboek van Strafvordering ----------
  {
    id: "sv-27-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "27",
    lid: "1",
    tekst:
      "Als verdachte wordt vóórdat de vervolging is aangevangen, aangemerkt degene te wiens aanzien […]",
    volledig: false,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "27"),
  },
  {
    id: "sv-53-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "53",
    lid: "2",
    tekst:
      "De opsporingsambtenaar die een verdachte bij ontdekking op heterdaad aanhoudt, brengt deze ten spoedigste over naar de plaats voor verhoor ter voorgeleiding aan de hulpofficier van justitie of de officier van justitie.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "53"),
  },
  {
    id: "sv-96b-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "96b",
    lid: "1",
    tekst:
      "In geval van ontdekking op heterdaad van een strafbaar feit of in geval van verdenking van een misdrijf als omschreven in artikel 67, eerste lid, is de opsporingsambtenaar bevoegd ter inbeslagneming een vervoermiddel, met uitzondering van het woongedeelte zonder toestemming van de bewoner, te doorzoeken en zich daartoe de toegang tot dit vervoermiddel te verschaffen.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "96b"),
  },
  {
    id: "sv-97-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "97",
    lid: "1",
    tekst:
      "In geval van ontdekking op heterdaad van een strafbaar feit of in geval van verdenking van een misdrijf als omschreven in artikel 67, eerste lid, kan de officier van justitie, bij dringende noodzakelijkheid en indien het optreden van de rechter-commissaris niet kan worden afgewacht, ter inbeslagneming een woning zonder toestemming van de bewoner doorzoeken.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "97"),
  },
  {
    id: "sv-97-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "97",
    lid: "2",
    tekst:
      "Voor een doorzoeking als bedoeld in het eerste lid behoeft de officier van justitie de machtiging van de rechter-commissaris. Deze machtiging is met redenen omkleed.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "97"),
  },
  {
    id: "sv-97-3",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "97",
    lid: "3",
    tekst:
      "Kan ook het optreden van de officier van justitie niet worden afgewacht, dan komt de bevoegdheid tot doorzoeking toe aan de hulpofficier. Het eerste en het tweede lid zijn van overeenkomstige toepassing. De machtiging van de rechter-commissaris wordt zo mogelijk door tussenkomst van de officier van justitie gevraagd.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "97"),
  },
  {
    id: "sv-97-4",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "97",
    lid: "4",
    tekst:
      "Indien de rechter-commissaris aan een hulpofficier van justitie machtiging heeft verleend ter inbeslagneming een woning zonder toestemming van de bewoner te doorzoeken, is voor het binnentreden in die woning door de betrokken hulpofficier van justitie geen machtiging als bedoeld in artikel 2 van de Algemene wet op het binnentreden vereist.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "97"),
  },
  // ---------- Sv: aanhouding op heterdaad ----------
  {
    id: "sv-53-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "53",
    lid: "1",
    tekst:
      "In geval van ontdekking op heterdaad van een strafbaar feit is een ieder bevoegd de verdachte aan te houden.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "53"),
  },
  {
    id: "sv-53-3",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "53",
    lid: "3",
    tekst:
      "Geschiedt de aanhouding door een ander dan een opsporingsambtenaar, dan levert deze de aangehoudene onverwijld aan een opsporingsambtenaar over, onder afgifte aan deze van bij de verdachte aangetroffen voorwerpen. De opsporingsambtenaar handelt overeenkomstig de bepaling van het tweede lid en maakt zo nodig een kennisgeving van inbeslagneming op.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "53"),
  },
  {
    id: "sv-53-4",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "53",
    lid: "4",
    tekst:
      "Bij de voorgeleiding van de verdachte aan de hulpofficier van justitie of de officier van justitie beoordeelt deze de noodzaak van verdere vrijheidsbeneming op grond van artikel 56a.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "53"),
  },
  {
    id: "sv-128-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "128",
    lid: "1",
    tekst:
      "Ontdekking op heeter daad heeft plaats, wanneer het strafbare feit ontdekt wordt, terwijl het begaan wordt of terstond nadat het begaan is.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "128"),
  },
  // ---------- Sv: aanhouding buiten heterdaad ----------
  {
    id: "sv-54-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "54",
    lid: "1",
    tekst:
      "Buiten het geval van ontdekking op heterdaad is de opsporingsambtenaar op bevel van de officier van justitie bevoegd de verdachte van een misdrijf waarvoor voorlopige hechtenis is toegelaten, aan te houden teneinde hem ten spoedigste voor te geleiden aan de hulpofficier van justitie of de officier van justitie.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "54"),
  },
  {
    id: "sv-54-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "54",
    lid: "2",
    tekst:
      "Het bevel tot aanhouding kan door de officier van justitie mondeling of schriftelijk worden gegeven. Indien het mondeling wordt gegeven, wordt het nadien in het proces-verbaal vermeld.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "54"),
  },
  {
    id: "sv-54-3",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "54",
    lid: "3",
    tekst:
      "Indien het bevel van de officier van justitie niet kan worden afgewacht, komt de in het eerste lid bedoelde bevoegdheid toe aan de hulpofficier van justitie. De hulpofficier van justitie geeft van de aanhouding onverwijld schriftelijk of mondeling kennis aan de officier van justitie. Het tweede lid is van overeenkomstige toepassing.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "54"),
  },
  {
    id: "sv-54-4",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "54",
    lid: "4",
    tekst:
      "Indien het bevel van de officier van justitie of de hulpofficier van justitie niet kan worden afgewacht, is de opsporingsambtenaar bevoegd de verdachte aan te houden teneinde hem ten spoedigste voor te geleiden aan de hulpofficier van justitie of de officier van justitie.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "54"),
  },
  {
    id: "sv-67-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "67",
    lid: "1",
    tekst:
      "Een bevel tot voorlopige hechtenis kan worden gegeven in geval van verdenking van […] een misdrijf waarop naar de wettelijke omschrijving een gevangenisstraf van vier jaren of meer is gesteld […]",
    volledig: false,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "67"),
  },
  // ---------- Sv: betreden ter aanhouding, ophouden voor onderzoek ----------
  {
    id: "sv-55-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "55",
    lid: "1",
    tekst:
      "In geval van ontdekking op heeter daad van een misdrijf kan ieder, ter aanhouding van den verdachte, elke plaats betreden, met uitzondering van een woning zonder toestemming van de bewoner en van de plaatsen, genoemd in artikel 12 van de Algemene wet op het binnentreden […]",
    volledig: false,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "55"),
  },
  {
    id: "sv-55-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "55",
    lid: "2",
    tekst:
      "Zoowel in geval van ontdekking op heeter daad als buiten dat geval kan iedere opsporingsambtenaar, ter aanhouding van den verdachte, elke plaats betreden.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "55"),
  },
  {
    id: "sv-56a-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "56a",
    lid: "1",
    tekst:
      "Nadat de aangehouden verdachte aan de hulpofficier van justitie of de officier van justitie is voorgeleid, kan deze bevelen dat de verdachte wordt opgehouden voor onderzoek dan wel in vrijheid wordt gesteld. De hulpofficier van justitie kan voorts beslissen om de verdachte onverwijld voor te geleiden aan de officier van justitie.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "56a"),
  },
  {
    id: "sv-56a-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "56a",
    lid: "2",
    tekst:
      "De verdachte van een misdrijf waarvoor voorlopige hechtenis is toegelaten kan ten hoogste negen uur worden opgehouden voor onderzoek; de verdachte van een strafbaar feit waarvoor voorlopige hechtenis niet is toegelaten ten hoogste zes uur. De tijd tussen middernacht en negen uur ’s morgens wordt voor de berekening van deze termijnen niet meegerekend. De ophouding vindt plaats in het belang van het onderzoek.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "56a"),
  },
  {
    id: "sv-56a-3",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "56a",
    lid: "3",
    tekst:
      "Voor het einde van de periode, bedoeld in het tweede lid, of zoveel eerder als het onderzoek dat toelaat, wordt de verdachte in vrijheid gesteld of in verzekering gesteld.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "56a"),
  },
  {
    id: "sv-56a-4",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "56a",
    lid: "4",
    tekst:
      "Het onderzoek, bedoeld in het eerste lid, omvat mede de identificatie van de verdachte, de voorbereidingen voor het verhoor, het verhoor en het uitreiken van mededelingen in persoon over het vervolg van de strafzaak.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "56a"),
  },
  {
    id: "sv-56a-5",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "56a",
    lid: "5",
    tekst:
      "Tijdens het ophouden voor onderzoek wordt de verdachte verhoord op de wijze bepaald in de artikelen 29 en 29a.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "56a"),
  },
  // ---------- Sv: inverzekeringstelling ----------
  {
    id: "sv-57-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "57",
    lid: "1",
    tekst:
      "De officier van justitie of de hulpofficier voor wie de verdachte wordt geleid, of die zelf de verdachte heeft aangehouden, kan, na hem verhoord te hebben, bevelen dat hij tijdens het onderzoek ter beschikking van de justitie zal blijven en daarvoor op een in het bevel aangeduide plaats in verzekering zal worden gesteld. Inverzekeringstelling vindt plaats in het belang van het onderzoek, waaronder mede wordt verstaan het belang van het aan de verdachte in persoon uitreiken van mededelingen over de strafzaak.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "57"),
  },
  {
    id: "sv-57-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "57",
    lid: "2",
    tekst:
      "De verdachte is bevoegd zich bij het verhoor door een raadsman te doen bijstaan. De raadsman wordt bij het verhoor in de gelegenheid gesteld de nodige opmerkingen te maken.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "57"),
  },
  {
    id: "sv-57-3",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "57",
    lid: "3",
    tekst:
      "Van het verhoor wordt proces-verbaal opgemaakt door de officier of de hulpofficier die het bevel verleent. Dit proces-verbaal wordt bij de processtukken gevoegd.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "57"),
  },
  {
    id: "sv-57-4",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "57",
    lid: "4",
    tekst:
      "De hulpofficier geeft van zijn bevel onverwijld kennis aan de officier van justitie.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "57"),
  },
  {
    id: "sv-57-5",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "57",
    lid: "5",
    tekst:
      "Zodra het belang van het onderzoek dit toelaat, gelast de officier van justitie de invrijheidstelling van de verdachte. Indien het onderzoeksbelang nog slechts bestaat uit het uitreiken aan de verdachte in persoon van een mededeling over de strafzaak, wordt deze mededeling zo spoedig mogelijk uitgereikt en de verdachte daarna in vrijheid gesteld.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "57"),
  },
  {
    id: "sv-58-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "58",
    lid: "1",
    tekst:
      "Het bevel tot inverzekeringstelling wordt slechts verleend in geval van een strafbaar feit waarvoor voorloopige hechtenis is toegelaten.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "58"),
  },
  {
    id: "sv-58-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "58",
    lid: "2",
    tekst:
      "Het bevel tot inverzekeringstelling is slechts gedurende ten hoogste drie dagen van kracht. Bij dringende noodzakelijkheid kan het bevel door de officier van justitie eenmaal voor ten hoogste drie dagen worden verlengd.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "58"),
  },
  {
    id: "sv-58-3",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "58",
    lid: "3",
    tekst:
      "Zodra het belang van het onderzoek dit toelaat, gelast de hulpofficier de invrijheidstelling van de verdachte. In het andere geval stelt hij de officier van justitie voor de inverzekeringstelling te verlengen. De officier van justitie kan bevelen dat de verdachte ten einde te worden gehoord voor hem wordt geleid.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "58"),
  },
  {
    id: "sv-59-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "59",
    lid: "1",
    tekst:
      "Het bevel tot inverzekeringstelling of tot verlenging daarvan is gedagteekend en onderteekend. De ondertekening van het bevel kan in opdracht van de officier van justitie, die het bevel heeft gegeven, namens deze ook geschieden door een hulpofficier.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "59"),
  },
  {
    id: "sv-59-2",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "59",
    lid: "2",
    tekst:
      "Het omschrijft zoo nauwkeurig mogelijk het strafbare feit, den grond der uitvaardiging en de bepaalde omstandigheden welke tot het aannemen van dien grond hebben geleid.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "59"),
  },
  {
    id: "sv-59-3",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "59",
    lid: "3",
    tekst:
      "De verdachte wordt in het bevel met name, of wanneer zijn naam onbekend is, zoo duidelijk mogelijk aangewezen.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "59"),
  },
  {
    id: "sv-59-4",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "59",
    lid: "4",
    tekst:
      "Een afschrift van het bevel wordt hem onverwijld uitgereikt.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "59"),
  },
  {
    id: "sv-59a-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "59a",
    lid: "1",
    tekst:
      "Uiterlijk binnen drie dagen en achttien uur, te rekenen vanaf het tijdstip van de aanhouding, wordt de verdachte ten einde te worden gehoord voor de rechter-commissaris geleid.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "59a"),
  },
  // ---------- Awbi: legitimatie, verslag ----------
  {
    id: "awbi-1-1",
    wet: "Algemene wet op het binnentreden",
    bwb: AWBI,
    artikel: "1",
    lid: "1",
    tekst:
      "Degene die bij of krachtens de wet belast is met de opsporing van strafbare feiten of enig ander onderzoek, met de uitvoering van een wettelijk voorschrift of met het toezicht op de naleving daarvan, dan wel een bevoegdheid tot vrijheidsbeneming uitoefent, en uit dien hoofde in een woning binnentreedt, is verplicht zich voorafgaand te legitimeren en mededeling te doen van het doel van het binnentreden. […]",
    volledig: false,
    peildatum: "2010-07-01",
    url: wettenUrl(AWBI, "1"),
  },
  {
    id: "awbi-10-1",
    wet: "Algemene wet op het binnentreden",
    bwb: AWBI,
    artikel: "10",
    lid: "1",
    tekst:
      "Degene die zonder toestemming van de bewoner in een woning is binnengetreden, maakt op zijn ambtseed of -belofte een schriftelijk verslag op omtrent het binnentreden.",
    volledig: true,
    peildatum: "2010-07-01",
    url: wettenUrl(AWBI, "10"),
  },
  {
    id: "awbi-11-1",
    wet: "Algemene wet op het binnentreden",
    bwb: AWBI,
    artikel: "11",
    lid: "1",
    tekst:
      "Indien krachtens een machtiging is binnengetreden, wordt het verslag uiterlijk op de vierde dag na die waarop in de woning is binnengetreden, toegezonden aan degene die de machtiging heeft gegeven. Is de machtiging gegeven door een hulpofficier van justitie, dan wordt het verslag ook aan de officier van justitie toegezonden. […]",
    volledig: false,
    peildatum: "2010-07-01",
    url: wettenUrl(AWBI, "11"),
  },
  {
    id: "awbi-11-2",
    wet: "Algemene wet op het binnentreden",
    bwb: AWBI,
    artikel: "11",
    lid: "2",
    tekst:
      "Een afschrift van het verslag wordt uiterlijk op de vierde dag na die waarop in de woning is binnengetreden, aan de bewoner uitgereikt of toegezonden. […]",
    volledig: false,
    peildatum: "2010-07-01",
    url: wettenUrl(AWBI, "11"),
  },
  {
    id: "ow-10-3",
    wet: "Opiumwet",
    bwb: OW,
    artikel: "10",
    lid: "3",
    tekst:
      "Hij die opzettelijk handelt in strijd met het in artikel 2 onder C, gegeven verbod wordt gestraft met gevangenisstraf van ten hoogste zes jaren of geldboete van de vijfde categorie.",
    volledig: true,
    peildatum: "2026-11-26",
    url: wettenUrl(OW, "10"),
  },
  // ---------- Sr ----------
  {
    id: "sr-310",
    wet: "Wetboek van Strafrecht",
    bwb: SR,
    artikel: "310",
    tekst:
      "Hij die enig goed dat geheel of ten dele aan een ander toebehoort wegneemt, met het oogmerk om het zich wederrechtelijk toe te eigenen, wordt, als schuldig aan diefstal, gestraft met gevangenisstraf van ten hoogste vier jaren of geldboete van de vierde categorie.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SR, "310"),
  },
  // ---------- Algemene wet op het binnentreden ----------
  {
    id: "awbi-2-1",
    wet: "Algemene wet op het binnentreden",
    bwb: AWBI,
    artikel: "2",
    lid: "1",
    tekst:
      "Voor het binnentreden in een woning zonder toestemming van de bewoner is een schriftelijke machtiging vereist, tenzij en voor zover bij wet aan rechters, rechterlijke colleges, leden van het openbaar ministerie, burgemeesters, gerechtsdeurwaarders en belastingdeurwaarders de bevoegdheid is toegekend tot het binnentreden in een woning zonder toestemming van de bewoner. De machtiging wordt zo mogelijk getoond.",
    volledig: true,
    peildatum: "2010-07-01",
    url: wettenUrl(AWBI, "2"),
  },
  {
    id: "awbi-2-3",
    wet: "Algemene wet op het binnentreden",
    bwb: AWBI,
    artikel: "2",
    lid: "3",
    tekst:
      "Een schriftelijke machtiging als bedoeld in het eerste lid is niet vereist, indien ter voorkoming of bestrijding van ernstig en onmiddellijk gevaar voor de veiligheid van personen of goederen terstond in de woning moet worden binnengetreden.",
    volledig: true,
    peildatum: "2010-07-01",
    url: wettenUrl(AWBI, "2"),
  },
  {
    id: "awbi-hovj",
    wet: "Algemene wet op het binnentreden",
    bwb: AWBI,
    artikel: "3",
    lid: "1",
    tekst:
      "Bevoegd tot het geven van een machtiging tot binnentreden zijn: a. de advocaat-generaal bij het ressortsparket; b. de officier van justitie; c. de hulpofficier van justitie.",
    volledig: true,
    peildatum: "2010-07-01",
    url: wettenUrl(AWBI, "3"),
  },
  // ---------- Opiumwet ----------
  {
    id: "ow-2",
    wet: "Opiumwet",
    bwb: OW,
    artikel: "2",
    tekst:
      "Het is verboden een middel als bedoeld in de bij deze wet behorende lijst I dan wel aangewezen krachtens artikel 3a, vijfde lid: A. binnen of buiten het grondgebied van Nederland te brengen; B. te telen, te bereiden, te bewerken, te verwerken, te verkopen, af te leveren, te verstrekken of te vervoeren; C. aanwezig te hebben; D. te vervaardigen.",
    volledig: true,
    peildatum: "2026-09-17",
    url: wettenUrl(OW, "2"),
  },
  {
    id: "ow-3",
    wet: "Opiumwet",
    bwb: OW,
    artikel: "3",
    tekst:
      "Het is verboden een middel als bedoeld in de bij deze wet behorende lijst II dan wel aangewezen krachtens artikel 3a, vijfde lid: A. binnen of buiten het grondgebied van Nederland te brengen; B. te telen, te bereiden, te bewerken, te verwerken, te verkopen, af te leveren, te verstrekken of te vervoeren; C. aanwezig te hebben; D. te vervaardigen.",
    volledig: true,
    peildatum: "2026-09-17",
    url: wettenUrl(OW, "3"),
  },
  // ---------- Gemeentewet ----------
  {
    id: "gw-172-1",
    wet: "Gemeentewet",
    bwb: GW,
    artikel: "172",
    lid: "1",
    tekst: "De burgemeester is belast met de handhaving van de openbare orde.",
    volledig: true,
    peildatum: "2026-06-04",
    url: wettenUrl(GW, "172"),
  },
  {
    id: "gw-172-3",
    wet: "Gemeentewet",
    bwb: GW,
    artikel: "172",
    lid: "3",
    tekst:
      "De burgemeester is bevoegd bij verstoring van de openbare orde of bij ernstige vrees voor het ontstaan daarvan, de bevelen te geven die noodzakelijk te achten zijn voor de handhaving van de openbare orde.",
    volledig: true,
    peildatum: "2026-06-04",
    url: wettenUrl(GW, "172"),
  },
  {
    id: "gw-175-1",
    wet: "Gemeentewet",
    bwb: GW,
    artikel: "175",
    lid: "1",
    tekst:
      "In geval van oproerige beweging, van andere ernstige wanordelijkheden of van rampen, dan wel van ernstige vrees voor het ontstaan daarvan, is de burgemeester bevoegd alle bevelen te geven die hij ter handhaving van de openbare orde of ter […]",
    volledig: false,
    peildatum: "2026-06-04",
    url: wettenUrl(GW, "175"),
  },
  {
    id: "gw-175-2",
    wet: "Gemeentewet",
    bwb: GW,
    artikel: "175",
    lid: "2",
    tekst:
      "De burgemeester laat tot maatregelen van geweld niet overgaan dan na het doen van de nodige waarschuwing.",
    volledig: true,
    peildatum: "2026-10-01",
    url: wettenUrl(GW, "175"),
  },
  {
    id: "gw-176-1",
    wet: "Gemeentewet",
    bwb: GW,
    artikel: "176",
    lid: "1",
    tekst:
      "Wanneer een omstandigheid als bedoeld in artikel 175, eerste lid, zich voordoet, kan de burgemeester algemeen verbindende voorschriften geven die ter handhaving van de openbare orde of ter beperking van gevaar nodig zijn. […]",
    volledig: false,
    peildatum: "2026-10-01",
    url: wettenUrl(GW, "176"),
  },
  // ---------- Sv art. 56 ----------
  {
    id: "sv-56-1",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "56",
    lid: "1",
    tekst:
      "De officier van justitie of de hulpofficier voor wie de verdachte wordt geleid of die zelf de verdachte heeft aangehouden, kan, bij het bestaan van ernstige bezwaren tegen deze, in het belang van het onderzoek bepalen dat deze aan zijn lichaam of kleding zal worden onderzocht.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(SV, "56"),
  },
  {
    id: "sv-56-4",
    wet: "Wetboek van Strafvordering",
    bwb: SV,
    artikel: "56",
    lid: "4",
    tekst:
      "De overige opsporingsambtenaren zijn bevoegd den aangehoudene tegen wien ernstige bezwaren bestaan, aan zijne kleeding te onderzoeken.",
    volledig: true,
    peildatum: "2013-01-01",
    url: wettenUrl(SV, "56"),
  },
  // ---------- Wet wapens en munitie ----------
  {
    id: "ww-13-1",
    wet: "Wet wapens en munitie",
    bwb: WWM,
    artikel: "13",
    lid: "1",
    tekst:
      "Het is verboden een wapen van categorie I te vervaardigen, te transformeren, voor derden te herstellen, over te dragen, voorhanden te hebben, te dragen, te vervoeren, te doen binnenkomen of te doen uitgaan.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(WWM, "13"),
  },
  {
    id: "ww-26-1",
    wet: "Wet wapens en munitie",
    bwb: WWM,
    artikel: "26",
    lid: "1",
    tekst: "Het is verboden een wapen of munitie van de categorieën II en III voorhanden te hebben.",
    volledig: true,
    peildatum: "2026-07-01",
    url: wettenUrl(WWM, "26"),
  },
  // ---------- Wegenverkeerswet 1994 ----------
  {
    id: "wvw-163-1",
    wet: "Wegenverkeerswet 1994",
    bwb: WVW,
    artikel: "163",
    lid: "1",
    tekst:
      "Bij verdenking dat de bestuurder van een voertuig heeft gehandeld in strijd met artikel 8, kan de opsporingsambtenaar hem bevelen zijn medewerking te verlenen aan een onderzoek als bedoeld in artikel 8, tweede lid, onderdeel a, en artikel 8 […]",
    volledig: false,
    peildatum: "2026-09-01",
    url: wettenUrl(WVW, "163"),
  },
  {
    id: "wvw-163-4",
    wet: "Wegenverkeerswet 1994",
    bwb: WVW,
    artikel: "163",
    lid: "4",
    tekst:
      "In het geval, bedoeld in het derde lid, of indien de medewerking van de verdachte niet heeft geleid tot een voltooid ademonderzoek, […] kan de opsporingsambtenaar de verdachte vragen of hij zijn toestemming geeft tot het verrichten van een onderzoek als bedoeld in artikel 8, tweede lid, onderdeel b, of artikel 8, derde lid, onderdeel b.",
    volledig: false,
    peildatum: "2026-09-01",
    url: wettenUrl(WVW, "163"),
  },
  {
    id: "wvw-163-5",
    wet: "Wegenverkeerswet 1994",
    bwb: WVW,
    artikel: "163",
    lid: "5",
    tekst:
      "Indien de bestuurder zijn op grond van het vierde lid gevraagde toestemming niet verleent, kan de officier van justitie, een hulpofficier van justitie of een van de daartoe bij regeling van Onze Minister […] aangewezen […]",
    volledig: false,
    peildatum: "2026-09-01",
    url: wettenUrl(WVW, "163"),
  },
  // ---------- Alcoholwet ----------
  {
    id: "alcw-45-1",
    wet: "Alcoholwet",
    bwb: ALCW,
    artikel: "45",
    lid: "1",
    tekst:
      "Het is personen die de leeftijd van 18 jaar nog niet hebben bereikt, verboden op voor publiek toegankelijke plaatsen alcoholhoudende drank aanwezig te hebben […] anders dan om niet alcoholhoudende drank voor gebruik elders dan ter plaatse wordt verstrekt.",
    volledig: false,
    peildatum: "2025-02-12",
    url: wettenUrl(ALCW, "45"),
  },
  {
    id: "alcw-45-3",
    wet: "Alcoholwet",
    bwb: ALCW,
    artikel: "45",
    lid: "3",
    tekst: "Overtreding van het eerste lid wordt gestraft met een geldboete van de eerste categorie, bedoeld in artikel 23, vierde lid, van het Wetboek van Strafrecht.",
    volledig: true,
    peildatum: "2025-02-12",
    url: wettenUrl(ALCW, "45"),
  },
  // ---------- Wet op de identificatieplicht / Politiewet 2012 ----------
  {
    id: "wid-2",
    wet: "Wet op de identificatieplicht",
    bwb: WID,
    artikel: "2",
    tekst:
      "Een ieder die de leeftijd van veertien jaar heeft bereikt, is verplicht op de eerste vordering van een ambtenaar als bedoeld in artikel 8 van de Politiewet 2012 of artikel 6a van de Wet op de bijzondere opsporingsdiensten, een identiteitsbewijs […]",
    volledig: false,
    peildatum: "2026-10-01",
    url: wettenUrl(WID, "2"),
  },
  {
    id: "pw-8-1",
    wet: "Politiewet 2012",
    bwb: PW,
    artikel: "8",
    lid: "1",
    tekst:
      "Een ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak, is bevoegd tot het vorderen van inzage van een identiteitsbewijs als bedoeld in artikel 1 van de Wet op de identificatieplicht van personen, voor zover dat redelijkerwijs noodzakelijk is voor de uitvoering van de politietaak.",
    volledig: true,
    peildatum: "2026-06-12",
    url: wettenUrl(PW, "8"),
  },
];

export const UITSPRAKEN: BronUitspraak[] = [
  {
    ecli: "ECLI:NL:HR:2023:1264",
    instantie: "Hoge Raad",
    datum: "2023-09-19",
    samenvatting:
      "Het hof achtte de doorzoeking van een voertuig onrechtmatig (vormverzuim, art. 359a Sv) en sloot het bewijs uit. De Hoge Raad vond die motivering onvoldoende begrijpelijk, herhaalde de overwegingen over de gevallen waarin bewijsuitsluiting aan de orde kan zijn en vernietigde het arrest met terugwijzing.",
    url: "https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:HR:2023:1264",
  },
  {
    ecli: "ECLI:NL:HR:2015:4",
    instantie: "Hoge Raad",
    datum: "2015-01-06",
    samenvatting:
      "Zaak over een doorzoeking van de woning van een verdachte zonder voorafgaande machtiging van de rechter-commissaris en zonder toestemming van de verdachte. Onderwerp: vormverzuim (art. 359a Sv) en de vraag of dat tot bewijsuitsluiting moet leiden; de Hoge Raad liet het oordeel van het hof in stand.",
    url: "https://uitspraken.rechtspraak.nl/details?id=ECLI:NL:HR:2015:4",
  },
];

export const getBron = (id: string) => BRONNEN.find((b) => b.id === id);
export const getUitspraak = (ecli: string) => UITSPRAKEN.find((u) => u.ecli === ecli);
