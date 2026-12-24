export interface CityISP {
  name: string;
  tech: string;
  typicalSpeed: string;
  dnsTip: string;
}

export interface CityLatencyRow {
  route: string;
  avgMs: string;
  jitterMs: string;
  stability: string;
}

export interface CityData {
  slug: string;
  name: string;
  region: string;
  population: string;
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  nearestIXP: string;
  avgLatencyMs: string;
  heroSummary: string;
  networkNarrative: string;
  localISPs: CityISP[];
  latencyBenchmarks: CityLatencyRow[];
  localSportsContext: string;
  districts: string[];
  cityReview: {
    author: string;
    district: string;
    plan: string;
    datePublished: string;
    text: string;
  };
  cityFaqs: Array<{ question: string; answer: string }>;
}

export const CITIES: CityData[] = [
  {
    slug: 'riga',
    name: 'Rīga',
    region: 'Rīgas reģions',
    population: '~605 000',
    keyword: 'iptv rīga',
    metaTitle: 'IPTV Rīga — 4K HDR stabilitāte Tet, Balticom un Bite tīklos',
    metaDescription:
      '4K IPTV Rīgā ar 2–4 ms LIX maršrutēšanu, Anti-Freeze™ stabilitāti Tet, Balticom, Bite un LMT tīklos, tūlītēju pieslēgšanu un 24h garantiju.',
    nearestIXP: 'LIX (Latvian Internet eXchange) & GLV-IX Rīga',
    avgLatencyMs: '2–4 ms',
    heroSummary:
      'Rīgā atrodas Baltijas galvenie interneta apmaiņas mezgli LIX un GLV-IX, kas ļauj 4K HEVC straumēm sasniegt jūsu Smart TV vai TiviMate ar 2–4 ms aizturi un bez vakara pārslodzes.',
    networkNarrative:
      'Daudzdzīvokļu rajonos kā Purvciems, Imanta, Pļavnieki un Teika galvenais buferizācijas cēlonis nav interneta ātrums, bet gan pārslogots 2.4 GHz Wi-Fi ēters. Pieslēdzot Smart TV caur Ethernet kabeli vai 5 GHz kanālu un izmantojot Cloudflare 1.1.1.1 DNS, Rīgas optiskie pieslēgumi nodrošina stabilu 4K 50/60fps attēlu pat pie 50+ Mbps mājsaimniecības slodzes.',
    localISPs: [
      {
        name: 'Tet (optiskais internets)',
        tech: 'FTTH optika līdz 1–10 Gbps',
        typicalSpeed: '300–1000 Mbps',
        dnsTip: 'Ieteicams pārslēgt rūtera DNS uz 1.1.1.1 / 1.0.0.1 un izslēgt UPnP konfliktus Smart TV.',
      },
      {
        name: 'Balticom',
        tech: 'Simetriskā FTTB/FTTH optika',
        typicalSpeed: '500–1000 Mbps',
        dnsTip: 'Lieliska tiešā LIX sasaiste; TiviMate lietotnē atstājiet bufera lielumu "Mazs" ātrai kanālu pārslēgšanai.',
      },
      {
        name: 'Bite Latvija (ex-Baltcom)',
        tech: 'Optika / Coax un 5G mājas internets',
        typicalSpeed: '100–1000 Mbps',
        dnsTip: 'Coax un 5G lietotājiem iesakām 5 GHz Wi-Fi joslu vai LAN savienojumu stabilai 4K bitreita plūsmai.',
      },
      {
        name: 'LMT 5G Mājas internets',
        tech: '5G FWA bezvadu pieslēgums',
        typicalSpeed: '150–600 Mbps',
        dnsTip: 'Novietojiet 5G rūteri pie loga ar labu signāla līmeni un aktivizējiet HEVC aparatūras dekodēšanu.',
      },
    ],
    latencyBenchmarks: [
      { route: 'Rīga → LIX Edge Node', avgMs: '2.4 ms', jitterMs: '0.4 ms', stability: '99.98%' },
      { route: 'Rīga → GLV-IX / Baltijas CDN', avgMs: '3.8 ms', jitterMs: '0.6 ms', stability: '99.95%' },
      { route: 'Rīga → Stokholma (Netnod backup)', avgMs: '11.2 ms', jitterMs: '1.1 ms', stability: '99.92%' },
      { route: 'Rīga → Frankfurte (DE-CIX failover)', avgMs: '24.6 ms', jitterMs: '1.8 ms', stability: '99.90%' },
    ],
    localSportsContext:
      'Lielo Eiropas futbola vakaru un Rīgas derbiju laikā galvaspilsētā vakara datplūsma starp 21:00 un 23:30 pieaug vairāk nekā divkārt. Mūsu Anti-Freeze™ slodzes balansētāji automātiski sadala Rīgas pieprasījumus pa vairākiem rezerves mezgliem, lai tiešraides spēles un 4K sporta pārraides neapstātos izšķirošajos brīžos.',
    districts: [
      'Centrs',
      'Klusais centrs',
      'Teika',
      'Purvciems',
      'Pļavnieki',
      'Imanta',
      'Zolitūde',
      'Āgenskalns',
      'Mežaparks',
      'Jugla',
      'Sarkandaugava',
      'Ziepniekkalns',
    ],
    cityReview: {
      author: 'Kristaps Ozoliņš',
      district: 'Teika, Rīga',
      plan: '12 mēnešu plāns (€55)',
      datePublished: '2026-11-21',
      text: 'Teikā uz Balticom 1 Gbps optikas 4K sporta pārraides un kino iet ar 3 ms aizturi bez nevienas pauzes. Pārgājām no dārga dekodera līguma un ietaupām vairāk nekā 200 EUR gadā.',
    },
    cityFaqs: [
      {
        question: 'Vai IPTV Rīgā strādā ar Tet un Balticom optisko internetu bez VPN?',
        answer:
          'Jā. Mūsu malas serveri ir optimizēti tiešai maršrutēšanai caur LIX un Eiropas tranzīta punktiem, tāpēc Tet, Balticom, Bite un LMT tīklos Rīgā VPN parasti nav nepieciešams.',
      },
      {
        question: 'Kāds interneta ātrums Rīgā nepieciešams 4K HDR skatīšanai?',
        answer:
          'Stabilai 4K Ultra HD 50/60fps HEVC plūsmai pietiek ar 25–30 Mbps. Lielākā daļa Rīgas optisko un 5G pieslēgumu piedāvā 100–1000 Mbps, tāpēc resurss ir ar lielu rezervi.',
      },
      {
        question: 'Kāpēc daudzdzīvokļu mājā Purvciemā vai Imantā labāk lietot Ethernet?',
        answer:
          'Blīvi apdzīvotos Rīgas mikrorajonos vienā kāpņu telpā darbojas desmitiem Wi-Fi rūteru, radot 2.4 GHz traucējumus. LAN kabelis vai 5 GHz Wi-Fi novērš pakešu zudumus un buferizāciju.',
      },
      {
        question: 'Cik ātri notiek IPTV pieslēgšana Rīgā?',
        answer:
          'Pieslēgšana ir pilnībā digitāla — bez meistara izsaukuma. Pēc izvēlētā plāna apstiprināšanas WhatsApp jūs saņemat M3U vai Xtream Codes piekļuvi 2 minūšu laikā.',
      },
    ],
  },
  {
    slug: 'daugavpils',
    name: 'Daugavpils',
    region: 'Latgales reģions',
    population: '~78 000',
    keyword: 'iptv daugavpils',
    metaTitle: 'IPTV Daugavpils — 4K stabilitāte Dautkom, Tet un Bite tīklos',
    metaDescription:
      'Stabils 4K IPTV Daugavpilī ar latviešu, krievu un angļu satura komfortu. Optimizēts Dautkom, Tet, Bite un LMT lietotājiem ar 24h garantiju.',
    nearestIXP: 'LIX Rīga (caur Latgales optisko maģistrāli)',
    avgLatencyMs: '7–11 ms',
    heroSummary:
      'Daugavpils mājsaimniecībām svarīga ir gan augsta 4K stabilitāte vietējos Dautkom un Tet tīklos, gan ērta latviešu, krievu un starptautiskā satura pieejamība vienā TiviMate vai Smart TV saskarnē.',
    networkNarrative:
      'Latgales reģiona maģistrālais savienojums ar Rīgas LIX mezglu nodrošina stabilu 7–11 ms reakcijas laiku. Daugavpils dzīvokļos Jaunbūvē un Ķīmiķu ciematā bieži tiek izmantoti vietējie Dautkom un Tet optikas maršrutētāji — iesakām vienreiz nomainīt noklusējuma ISP DNS uz 1.1.1.1 vai 8.8.8.8, lai EPG un 4K plūsmas ielādētos acumirklī.',
    localISPs: [
      {
        name: 'Dautkom',
        tech: 'Vietējā optika un kabeļtīkls',
        typicalSpeed: '100–500 Mbps',
        dnsTip: 'Iestatiet DNS 1.1.1.1 un TiviMate atskaņotājā ieslēdziet Xtream Codes API, lai EPG sinhronizētos bez aizkaves.',
      },
      {
        name: 'Tet (Latgales optika / DSL)',
        tech: 'FTTH optika / VDSL',
        typicalSpeed: '50–1000 Mbps',
        dnsTip: 'VDSL adresēs izmantojiet Full HD 1080p plūsmas vai pieslēdziet TV ar LAN kabeli, lai stabilizētu bitreitu.',
      },
      {
        name: 'Bite Latvija 5G',
        tech: '4G+ / 5G mājas internets',
        typicalSpeed: '80–350 Mbps',
        dnsTip: 'Pārbaudiet 5G modema signāla stiprumu (RSRP) un izmantojiet 5 GHz Wi-Fi savienojumu līdz televizoram.',
      },
      {
        name: 'LMT Mājas internets',
        tech: '4G / 5G bezvadu tīkls',
        typicalSpeed: '100–400 Mbps',
        dnsTip: 'Stabils pārklājums Grīvā un piepilsētās; ieteicams rūterī piešķirt Smart TV prioritāru QoS joslu.',
      },
    ],
    latencyBenchmarks: [
      { route: 'Daugavpils → LIX Rīga maģistrāle', avgMs: '7.8 ms', jitterMs: '0.9 ms', stability: '99.94%' },
      { route: 'Daugavpils → Baltijas CDN Edge', avgMs: '9.4 ms', jitterMs: '1.1 ms', stability: '99.93%' },
      { route: 'Daugavpils → Varšava / Centrāleiropa', avgMs: '19.5 ms', jitterMs: '1.6 ms', stability: '99.91%' },
      { route: 'Daugavpils → Frankfurte rezerves mezgls', avgMs: '29.2 ms', jitterMs: '2.0 ms', stability: '99.90%' },
    ],
    localSportsContext:
      'Daugavpils līdzjutēji aktīvi seko gan Latvijas Virslīgas spēlēm, gan starptautiskajiem hokeja, basketbola un Čempionu līgas turnīriem. Mūsu Eiropas rezerves CDN mezgli neļauj bildei sastingt piektdienas un svētdienas vakaros, kad Latgales reģionālais tīkls sasniedz dienas maksimālo noslodzi.',
    districts: [
      'Centrs',
      'Jaunbūve',
      'Ķīmiķu ciemats',
      'Jaunā Forštate',
      'Grīva',
      'Esplanāde',
      'Gajoks',
      'Ruģeļi',
      'Cietoksnis',
      'Mežciems',
    ],
    cityReview: {
      author: 'Sergejs Ivanovs',
      district: 'Jaunbūve, Daugavpils',
      plan: '12 mēnešu plāns (€55)',
      datePublished: '2026-11-11',
      text: 'Dautkom internetā Daugavpilī viss strādā nevainojami — gan latviešu, gan krievu audio celiņi un skaidrs EPG. Atbalsts palīdzēja 3 minūtēs sakonfigurēt TiviMate.',
    },
    cityFaqs: [
      {
        question: 'Vai IPTV Daugavpilī darbojas ar Dautkom internetu?',
        answer:
          'Jā, pakalpojums pilnībā darbojas Dautkom, Tet, Bite un LMT tīklos. Nav nepieciešami papildu vadi — pietiek ar Smart TV lietotni, Firestick vai Android TV kastīti.',
      },
      {
        question: 'Vai atbalsts palīdz uzstādīt IPTV krievu un latviešu valodā?',
        answer:
          'Jā, mūsu 24/7 WhatsApp komanda palīdz gan latviešu, gan krievu un angļu valodā. Varat arī skatīt mūsu detalizēto krievu valodas M3U/TiviMate ceļvedi.',
      },
      {
        question: 'Kāds plāns ir izdevīgākais Daugavpils ģimenēm?',
        answer:
          'Vislielākā daļa lietotāju izvēlas 12 mēnešu plānu par €55 (€4.58/mēn.), jo tas ietaupa 43% salīdzinājumā ar ikmēneša maksājumu un iekļauj 24h garantiju.',
      },
      {
        question: 'Ko darīt, ja privātmājā Grīvā ir tikai 4G/5G internets?',
        answer:
          'Ar 20+ Mbps 4G/5G ātrumu pietiek stabilai Full HD un 4K skatīšanai. Ieteicams pievienot Smart TV ar Ethernet kabeli pie 5G rūtera un izvēlēties HEVC/H.265 dekodēšanu.',
      },
    ],
  },
  {
    slug: 'liepaja',
    name: 'Liepāja',
    region: 'Kurzemes reģions',
    population: '~67 000',
    keyword: 'iptv liepāja',
    metaTitle: 'IPTV Liepāja — 4K HDR stabilitāte Ostkom, Tet un LMT tīklos',
    metaDescription:
      '4K Ultra HD IPTV Liepājā un Kurzemē ar 5–9 ms maršrutēšanu caur LIX, Ostkom un Tet optikas padomiem, tūlītēju pieslēgšanu un 24h garantiju.',
    nearestIXP: 'LIX Rīga (caur Kurzemes optisko gredzenu)',
    avgLatencyMs: '5–9 ms',
    heroSummary:
      'Liepājā optiskais gredzens savieno Ostkom, Tet un Bite tīklus tieši ar Rīgas LIX un Skandināvijas mezgliem, garantējot 5–9 ms latentumu un nemainīgu 4K HDR kvalitāti piekrastes vējainajos vakaros.',
    networkNarrative:
      'Salīdzinot ar satelīta šķīvjiem, kurus Liepājas piekrastes vētras un stiprs lietus regulāri traucē, optiskā un 5G IPTV straumēšana ir pilnībā neatkarīga no laikapstākļiem. Vecliepājā un Ezerkrastā Ostkom un Tet FTTH nodrošina pietiekamu joslas platumu vairākām 4K ierīcēm vienlaikus.',
    localISPs: [
      {
        name: 'Ostkom',
        tech: 'Vietējā FTTH/FTTB optika Liepājā',
        typicalSpeed: '100–1000 Mbps',
        dnsTip: 'Zema aizture uz Rīgu; ieteicams izmantot 5 GHz Wi-Fi vai tiešu LAN pieslēgumu Samsung/LG Smart TV.',
      },
      {
        name: 'Tet (Kurzemes optika)',
        tech: 'FTTH optika līdz 1 Gbps',
        typicalSpeed: '250–1000 Mbps',
        dnsTip: 'Rūterī aktivizējiet 1.1.1.1 DNS un izmantojiet Xtream Codes pieslēguma metodi ātrākai VOD/EPG ielādei.',
      },
      {
        name: 'LMT 5G Mājas internets',
        tech: '5G bezvadu pārklājums Kurzemē',
        typicalSpeed: '120–500 Mbps',
        dnsTip: 'Piemērots Karostas un privātmāju rajoniem; ieteicams ārējais 5G rūteris maksimālai stabilitātei.',
      },
      {
        name: 'Bite Latvija',
        tech: 'Optika / 5G mājas internets',
        typicalSpeed: '100–500 Mbps',
        dnsTip: 'Iestatiet bufera līmeni TiviMate uz "Normāls", ja skatāties caur mobilo 5G rūteri piekrastē.',
      },
    ],
    latencyBenchmarks: [
      { route: 'Liepāja → LIX Rīga optiskais gredzens', avgMs: '5.8 ms', jitterMs: '0.7 ms', stability: '99.96%' },
      { route: 'Liepāja → Baltijas Edge CDN', avgMs: '7.4 ms', jitterMs: '0.9 ms', stability: '99.94%' },
      { route: 'Liepāja → Stokholma (Ziemeļeiropa)', avgMs: '14.9 ms', jitterMs: '1.2 ms', stability: '99.92%' },
      { route: 'Liepāja → Frankfurte DE-CIX', avgMs: '27.8 ms', jitterMs: '1.7 ms', stability: '99.90%' },
    ],
    localSportsContext:
      'Liepājas sporta skatītājiem nedēļas nogalēs svarīga ir nepārtraukta tiešraižu stabilitāte gan nacionālā futbola un basketbola mačos, gan Eiropas kausu vakaros. Mūsu Anti-Freeze™ CDN nodrošina vienmērīgu 50/60fps kustības plūdumu bez kadru izkrišanas.',
    districts: [
      'Vecliepāja',
      'Jaunliepāja',
      'Ezerkrasts',
      'Dienvidrietumu rajons',
      'Karosta',
      'Ziemeļu priekšpilsēta',
      'Zaļā birze',
      'Tosmare',
      'Jaunā pasaule',
    ],
    cityReview: {
      author: 'Guntis Vītols',
      district: 'Ezerkrasts, Liepāja',
      plan: '6 mēnešu plāns (€30)',
      datePublished: '2026-11-26',
      text: 'Beidzot vairs nav jāuztraucas par satelīta signāla zudumu piekrastes vētrās. Ezerkrastā uz Ostkom optikas 4K sports un kino darbojas perfekti.',
    },
    cityFaqs: [
      {
        question: 'Vai Liepājas vētras un laikapstākļi ietekmē IPTV signālu?',
        answer:
          'Nē. Atšķirībā no satelīttelevīzijas, IPTV tiek piegādāts caur pazemes optisko šķiedru (Ostkom, Tet) vai stabilu 5G tīklu, tāpēc vējš un sniegs attēlu neietekmē.',
      },
      {
        question: 'Vai IPTV strādā uz Samsung un LG televizoriem Liepājā?',
        answer:
          'Jā. Visos modernajos Samsung Tizen un LG webOS televizoros var uzstādīt IBO Player vai SmartOne un aktivizēt abonementu 2 minūšu laikā.',
      },
      {
        question: 'Vai varu izmēģināt pakalpojumu Liepājā pirms 12 mēnešu plāna?',
        answer:
          'Jā, varat sākt ar 1 mēneša plānu par €8 bez automātiskas pagarināšanas, kā arī visiem plāniem ir spēkā 24 stundu naudas atmaksas garantija.',
      },
      {
        question: 'Kuru protokolu izvēlēties Ostkom un Tet lietotājiem — M3U vai Xtream Codes?',
        answer:
          'Iesakām Xtream Codes, jo tas ātrāk ielādē kategorijas, automātiski atjauno EPG grafiku un patērē mazāk televizora operatīvās atmiņas.',
      },
    ],
  },
  {
    slug: 'jelgava',
    name: 'Jelgava',
    region: 'Zemgales reģions',
    population: '~55 000',
    keyword: 'iptv jelgava',
    metaTitle: 'IPTV Jelgava — 4K IPTV pieslēgums Tet, Balticom un Bite tīklos',
    metaDescription:
      '4K IPTV Jelgavā ar 3–6 ms Rīga–Zemgale maršrutēšanu, ideāli piemērots ģimenēm un studentiem uz Smart TV, Firestick un portatīvajiem datoriem.',
    nearestIXP: 'LIX Rīga (Zemgales optiskais koridors)',
    avgLatencyMs: '3–6 ms',
    heroSummary:
      'Jelgavas tuvums Rīgas LIX mezglam (tikai 40 km pa tiešo optisko koridoru) sniedz 3–6 ms ping rādītājus Tet, Balticom un Bite tīklos — ideāli gan ģimenes Smart TV, gan studentu Firestick un datoriem.',
    networkNarrative:
      'Jelgavā īpaši izplatīta ir jauktā lietošana: lielais 4K Smart TV viesistabā un portatīvie datori vai Android planšetes studentu dzīvokļos RAF masīvā un Pārlielupē. Pateicoties zemajam 3–6 ms latentumam līdz LIX, kanālu pārslēgšanās aizņem zem 0.8 sekundēm.',
    localISPs: [
      {
        name: 'Tet (Zemgales FTTH)',
        tech: 'Optiskais internets līdz 1 Gbps',
        typicalSpeed: '250–1000 Mbps',
        dnsTip: 'Stabils savienojums visā Jelgavas centrā un Pārlielupē; iestatiet Cloudflare 1.1.1.1 DNS rūterī.',
      },
      {
        name: 'Balticom',
        tech: 'Ātrgaitas daudzdzīvokļu optika',
        typicalSpeed: '300–1000 Mbps',
        dnsTip: 'RAF masīva un centra mājās nodrošina stabilu 4K 60fps plūsmu bez papildu buferizācijas.',
      },
      {
        name: 'Bite Latvija (ex-Baltcom)',
        tech: 'Optika un 5G mājas pieslēgums',
        typicalSpeed: '100–500 Mbps',
        dnsTip: 'Ieteicams 5 GHz Wi-Fi vai LAN vads, ja mājā vienlaikus tiek straumēts video un spēlētas tiešsaistes spēles.',
      },
      {
        name: 'LMT 5G',
        tech: '5G mājas un mobilais internets',
        typicalSpeed: '100–450 Mbps',
        dnsTip: 'Ērts risinājums Jelgavas privātmāju rajonos (Valdeka, Cukurfabrika) ar vienmērīgu 5G pārklājumu.',
      },
    ],
    latencyBenchmarks: [
      { route: 'Jelgava → LIX Rīga tiešais koridors', avgMs: '3.6 ms', jitterMs: '0.5 ms', stability: '99.97%' },
      { route: 'Jelgava → Baltijas CDN Edge', avgMs: '5.1 ms', jitterMs: '0.7 ms', stability: '99.95%' },
      { route: 'Jelgava → Stokholma (Netnod)', avgMs: '12.4 ms', jitterMs: '1.1 ms', stability: '99.92%' },
      { route: 'Jelgava → Frankfurte DE-CIX', avgMs: '25.8 ms', jitterMs: '1.8 ms', stability: '99.90%' },
    ],
    localSportsContext:
      'Jelgavas līdzjutēji aktīvi seko Zemgales un Eiropas futbola, hokeja un basketbola spēlēm. Mūsu 50/60fps sporta kodēšana novērš izplūdušu bumbu kustībā un saglabā stabilu plūsmu arī tad, kad vakara stundās tīklu izmanto tūkstošiem Zemgales mājsaimniecību.',
    districts: [
      'Centrs',
      'Pārlielupe',
      'RAF masīvs',
      'Satiksmes ielas rajons',
      'Cukurfabrika',
      'Valdeka',
      'Alunāna parks',
      'Romas krogs',
    ],
    cityReview: {
      author: 'Mārtiņš Zariņš',
      district: 'Pārlielupe, Jelgava',
      plan: '12 mēnešu plāns (€55)',
      datePublished: '2026-12-03',
      text: 'Pārlielupē uz Tet optikas viss slēdzas zibenīgi. Skatos gan uz LG Smart TV mājās, gan paņemu Firestick līdzi uz brīvdienām — nekādu piesaistes līgumu.',
    },
    cityFaqs: [
      {
        question: 'Vai IPTV Jelgavā var lietot arī uz datora vai planšetes?',
        answer:
          'Jā. Varat izmantot VLC Media Player, Kodi vai SFVIP uz Windows/macOS, kā arī UHF vai IPTV Smarters uz iPad un Android planšetēm.',
      },
      {
        question: 'Cik maksā IPTV Jelgavā bez dekodera nomas?',
        answer:
          'Mums nav nekādas dekoderu nomas vai uzstādīšanas maksas. Cenas ir fiksētas: €8 (1 mēn.), €20 (3 mēn.), €30 (6 mēn.) vai €55 (12 mēn. — tikai €4.58/mēn.).',
      },
      {
        question: 'Kāpēc Jelgavā ping uz CDN ir tik zems?',
        answer:
          'Jelgava ir savienota ar Rīgas LIX interneta apmaiņas punktu pa tiešu augstas kapacitātes optisko maģistrāli, kas nodrošina 3–6 ms reakcijas laiku.',
      },
      {
        question: 'Vai varu izmantot vienu kontu, pārvācoties no Jelgavas uz Rīgu?',
        answer:
          'Jā, pakalpojums nav piesaistīts jūsu fiziskajai adresei vai konkrētam ISP — tas darbojas jebkurā adresē Latvijā un ceļojumos.',
      },
    ],
  },
  {
    slug: 'jurmala',
    name: 'Jūrmala',
    region: 'Rīgas līča piekraste',
    population: '~51 000',
    keyword: 'iptv jūrmala',
    metaTitle: 'IPTV Jūrmala — 4K HDR Smart TV un Apple TV risinājums piekrastē',
    metaDescription:
      'Premium 4K IPTV Jūrmalā (Majori, Dzintari, Bulduri, Kauguri) ar 2–5 ms Rīgas mezgla pieslēgumu, ideāls privātmājām un sezonas apartamentiem.',
    nearestIXP: 'LIX & GLV-IX Rīga (Rīgas metropoles gredzens)',
    avgLatencyMs: '2–5 ms',
    heroSummary:
      'Jūrmalas privātmājām un apartamentiem no Bulduriem līdz Kauguriem mūsu 4K IPTV nodrošina 2–5 ms savienojumu bez garajiem gada līgumiem — ideāli gan pastāvīgajiem iedzīvotājiem, gan sezonas mājokļiem.',
    networkNarrative:
      'Jūrmalā liela daļa mājsaimniecību izvēlas 65–85 collu OLED televizorus un Apple TV 4K sistēmas, kurās zema bitreita straumes uzreiz izskatās graudainas. Mūsu H.265/HEVC 4K HDR plūsmas un metropoles LIX tuvums garantē studijas līmeņa asumu Tet, Elektrons S un LMT 5G tīklos.',
    localISPs: [
      {
        name: 'Tet optika Jūrmalā',
        tech: 'FTTH optika privātmājām un apartamentiem',
        typicalSpeed: '250–1000 Mbps',
        dnsTip: 'Lieliem mājokļiem iesakām Mesh Wi-Fi sistēmu ar 5 GHz atzaru vai Ethernet pieslēgumu līdz Apple TV / Smart TV.',
      },
      {
        name: 'Elektrons S',
        tech: 'Reģionālais optiskais tīkls (Kauguri, Sloka, Dubulti)',
        typicalSpeed: '100–500 Mbps',
        dnsTip: 'Zema aizture uz Rīgu; iestatiet 1.1.1.1 DNS ātrākai EPG un 4K plūsmu sinhronizācijai.',
      },
      {
        name: 'LMT 5G Mājas internets',
        tech: '5G FWA piekrastes un priežu zonās',
        typicalSpeed: '150–500 Mbps',
        dnsTip: 'Priežu zonās privātmājās iesakām rūteri pie augšstāva loga, lai saglabātu stabilu 4K bitreitu.',
      },
      {
        name: 'Bite Latvija',
        tech: 'Optika un 5G',
        typicalSpeed: '100–500 Mbps',
        dnsTip: 'Ideāli sezonas dzīvokļiem — savienojiet ar mūsu elastīgajiem 1, 3 vai 6 mēnešu plāniem bez līgumsoda.',
      },
    ],
    latencyBenchmarks: [
      { route: 'Jūrmala → LIX Rīga metropoles mezgls', avgMs: '2.9 ms', jitterMs: '0.5 ms', stability: '99.97%' },
      { route: 'Jūrmala → GLV-IX / Baltijas CDN', avgMs: '4.2 ms', jitterMs: '0.6 ms', stability: '99.95%' },
      { route: 'Jūrmala → Stokholma (Netnod)', avgMs: '11.8 ms', jitterMs: '1.0 ms', stability: '99.92%' },
      { route: 'Jūrmala → Frankfurte DE-CIX', avgMs: '25.1 ms', jitterMs: '1.7 ms', stability: '99.90%' },
    ],
    localSportsContext:
      'Vasaras sezonā un nedēļas nogalēs iedzīvotāju skaits Jūrmalā pieaug, palielinot slodzi piekrastes bāzes stacijās. Mūsu adaptīvā Anti-Freeze™ CDN tehnoloģija pielāgojas tīkla svārstībām un nodrošina plūstošu 4K sporta un kino skatīšanos bez pārtraukumiem.',
    districts: [
      'Majori',
      'Dzintari',
      'Bulduri',
      'Dubulti',
      'Lielupe',
      'Melluži',
      'Asari',
      'Vaivari',
      'Kauguri',
      'Sloka',
    ],
    cityReview: {
      author: 'Viktorija L.',
      district: 'Bulduri, Jūrmala',
      plan: '12 mēnešu plāns (€55)',
      datePublished: '2026-12-12',
      text: 'Bulduros uz 75 collu OLED televizora un Apple TV 4K kvalitāte ir izcila. Ļoti novērtēju, ka nav jāvelk papildu kabeļi un nav jāslēdz ilgtermiņa līgums.',
    },
    cityFaqs: [
      {
        question: 'Vai Jūrmalas vasaras mājoklim var pieslēgt IPTV tikai uz 1 vai 3 mēnešiem?',
        answer:
          'Jā! Mūsu 1 mēneša (€8) un 3 mēnešu (€20) plāni darbojas bez līgumiem un bez automātiskas pagarināšanas — ideāli sezonas uzturēšanai Jūrmalā.',
      },
      {
        question: 'Kura lietotne ir labākā Apple TV 4K lietotājiem Jūrmalā?',
        answer:
          'Apple TV 4K vislabāk darbojas ar UHF vai GSE Smart IPTV, izmantojot mūsu Xtream Codes pieslēgumu, kas atbalsta pilnu EPG un 4K HDR aparatūras dekodēšanu.',
      },
      {
        question: 'Vai pakalpojums strādā Elektrons S tīklā Kauguros un Slokā?',
        answer:
          'Jā, Elektrons S, Tet, Bite un LMT tīklos Jūrmalā pieslēgums darbojas uzreiz ar 2–5 ms maršrutēšanu uz Rīgas LIX.',
      },
      {
        question: 'Vai atbalsts runā latviešu, krievu un angļu valodā?',
        answer:
          'Jā, nodrošinām 24/7 konsultācijas un palīdzību uzstādīšanā visās trīs valodās caur WhatsApp un e-pastu.',
      },
    ],
  },
];

export function getCityBySlug(slug: string): CityData | undefined {
  return CITIES.find((c) => c.slug === slug);
}
