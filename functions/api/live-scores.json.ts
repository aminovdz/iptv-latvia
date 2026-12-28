import { SITE } from '../../src/config/site';

const baseHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
  'X-Robots-Tag': 'noindex, nofollow',
};

export const onRequestHead = async () =>
  new Response(null, {
    status: 200,
    headers: {
      ...baseHeaders,
      'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=120',
    },
  });

export const onRequestGet = async () => {
  try {
    const targetUrl = `https://site.api.espn.com/apis/site/v2/sports/soccer/${SITE.leagueCode}/scoreboard`;
    const response = await fetch(targetUrl, {
      headers: { Accept: 'application/json' },
      cf: { cacheTtl: 60, cacheEverything: true },
    } as RequestInit);

    if (response.ok) {
      const data: any = await response.json();
      const events = (data.events || []).slice(0, 8).map((evt: any) => {
        const comp = evt.competitions?.[0];
        const home = comp?.competitors?.find((c: any) => c.homeAway === 'home');
        const away = comp?.competitors?.find((c: any) => c.homeAway === 'away');
        const homeName = home?.team?.shortDisplayName || home?.team?.name || 'Home';
        const awayName = away?.team?.shortDisplayName || away?.team?.name || 'Away';
        const rawHomeColor = (home?.team?.color || '9e3039').replace(/^#/, '');
        const rawAwayColor = (away?.team?.color || '10b981').replace(/^#/, '');
        return {
          id: String(evt.id || `${homeName}-${awayName}`),
          league: SITE.leagueName,
          status: evt.status?.type?.shortDetail || 'LIVE',
          isLive: evt.status?.type?.state === 'in',
          minute: evt.status?.displayClock || '',
          homeTeam: {
            name: homeName,
            abbr: home?.team?.abbreviation || homeName.slice(0, 3).toUpperCase(),
            color: `#${/^[0-9a-fA-F]{6}$/.test(rawHomeColor) ? rawHomeColor : '9e3039'}`,
            score: String(home?.score ?? '0'),
          },
          awayTeam: {
            name: awayName,
            abbr: away?.team?.abbreviation || awayName.slice(0, 3).toUpperCase(),
            color: `#${/^[0-9a-fA-F]{6}$/.test(rawAwayColor) ? rawAwayColor : '10b981'}`,
            score: String(away?.score ?? '0'),
          },
        };
      });

      if (events.length > 0) {
        return new Response(JSON.stringify({ matches: events, source: 'live' }), {
          status: 200,
          headers: {
            ...baseHeaders,
            'Cache-Control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=120',
          },
        });
      }
    }
  } catch (err) {
    console.error('Live score fetch failed, serving fallback fixtures:', err);
  }

  return new Response(JSON.stringify({ matches: SITE.fallbackFixtures, source: 'cached' }), {
    status: 200,
    headers: {
      ...baseHeaders,
      'Cache-Control': 'public, max-age=60, s-maxage=120',
    },
  });
};
