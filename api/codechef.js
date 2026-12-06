export default async function handler(req, res) {
  const username = 'erenashish_05';

  try {
    const r = await fetch(`https://www.codechef.com/users/${username}`, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
        Accept: 'text/html',
      },
    });
    if (!r.ok) throw new Error('status ' + r.status);
    const html = await r.text();

    // rating (e.g. 891)
    const rating = html.match(/class="rating-number"[^>]*>\s*(\d+)/)?.[1];

    // ranks: <strong>168614</strong> Global Rank / Country Rank
    const globalRank = html.match(/<strong>\s*(\d+)\s*<\/strong>\s*Global Rank/i)?.[1];
    const countryRank = html.match(/<strong>\s*(\d+)\s*<\/strong>\s*Country Rank/i)?.[1];

    // contests participated
    const contests = html.match(/Contests Participated[^<]*<[^>]*>\s*(\d+)/i)?.[1]
      || html.match(/No\. of Contests Participated:\s*(?:<[^>]+>\s*)*(\d+)/i)?.[1];

    if (!rating) throw new Error('rating not found');

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
    res.status(200).json({
      rating: Number(rating),
      globalRank: globalRank ? Number(globalRank) : undefined,
      countryRank: countryRank ? Number(countryRank) : undefined,
      contests: contests ? Number(contests) : undefined,
    });
  } catch (e) {
    res.status(500).json({ error: 'failed to fetch codechef data' });
  }
}
