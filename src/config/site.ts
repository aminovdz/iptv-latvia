export type Lang = 'lv' | 'ru' | 'en';

export interface PricingTier {
  id: string;
  durationMonths: number;
  price: string;
  monthlyEquivalent: string;
  currency: string;
  isBestValue: boolean;
  name: Record<Lang, string>;
  durationLabel: Record<Lang, string>;
  badge?: Record<Lang, string>;
  features: Record<Lang, string[]>;
  whatsappText: Record<Lang, string>;
}

export interface ReviewItem {
  author: string;
  city: Record<Lang, string>;
  plan: Record<Lang, string>;
  datePublished: string;
  ratingValue: number;
  reviewBody: Record<Lang, string>;
}

export interface MatchFixture {
  id: string;
  league: string;
  status: string;
  isLive: boolean;
  minute: string;
  homeTeam: {
    name: string;
    abbr: string;
    color: string;
    score: string;
  };
  awayTeam: {
    name: string;
    abbr: string;
    color: string;
    score: string;
  };
}

export const SITE = {
  brandName: 'IPTV Latvija',
  brandSlug: 'iptv-latvija',
  domain: 'iptv-latvia.com',
  siteUrl: 'https://iptv-latvia.com',
  language: 'lv-LV',
  localeMap: {
    lv: 'lv-LV',
    ru: 'ru-LV',
    en: 'en',
  } as Record<Lang, string>,
  ogLocaleMap: {
    lv: 'lv_LV',
    ru: 'ru_LV',
    en: 'en_US',
  } as Record<Lang, string>,
  country: 'Latvija',
  countryNames: {
    lv: 'Latvija',
    ru: 'Латвия',
    en: 'Latvia',
  } as Record<Lang, string>,
  countryCode: 'LV',
  primaryKeyword: 'iptv latvija',
  pillars: {
    home: { path: '/', lang: 'lv' as Lang, kw: 'iptv latvija' },
    cluster2: { path: '/ru/iptv-pleylist', lang: 'ru' as Lang, kw: 'iptv плейлист' },
    cluster3: { path: '/ru/iptv-provaydery-latvia', lang: 'ru' as Lang, kw: 'iptv провайдеры' },
    cluster4: { path: '/en/iptv-latvia', lang: 'en' as Lang, kw: 'iptv latvia' },
  },
  colors: {
    primary: '#9E3039',
    secondary: '#10B981',
    accent: '#F59E0B',
  },
  rating: {
    value: 4.9,
    count: 1485,
    best: 5,
    worst: 1,
  },
  pricing: {
    currency: 'EUR',
    currencySymbol: '€',
    lowPrice: '8.00',
    highPrice: '55.00',
    tiers: [
      {
        id: 'plan-12m',
        durationMonths: 12,
        price: '55',
        monthlyEquivalent: '4.58',
        currency: 'EUR',
        isBestValue: true,
        name: {
          lv: '12 mēnešu plāns',
          ru: 'План на 12 месяцев',
          en: '12-Month Plan',
        },
        durationLabel: {
          lv: '12 mēneši',
          ru: '12 месяцев',
          en: '12 months',
        },
        badge: {
          lv: 'Izdevīgākā izvēle • -43%',
          ru: 'Лучшая цена • Выгода 43%',
          en: 'Best Value • Save 43%',
        },
        features: {
          lv: [
            '4K Ultra HD & Full HD HDR stabilitāte',
            'Anti-Freeze™ malas maršrutēšana (99.9% darbspēja)',
            'Tūlītēja aktivizācija līdz 2 minūtēm',
            'M3U, Xtream Codes un pilns EPG TV ceļvedis',
            'Tiešraides sports, elites futbols un 4K kino',
            '24/7 atbalsts latviešu, krievu un angļu valodā',
            '24 stundu naudas atmaksas garantija',
          ],
          ru: [
            'Стабильность 4K Ultra HD и Full HD HDR',
            'Технология Anti-Freeze™ Edge Routing (99.9% аптайм)',
            'Мгновенная активация за 2 минуты',
            'Форматы M3U, Xtream Codes и полный EPG телегид',
            'Прямой спорт, топ-футбол и 4K кино без буферизации',
            'Поддержка 24/7 на русском, латышском и английском',
            'Гарантия возврата средств 24 часа',
          ],
          en: [
            '4K Ultra HD & Full HD HDR Stability',
            'Anti-Freeze™ Edge Routing (99.9% Uptime SLA)',
            'Instant Activation in Under 2 Minutes',
            'M3U, Xtream Codes & Complete EPG TV Guide',
            'Live Sports, Top-Flight Football & 4K Cinema',
            '24/7 Support in English, Latvian & Russian',
            '24-Hour Money-Back Guarantee',
          ],
        },
        whatsappText: {
          lv: 'Sveiki! Vēlos aktivizēt 12 mēnešu plānu (€55 — Izdevīgākā izvēle) no IPTV Latvija.',
          ru: 'Здравствуйте! Хочу оформить план на 12 месяцев (€55 — Лучшая цена) в IPTV Latvija.',
          en: 'Hello! I would like to activate the 12-Month Plan (€55 — Best Value) from IPTV Latvija.',
        },
      },
      {
        id: 'plan-6m',
        durationMonths: 6,
        price: '30',
        monthlyEquivalent: '5.00',
        currency: 'EUR',
        isBestValue: false,
        badge: {
          lv: 'Populāra izvēle',
          ru: 'Популярный выбор',
          en: 'Popular Choice',
        },
        name: {
          lv: '6 mēnešu plāns',
          ru: 'План на 6 месяцев',
          en: '6-Month Plan',
        },
        durationLabel: {
          lv: '6 mēneši',
          ru: '6 месяцев',
          en: '6 months',
        },
        features: {
          lv: [
            '4K Ultra HD & Full HD 50/60fps stabilitāte',
            'Anti-Freeze™ malas maršrutēšana (99.9% SLA)',
            'Tūlītēja piekļuve Smart TV, Firestick un Android',
            'M3U un Xtream Codes ar pilnu EPG ceļvedi',
            'Prioritārs WhatsApp atbalsts 24/7',
            '24 stundu naudas atmaksas garantija',
          ],
          ru: [
            'Стабильность 4K Ultra HD и Full HD 50/60fps',
            'Антифриз-маршрутизация Anti-Freeze™ (99.9% SLA)',
            'Мгновенный доступ на Smart TV, Firestick и Android',
            'Поддержка M3U и Xtream Codes с полным EPG',
            'Приоритетная поддержка в WhatsApp 24/7',
            'Гарантия возврата средств 24 часа',
          ],
          en: [
            '4K Ultra HD & Full HD 50/60fps Stability',
            'Anti-Freeze™ Edge Routing (99.9% SLA)',
            'Instant Access on Smart TV, Firestick & Android',
            'M3U & Xtream Codes with Full EPG Guide',
            'Priority 24/7 WhatsApp Setup Assistance',
            '24-Hour Money-Back Guarantee',
          ],
        },
        whatsappText: {
          lv: 'Sveiki! Vēlos aktivizēt 6 mēnešu plānu (€30) no IPTV Latvija.',
          ru: 'Здравствуйте! Хочу оформить план на 6 месяцев (€30) в IPTV Latvija.',
          en: 'Hello! I would like to activate the 6-Month Plan (€30) from IPTV Latvija.',
        },
      },
      {
        id: 'plan-3m',
        durationMonths: 3,
        price: '20',
        monthlyEquivalent: '6.67',
        currency: 'EUR',
        isBestValue: false,
        name: {
          lv: '3 mēnešu plāns',
          ru: 'План на 3 месяца',
          en: '3-Month Plan',
        },
        durationLabel: {
          lv: '3 mēneši',
          ru: '3 месяца',
          en: '3 months',
        },
        features: {
          lv: [
            '4K Ultra HD un Full HD kvalitāte bez līgumiem',
            'Anti-Freeze™ stabilitāte LIX / Baltijas tīklos',
            'Tūlītēja aktivizācija TiviMate un Smart TV',
            'Pilns EPG programmu ceļvedis',
            '24 stundu naudas atmaksas garantija',
          ],
          ru: [
            'Качество 4K Ultra HD и Full HD без контрактов',
            'Стабильность Anti-Freeze™ в сетях Латвии и Балтии',
            'Быстрая активация в TiviMate и на Smart TV',
            'Полный телегид EPG',
            'Гарантия возврата средств 24 часа',
          ],
          en: [
            '4K Ultra HD & Full HD Quality with No Contracts',
            'Anti-Freeze™ Stability Across Latvian Fiber & 5G',
            'Fast Activation on TiviMate & Smart TV Apps',
            'Complete EPG Schedule Integration',
            '24-Hour Money-Back Guarantee',
          ],
        },
        whatsappText: {
          lv: 'Sveiki! Vēlos aktivizēt 3 mēnešu plānu (€20) no IPTV Latvija.',
          ru: 'Здравствуйте! Хочу оформить план на 3 месяца (€20) в IPTV Latvija.',
          en: 'Hello! I would like to activate the 3-Month Plan (€20) from IPTV Latvija.',
        },
      },
      {
        id: 'plan-1m',
        durationMonths: 1,
        price: '8',
        monthlyEquivalent: '8.00',
        currency: 'EUR',
        isBestValue: false,
        name: {
          lv: '1 mēneša plāns',
          ru: 'План на 1 месяц',
          en: '1-Month Plan',
        },
        durationLabel: {
          lv: '1 mēnesis',
          ru: '1 месяц',
          en: '1 month',
        },
        features: {
          lv: [
            '4K Ultra HD un Full HD piekļuve visās ierīcēs',
            'Ideāli piemērots tīkla stabilitātes pārbaudei',
            'M3U un Xtream Codes tūlītēja piegāde',
            'Bez automātiskas pagarināšanas vai saistībām',
            '24 stundu naudas atmaksas garantija',
          ],
          ru: [
            'Доступ 4K Ultra HD и Full HD на любых устройствах',
            'Идеально для проверки стабильности вашей сети',
            'Мгновенная выдача M3U и Xtream Codes',
            'Без автосписаний и скрытых обязательств',
            'Гарантия возврата средств 24 часа',
          ],
          en: [
            '4K Ultra HD & Full HD Access Across All Devices',
            'Ideal for Testing Your Home Fiber or 5G Speed',
            'Instant M3U & Xtream Codes Delivery',
            'No Auto-Renewal or Long-Term Lock-In',
            '24-Hour Money-Back Guarantee',
          ],
        },
        whatsappText: {
          lv: 'Sveiki! Vēlos izmēģināt 1 mēneša plānu (€8) no IPTV Latvija.',
          ru: 'Здравствуйте! Хочу подключить план на 1 месяц (€8) в IPTV Latvija.',
          en: 'Hello! I would like to start with the 1-Month Plan (€8) from IPTV Latvija.',
        },
      },
    ] as PricingTier[],
  },
  emails: {
    primary: 'contact@iptv-latvia.com',
    support: 'support@castvera.com',
  },
  whatsappUrl: 'https://wa.me/18036582620',
  whatsappDisplay: '+1 (803) 658-2620',
  whatsappChannel: 'https://whatsapp.com/channel/0029VayVaLpD8SE3bf8wMY3v',
  telegramChannel: 'https://t.me/castvera_com',
  address: null as null | {
    street: string;
    city: string;
    postalCode: string;
    mapsEmbedUrl: string;
  },
  cloudflareAccountId: 'dd027a8ac325744f5e49d5f7e5483948',
  leagueName: 'UEFA Čempionu līga & Latvijas Virslīga',
  leagueNames: {
    lv: 'UEFA Čempionu līga & Latvijas Virslīga',
    ru: 'Лига чемпионов УЕФА и Высшая лига Латвии',
    en: 'UEFA Champions League & Latvian Virslīga',
  } as Record<Lang, string>,
  leagueCode: 'uefa.champions',
  editorialAuthor: {
    name: 'Māris Ozols',
    role: {
      lv: 'Tīkla infrastruktūras un 4K straumēšanas redaktors',
      ru: 'Редактор сетевой инфраструктуры и 4K-стриминга',
      en: 'Streaming Infrastructure & Network Editor',
    } as Record<Lang, string>,
    reviewer: 'Jānis Krūmiņš',
    reviewerRole: {
      lv: 'CDN un Smart TV tehniskais konsultants (Rīga)',
      ru: 'Технический инженер CDN и Smart TV (Рига)',
      en: 'CDN & Smart TV Technical Reviewer (Riga)',
    } as Record<Lang, string>,
  },
  i18n: {
    homeLabel: 'Sākums',
    homeLabels: {
      lv: 'Sākums',
      ru: 'Главная',
      en: 'Home',
    } as Record<Lang, string>,
  },
  defaultReviews: [
    {
      author: 'Andris Bērziņš',
      city: { lv: 'Rīga', ru: 'Рига', en: 'Riga' },
      plan: { lv: '12 mēnešu plāns', ru: 'План на 12 месяцев', en: '12-Month Plan' },
      datePublished: '2026-10-14',
      ratingValue: 5,
      reviewBody: {
        lv: 'Pieslēdzu uz Samsung Smart TV Rīgā caur Tet optiku — 4K futbola tiešraides iet bez mazākās aiztures. Aktivizācija caur WhatsApp aizņēma mazāk par divām minūtēm.',
        ru: 'Подключил на Samsung Smart TV в Риге через оптику Tet — трансляции футбола в 4K идут без единого зависания. Активация в WhatsApp заняла меньше двух минут.',
        en: 'Connected on my Samsung Smart TV in Riga over Tet fiber — 4K football runs with zero stutter. WhatsApp activation took under two minutes.',
      },
    },
    {
      author: 'Aleksejs Morozovs',
      city: { lv: 'Daugavpils', ru: 'Даугавпилс', en: 'Daugavpils' },
      plan: { lv: '12 mēnešu plāns', ru: 'План на 12 месяцев', en: '12-Month Plan' },
      datePublished: '2026-11-02',
      ratingValue: 5,
      reviewBody: {
        lv: 'Lieliska stabilitāte TiviMate lietotnē ar Xtream Codes. EPG programma ielādējas acumirklī, un 55 EUR gadā ir nesalīdzināmi izdevīgāk par ilgtermiņa līgumiem.',
        ru: 'Отличная стабильность в TiviMate через Xtream Codes. Телегид EPG подгружается мгновенно, а 55 EUR в год намного выгоднее привязки к контрактам.',
        en: 'Rock-solid stability in TiviMate via Xtream Codes. EPG loads instantly and 55 EUR per year beats multi-year hardware contracts.',
      },
    },
    {
      author: 'Ilze Kalniņa',
      city: { lv: 'Liepāja', ru: 'Лиепая', en: 'Liepaja' },
      plan: { lv: '6 mēnešu plāns', ru: 'План на 6 месяцев', en: '6-Month Plan' },
      datePublished: '2026-11-18',
      ratingValue: 5,
      reviewBody: {
        lv: 'Izmantojam Liepājā gan mājās uz Android TV, gan izbraukumos. Anti-Freeze maršrutēšana tiešām jūtama brīvdienu vakaros, kad tīkls ir noslogots.',
        ru: 'Пользуемся в Лиепае дома на Android TV и в поездках. Маршрутизация Anti-Freeze действительно ощущается по вечерам в выходные при пиковой нагрузке.',
        en: 'We use it in Liepaja on Android TV and while travelling. Anti-Freeze routing keeps weekend evening streams smooth without buffering.',
      },
    },
    {
      author: 'Tomass Liepa',
      city: { lv: 'Jelgava', ru: 'Елгава', en: 'Jelgava' },
      plan: { lv: '12 mēnešu plāns', ru: 'План на 12 месяцев', en: '12-Month Plan' },
      datePublished: '2026-11-29',
      ratingValue: 5,
      reviewBody: {
        lv: 'Vispirms paņēmu 1 mēneša plānu par 8 EUR testam uz Firestick 4K, bet jau pēc nedēļas pārgāju uz 12 mēnešu abonementu. Atbalsts atbild 30 sekunžu laikā.',
        ru: 'Сначала взял план на 1 месяц за 8 EUR на тест для Firestick 4K, а через неделю перешёл на годовой тариф. Поддержка отвечает за 30 секунд.',
        en: 'Started with the 8 EUR 1-month plan to test on Firestick 4K, then upgraded to the 12-month tier a week later. Support replies in 30 seconds.',
      },
    },
    {
      author: 'Elena Petrova',
      city: { lv: 'Jūrmala', ru: 'Юрмала', en: 'Jurmala' },
      plan: { lv: '6 mēnešu plāns', ru: 'План на 6 месяцев', en: '6-Month Plan' },
      datePublished: '2026-12-08',
      ratingValue: 5,
      reviewBody: {
        lv: 'Jūrmalā uz Apple TV 4K bilde ir kristāldzidra. Nav vajadzīgi papildu dekoderi vai vadi — tikai viena lietotne un pilns latviešu, krievu un angļu satura komforts.',
        ru: 'В Юрмале на Apple TV 4K картинка кристально чёткая. Никаких приставок и лишних проводов — одно приложение и стабильный 4K поток.',
        en: 'Crystal-clear 4K playback on Apple TV in Jurmala. No extra set-top boxes or cables — just clean instant setup and smooth HDR video.',
      },
    },
    {
      author: 'Daniels K.',
      city: { lv: 'Rīga (Centrs)', ru: 'Рига (Центр)', en: 'Riga (Expat)' },
      plan: { lv: '12 mēnešu plāns', ru: 'План на 12 месяцев', en: '12-Month Plan' },
      datePublished: '2026-12-15',
      ratingValue: 5,
      reviewBody: {
        lv: 'Kā ārvalstu speciālistam Rīgā man bija svarīgs ātrs atbalsts angļu valodā un tūlītēja Firestick konfigurācija. Viss strādā nevainojami ar 99.9% stabilitāti.',
        ru: 'Как экспату в Риге мне была важна быстрая настройка на Firestick и понятная инструкция. Всё работает безупречно с аптаймом 99.9%.',
        en: 'As an expat living in central Riga, getting clean English setup guidance for Firestick 4K and zero buffering on Champions League nights made this an easy choice.',
      },
    },
  ] as ReviewItem[],
  fallbackFixtures: [
    {
      id: 'lv-fallback-1',
      league: 'Latvijas Virslīga',
      status: 'LIVE 68\'',
      isLive: true,
      minute: '68\'',
      homeTeam: { name: 'RFS Rīga', abbr: 'RFS', color: '#1d4ed8', score: '2' },
      awayTeam: { name: 'Riga FC', abbr: 'RIG', color: '#0ea5e9', score: '1' },
    },
    {
      id: 'lv-fallback-2',
      league: 'UEFA Čempionu līga',
      status: 'LIVE 54\'',
      isLive: true,
      minute: '54\'',
      homeTeam: { name: 'Real Madrid', abbr: 'RMA', color: '#f59e0b', score: '1' },
      awayTeam: { name: 'Bayern', abbr: 'BAY', color: '#dc2626', score: '1' },
    },
    {
      id: 'lv-fallback-3',
      league: 'Latvijas Virslīga',
      status: '20:00 EET',
      isLive: false,
      minute: '',
      homeTeam: { name: 'Valmiera', abbr: 'VAL', color: '#10b981', score: '0' },
      awayTeam: { name: 'FK Liepāja', abbr: 'LIE', color: '#16a34a', score: '0' },
    },
    {
      id: 'lv-fallback-4',
      league: 'UEFA Čempionu līga',
      status: '22:00 EET',
      isLive: false,
      minute: '',
      homeTeam: { name: 'Arsenal', abbr: 'ARS', color: '#ef4444', score: '0' },
      awayTeam: { name: 'Inter', abbr: 'INT', color: '#2563eb', score: '0' },
    },
    {
      id: 'lv-fallback-5',
      league: 'Latvijas Virslīga',
      status: 'FT',
      isLive: false,
      minute: 'FT',
      homeTeam: { name: 'FK Auda', abbr: 'AUD', color: '#15803d', score: '3' },
      awayTeam: { name: 'BFC Daugavpils', abbr: 'DAU', color: '#9e3039', score: '1' },
    },
    {
      id: 'lv-fallback-6',
      league: 'UEFA Čempionu līga',
      status: '22:00 EET',
      isLive: false,
      minute: '',
      homeTeam: { name: 'Barcelona', abbr: 'BAR', color: '#7c3aed', score: '0' },
      awayTeam: { name: 'Liverpool', abbr: 'LIV', color: '#b91c1c', score: '0' },
    },
  ] as MatchFixture[],
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function getSchemaReviews(lang: Lang, indices?: number[]) {
  const list = indices
    ? indices.map((i) => SITE.defaultReviews[i]).filter(Boolean)
    : SITE.defaultReviews;
  return list.map((r) => ({
    author: r.author,
    datePublished: r.datePublished,
    reviewBody: r.reviewBody[lang],
    ratingValue: r.ratingValue,
  }));
}
