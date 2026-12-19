import type { Casus } from "./types";

/**
 * Prototype-casuïstiek. Fictieve feiten; alle juridische kernpunten verwijzen naar
 * gecontroleerde bronpassages in lib/sources.ts.
 * Patronen zijn regex-strings (case-insensitive). Een kernpunt telt zodra één patroon matcht.
 */
export const CASUS_POOL: Casus[] = [
  {
    id: "c1-opiumwet-voertuig",
    titel: "Zakje wit poeder bij een geparkeerde auto",
    niveau: ["agent", "gemengd"],
    wetten: ["opiumwet", "sv"],
    vraag:
      "Mogen de agenten de auto van Aydin doorzoeken? Werk de vijf aspecten uit.",
    situatie: [
      "Agenten Jansen en Bakker surveilleren om 23.40 uur op een bedrijventerrein. Zij zien een personenauto met draaiende motor staan. Een voorbijganger staat bij het open raam aan de bestuurderszijde en krijgt van bestuurder Aydin een klein zakje, waarna hij geld overhandigt.",
      "Als de agenten naderen, laat de voorbijganger het zakje vallen. Een drugssneltest op het opgeraapte poeder reageert positief op cocaïne. Aydin wordt aangehouden. De agenten willen daarna het interieur en de kofferbak van de auto doorzoeken. De auto heeft geen woongedeelte.",
    ],
    bijlage: {
      titel: "Aantekening agent Jansen (fictief)",
      inhoud:
        "23.41 uur: overhandiging zakje tegen geld waargenomen vanaf 15 meter. 23.42 uur: zakje gevallen, sneltest positief cocaïne. 23.44 uur: Aydin staande gehouden en aangehouden. Geen toestemming gevraagd voor doorzoeking.",
    },
    uitspraken: ["ECLI:NL:HR:2023:1264"],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "Het verhandelen van cocaïne (lijst I) is verboden op grond van art. 2 onder B Opiumwet. De doorzoeking van het voertuig berust op art. 96b lid 1 Sv; de aanhouding op heterdaad op art. 53 Sv.",
        kernpunten: [
          {
            id: "c1-g1",
            label: "Art. 2 Opiumwet (lijst I, afleveren/verkopen)",
            patronen: ["opiumwet", "\\bart(ikel|\\.)?\\s*2\\b.*(ow|opium)", "\\bow\\b"],
            toelichting:
              "Cocaïne staat op lijst I; art. 2 onder B verbiedt onder meer verkopen en afleveren. Controleer lijst I in de bron.",
            bronIds: ["ow-2"],
          },
          {
            id: "c1-g2",
            label: "Art. 96b Sv (doorzoeken vervoermiddel)",
            patronen: ["96\\s?b"],
            toelichting:
              "De bevoegdheid om een vervoermiddel te doorzoeken ter inbeslagneming staat in art. 96b lid 1 Sv.",
            bronIds: ["sv-96b-1"],
          },
          {
            id: "c1-g3",
            label: "Art. 53 lid 1 Sv (aanhouding bij heterdaad)",
            patronen: ["art(ikel|\\.)?\\s*53", "een ieder"],
            toelichting:
              "Art. 53 lid 1 Sv: bij ontdekking op heterdaad is een ieder bevoegd de verdachte aan te houden; daaronder valt ook de agent. Lid 2 regelt daarna het overbrengen voor voorgeleiding.",
            bronIds: ["sv-53-1", "sv-53-2"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Er is sprake van ontdekking op heterdaad van een strafbaar feit (afleveren van cocaïne tegen betaling, waargenomen en bevestigd door de sneltest). Daarmee is aan art. 96b lid 1 Sv voldaan; daarnaast bestaat een redelijk vermoeden van schuld (art. 27 Sv).",
        kernpunten: [
          {
            id: "c1-v1",
            label: "Heterdaad",
            patronen: ["heterdaad"],
            toelichting:
              "Art. 96b lid 1 Sv vereist ontdekking op heterdaad of verdenking van een misdrijf als bedoeld in art. 67 lid 1 Sv.",
            bronIds: ["sv-96b-1"],
          },
          {
            id: "c1-v2",
            label: "Redelijk vermoeden van schuld (art. 27 Sv)",
            patronen: ["redelijk vermoeden", "\\b27\\b", "verdacht"],
            toelichting:
              "Wie als verdachte wordt aangemerkt, volgt uit art. 27 Sv: een redelijk vermoeden van schuld, gebaseerd op feiten en omstandigheden.",
            bronIds: ["sv-27-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "De opsporingsambtenaar (de agent) is zelf bevoegd; art. 96b lid 1 Sv noemt de opsporingsambtenaar. Een machtiging van de officier van justitie is niet nodig.",
        kernpunten: [
          {
            id: "c1-b1",
            label: "Opsporingsambtenaar is zelf bevoegd",
            patronen: ["opsporingsambtenaar", "agent", "zelf"],
            toelichting:
              "Art. 96b lid 1 Sv kent de bevoegdheid rechtstreeks toe aan de opsporingsambtenaar.",
            bronIds: ["sv-96b-1"],
          },
          {
            id: "c1-b2",
            label: "Geen machtiging officier van justitie nodig",
            patronen: ["geen (schriftelijke )?machtiging", "zonder machtiging", "niet nodig", "niet vereist"],
            toelichting:
              "Voor het doorzoeken van een vervoermiddel (buiten het woongedeelte) noemt art. 96b lid 1 Sv geen machtigingsvereiste.",
            bronIds: ["sv-96b-1"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "De doorzoeking is toegestaan zonder toestemming van de bewoner, maar niet voor een woongedeelte van het vervoermiddel. Hier is geen woongedeelte, dus dat beperkt de doorzoeking niet. De doorzoeking geschiedt ter inbeslagneming; de agenten mogen zich toegang tot de auto verschaffen.",
        kernpunten: [
          {
            id: "c1-f1",
            label: "Woongedeelte uitgezonderd",
            patronen: ["woongedeelte", "geen woning", "geen woon", "woon"],
            toelichting:
              "Art. 96b lid 1 Sv sluit het woongedeelte van een vervoermiddel uit zonder toestemming van de bewoner.",
            bronIds: ["sv-96b-1"],
          },
          {
            id: "c1-f2",
            label: "Doel: inbeslagneming; toegang verschaffen",
            patronen: ["inbeslag", "toegang"],
            toelichting:
              "De doorzoeking dient ter inbeslagneming en omvat het zich toegang verschaffen tot het vervoermiddel.",
            bronIds: ["sv-96b-1"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "De doorzoeking moet gericht zijn op voor inbeslagneming vatbare voorwerpen en niet verder gaan dan nodig. Een doorzoeking zonder de wettelijke voorwaarden kan een vormverzuim opleveren met mogelijk bewijsuitsluiting (art. 359a Sv); die volgt niet automatisch, maar alleen in bepaalde gevallen na weging van de factoren van art. 359a lid 2 Sv.",
        kernpunten: [
          {
            id: "c1-p1",
            label: "Doorzoeking beperkt tot wat nodig is",
            patronen: ["proportion", "subsidiar", "evenredig", "noodzak", "niet verder"],
            toelichting:
              "De bevoegdheid is gekoppeld aan inbeslagneming; de uitoefening moet daarop gericht zijn.",
            bronIds: ["sv-96b-1"],
          },
          {
            id: "c1-p2",
            label: "Gevolg bij onrechtmatigheid: art. 359a Sv",
            patronen: ["359a", "bewijsuitsluiting", "vormverzuim"],
            toelichting:
              "In HR 19 september 2023 overwoog de Hoge Raad dat bewijsuitsluiting als rechtsgevolg van een vormverzuim (art. 359a Sv) alleen in bepaalde gevallen aan de orde kan zijn.",
            bronIds: [],
          },
        ],
      },
    ],
  },
  {
    id: "c2-gemeentewet-noodbevel",
    titel: "Ernstige wanordelijkheden na een voetbalwedstrijd",
    niveau: ["agent", "gemengd"],
    wetten: ["gemw"],
    vraag:
      "Op welke bevoegdheid kan de burgemeester zich beroepen en wat is de rol van de politie? Werk de vijf aspecten uit.",
    situatie: [
      "Na afloop van een voetbalderby ontstaan in het stadscentrum ernstige wanordelijkheden: supporters gooien met vuurwerk en fietsen, winkelruiten sneuvelen en er is een concreet risico dat de situatie escaleert. De driehoek (burgemeester, officier van justitie, politiechef) overlegt telefonisch.",
      "De burgemeester wil dat een groep van circa 300 supporters het plein verlaat en een tijdelijk voorschrift dat verblijf op het plein verbiedt. Hij vraagt de politie dit uit te voeren, zo nodig met geweldsmiddelen.",
    ],
    bijlage: {
      titel: "Concept-bevel burgemeester (fictief)",
      inhoud:
        "Bevel: groepen personen op het Stationsplein dienen het plein onmiddellijk te verlaten. Waarschuwing wordt via de omroepwagen gegeven. De politie voert het bevel uit onder het gezag van de burgemeester.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "De burgemeester is belast met de handhaving van de openbare orde (art. 172 lid 1 Gemeentewet) en kan bij verstoring bevelen geven (art. 172 lid 3). Bij ernstige wanordelijkheden geldt het noodbevel van art. 175 lid 1; voor algemeen verbindende voorschriften de noodverordening van art. 176 lid 1.",
        kernpunten: [
          {
            id: "c2-g1",
            label: "Art. 172 Gemeentewet (handhaving openbare orde)",
            patronen: ["\\b172\\b"],
            toelichting:
              "Art. 172 lid 1 maakt de burgemeester verantwoordelijk voor de handhaving van de openbare orde; lid 3 geeft hem de bevelsbevoegdheid.",
            bronIds: ["gw-172-1", "gw-172-3"],
          },
          {
            id: "c2-g2",
            label: "Art. 175 Gemeentewet (noodbevel)",
            patronen: ["\\b175\\b", "noodbevel"],
            toelichting:
              "Het noodbevel is een bevel bij oproerige beweging of andere ernstige wanordelijkheden.",
            bronIds: ["gw-175-1"],
          },
          {
            id: "c2-g3",
            label: "Art. 176 Gemeentewet (noodverordening) voor algemene voorschriften",
            patronen: ["\\b176\\b", "noodverordening"],
            toelichting:
              "Een algemeen verbindend voorschrift (zoals een verblijfsverbod voor het plein) vergt de noodverordening van art. 176.",
            bronIds: ["gw-176-1"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Het criterium is geen verdenking van een strafbaar feit, maar de omstandigheid: oproerige beweging, andere ernstige wanordelijkheden of rampen, dan wel ernstige vrees voor het ontstaan daarvan (art. 175 lid 1). Hier zijn ernstige wanordelijkheden aan de orde.",
        kernpunten: [
          {
            id: "c2-v1",
            label: "Ernstige wanordelijkheden / ernstige vrees",
            patronen: ["ernstige wanordelijk", "oproerige", "ernstige vrees", "wanordelijkhe"],
            toelichting:
              "Art. 175 lid 1 noemt als criterium oproerige beweging, andere ernstige wanordelijkheden of rampen, dan wel ernstige vrees voor het ontstaan daarvan.",
            bronIds: ["gw-175-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "De burgemeester is bevoegd. De politie voert het bevel uit onder zijn gezag; de agent beslist dus niet zelf over het noodbevel of de noodverordening.",
        kernpunten: [
          {
            id: "c2-b1",
            label: "Burgemeester is bevoegd",
            patronen: ["burgemeester"],
            toelichting:
              "Zowel art. 172 als art. 175 en 176 Gemeentewet kennen de bevoegdheid toe aan de burgemeester.",
            bronIds: ["gw-172-1", "gw-175-1"],
          },
          {
            id: "c2-b2",
            label: "Politie voert uit",
            patronen: ["politie (voert|handhaaft)", "uitvoer", "voert (het )?uit", "gezag"],
            toelichting:
              "De politie voert het bevel uit; de bevoegdheid om het te geven ligt bij de burgemeester.",
            bronIds: [],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "Voordat maatregelen van geweld worden genomen, moet de nodige waarschuwing zijn gegeven (art. 175 lid 2). Een algemeen verbindend voorschrift loopt via de noodverordening (art. 176).",
        kernpunten: [
          {
            id: "c2-f1",
            label: "Nodige waarschuwing vóór geweld",
            patronen: ["waarschuw"],
            toelichting:
              "Art. 175 lid 2: de burgemeester laat tot maatregelen van geweld niet overgaan dan na het doen van de nodige waarschuwing.",
            bronIds: ["gw-175-2"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "De bevelen moeten noodzakelijk zijn voor de handhaving van de openbare orde of beperking van gevaar (art. 172 lid 3; art. 175 lid 1; art. 176 lid 1). Geweld alleen als lichtere middelen, zoals een waarschuwing, niet volstaan.",
        kernpunten: [
          {
            id: "c2-p1",
            label: "Noodzakelijk voor handhaving openbare orde / beperking gevaar",
            patronen: ["noodzak", "nodig", "proportion", "subsidiar", "evenredig"],
            toelichting:
              "De wettekst bindt de bevelen aan wat nodig of noodzakelijk is voor de handhaving van de openbare orde of beperking van gevaar.",
            bronIds: ["gw-172-3", "gw-176-1"],
          },
        ],
      },
    ],
  },
  {
    id: "c3-hovj-woning-doorzoeking",
    titel: "HOvJ: doorzoeking woning bij niet bereikbare officier van justitie",
    niveau: ["hovj", "gemengd"],
    wetten: ["sv", "awbi", "opiumwet"],
    vraag:
      "Mag u als hulpofficier van justitie de woning van Kaya doorzoeken? Werk de vijf aspecten uit.",
    situatie: [
      "U bent hulpofficier van justitie (HOvJ). Om 04.10 uur meldt het drugsteam dat Kaya is aangehouden op heterdaad bij de overdracht van 2 kilo cocaïne in een auto. Kaya zegt dat de rest van de partij in zijn woning ligt. Er is concreet gevaar dat familieleden de voorraad wegmaken zodra zij horen van de aanhouding.",
      "De dienstdoende officier van justitie is na meerdere pogingen telefonisch niet bereikbaar. De piket-rechter-commissaris is telefonisch wel bereikbaar, maar kan niet zelf op tijd ter plaatse zijn om de doorzoeking te verrichten. Kaya weigert toestemming voor betreding van zijn woning.",
    ],
    bijlage: {
      titel: "Meldkamerlogboek (fictief)",
      inhoud:
        "04.12 OvJ-piket gebeld: geen gehoor. 04.17 tweede poging: geen gehoor. 04.21 derde poging via meldkamer: geen gehoor. 04.22 verdachte weigert toestemming voor betreden woning. 04.23 RC-piket telefonisch bereikt: kan niet zelf tijdig ter plaatse komen. Bewoners zijn volgens het drugsteam thuis en alert.",
    },
    uitspraken: ["ECLI:NL:HR:2015:4"],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "De bevoegdheid tot doorzoeking van een woning zonder toestemming ter inbeslagneming berust op art. 97 Sv (lid 1; voor de hulpofficier lid 3) en vereist een machtiging van de rechter-commissaris (lid 2). Een aparte machtiging op grond van art. 2 Awbi is dan niet nodig (art. 97 lid 4 Sv). Het feit zelf valt onder de Opiumwet (art. 2).",
        kernpunten: [
          {
            id: "c3-g1",
            label: "Art. 97 Sv (doorzoeking woning ter inbeslagneming)",
            patronen: ["\\b97\\b"],
            toelichting:
              "Art. 97 Sv regelt de doorzoeking van een woning zonder toestemming van de bewoner ter inbeslagneming.",
            bronIds: ["sv-97-1", "sv-97-2", "sv-97-3"],
          },
          {
            id: "c3-g2",
            label: "Awbi (machtiging binnentreden)",
            patronen: ["awbi", "algemene wet op het binnentreden", "binnentreden"],
            toelichting:
              "Voor het binnentreden in een woning zonder toestemming van de bewoner is op grond van art. 2 lid 1 Awbi in beginsel een schriftelijke machtiging vereist; art. 97 lid 4 Sv neemt dat vereiste weg voor de hulpofficier aan wie de rechter-commissaris machtiging heeft verleend.",
            bronIds: ["awbi-2-1", "sv-97-4"],
          },
          {
            id: "c3-g3",
            label: "Opiumwet (art. 2)",
            patronen: ["opiumwet", "\\bart(ikel|\\.)?\\s*2\\b.*(ow|opium)", "\\bow\\b"],
            toelichting:
              "Het aanwezig hebben en verhandelen van lijst I-middelen valt onder art. 2 Opiumwet.",
            bronIds: ["ow-2"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Art. 97 lid 1 Sv vereist ontdekking op heterdaad of verdenking van een misdrijf als omschreven in art. 67 lid 1 Sv. Kaya is op heterdaad aangehouden voor de overdracht in de auto, maar de voorraad in de woning is niet op heterdaad ontdekt. Het dragende haakje is daarom de verdenking van een misdrijf uit art. 67 lid 1: het aanwezig hebben van cocaïne (lijst I) is verboden (art. 2 onder C Opiumwet) en bij opzet strafbaar met gevangenisstraf van ten hoogste zes jaren (art. 10 lid 3 Opiumwet), zodat art. 67 lid 1 onder a Sv van toepassing is. Daarnaast is vereist dat sprake is van dringende noodzakelijkheid en dat het optreden van de rechter-commissaris niet kan worden afgewacht.",
        kernpunten: [
          {
            id: "c3-v1",
            label: "Verdenking van een misdrijf uit art. 67 lid 1 (art. 2 onder C jo. art. 10 lid 3 Opiumwet)",
            patronen: ["\\b67\\b", "10 lid 3", "zes jaren?"],
            toelichting:
              "Art. 97 lid 1 Sv geldt bij ontdekking op heterdaad of verdenking van een misdrijf als bedoeld in art. 67 lid 1 Sv. De voorraad in de woning is niet op heterdaad ontdekt; wel is er verdenking van opzettelijk aanwezig hebben van een lijst I-middel (art. 2 onder C jo. art. 10 lid 3 Opiumwet, ten hoogste zes jaren), een misdrijf als bedoeld in art. 67 lid 1 onder a Sv.",
            bronIds: ["sv-97-1", "sv-67-1", "ow-2", "ow-10-3"],
          },
          {
            id: "c3-v2",
            label: "Dringende noodzakelijkheid; RC niet af te wachten",
            patronen: ["dringende noodzak", "rechter-commissaris.*(niet|afgewacht)", "\\brc\\b.*(niet|afgewacht)"],
            toelichting:
              "Art. 97 lid 1 Sv vereist dringende noodzakelijkheid en dat het optreden van de rechter-commissaris (die zelf de doorzoeking zou verrichten) niet kan worden afgewacht.",
            bronIds: ["sv-97-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "De bevoegdheid ligt in eerste instantie bij de officier van justitie (lid 1). Kan ook zijn optreden niet worden afgewacht, dan komt de bevoegdheid tot doorzoeking toe aan de hulpofficier (art. 97 lid 3 Sv). Ook de hulpofficier heeft een machtiging van de rechter-commissaris nodig (lid 2, via lid 3 van overeenkomstige toepassing); die wordt zo mogelijk door tussenkomst van de OvJ gevraagd, hier dus rechtstreeks bij de piket-RC omdat de OvJ niet bereikbaar is.",
        kernpunten: [
          {
            id: "c3-b1",
            label: "HOvJ bevoegd als OvJ niet kan worden afgewacht (lid 3)",
            patronen: ["hulpofficier", "hovj"],
            toelichting:
              "Art. 97 lid 3 Sv: kan ook het optreden van de officier van justitie niet worden afgewacht, dan komt de bevoegdheid tot doorzoeking toe aan de hulpofficier.",
            bronIds: ["sv-97-3"],
          },
          {
            id: "c3-b2",
            label: "Voorwaarde: OvJ niet bereikbaar / niet af te wachten",
            patronen: ["(officier|ovj).*(niet|afgewacht|bereik)", "niet (kan )?(worden )?afgewacht", "niet bereikbaar"],
            toelichting:
              "De bevoegdheid van de HOvJ is subsidiair aan die van de OvJ; leg vast hoe vaak u hebt geprobeerd te bellen.",
            bronIds: ["sv-97-3"],
          },
          {
            id: "c3-b3",
            label: "Machtiging van de rechter-commissaris vereist",
            patronen: ["machtiging.*(rechter|\\brc\\b)", "(rechter-commissaris|\\brc\\b).*machtiging"],
            toelichting:
              "Art. 97 lid 2 Sv: voor de doorzoeking is een machtiging van de rechter-commissaris nodig. Lid 3 verklaart lid 1 en 2 van overeenkomstige toepassing op de hulpofficier en bepaalt dat de machtiging zo mogelijk via de OvJ wordt gevraagd.",
            bronIds: ["sv-97-2", "sv-97-3"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "Voor de doorzoeking van de woning zonder toestemming van de bewoner is een met redenen omklede machtiging van de rechter-commissaris nodig (art. 97 lid 2 Sv). Heeft de rechter-commissaris de hulpofficier die machtiging verleend, dan is voor het binnentreden in de woning geen machtiging als bedoeld in art. 2 Awbi vereist (art. 97 lid 4 Sv). De algemene Awbi-regel (schriftelijke machtiging, zo mogelijk getoond; art. 2 lid 1) wordt hier dus door art. 97 lid 4 Sv gedekt. De Awbi-uitzondering van lid 3 (ernstig en onmiddellijk gevaar voor de veiligheid van personen of goederen) is voor gevaar van wegmaking van bewijs niet zonder meer aan de orde. Art. 97 lid 4 neemt alleen het vereiste van de Awbi-machtiging weg; de overige Awbi-plichten blijven gelden: vooraf legitimeren en het doel meedelen (art. 1 lid 1 Awbi), een schriftelijk verslag op ambtseed of -belofte (art. 10 lid 1 Awbi) en uiterlijk op de vierde dag een afschrift aan de bewoner (art. 11 lid 2 Awbi).",
        kernpunten: [
          {
            id: "c3-f1",
            label: "Machtiging RC (art. 97 lid 2); daarna geen Awbi-machtiging nodig (lid 4)",
            patronen: ["rechter-commissaris", "\\brc\\b", "lid 4", "geen (awbi-)?machtiging"],
            toelichting:
              "Art. 97 lid 2 Sv vereist een machtiging van de rechter-commissaris. Art. 97 lid 4 Sv: heeft de RC de hulpofficier machtiging verleend, dan is voor het binnentreden geen machtiging als bedoeld in art. 2 Awbi vereist (de algemene regel van art. 2 lid 1 Awbi).",
            bronIds: ["sv-97-2", "sv-97-4", "awbi-2-1"],
          },
          {
            id: "c3-f2",
            label: "Zonder toestemming van de bewoner",
            patronen: ["zonder toestemming", "geen toestemming", "weigert"],
            toelichting:
              "Art. 97 Sv gaat over doorzoeking van een woning zonder toestemming van de bewoner; met toestemming gelden andere regels.",
            bronIds: ["sv-97-1"],
          },
          {
            id: "c3-f3",
            label: "Uitzondering Awbi lid 3 is hier niet zonder meer van toepassing",
            patronen: ["2 lid 3", "2, derde lid", "ernstig en onmiddellijk gevaar", "uitzondering"],
            toelichting:
              "Art. 2 lid 3 Awbi vereist ernstig en onmiddellijk gevaar voor de veiligheid van personen of goederen; toets of dat hier speelt.",
            bronIds: ["awbi-2-3"],
          },
          {
            id: "c3-f4",
            label: "Awbi blijft verder gelden: legitimeren, doel meedelen, verslag, afschrift aan bewoner",
            patronen: ["legitime", "doel (mee|mede)", "verslag", "afschrift"],
            toelichting:
              "Art. 97 lid 4 Sv neemt alleen het vereiste van een Awbi-machtiging weg. Wie binnentreedt, legitimeert zich vooraf en deelt het doel mee (art. 1 lid 1 Awbi), maakt op ambtseed of -belofte een schriftelijk verslag (art. 10 lid 1 Awbi) en de bewoner krijgt uiterlijk op de vierde dag een afschrift (art. 11 lid 2 Awbi; het vervolg van dat lid, hier niet uitgewerkt, kent een uitzondering).",
            bronIds: ["awbi-1-1", "awbi-10-1", "awbi-11-2"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "De dringende noodzakelijkheid vormt de kern van de afweging: er is concreet gevaar voor wegmaking, de OvJ is niet bereikbaar, de RC kan niet zelf tijdig optreden en er is geen lichter middel (toestemming is geweigerd). De machtiging van de RC blijft wel nodig en wordt telefonisch gevraagd. De doorzoeking blijft beperkt tot de plaatsen waar de voorraad vermoed wordt. Zonder de wettelijke voorwaarden dreigt een vormverzuim met mogelijk bewijsuitsluiting (art. 359a Sv).",
        kernpunten: [
          {
            id: "c3-p1",
            label: "Wegmaking / geen lichter middel",
            patronen: ["wegmaking", "wegmaken", "gevaar", "subsidiar", "lichter"],
            toelichting:
              "Subsidiariteit: er is geen lichter middel (toestemming geweigerd, OvJ niet bereikbaar, RC kan niet zelf tijdig optreden) bij concreet gevaar voor wegmaking.",
            bronIds: ["sv-97-1"],
          },
          {
            id: "c3-p2",
            label: "Proportionaliteit: beperkt tot wat nodig is",
            patronen: ["proportion", "evenredig", "beperkt", "niet verder", "noodzak"],
            toelichting:
              "De doorzoeking moet gericht zijn op inbeslagneming en niet verder gaan dan nodig.",
            bronIds: ["sv-97-1"],
          },
        ],
      },
    ],
  },
  {
    id: "c4-wwm-pistool",
    titel: "Pistool in de jaszak op het stationsplein",
    niveau: ["agent", "gemengd"],
    wetten: ["wwm", "sv"],
    vraag:
      "Welke bevoegdheden hebben de agenten bij Bakir en wat moet er daarna gebeuren? Werk de vijf aspecten uit.",
    situatie: [
      "Om 01.15 uur zien agenten Smit en De Vries op het stationsplein hoe Bakir een pistool uit zijn jaszak haalt en aan een vriend laat zien. De agenten lopen op hem af en nemen het pistool af. Het is een vuurwapen van categorie III. Bakir heeft geen verlof en kan ook geen ontheffing tonen.",
      "De agenten willen Bakir aanhouden en zijn kleding onderzoeken op meer wapens of munitie.",
    ],
    bijlage: {
      titel: "Aantekening agent Smit (fictief)",
      inhoud:
        "01.15 uur: pistool waargenomen in de hand van Bakir. 01.16 uur: pistool veiliggesteld. 01.17 uur: Bakir aangehouden. Geen toestemming gevraagd voor onderzoek aan kleding.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "Het voorhanden hebben van een wapen van categorie III is verboden op grond van art. 26 lid 1 WWM (voor categorie I geldt art. 13 lid 1). De aanhouding op heterdaad berust op art. 53 Sv; het onderzoek aan de kleding van de aangehouden verdachte op art. 56 Sv (lid 4 voor de overige opsporingsambtenaren, lid 1 voor de OvJ en HOvJ).",
        kernpunten: [
          {
            id: "c4-g1",
            label: "Art. 26 lid 1 WWM (categorie II/III voorhanden hebben)",
            patronen: ["\\b26\\b", "wwm", "wet wapens"],
            toelichting:
              "Art. 26 lid 1 verbiedt het voorhanden hebben van een wapen of munitie van de categorieën II en III. Voor categorie I staat het verbod in art. 13 lid 1.",
            bronIds: ["ww-26-1", "ww-13-1"],
          },
          {
            id: "c4-g2",
            label: "Art. 53 lid 1 Sv (aanhouding op heterdaad)",
            patronen: ["art(ikel|\\.)?\\s*53", "een ieder"],
            toelichting: "Art. 53 lid 1 Sv: bij ontdekking op heterdaad is een ieder bevoegd de verdachte aan te houden; daaronder valt ook de agent. Lid 2 regelt daarna het overbrengen voor voorgeleiding.",
            bronIds: ["sv-53-1", "sv-53-2"],
          },
          {
            id: "c4-g3",
            label: "Art. 56 Sv (onderzoek aan kleding of lichaam)",
            patronen: ["\\b56\\b"],
            toelichting: "Een onderzoek aan kleding of lichaam van de aangehouden verdachte is geregeld in art. 56 Sv.",
            bronIds: ["sv-56-4", "sv-56-1"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Er is ontdekking op heterdaad van een strafbaar feit: het voorhanden hebben van een pistool zonder verlof, waargenomen door de agenten zelf. Dat geeft ook een redelijk vermoeden van schuld (art. 27 Sv). Voor het onderzoek aan kleding zijn bovendien ernstige bezwaren vereist (art. 56 lid 1 en lid 4).",
        kernpunten: [
          {
            id: "c4-v1",
            label: "Heterdaad of redelijk vermoeden van schuld",
            patronen: ["heterdaad", "redelijk vermoeden", "\\b27\\b"],
            toelichting: "De agenten namen het strafbare feit zelf waar terwijl het begaan werd; dat is ontdekking op heterdaad (art. 128 lid 1 Sv).",
            bronIds: ["sv-128-1", "sv-27-1"],
          },
          {
            id: "c4-v2",
            label: "Ernstige bezwaren voor onderzoek aan kleding",
            patronen: ["ernstige? bezwar"],
            toelichting: "Art. 56 lid 4 Sv vereist ernstige bezwaren tegen de aangehouden verdachte; lid 1 noemt dat ook.",
            bronIds: ["sv-56-4", "sv-56-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "De agent (opsporingsambtenaar) mag Bakir zelf aanhouden en brengt hem ten spoedigste over voor voorgeleiding aan de hulpofficier van justitie of de officier van justitie. De kleding van de aangehouden verdachte mag de agent (een van de overige opsporingsambtenaren) zelf onderzoeken zolang er ernstige bezwaren zijn (art. 56 lid 4). Daarnaast kan de officier van justitie of de hulpofficier bepalen dat de verdachte aan zijn lichaam of kleding wordt onderzocht (art. 56 lid 1).",
        kernpunten: [
          {
            id: "c4-b1",
            label: "Agent houdt zelf aan bij heterdaad",
            patronen: ["agent", "opsporingsambtenaar", "zelf"],
            toelichting: "Art. 53 lid 1 Sv: bij ontdekking op heterdaad is een ieder, dus ook de agent, bevoegd de verdachte aan te houden.",
            bronIds: ["sv-53-1"],
          },
          {
            id: "c4-b2",
            label: "Agent mag de kleding van de aangehouden verdachte zelf onderzoeken (lid 4)",
            patronen: ["kleding", "kleeding", "fouille", "overige opsporingsambtenaren", "lid 4"],
            toelichting:
              "Art. 56 lid 4 Sv: de overige opsporingsambtenaren zijn bevoegd de aangehouden verdachte tegen wie ernstige bezwaren bestaan aan zijn kleding te onderzoeken.",
            bronIds: ["sv-56-4"],
          },
          {
            id: "c4-b3",
            label: "OvJ of HOvJ kan onderzoek aan lichaam of kleding bepalen (lid 1)",
            patronen: ["hulpofficier", "hovj", "officier van justitie", "\\bovj\\b"],
            toelichting:
              "Art. 56 lid 1 Sv noemt de officier van justitie of de hulpofficier, die in het belang van het onderzoek kunnen bepalen dat de verdachte aan zijn lichaam of kleding wordt onderzocht.",
            bronIds: ["sv-56-1"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "De aanhouder brengt de verdachte ten spoedigste over naar de plaats voor verhoor ter voorgeleiding aan de hulpofficier of de officier van justitie (art. 53 lid 2 Sv). De kleding mag de agent zelf onderzoeken (art. 56 lid 4); voor een onderzoek aan het lichaam is een bepaling van de OvJ of HOvJ aan de orde (art. 56 lid 1).",
        kernpunten: [
          {
            id: "c4-f1",
            label: "Ten spoedigste overbrengen voor voorgeleiding",
            patronen: ["spoedig", "voorgeleid", "voorleid", "overbrengen", "overgebracht"],
            toelichting:
              "Art. 53 lid 2 Sv: de aanhouder brengt de verdachte ten spoedigste over naar de plaats voor verhoor ter voorgeleiding aan de HOvJ of OvJ.",
            bronIds: ["sv-53-2"],
          },
          {
            id: "c4-f2",
            label: "Agent beperkt zich tot kleding; lichaam via OvJ/HOvJ (lid 1)",
            patronen: ["lichaam", "bepal", "bevel", "opdracht", "hulpofficier", "hovj"],
            toelichting:
              "Art. 56 lid 4 geeft de agent de bevoegdheid voor de kleding. Voor onderzoek aan het lichaam noemt lid 1 de OvJ of HOvJ.",
            bronIds: ["sv-56-4", "sv-56-1"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "Het onderzoek aan kleding of lichaam vereist ernstige bezwaren tegen de verdachte (lid 1 en lid 4) en, bij een bepaling van de OvJ of HOvJ, het belang van het onderzoek (lid 1); het mag niet verder gaan dan daarvoor nodig is.",
        kernpunten: [
          {
            id: "c4-p1",
            label: "In het belang van het onderzoek / niet verder dan nodig",
            patronen: ["belang van het onderzoek", "proportion", "subsidiar", "noodzak", "evenredig", "niet verder"],
            toelichting: "Art. 56 lid 1 koppelt het onderzoek aan het belang van het onderzoek; lid 4 aan ernstige bezwaren.",
            bronIds: ["sv-56-1", "sv-56-4"],
          },
        ],
      },
    ],
  },
  {
    id: "c5-wvw-alcohol",
    titel: "Slingerende bestuurder en bloedonderzoek",
    niveau: ["agent", "gemengd"],
    wetten: ["wvw", "sv"],
    vraag:
      "Welke bevelen mag de agent geven en wie mag een bevel tot bloedonderzoek geven als Mertens weigert? Werk de vijf aspecten uit.",
    situatie: [
      "Om 02.10 uur ziet agent Willems een auto slingeren over de weg. Hij stopt de auto. Bestuurder Mertens ruikt naar alcohol en praat onduidelijk. Er bestaat verdenking dat Mertens in strijd met art. 8 WVW heeft gehandeld.",
      "Willems beveelt Mertens mee te werken aan een ademonderzoek. Mertens blaast meerdere keren onvoldoende door, waardoor het ademonderzoek niet wordt voltooid. Daarna vraagt Willems om toestemming voor een bloedonderzoek. Mertens weigert.",
    ],
    bijlage: {
      titel: "Verloop (fictief)",
      inhoud:
        "02.10 auto gestopt. 02.14 bevel medewerking ademonderzoek. 02.20 drie pogingen, geen voltooid onderzoek. 02.24 toestemming bloedonderzoek gevraagd, geweigerd.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "Art. 163 WVW 1994: lid 1 (bevel tot medewerking aan een ademonderzoek bij verdenking van overtreding van art. 8), lid 4 (toestemming vragen voor bloedonderzoek) en lid 5 (bevel bij weigering).",
        kernpunten: [
          {
            id: "c5-g1",
            label: "Art. 163 lid 1 WVW (bevel medewerking ademonderzoek)",
            patronen: ["\\b163\\b"],
            toelichting: "Art. 163 lid 1 WVW geeft de opsporingsambtenaar de bevoegdheid tot het bevel.",
            bronIds: ["wvw-163-1"],
          },
          {
            id: "c5-g2",
            label: "Art. 163 lid 4 en 5 WVW (bloedonderzoek)",
            patronen: ["lid [45]\\b.*bloed", "bloed.*(lid [45]\\b|vierde lid|vijfde lid)", "(vierde|vijfde) lid.*bloed"],
            toelichting: "Lid 4 regelt de vraag om toestemming; lid 5 het bevel bij weigering.",
            bronIds: ["wvw-163-4", "wvw-163-5"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Het bevel tot medewerking vereist verdenking dat de bestuurder in strijd met art. 8 WVW heeft gehandeld (rijden onder invloed).",
        kernpunten: [
          {
            id: "c5-v1",
            label: "Verdenking overtreding art. 8 WVW",
            patronen: ["verdenking", "vermoeden", "verdacht", "art(ikel|\\.)?\\s*8\\b"],
            toelichting: "Art. 163 lid 1 begint met: bij verdenking dat de bestuurder heeft gehandeld in strijd met art. 8.",
            bronIds: ["wvw-163-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "De opsporingsambtenaar mag het bevel tot medewerking aan het ademonderzoek geven en om toestemming voor bloedonderzoek vragen. Bij weigering kan de officier van justitie, een hulpofficier van justitie of een daartoe aangewezen ambtenaar het bevel geven (lid 5).",
        kernpunten: [
          {
            id: "c5-b1",
            label: "Opsporingsambtenaar geeft bevel ademonderzoek",
            patronen: ["opsporingsambtenaar", "agent"],
            toelichting: "Art. 163 lid 1 noemt de opsporingsambtenaar.",
            bronIds: ["wvw-163-1"],
          },
          {
            id: "c5-b2",
            label: "Bevel na weigering: OvJ, HOvJ of aangewezen ambtenaar",
            patronen: ["hulpofficier", "hovj", "officier van justitie", "\\bovj\\b", "aangewezen"],
            toelichting: "Art. 163 lid 5 noemt de OvJ, de HOvJ of een daartoe aangewezen ambtenaar.",
            bronIds: ["wvw-163-5"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "Eerst moet om toestemming voor het bloedonderzoek worden gevraagd (lid 4). Dat kan onder meer als de medewerking van de verdachte niet tot een voltooid ademonderzoek heeft geleid, zoals hier. Pas bij weigering kan het bevel van lid 5 worden gegeven.",
        kernpunten: [
          {
            id: "c5-f1",
            label: "Eerst toestemming vragen",
            patronen: ["toestemming"],
            toelichting: "Lid 4: de opsporingsambtenaar kan de verdachte vragen of hij toestemming geeft.",
            bronIds: ["wvw-163-4"],
          },
          {
            id: "c5-f2",
            label: "Ademonderzoek niet voltooid",
            patronen: ["niet voltooid", "niet (is )?(gelukt|voltooid)", "geen voltooid", "niet tot een voltooid", "onvoldoende"],
            toelichting: "Lid 4: onder meer bij een niet voltooid ademonderzoek kan toestemming voor een bloedonderzoek worden gevraagd.",
            bronIds: ["wvw-163-4"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "De volgorde is: eerst het minst ingrijpende middel (ademonderzoek), daarna toestemming vragen voor bloed, en pas bij weigering een bevel. Dat is de subsidiariteit in de wettelijke opbouw.",
        kernpunten: [
          {
            id: "c5-p1",
            label: "Minst ingrijpend eerst (adem, dan bloed)",
            patronen: ["subsidiar", "proportion", "lichter", "minst ingrijpend", "eerst .*adem", "adem.*eerst", "volgorde"],
            toelichting: "De opbouw van lid 1, 4 en 5 laat zien dat ingrijpender middelen pas later komen.",
            bronIds: ["wvw-163-1", "wvw-163-4"],
          },
        ],
      },
    ],
  },
  {
    id: "c6-wid-identiteitscontrole",
    titel: "Identiteitscontrole bij overlast op een hangplek",
    niveau: ["agent", "gemengd"],
    wetten: ["wid", "pw"],
    vraag:
      "Mogen de agenten Yusuf en Lotte om een identiteitsbewijs vragen en moeten zij dat tonen? Werk de vijf aspecten uit.",
    situatie: [
      "Na meldingen van overlast surveilleren agenten bij een hangplek. Zij vorderen van twee jongeren inzage in hun identiteitsbewijs: Yusuf (17) en Lotte (13). Yusuf zegt dat hij zijn bewijs niet laat zien. Lotte heeft geen bewijs bij zich.",
    ],
    bijlage: {
      titel: "Aantekening agent (fictief)",
      inhoud:
        "Doel van de vraag: vaststellen wie bij de overlast betrokken was. Yusuf (17) weigert. Lotte (13) heeft niets bij zich. Geen strafbaar feit waargenomen.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "De toonplicht staat in art. 2 Wet op de identificatieplicht. De bevoegdheid van de politieambtenaar om inzage van een identiteitsbewijs te vorderen staat in art. 8 lid 1 Politiewet 2012.",
        kernpunten: [
          {
            id: "c6-g1",
            label: "Art. 2 Wid (toonplicht)",
            patronen: ["\\bwid\\b", "identificatieplicht", "art(ikel|\\.)?\\s*2\\b.*\\b(wid|identificatie)"],
            toelichting: "Art. 2 Wid verplicht ieder vanaf veertien jaar op de eerste vordering een identiteitsbewijs ter inzage aan te bieden.",
            bronIds: ["wid-2"],
          },
          {
            id: "c6-g2",
            label: "Art. 8 Politiewet 2012 (bevoegdheid vorderen)",
            patronen: ["politiewet", "\\bpw\\b", "art(ikel|\\.)?\\s*8\\b.*\\b(pw|politiewet)"],
            toelichting: "Art. 8 lid 1 Pw 2012 geeft de politieambtenaar de bevoegdheid tot het vorderen van inzage.",
            bronIds: ["pw-8-1"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Er is geen verdenking van een strafbaar feit nodig. De vordering moet wel redelijkerwijs noodzakelijk zijn voor de uitoefening van de politietaak (art. 8 lid 1 Pw 2012).",
        kernpunten: [
          {
            id: "c6-v1",
            label: "Noodzakelijk voor de politietaak (geen verdenking vereist)",
            patronen: ["noodzak", "politietaak", "geen verdenking", "taak"],
            toelichting:
              "Art. 8 lid 1 Pw 2012 koppelt de vordering aan wat nodig is voor de uitoefening van de politietaak.",
            bronIds: ["pw-8-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "Een ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak (art. 8 lid 1 Pw 2012).",
        kernpunten: [
          {
            id: "c6-b1",
            label: "Politieambtenaar aangesteld voor de politietaak",
            patronen: ["politie", "agent", "ambtenaar"],
            toelichting: "Art. 8 lid 1 Pw 2012 noemt de ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak.",
            bronIds: ["pw-8-1"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "De plicht geldt vanaf veertien jaar en moet worden nagekomen op de eerste vordering. Lotte (13) valt buiten de toonplicht; Yusuf (17) valt eronder.",
        kernpunten: [
          {
            id: "c6-f1",
            label: "Leeftijdsgrens veertien jaar",
            patronen: ["\\b14\\b", "veertien"],
            toelichting: "Art. 2 Wid geldt voor een ieder die de leeftijd van veertien jaar heeft bereikt.",
            bronIds: ["wid-2"],
          },
          {
            id: "c6-f2",
            label: "Op de eerste vordering",
            patronen: ["eerste vordering", "op vordering", "vordering"],
            toelichting: "Het identiteitsbewijs moet op de eerste vordering ter inzage worden aangeboden.",
            bronIds: ["wid-2"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "De vordering moet redelijkerwijs noodzakelijk zijn voor de uitoefening van de politietaak: hier is de vraag naar identiteit gekoppeld aan de overlastmeldingen. Bij een jongere onder veertien bestaat geen toonplicht.",
        kernpunten: [
          {
            id: "c6-p1",
            label: "Noodzaak en redelijkheid van de vordering",
            patronen: ["noodzak", "redelijk", "proportion", "subsidiar", "evenredig"],
            toelichting: "Art. 8 lid 1 Pw 2012 beperkt de vordering tot wat voor de taak nodig is.",
            bronIds: ["pw-8-1"],
          },
        ],
      },
    ],
  },
  {
    id: "c7-alcoholwet-park",
    titel: "Zestienjarige met bier in het stadspark",
    niveau: ["agent", "gemengd"],
    wetten: ["alcoholwet", "wid", "pw"],
    vraag:
      "Welke bevoegdheden hebben de agenten tegenover Daan (16) en hoe gaan zij daar evenredig mee om? Werk de vijf aspecten uit.",
    situatie: [
      "Op een zaterdagavond lopen twee agenten door het stadspark, een voor publiek toegankelijke plaats. Zij zien Daan (16) op een bankje uit een blikje bier drinken. Een tweede blikje staat naast hem.",
      "Daan werkt niet in een bedrijf dat alcohol verstrekt. Hij is rustig en werkt mee. De agenten willen weten wie hij is.",
    ],
    bijlage: {
      titel: "Aantekening agent (fictief)",
      inhoud:
        "21.40 uur: jongen op bankje, drinkt uit blikje bier, tweede blikje naast hem. Park vrij toegankelijk. Hij zegt 16 te zijn. Geen overlast, geen agressie.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "Het verbod staat in art. 45 lid 1 Alcoholwet: wie de leeftijd van 18 jaar nog niet heeft bereikt, mag in voor publiek toegankelijke plaatsen geen alcoholhoudende drank aanwezig hebben. Overtreding is strafbaar (lid 3, geldboete van de eerste categorie). De bevoegdheid om inzage van een identiteitsbewijs te vorderen volgt uit art. 8 lid 1 Politiewet 2012, de toonplicht uit art. 2 Wid.",
        kernpunten: [
          {
            id: "c7-g1",
            label: "Art. 45 lid 1 Alcoholwet (verbod aanwezig hebben)",
            patronen: ["art(ikel|\\.)?\\s*45\\b", "alcoholwet"],
            toelichting:
              "Art. 45 lid 1 Alcoholwet verbiedt personen onder de 18 jaar alcoholhoudende drank aanwezig te hebben in voor publiek toegankelijke plaatsen. Art. 20 is het verstrekkingsverbod voor de verstrekker en dus niet de grondslag voor Daan zelf.",
            bronIds: ["alcw-45-1"],
          },
          {
            id: "c7-g2",
            label: "Strafbaarheid (art. 45 lid 3) en vordering identiteitsbewijs (Pw 8, Wid 2)",
            patronen: ["lid 3", "boete", "categorie", "art\\. 8", "politiewet", "\\bwid\\b"],
            toelichting:
              "Lid 3 bepaalt de straf (geldboete van de eerste categorie). Voor het vorderen van het identiteitsbewijs gelden art. 8 lid 1 Pw 2012 en art. 2 Wid.",
            bronIds: ["alcw-45-3", "pw-8-1", "wid-2"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Daan wordt verdacht van een overtreding van art. 45 lid 1 Alcoholwet. Dat is een strafbaar feit; er is een redelijk vermoeden van schuld (art. 27 lid 1 Sv) omdat de agenten zelf waarnemen dat hij het blikje bier heeft en gebruikt.",
        kernpunten: [
          {
            id: "c7-v1",
            label: "Redelijk vermoeden van schuld (art. 27 Sv), eigen waarneming",
            patronen: ["redelijk vermoeden", "art\\. 27", "waarneem", "waargenomen", "zien"],
            toelichting:
              "Art. 27 lid 1 Sv: verdachte is degene te wiens aanzien uit feiten of omstandigheden een redelijk vermoeden van schuld voortvloeit. Hier berust dat op de eigen waarneming van de agenten.",
            bronIds: ["sv-27-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "Iedere ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak is bevoegd inzage van een identiteitsbewijs te vorderen (art. 8 lid 1 Pw 2012). Een hulpofficier van justitie is daarvoor niet nodig.",
        kernpunten: [
          {
            id: "c7-b1",
            label: "Ambtenaar van politie (art. 8 lid 1 Pw 2012)",
            patronen: ["politie", "agent", "ambtenaar"],
            toelichting: "Art. 8 lid 1 Pw 2012 noemt de ambtenaar van politie die is aangesteld voor de uitvoering van de politietaak.",
            bronIds: ["pw-8-1"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "Daan is 16 en valt dus onder de toonplicht van art. 2 Wid (vanaf veertien jaar). Hij moet op de eerste vordering van de agent een identiteitsbewijs ter inzage aanbieden.",
        kernpunten: [
          {
            id: "c7-f1",
            label: "Toonplicht vanaf veertien jaar, op de eerste vordering",
            patronen: ["\\b14\\b", "veertien", "eerste vordering", "toonplicht", "\\bwid\\b"],
            toelichting: "Art. 2 Wid: een ieder van veertien jaar of ouder moet op de eerste vordering een identiteitsbewijs ter inzage aanbieden.",
            bronIds: ["wid-2"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "Gezien de geringe ernst, Daans medewerking en de afwezigheid van overlast is het lichtste passende middel: hem aanspreken, zijn identiteit vaststellen en de overtreding vastleggen. Aanhouding zou een zwaardere inbreuk zijn dan voor dit feit nodig is. De vordering van het identiteitsbewijs moet redelijkerwijs noodzakelijk zijn voor de uitvoering van de politietaak (art. 8 lid 1 Pw 2012); dat is hier het geval omdat het feit moet worden vastgelegd.",
        kernpunten: [
          {
            id: "c7-p1",
            label: "Lichtste middel; aanhouding niet nodig",
            patronen: ["proportion", "subsidiar", "evenredig", "lichtste", "geen aanhouding", "niet aanhouden", "aanhouding.*niet", "niet.*aanhoud"],
            toelichting:
              "Subsidiariteit en proportionaliteit: kies het lichtste middel dat het doel bereikt. Daans medewerking en de geringe ernst maken aanhouding onnodig; vaststellen van identiteit en vastleggen van het feit volstaan.",
            bronIds: ["pw-8-1"],
          },
        ],
      },
    ],
  },
  {
    id: "c8-heterdaad-winkel",
    titel: "Beveiliger houdt winkeldief aan",
    niveau: ["agent", "gemengd"],
    wetten: ["sv", "sr"],
    vraag:
      "Welke bevoegdheden hebben de beveiliger en de agenten bij Mo (25) en wat moeten zij daarbij doen? Werk de vijf aspecten uit.",
    situatie: [
      "In een kledingwinkel ziet beveiliger Sam hoe Mo (25) een jas van 80 euro uit het rek pakt, in zijn tas stopt en zonder te betalen langs de kassa naar buiten loopt. Sam is geen opsporingsambtenaar.",
      "Sam houdt Mo direct buiten de winkel aan en belt de politie. Mo werkt mee en blijft staan. Vijf minuten later arriveren twee agenten.",
    ],
    bijlage: {
      titel: "Aantekening beveiliger (fictief)",
      inhoud:
        "15.10 uur: man neemt jas uit rek, steekt die in zijn tas en loopt langs kassa zonder te betalen. Direct buiten de winkel door mij aangehouden. Geen verzet. Jas zit nog in de tas. Politie gebeld.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "Voor Sam is de grondslag art. 53 lid 1 Sv: bij ontdekking op heterdaad van een strafbaar feit is een ieder bevoegd de verdachte aan te houden. Het strafbare feit is diefstal (art. 310 Sr): het wegnemen van een goed dat geheel of ten dele aan een ander toebehoort, met het oogmerk het zich wederrechtelijk toe te eigenen. Voor de agenten, die Mo overnemen, gelden art. 53 lid 2 en lid 3 Sv.",
        kernpunten: [
          {
            id: "c8-g1",
            label: "Art. 53 lid 1 Sv: een ieder bevoegd bij heterdaad",
            patronen: ["53", "een ieder", "iedereen", "ieder"],
            toelichting:
              "Art. 53 lid 1 Sv geeft bij ontdekking op heterdaad van een strafbaar feit een ieder de bevoegdheid de verdachte aan te houden.",
            bronIds: ["sv-53-1"],
          },
          {
            id: "c8-g2",
            label: "Strafbaar feit: diefstal (art. 310 Sr)",
            patronen: ["310", "diefstal"],
            toelichting:
              "Het wegnemen van de jas met het oogmerk van wederrechtelijke toe-eigening is diefstal (art. 310 Sr).",
            bronIds: ["sr-310"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Er is ontdekking op heterdaad (art. 128 lid 1 Sv): het strafbare feit wordt ontdekt terwijl het begaan wordt of terstond nadat het begaan is. Sam zag het wegnemen en hield Mo direct buiten de winkel aan. Daarnaast bestaat een redelijk vermoeden van schuld (art. 27 lid 1 Sv), gebaseerd op Sams eigen waarneming.",
        kernpunten: [
          {
            id: "c8-v1",
            label: "Ontdekking op heterdaad (art. 128 lid 1 Sv)",
            patronen: ["heterdaad", "heeter daad", "128", "terstond"],
            toelichting:
              "Art. 128 lid 1 Sv: ontdekking op heterdaad heeft plaats wanneer het strafbare feit ontdekt wordt terwijl het begaan wordt of terstond nadat het begaan is.",
            bronIds: ["sv-128-1"],
          },
          {
            id: "c8-v2",
            label: "Redelijk vermoeden van schuld (art. 27 Sv), eigen waarneming",
            patronen: ["redelijk vermoeden", "art\\. 27", "waarneem", "waargenomen", "gezien"],
            toelichting:
              "Art. 27 lid 1 Sv: verdachte is degene te wiens aanzien uit feiten of omstandigheden een redelijk vermoeden van schuld voortvloeit. Hier berust dat op de eigen waarneming van Sam.",
            bronIds: ["sv-27-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "Sam is geen opsporingsambtenaar, maar art. 53 lid 1 Sv geeft ook een ander dan een opsporingsambtenaar de bevoegdheid tot aanhouding bij heterdaad. De agenten zijn opsporingsambtenaren en nemen Mo over (lid 3); zij handelen volgens lid 2. Bij de voorgeleiding beoordeelt de hulpofficier van justitie of de officier van justitie de noodzaak van verdere vrijheidsbeneming (lid 4).",
        kernpunten: [
          {
            id: "c8-b1",
            label: "Ieder is bevoegd, ook de beveiliger; agenten als opsporingsambtenaar",
            patronen: ["ieder", "iedereen", "beveiliger", "ander dan een opsporingsambtenaar", "opsporingsambtenaar"],
            toelichting:
              "Aanhouden bij heterdaad mag een ieder (lid 1). De agenten treden op als opsporingsambtenaar (lid 2 en 3).",
            bronIds: ["sv-53-1", "sv-53-3"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "Sam levert Mo onverwijld aan een opsporingsambtenaar over en geeft daarbij de bij Mo aangetroffen voorwerpen (de jas) af (art. 53 lid 3 Sv). De agent handelt volgens lid 2: hij brengt Mo ten spoedigste over naar de plaats voor verhoor ter voorgeleiding aan de hulpofficier van justitie of de officier van justitie, en maakt zo nodig een kennisgeving van inbeslagneming op (lid 3).",
        kernpunten: [
          {
            id: "c8-f1",
            label: "Onverwijld overleveren met afgifte van voorwerpen (lid 3)",
            patronen: ["onverwijld", "afgifte", "overlever", "overdr", "lid 3"],
            toelichting:
              "Art. 53 lid 3 Sv: wie als ander dan een opsporingsambtenaar aanhoudt, levert de aangehoudene onverwijld over aan een opsporingsambtenaar, onder afgifte van de bij de verdachte aangetroffen voorwerpen.",
            bronIds: ["sv-53-3"],
          },
          {
            id: "c8-f2",
            label: "Ten spoedigste naar de plaats voor verhoor, voorgeleiding HOvJ/OvJ (lid 2)",
            patronen: ["ten spoedigste", "voorgeleid", "voorgeleiding", "hulpofficier", "hovj", "plaats voor verhoor"],
            toelichting:
              "Art. 53 lid 2 Sv: de opsporingsambtenaar brengt de verdachte ten spoedigste over naar de plaats voor verhoor ter voorgeleiding aan de hulpofficier van justitie of de officier van justitie.",
            bronIds: ["sv-53-2"],
          },
          {
            id: "c8-f3",
            label: "Kennisgeving van inbeslagneming (lid 3)",
            patronen: ["kennisgeving", "inbeslagneming", "in beslag"],
            toelichting:
              "Art. 53 lid 3 Sv: de opsporingsambtenaar maakt zo nodig een kennisgeving van inbeslagneming op.",
            bronIds: ["sv-53-3"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "De aanhouding door Sam voorkomt dat Mo met de jas vertrekt, maar leidt niet automatisch tot verdere vrijheidsbeneming. Bij de voorgeleiding beoordeelt de hulpofficier van justitie of de officier van justitie de noodzaak van verdere vrijheidsbeneming op grond van art. 56a Sv (art. 53 lid 4 Sv). Voor de agenten betekent dit: zij kiezen het lichtste middel dat het doel bereikt. Omdat Mo meewerkt en niet probeert te vluchten, zijn extra dwangmiddelen niet nodig.",
        kernpunten: [
          {
            id: "c8-p1",
            label: "Noodzaak van verdere vrijheidsbeneming wordt beoordeeld (lid 4, art. 56a)",
            patronen: ["noodzaak", "56a", "vrijheidsbeneming", "proportion", "subsidiar", "evenredig", "lichtste"],
            toelichting:
              "Art. 53 lid 4 Sv: bij de voorgeleiding beoordeelt de hulpofficier of de officier van justitie de noodzaak van verdere vrijheidsbeneming op grond van art. 56a. Kies het lichtste middel dat het doel bereikt.",
            bronIds: ["sv-53-4"],
          },
        ],
      },
    ],
  },
  {
    id: "c9-aanhouding-bevel",
    titel: "Fietsendief op het perron: bevel kan niet worden afgewacht",
    niveau: ["agent", "gemengd"],
    wetten: ["sv", "sr"],
    vraag:
      "Mag agent Lisa Tim (31) aanhouden en op grond waarvan? Werk de vijf aspecten uit.",
    situatie: [
      "Gisteren is bij het station een e-bike gestolen. Op de aangifte staan camerabeelden van de dader. Er is nog geen aanhoudingsbevel gegeven.",
      "Vandaag staat agent Lisa op het perron. Zij herkent Tim (31) van de camerabeelden. Tim ziet haar, loopt naar een trein die over een minuut vertrekt en stapt in. De dienstdoende hulpofficier en de officier van justitie zijn in die minuut niet te bereiken.",
    ],
    bijlage: {
      titel: "Aantekening agent (fictief)",
      inhoud:
        "Perron 2, 17.52 uur: man op camerabeelden aangifte e-bike (gisteren) herkend. Man loopt weg richting trein, vertrek 17.53 uur. Meldkamer geprobeerd voor hulpofficier: geen contact binnen de minuut.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "De grondslag is art. 54 Sv. Het feit is gisteren gepleegd, dus er is geen ontdekking op heterdaad (art. 128 lid 1 Sv) en art. 53 helpt hier niet. Normaal is de opsporingsambtenaar op bevel van de officier van justitie bevoegd (lid 1). Kan dat bevel niet worden afgewacht, dan komt de bevoegdheid toe aan de hulpofficier van justitie (lid 3). Kan ook het bevel van de hulpofficier niet worden afgewacht, dan is de opsporingsambtenaar zelf bevoegd (lid 4). Dat laatste geldt hier.",
        kernpunten: [
          {
            id: "c9-g1",
            label: "Art. 54 Sv, buiten heterdaad; lid 4 als de bevelen niet kunnen worden afgewacht",
            patronen: ["54", "lid 4", "vierde lid"],
            toelichting:
              "Buiten ontdekking op heterdaad is art. 54 Sv de grondslag. Lid 4: is het bevel van de officier van justitie of de hulpofficier van justitie niet af te wachten, dan is de opsporingsambtenaar zelf bevoegd.",
            bronIds: ["sv-54-4", "sv-54-1"],
          },
          {
            id: "c9-g2",
            label: "Trapsgewijs: eerst officier (lid 1), dan hulpofficier (lid 3), dan opsporingsambtenaar (lid 4)",
            patronen: ["lid 1", "lid 3", "hulpofficier", "officier van justitie", "bevel"],
            toelichting:
              "Art. 54 werkt in drie stappen: bevel van de officier van justitie (lid 1), bevoegdheid van de hulpofficier als dat bevel niet kan worden afgewacht (lid 3), en pas daarna de opsporingsambtenaar zelf (lid 4).",
            bronIds: ["sv-54-1", "sv-54-3", "sv-54-4"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Tim is verdachte van diefstal (art. 310 Sr), een misdrijf. Daarop is gevangenisstraf van ten hoogste vier jaren gesteld; art. 67 lid 1 onder a Sv noemt misdrijven waarop gevangenisstraf van vier jaren of meer is gesteld. Dat is een misdrijf waarvoor voorlopige hechtenis is toegelaten, zoals art. 54 lid 1 eist. Er is een redelijk vermoeden van schuld (art. 27 lid 1 Sv): Lisa herkent Tim van de camerabeelden.",
        kernpunten: [
          {
            id: "c9-v1",
            label: "Misdrijf waarvoor voorlopige hechtenis is toegelaten (art. 310 Sr, art. 67 lid 1 onder a Sv)",
            patronen: ["voorlopige hechtenis", "67", "vier jaar", "vier jaren", "310", "diefstal"],
            toelichting:
              "Art. 54 lid 1 vereist een misdrijf waarvoor voorlopige hechtenis is toegelaten. Diefstal (art. 310 Sr, ten hoogste vier jaren) valt onder art. 67 lid 1 onder a Sv.",
            bronIds: ["sv-54-1", "sv-67-1", "sr-310"],
          },
          {
            id: "c9-v2",
            label: "Redelijk vermoeden van schuld (art. 27 Sv)",
            patronen: ["redelijk vermoeden", "art\\. 27", "herken", "camerabeeld"],
            toelichting:
              "Art. 27 lid 1 Sv: een redelijk vermoeden van schuld uit feiten of omstandigheden. Hier: herkenning van Tim op de camerabeelden van de aangifte.",
            bronIds: ["sv-27-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "Lisa is opsporingsambtenaar. Normaal heeft zij een bevel van de officier van justitie nodig (lid 1). Dat bevel en dat van de hulpofficier zijn binnen de minuut niet te krijgen. Omdat geen bevel kon worden afgewacht, mocht zij zelf aanhouden (lid 4).",
        kernpunten: [
          {
            id: "c9-b1",
            label: "Opsporingsambtenaar zelf bevoegd als bevel niet kan worden afgewacht (lid 4)",
            patronen: ["opsporingsambtenaar", "agent", "lid 4", "niet kan worden afgewacht", "niet af te wachten", "zelf bevoegd"],
            toelichting:
              "Art. 54 lid 4 Sv: is het bevel van de officier of de hulpofficier niet af te wachten, dan is de opsporingsambtenaar zelf bevoegd de verdachte aan te houden.",
            bronIds: ["sv-54-4"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "Lisa houdt Tim aan teneinde hem ten spoedigste voor te geleiden aan de hulpofficier van justitie of de officier van justitie (lid 4). Had de officier van justitie het bevel mondeling gegeven, dan moest dat nadien in het proces-verbaal worden vermeld (lid 2). Heeft de hulpofficier het bevel gegeven (lid 3), dan geeft hij onverwijld kennis aan de officier van justitie.",
        kernpunten: [
          {
            id: "c9-f1",
            label: "Aanhouden om ten spoedigste voor te geleiden aan HOvJ/OvJ",
            patronen: ["ten spoedigste", "voorgeleid", "voorgeleiding", "voorleiden", "hulpofficier", "hovj"],
            toelichting:
              "Art. 54 lid 4 Sv: de aanhouding is bedoeld om de verdachte ten spoedigste voor te geleiden aan de hulpofficier van justitie of de officier van justitie.",
            bronIds: ["sv-54-4"],
          },
          {
            id: "c9-f2",
            label: "Mondeling bevel: nadien vermelden in het proces-verbaal (lid 2)",
            patronen: ["proces-verbaal", "proces verbaal", "mondeling", "lid 2"],
            toelichting:
              "Art. 54 lid 2 Sv: het bevel tot aanhouding kan mondeling of schriftelijk worden gegeven; een mondeling bevel wordt nadien in het proces-verbaal vermeld.",
            bronIds: ["sv-54-2"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "De trapsgewijze opbouw van art. 54 is zelf een vorm van subsidiariteit: de opsporingsambtenaar mag zonder bevel alleen aanhouden als het bevel van de officier of de hulpofficier niet kan worden afgewacht (lid 4). Hier is dat zo omdat de trein over een minuut vertrekt en niemand bereikbaar is. Had Lisa het bevel wel kunnen afwachten, dan had zij dat moeten doen.",
        kernpunten: [
          {
            id: "c9-p1",
            label: "Zonder bevel alleen als afwachten niet kan (subsidiariteit)",
            patronen: ["subsidiar", "proportion", "niet kan worden afgewacht", "niet af te wachten", "afwacht", "bereikbaar", "vertrek"],
            toelichting:
              "Art. 54 lid 4 Sv geeft de opsporingsambtenaar de bevoegdheid alleen als het bevel van de officier of de hulpofficier niet kan worden afgewacht. Zodra een bevel wel te krijgen is, gaat dat voor.",
            bronIds: ["sv-54-4", "sv-54-3"],
          },
        ],
      },
    ],
  },
  {
    id: "c10-achtervolging-ophouden",
    titel: "Achtervolging door tuin en woning, daarna ophouden voor onderzoek",
    niveau: ["hovj", "gemengd"],
    wetten: ["sv", "awbi", "sr"],
    vraag:
      "Wat heeft Bas nodig om Kai in de woning aan te houden, mocht hij Kais kleding onderzoeken, en wat kan de hulpofficier van justitie na de voorgeleiding beslissen? Werk de vijf aspecten uit.",
    situatie: [
      "Om 14.10 uur zien agenten Bas en Noor hoe Kai (22) met een kniptang het slot van een fiets doorknipt en wegfietst. De fiets is niet van hem. Als Kai de agenten ziet, laat hij de fiets vallen en rent hij via een open hek een achtertuin in.",
      "Een buurman roept dat Kai via de open achterdeur de woning van mevrouw De Vries in is gerend. Mevrouw De Vries is niet thuis en er is verder niemand in de woning. Er is geen aanwijzing dat iemand in gevaar is. Bas wil achter Kai aan de woning in.",
      "In de woonkamer houdt Bas Kai aan. Hij onderzoekt direct Kais kleding en vindt de kniptang in zijn jaszak. Om 14.40 uur wordt Kai op het bureau voorgeleid aan hulpofficier van justitie Jansen.",
    ],
    bijlage: {
      titel: "Aantekening agent (fictief)",
      inhoud:
        "14.10 uur: man knipt fietsslot door en fietst weg, door ons waargenomen. Vlucht te voet via achtertuin, volgens buurman woning in via achterdeur. Bewoner niet thuis. 14.40 uur: voorgeleid aan HOvJ.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "Aanhouden: art. 53 lid 1 Sv, want het gaat om ontdekking op heterdaad van diefstal (art. 310 Sr). Betreden van de tuin en de woning ter aanhouding: art. 55 lid 2 Sv, dat iedere opsporingsambtenaar de bevoegdheid geeft elke plaats te betreden ter aanhouding van de verdachte. Voor het binnentreden van de woning zonder toestemming van de bewoner geldt daarnaast art. 2 lid 1 Awbi (schriftelijke machtiging). Onderzoek aan de kleding door Bas: art. 56 lid 4 Sv. Ophouden voor onderzoek na de voorgeleiding: art. 56a lid 1 Sv.",
        kernpunten: [
          {
            id: "c10-g1",
            label: "Betreden ter aanhouding: art. 55 lid 2 Sv (opsporingsambtenaar, elke plaats)",
            patronen: ["55", "elke plaats", "betreden"],
            toelichting:
              "Art. 55 lid 2 Sv: zowel bij heterdaad als daarbuiten kan iedere opsporingsambtenaar ter aanhouding van de verdachte elke plaats betreden.",
            bronIds: ["sv-55-2"],
          },
          {
            id: "c10-g2",
            label: "Woning zonder toestemming: art. 2 lid 1 Awbi",
            patronen: ["awbi", "algemene wet op het binnentreden", "machtiging tot binnentreden"],
            toelichting:
              "Art. 2 lid 1 Awbi: voor het binnentreden in een woning zonder toestemming van de bewoner is een schriftelijke machtiging vereist.",
            bronIds: ["awbi-2-1"],
          },
          {
            id: "c10-g3",
            label: "Kleding onderzoeken: art. 56 lid 4 Sv; ophouden: art. 56a lid 1 Sv",
            patronen: ["56 lid 4", "56, vierde", "56a", "ophouden", "kleding", "kleeding"],
            toelichting:
              "Art. 56 lid 4 Sv geeft de overige opsporingsambtenaren de bevoegdheid de kleding van de aangehoudene te onderzoeken. Art. 56a lid 1 Sv regelt het bevel tot ophouden voor onderzoek na de voorgeleiding.",
            bronIds: ["sv-56-4", "sv-56a-1"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Er is ontdekking op heterdaad (art. 128 lid 1 Sv): de agenten zagen het doorknippen en wegfietsen zelf. Voor het onderzoek aan de kleding eist art. 56 lid 4 Sv ernstige bezwaren tegen de aangehoudene; die zijn er, omdat de agenten het feit zelf hebben waargenomen. Diefstal (art. 310 Sr, gevangenisstraf van ten hoogste vier jaren) is een misdrijf waarvoor voorlopige hechtenis is toegelaten (art. 67 lid 1 onder a Sv). Dat bepaalt de maximale duur van het ophouden (art. 56a lid 2 Sv).",
        kernpunten: [
          {
            id: "c10-v1",
            label: "Ernstige bezwaren voor het onderzoek aan de kleding (art. 56 lid 4)",
            patronen: ["ernstige? bezwar"],
            toelichting:
              "Onderzoek aan de kleding vereist ernstige bezwaren, een zwaarder criterium dan een redelijk vermoeden van schuld. Hier: eigen waarneming van het feit door de agenten.",
            bronIds: ["sv-56-4"],
          },
          {
            id: "c10-v2",
            label: "Misdrijf waarvoor voorlopige hechtenis is toegelaten (art. 67 lid 1 onder a)",
            patronen: ["voorlopige hechtenis", "67", "vier jaar", "vier jaren"],
            toelichting:
              "Diefstal (art. 310 Sr) valt onder art. 67 lid 1 onder a Sv. Daarom geldt bij ophouden het maximum van negen uur in plaats van zes (art. 56a lid 2).",
            bronIds: ["sv-67-1", "sr-310", "sv-56a-2"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "Bas is opsporingsambtenaar en mag ter aanhouding elke plaats betreden (art. 55 lid 2 Sv). Een burger zou dat bij heterdaad ook mogen, maar niet in een woning zonder toestemming van de bewoner (art. 55 lid 1 Sv). Voor de woning heeft Bas een schriftelijke machtiging nodig. De hulpofficier van justitie is bevoegd die machtiging te geven (art. 3 lid 1 onder c Awbi). Het onderzoek aan de kleding mag Bas zelf doen (art. 56 lid 4 Sv). Het bevel tot ophouden voor onderzoek geeft de hulpofficier of de officier van justitie aan wie Kai is voorgeleid (art. 56a lid 1 Sv).",
        kernpunten: [
          {
            id: "c10-b1",
            label: "Machtiging tot binnentreden door de hulpofficier van justitie (art. 3 Awbi)",
            patronen: ["hulpofficier", "hovj", "art\\. 3", "artikel 3"],
            toelichting:
              "Art. 3 lid 1 Awbi: bevoegd tot het geven van een machtiging tot binnentreden zijn onder meer de officier van justitie en de hulpofficier van justitie.",
            bronIds: ["awbi-hovj"],
          },
          {
            id: "c10-b2",
            label: "Verschil met burger: 'ieder' mag geen woning zonder toestemming betreden (art. 55 lid 1)",
            patronen: ["55 lid 1", "55, eerste lid", "een ieder", "burger", "met uitzondering van een woning"],
            toelichting:
              "Art. 55 lid 1 Sv: bij heterdaad van een misdrijf mag ieder ter aanhouding elke plaats betreden, met uitzondering van een woning zonder toestemming van de bewoner. Lid 2 geeft de opsporingsambtenaar die beperking niet.",
            bronIds: ["sv-55-1", "sv-55-2"],
          },
          {
            id: "c10-b3",
            label: "Bevel tot ophouden door HOvJ of OvJ na voorgeleiding",
            patronen: ["56a", "ophouden", "beveel", "bevel"],
            toelichting:
              "Art. 56a lid 1 Sv: na de voorgeleiding kan de hulpofficier of de officier van justitie bevelen dat de verdachte wordt opgehouden voor onderzoek.",
            bronIds: ["sv-56a-1"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "De machtiging tot binnentreden is schriftelijk en wordt zo mogelijk getoond (art. 2 lid 1 Awbi). Er was geen ernstig en onmiddellijk gevaar, dus de uitzondering van art. 2 lid 3 Awbi geldt niet. Het ophouden duurt ten hoogste negen uur; de tijd tussen middernacht en negen uur 's morgens telt niet mee (art. 56a lid 2). Voor het einde daarvan wordt Kai in vrijheid gesteld of in verzekering gesteld (lid 3). Tijdens het ophouden wordt hij verhoord volgens art. 29 en 29a Sv (lid 5). Na het binnentreden maakt Bas op ambtseed of -belofte een schriftelijk verslag (art. 10 lid 1 Awbi). Omdat hij binnentrad krachtens een machtiging van de hulpofficier, gaat het verslag uiterlijk op de vierde dag na het binnentreden naar die hulpofficier en ook naar de officier van justitie (art. 11 lid 1 Awbi). Mevrouw De Vries was niet thuis; zij krijgt uiterlijk op de vierde dag een afschrift, uitgereikt of toegezonden (art. 11 lid 2 Awbi).",
        kernpunten: [
          {
            id: "c10-f1",
            label: "Schriftelijke machtiging, zo mogelijk getoond; geen uitzondering wegens gevaar",
            patronen: ["schriftelijk", "getoond", "tonen", "machtiging"],
            toelichting:
              "Art. 2 lid 1 Awbi: schriftelijke machtiging, zo mogelijk getoond. Art. 2 lid 3 Awbi (geen machtiging bij ernstig en onmiddellijk gevaar) is hier niet van toepassing.",
            bronIds: ["awbi-2-1", "awbi-2-3"],
          },
          {
            id: "c10-f3",
            label: "Maximaal negen uur, nacht telt niet mee; daarna vrijheid of verzekering",
            patronen: ["negen uur", "9 uur", "middernacht", "in verzekering", "in vrijheid"],
            toelichting:
              "Art. 56a lid 2 Sv: ten hoogste negen uur bij een misdrijf waarvoor voorlopige hechtenis is toegelaten; de tijd tussen middernacht en negen uur 's morgens telt niet mee. Lid 3: daarna in vrijheid of in verzekering.",
            bronIds: ["sv-56a-2", "sv-56a-3"],
          },
          {
            id: "c10-f4",
            label: "Verslag binnentreden; naar HOvJ en OvJ; afschrift aan bewoner (art. 10 en 11 Awbi)",
            patronen: ["verslag", "afschrift", "vierde dag"],
            toelichting:
              "Art. 10 lid 1 Awbi: schriftelijk verslag op ambtseed of -belofte. Art. 11 lid 1: bij binnentreden krachtens machtiging uiterlijk op de vierde dag naar wie de machtiging gaf; was dat een hulpofficier, dan ook naar de officier van justitie. Art. 11 lid 2: afschrift aan de bewoner uiterlijk op de vierde dag (het vervolg van dat lid, hier niet uitgewerkt, kent een uitzondering).",
            bronIds: ["awbi-10-1", "awbi-11-1", "awbi-11-2"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "Het ophouden vindt plaats in het belang van het onderzoek (art. 56a lid 2 Sv). Dat onderzoek omvat onder meer de identificatie, de voorbereiding van het verhoor en het verhoor (lid 4). Zodra het onderzoek dat toelaat, wordt Kai in vrijheid of in verzekering gesteld; de negen uur zijn een maximum, geen standaard (lid 3). Ook bij de voorgeleiding toetst de hulpofficier de noodzaak van verdere vrijheidsbeneming (art. 53 lid 4 Sv).",
        kernpunten: [
          {
            id: "c10-p1",
            label: "Alleen in het belang van het onderzoek, en zoveel eerder als het onderzoek toelaat",
            patronen: ["belang van het onderzoek", "zoveel eerder", "zo snel", "maximum", "niet langer", "noodzaak", "proportion", "subsidiar"],
            toelichting:
              "Art. 56a lid 2 en lid 3 Sv: ophouden in het belang van het onderzoek, en de verdachte wordt vrijgelaten of in verzekering gesteld zoveel eerder als het onderzoek dat toelaat.",
            bronIds: ["sv-56a-2", "sv-56a-3", "sv-53-4"],
          },
        ],
      },
    ],
  },
  {
    id: "c11-inverzekeringstelling",
    titel: "Inverzekeringstelling na laptopdiefstal",
    niveau: ["hovj", "gemengd"],
    wetten: ["sv", "sr"],
    vraag:
      "Mag hulpofficier van justitie De Wit Ilse in verzekering stellen, en waaraan moet hij en de officier van justitie daarbij voldoen? Werk de vijf aspecten uit.",
    situatie: [
      "Maandag om 14.00 uur wordt Ilse (34) op een terras op heterdaad aangehouden voor de diefstal van een laptop uit de tas van een gast. Om 14.20 uur wordt zij voorgeleid aan hulpofficier van justitie De Wit, die haar laat ophouden voor onderzoek.",
      "Om 22.30 uur is het onderzoek nog niet klaar: twee getuigen moeten nog worden gehoord en de camerabeelden van het terras zijn nog niet bekeken. Ilse ontkent. Haar raadsman is op het bureau aanwezig.",
      "De Wit overweegt Ilse in verzekering te stellen.",
    ],
    bijlage: {
      titel: "Tijdlijn (fictief)",
      inhoud:
        "Ma 14.00 aanhouding op heterdaad (diefstal laptop). Ma 14.20 voorgeleiding HOvJ, ophouden voor onderzoek. Ma 22.30 onderzoek loopt nog: 2 getuigen, camerabeelden. Raadsman aanwezig.",
    },
    uitspraken: [],
    aspecten: [
      {
        key: "grondslag",
        modelantwoord:
          "De grondslag is art. 57 lid 1 Sv: de officier van justitie of de hulpofficier voor wie de verdachte wordt geleid, of die zelf de verdachte heeft aangehouden, kan, na hem verhoord te hebben, bevelen dat hij tijdens het onderzoek ter beschikking van de justitie zal blijven en daarvoor op een in het bevel aangeduide plaats in verzekering zal worden gesteld. Het feit is diefstal (art. 310 Sr).",
        kernpunten: [
          {
            id: "c11-g1",
            label: "Art. 57 lid 1 Sv: bevel tot inverzekeringstelling",
            patronen: ["57", "inverzekeringstelling", "in verzekering"],
            toelichting:
              "Art. 57 lid 1 Sv geeft de officier van justitie of de hulpofficier voor wie de verdachte wordt geleid de bevoegdheid, na verhoor, de inverzekeringstelling te bevelen.",
            bronIds: ["sv-57-1"],
          },
        ],
      },
      {
        key: "verdenking",
        modelantwoord:
          "Het bevel wordt slechts verleend in geval van een strafbaar feit waarvoor voorlopige hechtenis is toegelaten (art. 58 lid 1 Sv). Diefstal (art. 310 Sr, gevangenisstraf van ten hoogste vier jaren) valt onder art. 67 lid 1 onder a Sv. Daarnaast moet de inverzekeringstelling plaatsvinden in het belang van het onderzoek (art. 57 lid 1): hier moeten nog twee getuigen worden gehoord en camerabeelden worden bekeken.",
        kernpunten: [
          {
            id: "c11-v1",
            label: "Strafbaar feit waarvoor voorlopige hechtenis is toegelaten (art. 58 lid 1, art. 67)",
            patronen: ["voorlopige hechtenis", "voorloopige hechtenis", "58", "67", "vier jaar", "vier jaren"],
            toelichting:
              "Art. 58 lid 1 Sv: alleen bij een strafbaar feit waarvoor voorlopige hechtenis is toegelaten. Diefstal valt onder art. 67 lid 1 onder a Sv.",
            bronIds: ["sv-58-1", "sv-67-1", "sr-310"],
          },
          {
            id: "c11-v2",
            label: "In het belang van het onderzoek (getuigen, camerabeelden)",
            patronen: ["belang van het onderzoek", "onderzoeksbelang", "getuige", "camera"],
            toelichting:
              "Art. 57 lid 1 Sv: inverzekeringstelling vindt plaats in het belang van het onderzoek. Hier: getuigen horen en camerabeelden bekijken.",
            bronIds: ["sv-57-1"],
          },
        ],
      },
      {
        key: "bevoegd",
        modelantwoord:
          "De Wit is de hulpofficier voor wie Ilse is geleid, en mag dus het bevel geven (art. 57 lid 1). Hij geeft van zijn bevel onverwijld kennis aan de officier van justitie (lid 4). Verlenging van de inverzekeringstelling kan alleen de officier van justitie bevelen, bij dringende noodzakelijkheid, eenmaal voor ten hoogste drie dagen (art. 58 lid 2). De hulpofficier kan dat niet zelf; hij kan de officier van justitie voorstellen de inverzekeringstelling te verlengen (art. 58 lid 3).",
        kernpunten: [
          {
            id: "c11-b1",
            label: "HOvJ mag bevelen; onverwijld kennis geven aan de OvJ (art. 57 lid 4)",
            patronen: ["onverwijld kennis", "kennis aan de officier", "kennisgeving", "57 lid 4", "57, vierde lid"],
            toelichting:
              "Art. 57 lid 4 Sv: de hulpofficier geeft van zijn bevel onverwijld kennis aan de officier van justitie.",
            bronIds: ["sv-57-4"],
          },
          {
            id: "c11-b2",
            label: "Verlenging alleen door de OvJ, eenmaal, ten hoogste drie dagen, bij dringende noodzakelijkheid",
            patronen: ["verleng", "dringende noodzakelijkheid", "eenmaal"],
            toelichting:
              "Art. 58 lid 2 Sv: bij dringende noodzakelijkheid kan het bevel door de officier van justitie eenmaal voor ten hoogste drie dagen worden verlengd.",
            bronIds: ["sv-58-2", "sv-58-3"],
          },
        ],
      },
      {
        key: "vorm",
        modelantwoord:
          "De Wit verhoort Ilse eerst (art. 57 lid 1). Zij mag zich daarbij door haar raadsman laten bijstaan, en de raadsman krijgt de gelegenheid de nodige opmerkingen te maken (lid 2). Van het verhoor maakt De Wit proces-verbaal op, dat bij de processtukken wordt gevoegd (lid 3). Het bevel is gedagtekend en ondertekend (art. 59 lid 1), omschrijft zo nauwkeurig mogelijk het strafbare feit, de grond en de omstandigheden die tot die grond hebben geleid (lid 2), en wijst Ilse met name aan (lid 3). Zij krijgt onverwijld een afschrift (lid 4). Het bevel geldt ten hoogste drie dagen (art. 58 lid 2). Uiterlijk binnen drie dagen en achttien uur na de aanhouding wordt Ilse voor de rechter-commissaris geleid (art. 59a lid 1): aanhouding maandag 14.00 uur, dus uiterlijk vrijdag 08.00 uur.",
        kernpunten: [
          {
            id: "c11-f1",
            label: "Eerst verhoor, met bijstand van de raadsman; proces-verbaal van het verhoor",
            patronen: ["verhoor", "verhoord", "raadsman", "opmerkingen", "proces-verbaal", "proces verbaal"],
            toelichting:
              "Art. 57 lid 1, 2 en 3 Sv: bevel na verhoor; de verdachte mag zich door een raadsman laten bijstaan, die opmerkingen mag maken; van het verhoor wordt proces-verbaal opgemaakt.",
            bronIds: ["sv-57-1", "sv-57-2", "sv-57-3"],
          },
          {
            id: "c11-f2",
            label: "Bevel gedagtekend, ondertekend, met feit, grond en omstandigheden; afschrift onverwijld",
            patronen: ["gedagtekend", "gedagteekend", "ondertekend", "onderteekend", "afschrift", "omschrijf", "grond"],
            toelichting:
              "Art. 59 lid 1 t/m 4 Sv: het bevel is gedagtekend en ondertekend, omschrijft feit, grond en omstandigheden, wijst de verdachte aan, en de verdachte krijgt onverwijld een afschrift.",
            bronIds: ["sv-59-1", "sv-59-2", "sv-59-3", "sv-59-4"],
          },
          {
            id: "c11-f3",
            label: "Ten hoogste drie dagen; voor de RC binnen drie dagen en achttien uur na aanhouding",
            patronen: ["drie dagen", "3 dagen", "achttien uur", "18 uur", "rechter-commissaris", "rechter commissaris", "vrijdag"],
            toelichting:
              "Art. 58 lid 2 Sv: ten hoogste drie dagen van kracht. Art. 59a lid 1 Sv: uiterlijk binnen drie dagen en achttien uur na de aanhouding voor de rechter-commissaris. Maandag 14.00 uur + 3 dagen en 18 uur = vrijdag 08.00 uur.",
            bronIds: ["sv-58-2", "sv-59a-1"],
          },
        ],
      },
      {
        key: "proportionaliteit",
        modelantwoord:
          "Inverzekeringstelling mag alleen in het belang van het onderzoek (art. 57 lid 1). Zodra dat belang het toelaat, gelast de hulpofficier (art. 58 lid 3) of de officier van justitie (art. 57 lid 5) de invrijheidstelling. Zijn de getuigen gehoord en de beelden bekeken, dan is er geen grond meer om Ilse vast te houden, ook als de drie dagen nog niet om zijn. De termijnen zijn maxima, geen standaard.",
        kernpunten: [
          {
            id: "c11-p1",
            label: "Invrijheidstelling zodra het onderzoeksbelang dat toelaat",
            patronen: ["zodra", "invrijheidstelling", "in vrijheid", "maximum", "maxima", "proportion", "subsidiar", "niet langer"],
            toelichting:
              "Art. 57 lid 5 en art. 58 lid 3 Sv: zodra het belang van het onderzoek dit toelaat, gelast de officier van justitie of de hulpofficier de invrijheidstelling.",
            bronIds: ["sv-57-5", "sv-58-3"],
          },
        ],
      },
    ],
  },
];

export const getCasus = (id: string) => CASUS_POOL.find((c) => c.id === id);
