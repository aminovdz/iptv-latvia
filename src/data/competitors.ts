export interface ComparisonRow {
  feature: string;
  ours: string;
  theirs: string;
}

export interface CompetitorData {
  slug: string;
  name: string;
  domain: string;
  category: string;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  verdict: string;
  weaknesses: string[];
  advantages: string[];
  rows: ComparisonRow[];
  faqs: Array<{ question: string; answer: string }>;
}

export const COMPETITORS: CompetitorData[] = [
  {
    slug: 'iptvlatvija-com',
    name: 'IPTVLatvija.com',
    domain: 'iptvlatvija.com',
    category: 'Tiešsaistes IPTV pakalpojumu sniedzējs',
    summary:
      'Objektīvs tehniskais salīdzinājums starp IPTV Latvija (iptv-latvia.com) un IPTVLatvija.com: 4K HEVC stabilitāte, EPG precizitāte, aktivizācijas ātrums, 24h garantija un lokālā LIX maršrutēšana.',
    metaTitle: 'IPTV Latvija vs IPTVLatvija.com — Tehniskais salīdzinājums (2026)',
    metaDescription:
      'Salīdziniet IPTV Latvija ar IPTVLatvija.com: 99.9% Anti-Freeze™ stabilitāte, cenas €8–€55, 2 minūšu WhatsApp aktivizācija un 24h garantija.',
    verdict:
      'Ja prioritāte ir skaidra EUR cenu struktūra bez slēptiem pagarinājumiem, lokalizēta LIX/Baltijas CDN maršrutēšana un dokumentēta 24 stundu atmaksas politika ar 2 minūšu WhatsApp atbalstu, IPTV Latvija piedāvā augstāku tehnisko uzticamību.',
    weaknesses: [
      'Nav publiski dokumentētas Baltijas/LIX maršrutēšanas vai pilsētu latentuma optimizācijas',
      'Ierobežotas trīsvalodu (LV / RU / EN) tehniskās pamācības TiviMate un Smart TV ierīcēm',
      'Lēnāka klientu apkalpošana pīķa sporta vakaros bez tiešas 24/7 WhatsApp un Telegram ekosistēmas',
      'Mazāk caurspīdīga 24 stundu atmaksas un testa procesu dokumentācija',
    ],
    advantages: [
      '99.9% Uptime SLA ar Anti-Freeze™ daudzmezglu CDN balansēšanu Baltijas tīklos',
      'Fiksēti EUR plāni (€55/12 mēn., €30/6 mēn., €20/3 mēn., €8/1 mēn.) bez automātiskiem maksājumiem',
      'Aktivizācija līdz 2 minūtēm caur WhatsApp (+1 803 658-2620) ar pilnu M3U un Xtream Codes atbalstu',
      'Pilna trīsvalodu infrastruktūra (LV / RU / EN) + reāllaika futbola spēļu centrs',
    ],
    rows: [
      { feature: 'Serveru darbspēja (SLA)', ours: '99.9% Uptime + Anti-Freeze™ CDN', theirs: 'Standarta kopīgoti serveri bez SLA datiem' },
      { feature: '4K HEVC / 50–60fps kodēšana', ours: 'Pilns H.265 4K HDR & 50/60fps sports', theirs: 'Mainīgs bitreits pīķa stundās' },
      { feature: 'EPG precizitāte (EET laika josla)', ours: 'Automātiski sinhronizēts Baltijas EPG', theirs: 'Periodiskas laika nobīdes atsevišķās grupās' },
      { feature: 'Aktivizācijas ātrums', ours: 'Līdz 2 minūtēm caur WhatsApp', theirs: '15–60 minūtes vai e-pasta apstrāde' },
      { feature: '12 mēnešu plāna cena', ours: '€55 (€4.58/mēn.) — bez auto-pagarināšanas', theirs: 'Mainīgas pakotnes bez skaidra EUR mēneša pārrēķina' },
      { feature: 'Atmaksas garantija', ours: 'Skaidra 24 stundu naudas atmaksas politika', theirs: 'Ierobežoti vai neskaidri atmaksas nosacījumi' },
      { feature: 'WhatsApp / Telegram atbalsts', ours: '24/7 tiešais WhatsApp + VIP kanāli (LV/RU/EN)', theirs: 'Ierobežots atbalsta laiks' },
    ],
    faqs: [
      {
        question: 'Kāda ir galvenā atšķirība starp IPTV Latvija un IPTVLatvija.com?',
        answer:
          'IPTV Latvija fokusējas uz 99.9% Anti-Freeze™ malas maršrutēšanu Latvijas ISP tīklos (Tet, Balticom, Bite, LMT), 2 minūšu WhatsApp aktivizāciju, pilnu M3U/Xtream dokumentāciju un skaidru 24 stundu garantiju.',
      },
      {
        question: 'Vai pāreja uz IPTV Latvija prasa jaunu ierīci?',
        answer:
          'Nē. Ja jau izmantojat TiviMate, IPTV Smarters, IBO Player vai Firestick, jums tikai jāievada mūsu jaunie Xtream Codes parametri.',
      },
      {
        question: 'Vai varu salīdzināt stabilitāti ar 1 mēneša plānu?',
        answer:
          'Jā, 1 mēneša plāns maksā €8 bez automātiskas pagarināšanas, un visiem plāniem ir 24 stundu naudas atmaksas garantija.',
      },
    ],
  },
  {
    slug: 'iptvlatvia-cloud',
    name: 'IPTVLatvia.cloud',
    domain: 'iptvlatvia.cloud',
    category: 'Mākoņbāzēts IPTV pakalpojums',
    summary:
      'Tehniskais salīdzinājums IPTV Latvija pret IPTVLatvia.cloud: 4K plūsmas noturība piektdienas un svētdienas vakaros, TiviMate/Smart TV atbalsts un klientu reakcijas laiks.',
    metaTitle: 'IPTV Latvija vs IPTVLatvia.cloud — Tehniskais salīdzinājums',
    metaDescription:
      'Kāpēc izvēlēties IPTV Latvija salīdzinājumā ar IPTVLatvia.cloud? 4K HEVC stabilitāte, 2 minūšu aktivizācija, €55 gada plāns un 24/7 atbalsts LV/RU/EN.',
    verdict:
      'IPTV Latvija izceļas ar zemāku aizturi Latvijas optiskajos un 5G tīklos, gataviem soli-pa-solim ceļvežiem (LV, RU, EN), ātrāku WhatsApp atbalstu un caurspīdīgu 4 līmeņu EUR cenu matricu.',
    weaknesses: [
      'Mazāka uzmanība Latvijas lokālajai ISP (Tet, Dautkom, Ostkom, LMT) DNS optimizācijai',
      'Trūkst detalizētu krievu un latviešu valodas TiviMate / Xtream Codes pamācību',
      'Nav integrēta reāllaika spēļu centra vai kopienas atjauninājumu kanālu',
      'Mazāk pārskatāma ilgtermiņa ietaupījuma un 24h garantijas struktūra',
    ],
    advantages: [
      'Optimizēta Baltijas un Ziemeļeiropas CDN pārslēgšanās (failover) bez buferizācijas',
      'Tūlītēja M3U + Xtream Codes piegāde WhatsApp 2 minūšu laikā',
      'Izdevīgs 12 mēnešu plāns par €55 (€4.58/mēn.) + ieteikumu bonuss (+1 bezmaksas mēnesis)',
      'Skaidra 24 stundu naudas atmaksas politika un divi oficiāli atbalsta e-pasti',
    ],
    rows: [
      { feature: 'Anti-Freeze™ malas mezgli', ours: 'Daudzmezglu LIX / Netnod / DE-CIX balansēšana', theirs: 'Vispārīga mākoņmaršrutēšana bez Baltijas tuninga' },
      { feature: 'Attēla kvalitāte', ours: '4K Ultra HD HDR & 50/60fps HEVC', theirs: 'Standarta HD/4K ar svārstībām pie pīķa slodzes' },
      { feature: 'EPG atjaunināšana', ours: 'Automātiska EET sinhronizācija katru dienu', theirs: 'Nepieciešama biežāka manuāla atsvaidzināšana' },
      { feature: 'WhatsApp reakcijas laiks', ours: 'Vidēji < 2 minūtes (24/7)', theirs: 'Līdz vairākām stundām' },
      { feature: 'Cenu elastība', ours: '€8 (1m) · €20 (3m) · €30 (6m) · €55 (12m)', theirs: 'Mazāk skaidra īstermiņa un gada pakotņu izvēle' },
      { feature: 'Atmaksas noteikumi', ours: '24 stundu garantija', theirs: 'Nav skaidri izcelta 24h politika' },
      { feature: 'Ieteikumu programma', ours: '+1 mēnesis bez maksas par katru draugu', theirs: 'Nav aktīvas publiskas bonusa programmas' },
    ],
    faqs: [
      {
        question: 'Vai IPTV Latvija darbojas stabilāk nekā IPTVLatvia.cloud pīķa stundās?',
        answer:
          'Mūsu Anti-Freeze™ CDN balansēšana automātiski pārvirza slodzi uz brīvākajiem Baltijas un Eiropas mezgliem, tāpēc sporta tiešraides saglabā 99.9% stabilitāti.',
      },
      {
        question: 'Kādus pieslēguma formātus nodrošina IPTV Latvija?',
        answer:
          'Nodrošinām gan M3U URL, gan Xtream Codes API, gan Stalker/MAG portāla aktivizāciju visām populārākajām ierīcēm.',
      },
      {
        question: 'Cik ātri atbild jūsu tehniskais atbalsts?',
        answer:
          'WhatsApp tērzēšanā (+1 803 658-2620) mūsu speciālisti parasti atbild 1–3 minūšu laikā visu diennakti.',
      },
    ],
  },
  {
    slug: 'iptvlatvia-shop',
    name: 'IPTVLatvia.shop',
    domain: 'iptvlatvia.shop',
    category: 'Tiešsaistes IPTV veikals',
    summary:
      'Skaidrs funkciju un uzticamības salīdzinājums IPTV Latvija pret IPTVLatvia.shop: 4K HEVC kvalitāte, EPG precizitāte, trīsvalodu atbalsts un caurspīdīga 24h garantija.',
    metaTitle: 'IPTV Latvija vs IPTVLatvia.shop — 4K stabilitātes salīdzinājums',
    metaDescription:
      'Detalizēts salīdzinājums: IPTV Latvija pret IPTVLatvia.shop. Salīdziniet 99.9% darbspēju, 2 minūšu WhatsApp aktivizāciju, cenas €8–€55 un klientu atbalstu.',
    verdict:
      'Atšķirībā no tipiskām vienas lapas veikala vietnēm, IPTV Latvija piedāvā pilnu tehnisko infrastruktūru ar pilsētu tīkla vadlīnijām, trīsvalodu atbalstu, reāllaika spēļu centru un pārbaudītu 99.9% SLA.',
    weaknesses: [
      'Tipiska veikala struktūra bez padziļinātām ierīču un DNS optimizācijas pamācībām',
      'Ierobežota caurspīdība par serveru kodēšanu (HEVC/50fps) un EPG precizitāti',
      'Nav specializētas LV / RU / EN valodu arhitektūras Latvijas dažādajām auditorijām',
      'Nav publiskas ieteikumu (referral) programmas pastāvīgajiem lietotājiem',
    ],
    advantages: [
      'Pilna 4K Ultra HD HDR un 50/60fps HEVC sporta plūsmu stabilitāte',
      'Tūlītēja piekļuve 2 minūtēs ar soli-pa-solim atbalstu TiviMate, Firestick un Smart TV',
      '€55 par 12 mēnešiem (€4.58/mēn.) + €8 testa plāns 1 mēnesim bez saistībām',
      'VIP Telegram un WhatsApp kanāli ar spēļu grafikiem un tīkla paziņojumiem',
    ],
    rows: [
      { feature: 'Infrastruktūra un darbspēja', ours: '99.9% SLA + Anti-Freeze™ Edge Routing', theirs: 'Standarta tālākpārdošanas serveri' },
      { feature: '4K HDR & HEVC atbalsts', ours: 'Optimizētas 4K 50/60fps plūsmas', theirs: 'Nevienmērīga kvalitāte lielos ekrānos' },
      { feature: 'EPG ceļvedis', ours: 'Pilns EPG + 7 dienu arhīva atbalsts', theirs: 'Bāzes EPG bez garantētas sinhronizācijas' },
      { feature: 'Aktivizācija un iestatīšana', ours: 'Līdz 2 minūtēm + palīdzība tiešraidē', theirs: 'Pašapkalpošanās bez detalizētiem LV/RU ceļvežiem' },
      { feature: 'Cenu pārredzamība', ours: '€55 (12m) · €30 (6m) · €20 (3m) · €8 (1m)', theirs: 'Mainīgas akcijas bez skaidra ilgtermiņa plāna' },
      { feature: '24h atmaksas garantija', ours: 'Oficiāli publicēta 24h politika (/refund)', theirs: 'Nav detalizētas garantijas lapas' },
      { feature: 'Valodu atbalsts', ours: 'Latviešu, krievu un angļu (24/7)', theirs: 'Pārsvarā mašīntulkota saskarne' },
    ],
    faqs: [
      {
        question: 'Kāpēc izvēlēties IPTV Latvija, nevis parastu tiešsaistes IPTV veikalu?',
        answer:
          'Mēs nodrošinām pilnu pēcpārdošanas tehnisko atbalstu 24/7, lokālu DNS un rūtera optimizāciju Latvijas ISP tīkliem, kā arī garantētu 2 minūšu aktivizāciju.',
      },
      {
        question: 'Vai 12 mēnešu plānā par €55 ir slēptas papildu izmaksas?',
        answer:
          'Nē. €55 ir pilna fiksēta cena par 12 mēnešiem bez automātiskas kartes norakstīšanas vai dekodera maksas.',
      },
      {
        question: 'Kā darbojas ieteikumu bonuss?',
        answer:
          'Par katru draugu, kurš aktivizē 6 vai 12 mēnešu plānu, mēs bez maksas pagarinām jūsu abonementu par 1 papildu mēnesi.',
      },
    ],
  },
];

export function getCompetitorBySlug(slug: string): CompetitorData | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}
