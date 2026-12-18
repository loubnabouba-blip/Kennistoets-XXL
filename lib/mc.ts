import type { AspectKey, MCVraag, Vraagvorm } from "./types";

/**
 * Meerkeuzevragen per casus en aspect. Elk antwoord (juist én fout) is gebaseerd op de
 * gecontroleerde bronpassages in lib/sources.ts. Verwijs via bronIds naar de bewijstekst.
 */
const q = (vraag: string, juist: string, fout: string[], uitleg: string, bronIds: string[]): MCVraag => ({
  vraag,
  opties: [{ id: "j", tekst: juist }, ...fout.map((t, i) => ({ id: `f${i + 1}`, tekst: t }))],
  juist: "j",
  uitleg,
  bronIds,
});

export const MC: Record<string, Partial<Record<AspectKey, MCVraag>>> = {
  "c1-opiumwet-voertuig": {
    grondslag: q(
      "Op welke bepaling berust de bevoegdheid om de auto ter inbeslagneming te doorzoeken?",
      "Art. 96b lid 1 Sv",
      ["Art. 97 Sv", "Art. 56 Sv", "Art. 2 Opiumwet"],
      "Art. 96b lid 1 Sv geeft de opsporingsambtenaar de bevoegdheid een vervoermiddel te doorzoeken. Art. 97 gaat over plaatsen zoals een woning, art. 56 over het onderzoek aan kleding of lichaam en art. 2 Opiumwet bevat het verbod, geen bevoegdheid.",
      ["sv-96b-1"]
    ),
    verdenking: q(
      "Welke situatie is vereist voor deze doorzoeking?",
      "Ontdekking op heterdaad van een strafbaar feit, of verdenking van een misdrijf als bedoeld in art. 67 lid 1 Sv",
      ["Toestemming van de bestuurder", "Een machtiging van de rechter-commissaris", "Een bevel van de burgemeester"],
      "Art. 96b lid 1 Sv noemt ontdekking op heterdaad of verdenking van een misdrijf als bedoeld in art. 67 lid 1. Een machtiging of toestemming wordt niet genoemd.",
      ["sv-96b-1"]
    ),
    bevoegd: q(
      "Wie is bevoegd om het voertuig te doorzoeken?",
      "De opsporingsambtenaar",
      ["Alleen de officier van justitie", "Alleen de hulpofficier van justitie", "De rechter-commissaris"],
      "Art. 96b lid 1 Sv kent de bevoegdheid rechtstreeks toe aan de opsporingsambtenaar.",
      ["sv-96b-1"]
    ),
    vorm: q(
      "Wat geldt voor het woongedeelte van een vervoermiddel?",
      "Zonder toestemming van de bewoner mag het woongedeelte niet op grond van art. 96b worden doorzocht",
      [
        "Het woongedeelte mag onder dezelfde voorwaarden zonder toestemming worden doorzocht",
        "Een vervoermiddel mag nooit zonder toestemming van de bestuurder worden doorzocht",
      ],
      "Art. 96b lid 1 sluit het woongedeelte zonder toestemming van de bewoner uit. Hier is geen woongedeelte, dus dat beperkt de doorzoeking niet.",
      ["sv-96b-1"]
    ),
    proportionaliteit: q(
      "Wat kan het gevolg zijn als een doorzoeking zonder de wettelijke voorwaarden is verricht?",
      "Bewijsuitsluiting is mogelijk (art. 359a Sv), maar alleen in bepaalde gevallen en na weging van de factoren van lid 2",
      ["Het bewijs wordt altijd automatisch uitgesloten", "Er kan nooit een gevolg aan verbonden worden"],
      "Art. 359a Sv: bewijsuitsluiting is een mogelijk rechtsgevolg van een vormverzuim. De Hoge Raad overwoog in 2023 dat het alleen in bepaalde gevallen aan de orde kan zijn; of daartoe grond bestaat, volgt uit de factoren van art. 359a lid 2 Sv.",
      []
    ),
  },
  "c2-gemeentewet-noodbevel": {
    grondslag: q(
      "Op welke bepaling berust het noodbevel?",
      "Art. 175 lid 1 Gemeentewet",
      ["Art. 176 lid 1 Gemeentewet", "Art. 172 lid 1 Gemeentewet", "Art. 53 Sv"],
      "Het noodbevel staat in art. 175. Art. 176 regelt de noodverordening (algemeen verbindende voorschriften). Art. 172 lid 1 maakt de burgemeester verantwoordelijk voor de handhaving van de openbare orde.",
      ["gw-175-1", "gw-176-1", "gw-172-1"]
    ),
    verdenking: q(
      "Welk criterium geldt voor het noodbevel?",
      "Oproerige beweging, andere ernstige wanordelijkheden of rampen, dan wel ernstige vrees voor het ontstaan daarvan",
      ["Redelijk vermoeden van schuld (art. 27 Sv)", "Ontdekking op heterdaad van een strafbaar feit"],
      "Het criterium van art. 175 lid 1 is een omstandigheid, geen verdenking van een strafbaar feit.",
      ["gw-175-1"]
    ),
    bevoegd: q(
      "Wie is bevoegd het noodbevel te geven?",
      "De burgemeester",
      ["De korpschef", "De officier van justitie", "De hulpofficier van justitie"],
      "Art. 175 kent de bevoegdheid toe aan de burgemeester. De politie voert het bevel uit.",
      ["gw-175-1"]
    ),
    vorm: q(
      "Wat moet gebeuren voordat tot maatregelen van geweld wordt overgegaan?",
      "De nodige waarschuwing",
      ["Een schriftelijke machtiging van de rechter", "Toestemming van de gemeenteraad"],
      "Art. 175 lid 2: de burgemeester laat tot maatregelen van geweld niet overgaan dan na het doen van de nodige waarschuwing.",
      ["gw-175-2"]
    ),
    proportionaliteit: q(
      "Waaraan zijn algemeen verbindende voorschriften op grond van art. 176 gebonden?",
      "Ze moeten ter handhaving van de openbare orde of ter beperking van gevaar nodig zijn",
      ["Ze mogen alles bevatten wat de burgemeester wenselijk vindt", "Ze gelden alleen als de politie erom vraagt"],
      "Art. 176 lid 1 bindt de voorschriften aan wat nodig is voor de handhaving van de openbare orde of de beperking van gevaar.",
      ["gw-176-1"]
    ),
  },
  "c3-hovj-woning-doorzoeking": {
    grondslag: q(
      "Op welk artikel berust de doorzoeking van een woning zonder toestemming ter inbeslagneming bij heterdaad?",
      "Art. 97 Sv",
      ["Art. 96b Sv", "Art. 56 Sv", "Art. 53 Sv"],
      "Art. 97 Sv regelt de doorzoeking van een woning. Art. 96b gaat over vervoermiddelen, art. 56 over lichaam en kleding en art. 53 over het overbrengen van een aangehouden verdachte.",
      ["sv-97-1"]
    ),
    verdenking: q(
      "Welke voorwaarden gelden volgens art. 97 lid 1 Sv?",
      "Heterdaad of verdenking van een misdrijf uit art. 67 lid 1, dringende noodzakelijkheid, en het optreden van de rechter-commissaris kan niet worden afgewacht",
      [
        "Alleen een vermoeden dat er ergens in de woning een strafbaar feit is gepleegd",
        "Dat de bewoner toestemming geeft",
        "Alleen dat de verdachte in de woning woont",
      ],
      "Art. 97 lid 1 vereist dringende noodzakelijkheid en dat de rechter-commissaris niet kan worden afgewacht.",
      ["sv-97-1"]
    ),
    bevoegd: q(
      "Wie mag doorzoeken als ook het optreden van de officier van justitie niet kan worden afgewacht?",
      "De hulpofficier van justitie",
      ["Iedere agent", "De burgemeester", "Niemand: er moet gewacht worden op de rechter-commissaris"],
      "Art. 97 lid 3 Sv: kan ook het optreden van de officier van justitie niet worden afgewacht, dan komt de bevoegdheid toe aan de hulpofficier. Ook de hulpofficier heeft wel een machtiging van de rechter-commissaris nodig (lid 2 en 3).",
      ["sv-97-2", "sv-97-3"]
    ),
    vorm: q(
      "Wat is vereist voordat de hulpofficier een woning zonder toestemming van de bewoner ter inbeslagneming mag doorzoeken (art. 97 Sv)?",
      "Een machtiging van de rechter-commissaris (met redenen omkleed)",
      ["Alleen een mondelinge toestemming van een collega", "Bij heterdaad geen enkele machtiging", "Een bevel van de burgemeester"],
      "Art. 97 lid 2 Sv vereist een met redenen omklede machtiging van de rechter-commissaris; lid 3 verklaart dit van overeenkomstige toepassing op de hulpofficier. Met die machtiging is volgens lid 4 geen Awbi-machtiging meer nodig voor het binnentreden.",
      ["sv-97-2", "sv-97-3", "sv-97-4"]
    ),
    proportionaliteit: q(
      "Waarom is hier aan de dringende noodzakelijkheid en subsidiariteit voldaan?",
      "Er is concreet gevaar dat de voorraad wordt weggemaakt, de OvJ is niet bereikbaar, de RC kan niet zelf tijdig optreden en toestemming is geweigerd",
      ["Omdat het nacht is", "Omdat de verdachte een bekende van de politie is", "Alleen omdat het om een grote partij gaat"],
      "De kern is dat er geen lichter middel is: gevaar voor wegmaking, OvJ niet bereikbaar, de RC kan niet zelf tijdig optreden en toestemming is geweigerd. De machtiging van de RC blijft wel vereist.",
      ["sv-97-1"]
    ),
  },
  "c4-wwm-pistool": {
    grondslag: q(
      "Welk artikel verbiedt het voorhanden hebben van een wapen van categorie III?",
      "Art. 26 lid 1 WWM",
      ["Art. 13 lid 1 WWM", "Art. 2 Opiumwet", "Art. 96b Sv"],
      "Art. 26 lid 1 WWM verbiedt het voorhanden hebben van een wapen of munitie van categorie II en III. Art. 13 lid 1 geldt voor categorie I.",
      ["ww-26-1", "ww-13-1"]
    ),
    verdenking: q(
      "Op welke grond mogen de agenten Bakir aanhouden?",
      "Ontdekking op heterdaad van een strafbaar feit",
      ["Alleen met een bevel van de hulpofficier", "Alleen na een veroordeling", "Alleen met toestemming van Bakir"],
      "De agenten namen het strafbare feit zelf waar terwijl het begaan werd. Dat is ontdekking op heterdaad (art. 128 lid 1 Sv); dan is een ieder bevoegd aan te houden (art. 53 lid 1 Sv).",
      ["sv-128-1", "sv-53-1"]
    ),
    bevoegd: q(
      "Wie mag de kleding van een aangehouden verdachte tegen wie ernstige bezwaren bestaan onderzoeken (art. 56 lid 4 Sv)?",
      "De overige opsporingsambtenaren, dus ook de agent zelf",
      ["Alleen de officier van justitie", "Alleen de rechter-commissaris", "Alleen na een bevel van de burgemeester"],
      "Art. 56 lid 4 Sv: de overige opsporingsambtenaren zijn bevoegd de aangehouden verdachte tegen wie ernstige bezwaren bestaan aan zijn kleding te onderzoeken. Lid 1 geeft daarnaast de OvJ en de HOvJ de bevoegdheid te bepalen dat de verdachte aan zijn lichaam of kleding wordt onderzocht.",
      ["sv-56-4", "sv-56-1"]
    ),
    vorm: q(
      "Wat moet de aanhouder daarna doen (art. 53 lid 2 Sv)?",
      "De verdachte ten spoedigste overbrengen naar de plaats voor verhoor, ter voorgeleiding aan de hulpofficier of de officier van justitie",
      [
        "De verdachte meteen laten gaan als het wapen is afgenomen",
        "De verdachte rechtstreeks voorgeleiden aan de rechter-commissaris",
        "Wachten tot de volgende ochtend",
      ],
      "Art. 53 lid 2: ten spoedigste overbrengen voor voorgeleiding aan de HOvJ of de OvJ.",
      ["sv-53-2"]
    ),
    proportionaliteit: q(
      "Welke voorwaarde geldt voor het onderzoek aan de kleding van een aangehouden verdachte (art. 56 Sv)?",
      "Er moeten ernstige bezwaren tegen de verdachte bestaan",
      ["Elke verdachte kan altijd worden onderzocht", "Alleen met toestemming van de verdachte", "Alleen als de verdachte gewelddadig is"],
      "Art. 56 lid 4 vereist ernstige bezwaren tegen de aangehouden verdachte. Lid 1 noemt dat ook en voegt voor een bepaling van de OvJ of HOvJ het belang van het onderzoek toe.",
      ["sv-56-4", "sv-56-1"]
    ),
  },
  "c5-wvw-alcohol": {
    grondslag: q(
      "Welke bepaling geeft de opsporingsambtenaar het bevel om mee te werken aan een ademonderzoek?",
      "Art. 163 lid 1 WVW 1994",
      ["Art. 8 WVW 1994", "Art. 163 lid 5 WVW 1994", "Art. 56 Sv"],
      "Art. 163 lid 1 geeft het bevel. Art. 8 bevat het verbod. Lid 5 betreft het bevel tot bloedonderzoek na weigering.",
      ["wvw-163-1", "wvw-163-5"]
    ),
    verdenking: q(
      "Wat is vereist voor het bevel tot medewerking aan het ademonderzoek?",
      "Verdenking dat de bestuurder in strijd met art. 8 heeft gehandeld",
      ["Dat de bestuurder een ongeval heeft veroorzaakt", "Dat de bestuurder op heterdaad is betrapt op een misdrijf", "Een veroordeling"],
      "Art. 163 lid 1 begint met: bij verdenking dat de bestuurder heeft gehandeld in strijd met art. 8.",
      ["wvw-163-1"]
    ),
    bevoegd: q(
      "Wie kan het bevel tot bloedonderzoek geven als de bestuurder zijn toestemming weigert?",
      "De officier van justitie, een hulpofficier van justitie of een daartoe aangewezen ambtenaar",
      ["Iedere agent", "De burgemeester", "De bestuurder zelf"],
      "Art. 163 lid 5 noemt de officier van justitie, een hulpofficier van justitie of een daartoe aangewezen ambtenaar.",
      ["wvw-163-5"]
    ),
    vorm: q(
      "Wat is de juiste volgorde?",
      "Eerst ademonderzoek; is dat niet voltooid, dan om toestemming voor bloedonderzoek vragen; bij weigering volgt het bevel",
      [
        "Direct een bloedonderzoek afdwingen zonder toestemming te vragen",
        "Eerst het bevel tot bloedonderzoek, daarna het ademonderzoek",
        "Alleen bloedonderzoek, nooit ademonderzoek",
      ],
      "Art. 163 lid 1, 4 en 5: eerst ademonderzoek, dan toestemming vragen (lid 4), pas bij weigering het bevel (lid 5).",
      ["wvw-163-1", "wvw-163-4", "wvw-163-5"]
    ),
    proportionaliteit: q(
      "Welk uitgangspunt zit in de opbouw van art. 163?",
      "Eerst het minst ingrijpende middel; ingrijpender middelen pas als dat niet lukt",
      ["Altijd direct het zwaarste middel", "De verdachte kiest welk onderzoek plaatsvindt", "De agent kiest vrij welk middel hij gebruikt"],
      "De volgorde adem, dan toestemming voor bloed, dan bevel laat de subsidiariteit zien.",
      ["wvw-163-1", "wvw-163-4"]
    ),
  },
  "c6-wid-identiteitscontrole": {
    grondslag: q(
      "Welke wet verplicht tot het tonen van een identiteitsbewijs op eerste vordering?",
      "Art. 2 Wet op de identificatieplicht",
      ["Art. 8 Politiewet 2012 legt de toonplicht op", "Art. 96b Sv", "Art. 26 WWM"],
      "Art. 2 Wid legt de plicht op. Art. 8 Politiewet 2012 geeft de politieambtenaar de bevoegdheid om inzage te vorderen.",
      ["wid-2", "pw-8-1"]
    ),
    verdenking: q(
      "Is voor het vorderen van inzage van een identiteitsbewijs een verdenking van een strafbaar feit nodig?",
      "Nee, de vordering moet redelijkerwijs noodzakelijk zijn voor de uitoefening van de politietaak",
      ["Ja, altijd", "Ja, alleen bij heterdaad", "Nee, de agent mag dit volledig vrij doen"],
      "Art. 8 lid 1 Pw 2012 koppelt de vordering aan wat nodig is voor de politietaak.",
      ["pw-8-1"]
    ),
    bevoegd: q(
      "Wie is bevoegd inzage van een identiteitsbewijs te vorderen?",
      "Een ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak",
      ["Alleen de hulpofficier van justitie", "Alleen de burgemeester", "Iedere burger"],
      "Art. 8 lid 1 Pw 2012 noemt de ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak.",
      ["pw-8-1"]
    ),
    vorm: q(
      "Wie moet op de eerste vordering een identiteitsbewijs tonen?",
      "Een ieder van veertien jaar en ouder (Yusuf wel, Lotte van 13 niet)",
      ["Een ieder van twaalf jaar en ouder", "Alleen volwassenen van achttien jaar en ouder", "Alleen verdachten"],
      "Art. 2 Wid: een ieder die de leeftijd van veertien jaar heeft bereikt, op de eerste vordering.",
      ["wid-2"]
    ),
    proportionaliteit: q(
      "Waaraan is de vordering gebonden?",
      "Ze moet redelijkerwijs noodzakelijk zijn voor de uitoefening van de politietaak",
      ["Ze mag willekeurig worden gedaan", "Ze mag alleen bij verdenking van een misdrijf", "Ze is nooit toegestaan"],
      "Art. 8 lid 1 Pw 2012 beperkt de vordering tot wat voor de taak nodig is.",
      ["pw-8-1"]
    ),
  },
  "c7-alcoholwet-park": {
    grondslag: q(
      "Welke bepaling verbiedt een 16-jarige om in het park alcoholhoudende drank aanwezig te hebben?",
      "Art. 45 lid 1 Alcoholwet",
      ["Art. 20 lid 1 Alcoholwet (verstrekken door een verkoper)", "Art. 2 Opiumwet", "Art. 172 Gemeentewet"],
      "Art. 45 lid 1 Alcoholwet verbiedt personen onder de 18 jaar alcoholhoudende drank aanwezig te hebben in voor publiek toegankelijke plaatsen. Art. 20 is het verbod voor wie alcohol verstrekt.",
      ["alcw-45-1"]
    ),
    verdenking: q(
      "Waarop berust hier de verdenking van Daan?",
      "Op een redelijk vermoeden van schuld aan een overtreding (art. 27 Sv), hier door eigen waarneming van de agenten",
      ["Op een melding van de meldkamer, zonder eigen waarneming", "Op ernstige bezwaren, zoals vereist voor voorlopige hechtenis", "Op het feit dat hij minderjarig is, ook zonder alcohol"],
      "Art. 27 lid 1 Sv: een redelijk vermoeden van schuld uit feiten of omstandigheden. De agenten zien het blikje zelf.",
      ["sv-27-1"]
    ),
    bevoegd: q(
      "Wie is bevoegd inzage van het identiteitsbewijs van Daan te vorderen?",
      "Iedere ambtenaar van politie aangesteld voor de uitvoering van de politietaak, dus ook de agent zelf",
      ["Alleen een hulpofficier van justitie", "Alleen de officier van justitie", "Alleen de burgemeester"],
      "Art. 8 lid 1 Pw 2012: de ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak.",
      ["pw-8-1"]
    ),
    vorm: q(
      "Moet Daan (16) op de eerste vordering een identiteitsbewijs tonen?",
      "Ja, de toonplicht geldt vanaf veertien jaar (art. 2 Wid)",
      ["Nee, alleen volwassenen van achttien jaar en ouder", "Nee, tenzij hij is aangehouden", "Ja, maar pas na een bevel van de officier van justitie"],
      "Art. 2 Wid: een ieder die de leeftijd van veertien jaar heeft bereikt, op de eerste vordering.",
      ["wid-2"]
    ),
    proportionaliteit: q(
      "Wat past het best bij de ernst van dit feit en Daans medewerking?",
      "Hem aanspreken, zijn identiteit vaststellen en het feit vastleggen; aanhouding is niet nodig",
      ["Hem direct aanhouden en overbrengen naar het bureau", "Niets doen, want alcohol in een park is toegestaan", "Zijn woning doorzoeken naar meer alcohol"],
      "Kies het lichtste middel dat het doel bereikt (subsidiariteit en proportionaliteit). Aanhouding is een zwaardere inbreuk en hier niet nodig.",
      ["pw-8-1"]
    ),
  },
  "c8-heterdaad-winkel": {
    grondslag: q(
      "Op welke bepaling berust de bevoegdheid van beveiliger Sam om Mo aan te houden?",
      "Art. 53 lid 1 Sv: bij ontdekking op heterdaad van een strafbaar feit is een ieder bevoegd de verdachte aan te houden",
      ["Art. 310 Sr, want die bepaling geeft de beveiliger een aanhoudingsbevoegdheid", "Art. 27 lid 1 Sv, want die bepaling regelt wie mag aanhouden", "Alleen de huisregels van de winkel; een strafvorderlijke bevoegdheid heeft hij niet"],
      "Art. 53 lid 1 Sv geeft een ieder de bevoegdheid. Art. 310 Sr is het strafbare feit (diefstal) en art. 27 Sv omschrijft wie verdachte is.",
      ["sv-53-1"]
    ),
    verdenking: q(
      "Wanneer is er sprake van ontdekking op heterdaad?",
      "Wanneer het strafbare feit ontdekt wordt terwijl het begaan wordt of terstond nadat het begaan is (art. 128 lid 1 Sv)",
      ["Wanneer de verdachte binnen 24 uur na het feit wordt aangehouden", "Alleen als het feit op camerabeelden is terug te zien", "Zodra er een redelijk vermoeden van schuld bestaat, ook als niemand het feit heeft waargenomen"],
      "Art. 128 lid 1 Sv bepaalt het moment: terwijl het begaan wordt of terstond nadat het begaan is. Een redelijk vermoeden van schuld (art. 27 Sv) is een ander criterium.",
      ["sv-128-1"]
    ),
    bevoegd: q(
      "Mag Sam Mo aanhouden terwijl hij geen opsporingsambtenaar is?",
      "Ja, bij ontdekking op heterdaad van een strafbaar feit is een ieder daartoe bevoegd (art. 53 lid 1 Sv)",
      ["Nee, aanhouden mag alleen een opsporingsambtenaar", "Nee, alleen met machtiging van de officier van justitie", "Ja, maar alleen met schriftelijke toestemming van de winkeleigenaar"],
      "Art. 53 lid 1 Sv noemt een ieder; een machtiging of toestemming is daarvoor niet vereist.",
      ["sv-53-1"]
    ),
    vorm: q(
      "Wat moet Sam doen nadat hij Mo heeft aangehouden?",
      "Mo onverwijld aan een opsporingsambtenaar overleveren, onder afgifte van de bij hem aangetroffen voorwerpen (art. 53 lid 3 Sv)",
      ["Mo in de winkel vasthouden tot de eigenaar de schade heeft geregeld", "Zelf een proces-verbaal opmaken en Mo laten gaan", "Mo zelf naar het bureau brengen voor voorgeleiding aan de hulpofficier van justitie"],
      "Art. 53 lid 3 Sv: wie als ander dan een opsporingsambtenaar aanhoudt, levert de aangehoudene onverwijld over en geeft de aangetroffen voorwerpen af.",
      ["sv-53-3"]
    ),
    proportionaliteit: q(
      "Wat beoordeelt de hulpofficier van justitie of de officier van justitie bij de voorgeleiding van Mo?",
      "De noodzaak van verdere vrijheidsbeneming op grond van art. 56a Sv (art. 53 lid 4 Sv)",
      ["Alleen of de aanhouding door Sam formeel juist was; de noodzaak speelt dan geen rol meer", "De hoogte van de straf voor de diefstal", "Of de winkel schadevergoeding krijgt"],
      "Art. 53 lid 4 Sv: bij de voorgeleiding wordt de noodzaak van verdere vrijheidsbeneming beoordeeld op grond van art. 56a. Zo blijft vrijheidsbeneming beperkt tot wat nodig is.",
      ["sv-53-4"]
    ),
  },
  "c9-aanhouding-bevel": {
    grondslag: q(
      "Op welke bepaling kan agent Lisa de aanhouding van Tim baseren, nu het feit gisteren is gepleegd?",
      "Art. 54 Sv (aanhouding buiten het geval van ontdekking op heterdaad), hier lid 4",
      ["Art. 53 lid 1 Sv, want bij elk misdrijf is een ieder bevoegd aan te houden", "Art. 310 Sr, want die bepaling geeft de aanhoudingsbevoegdheid", "Art. 27 lid 1 Sv, want daar staat wie mag aanhouden"],
      "Gisteren is niet 'terstond' (art. 128 lid 1 Sv), dus art. 53 geldt niet. Buiten heterdaad regelt art. 54 de aanhouding; lid 4 geldt als de bevelen niet kunnen worden afgewacht.",
      ["sv-54-4", "sv-128-1"]
    ),
    verdenking: q(
      "Welk soort feit vereist art. 54 lid 1 Sv voor de aanhouding van een verdachte?",
      "Een misdrijf waarvoor voorlopige hechtenis is toegelaten",
      ["Elk strafbaar feit, ook een overtreding", "Alleen een misdrijf waarbij de verdachte op heterdaad is betrapt", "Alleen een misdrijf waarvoor de rechter-commissaris al een bevel heeft gegeven"],
      "Art. 54 lid 1 Sv: de verdachte van een misdrijf waarvoor voorlopige hechtenis is toegelaten. Diefstal (art. 310 Sr, ten hoogste vier jaren) valt onder art. 67 lid 1 onder a Sv.",
      ["sv-54-1", "sv-67-1"]
    ),
    bevoegd: q(
      "Wie is bevoegd Tim aan te houden als zowel het bevel van de officier van justitie als dat van de hulpofficier niet kan worden afgewacht?",
      "De opsporingsambtenaar zelf (art. 54 lid 4 Sv)",
      ["Alleen de hulpofficier van justitie, ook als die niet bereikbaar is", "Een ieder, op grond van art. 53 lid 1 Sv", "Alleen de rechter-commissaris"],
      "Art. 54 lid 3: eerst de hulpofficier als het bevel van de officier niet kan worden afgewacht; lid 4: daarna de opsporingsambtenaar zelf.",
      ["sv-54-3", "sv-54-4"]
    ),
    vorm: q(
      "Met welk doel houdt Lisa Tim aan volgens art. 54 lid 4 Sv?",
      "Om hem ten spoedigste voor te geleiden aan de hulpofficier van justitie of de officier van justitie",
      ["Om hem tot de volgende ochtend in een cel vast te houden", "Om zijn woning te doorzoeken", "Om hem direct aan de rechter-commissaris voor te geleiden"],
      "Art. 54 lid 4 Sv: aanhouden teneinde hem ten spoedigste voor te geleiden aan de hulpofficier van justitie of de officier van justitie.",
      ["sv-54-4"]
    ),
    proportionaliteit: q(
      "Buiten heterdaad (art. 54 Sv): wanneer mag de opsporingsambtenaar zonder bevel aanhouden?",
      "Alleen als het bevel van de officier van justitie of de hulpofficier niet kan worden afgewacht",
      ["Altijd, zodra een redelijk vermoeden bestaat", "Alleen als de verdachte heeft bekend", "Alleen overdag"],
      "Art. 54 lid 4 Sv: de bevoegdheid zonder bevel is beperkt tot gevallen waarin afwachten niet kan. Is een bevel wel te krijgen, dan gaat dat voor (subsidiariteit).",
      ["sv-54-4"]
    ),
  },
  "c10-achtervolging-ophouden": {
    grondslag: q(
      "Op welke bepaling berust de bevoegdheid van agent Bas om de tuin en de woning te betreden om Kai aan te houden?",
      "Art. 55 lid 2 Sv: iedere opsporingsambtenaar kan ter aanhouding van de verdachte elke plaats betreden",
      ["Art. 53 lid 1 Sv, want wie mag aanhouden mag ook overal binnengaan", "Art. 56 lid 4 Sv, want dat artikel regelt het betreden van plaatsen", "Art. 2 lid 3 Awbi, want bij heterdaad is nooit een machtiging nodig"],
      "Art. 55 lid 2 Sv geeft de bevoegdheid tot betreden ter aanhouding. Voor een woning zonder toestemming van de bewoner is daarnaast een schriftelijke machtiging nodig (art. 2 lid 1 Awbi).",
      ["sv-55-2", "awbi-2-1"]
    ),
    verdenking: q(
      "Welke mate van verdenking eist art. 56 lid 4 Sv voor het onderzoek aan de kleding van een aangehoudene?",
      "Ernstige bezwaren",
      ["Een redelijk vermoeden van schuld is voldoende", "Een bekentenis van de verdachte", "Geen verdenking; elke aangehoudene mag altijd aan de kleding worden onderzocht"],
      "Art. 56 lid 4 Sv: de aangehoudene tegen wie ernstige bezwaren bestaan. Dat is zwaarder dan een redelijk vermoeden van schuld (art. 27 Sv).",
      ["sv-56-4"]
    ),
    bevoegd: q(
      "Wie mag de woning van mevrouw De Vries zonder haar toestemming betreden om Kai aan te houden?",
      "Een opsporingsambtenaar, met een schriftelijke machtiging, bijvoorbeeld van de hulpofficier van justitie",
      ["Ieder die Kai op heterdaad heeft gezien, ook een burger zonder machtiging", "Alleen de rechter-commissaris", "Niemand; een woning mag ter aanhouding nooit zonder toestemming worden betreden"],
      "Art. 55 lid 1 Sv sluit voor 'ieder' de woning zonder toestemming uit; lid 2 geeft de opsporingsambtenaar de bevoegdheid. Art. 2 lid 1 Awbi vereist een schriftelijke machtiging; art. 3 lid 1 Awbi noemt onder meer de hulpofficier van justitie als bevoegd.",
      ["sv-55-1", "sv-55-2", "awbi-2-1", "awbi-hovj"]
    ),
    vorm: q(
      "Hoe lang mag Kai ten hoogste worden opgehouden voor onderzoek?",
      "Ten hoogste negen uur; de tijd tussen middernacht en negen uur 's morgens telt niet mee",
      ["Ten hoogste zes uur, ongeacht het feit", "Ten hoogste drie dagen", "Zo lang als nodig is voor het onderzoek, zonder maximum"],
      "Art. 56a lid 2 Sv: negen uur bij een misdrijf waarvoor voorlopige hechtenis is toegelaten (zoals diefstal), anders zes uur. De nacht tussen middernacht en negen uur telt niet mee.",
      ["sv-56a-2", "sv-67-1"]
    ),
    proportionaliteit: q(
      "Wanneer moet Kai worden vrijgelaten of in verzekering worden gesteld?",
      "Voor het einde van de periode van ophouden, of zoveel eerder als het onderzoek dat toelaat",
      ["Pas aan het einde van de volle negen uur", "Pas na toestemming van de rechter-commissaris", "Pas als hij heeft bekend"],
      "Art. 56a lid 3 Sv: de termijn is een maximum. Zodra het onderzoek het toelaat, volgt invrijheidstelling of inverzekeringstelling.",
      ["sv-56a-3"]
    ),
  },
  "c11-inverzekeringstelling": {
    grondslag: q(
      "Op welke bepaling berust de bevoegdheid van hulpofficier De Wit om Ilse in verzekering te stellen?",
      "Art. 57 lid 1 Sv",
      ["Art. 56a lid 1 Sv, want dat artikel regelt ook de inverzekeringstelling", "Art. 59a lid 1 Sv", "Art. 67 lid 1 Sv, want dat artikel geeft de hulpofficier die bevoegdheid"],
      "Art. 57 lid 1 Sv: de officier van justitie of de hulpofficier voor wie de verdachte wordt geleid kan, na verhoor, de inverzekeringstelling bevelen. Art. 56a gaat over ophouden, art. 59a over voorgeleiding aan de RC, art. 67 over de gevallen van voorlopige hechtenis.",
      ["sv-57-1"]
    ),
    verdenking: q(
      "Voor welk soort feit mag een bevel tot inverzekeringstelling worden gegeven?",
      "Alleen voor een strafbaar feit waarvoor voorlopige hechtenis is toegelaten (art. 58 lid 1 Sv)",
      ["Voor elk strafbaar feit, als de verdachte ontkent", "Alleen voor misdrijven met een strafmaximum van twaalf jaar of meer", "Alleen als de verdachte geen vaste woonplaats heeft"],
      "Art. 58 lid 1 Sv: alleen bij een strafbaar feit waarvoor voorlopige hechtenis is toegelaten. Diefstal valt daaronder via art. 67 lid 1 onder a Sv.",
      ["sv-58-1", "sv-67-1"]
    ),
    bevoegd: q(
      "Wie kan de inverzekeringstelling van Ilse verlengen?",
      "Alleen de officier van justitie, bij dringende noodzakelijkheid, eenmaal voor ten hoogste drie dagen",
      ["De hulpofficier van justitie, zo vaak als nodig", "De hulpofficier van justitie, eenmaal voor ten hoogste drie dagen", "De rechter-commissaris, zonder dat de verdachte wordt gehoord"],
      "Art. 58 lid 2 Sv: verlenging door de officier van justitie, eenmaal, ten hoogste drie dagen, bij dringende noodzakelijkheid. De hulpofficier kan de officier dat voorstellen (lid 3).",
      ["sv-58-2", "sv-58-3"]
    ),
    vorm: q(
      "Ilse is maandag om 14.00 uur aangehouden. Wanneer moet zij uiterlijk voor de rechter-commissaris worden geleid?",
      "Uiterlijk vrijdag om 08.00 uur (drie dagen en achttien uur na de aanhouding)",
      ["Uiterlijk donderdag om 14.00 uur (drie dagen na de aanhouding)", "Uiterlijk vrijdag om 05.00 uur (drie dagen en vijftien uur na de aanhouding)", "Uiterlijk maandag om 14.00 uur (zes dagen na de aanhouding)"],
      "Art. 59a lid 1 Sv: uiterlijk binnen drie dagen en achttien uur, te rekenen vanaf het tijdstip van de aanhouding.",
      ["sv-59a-1"]
    ),
    proportionaliteit: q(
      "Het verhoor van de getuigen en het bekijken van de beelden is woensdagochtend klaar. Wat moet er dan gebeuren?",
      "Ilse wordt in vrijheid gesteld als het belang van het onderzoek dat toelaat, ook al zijn de drie dagen nog niet om",
      ["Ilse blijft tot het einde van de drie dagen vastzitten, omdat het bevel zo lang geldt", "De inverzekeringstelling wordt automatisch verlengd", "Ilse moet eerst bekennen voordat ze vrij mag"],
      "Art. 57 lid 5 en art. 58 lid 3 Sv: zodra het belang van het onderzoek het toelaat, gelast de officier of de hulpofficier de invrijheidstelling. De drie dagen zijn een maximum.",
      ["sv-57-5", "sv-58-3"]
    ),
  },
};

/** Welke aspecten bij 'mix' als meerkeuze worden gesteld: de kennisvragen. De rest blijft open. */
const MIX_MC: AspectKey[] = ["grondslag", "verdenking", "bevoegd"];

export function modusVoor(vorm: Vraagvorm | undefined, casusId: string, key: AspectKey): "open" | "mc" {
  const heeftMc = !!MC[casusId]?.[key];
  if (!heeftMc) return "open";
  if (vorm === "meerkeuze") return "mc";
  if (vorm === "mix") return MIX_MC.includes(key) ? "mc" : "open";
  return "open";
}

/** Deterministische volgorde per vraag, zodat de opties niet bij elke render springen. */
export function schud<T extends { id: string }>(opties: T[], seed: string): T[] {
  const sleutel = (id: string) => {
    let h = 5381;
    for (const c of seed + id) h = ((h << 5) + h + c.charCodeAt(0)) | 0;
    return h;
  };
  return [...opties].sort((a, b) => sleutel(a.id) - sleutel(b.id));
}
