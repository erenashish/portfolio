export default async function handler(req, res) {
  const username = 'Eren_ashish41';
  const query = `
    query userStats($username: String!) {
      matchedUser(username: $username) {
        submitStatsGlobal {
          acSubmissionNum { difficulty count }
        }
      }
      userContestRanking(username: $username) {
        rating
        attendedContestsCount
      }
    }`;

  try {
    const r = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
      },
      body: JSON.stringify({ query, variables: { username } }),
    });
    const { data } = await r.json();

    const counts = {};
    data.matchedUser.submitStatsGlobal.acSubmissionNum.forEach((x) => {
      counts[x.difficulty] = x.count;
    });
    const contest = data.userContestRanking;

    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate');
    res.status(200).json({
      solved: counts.All,
      easy: counts.Easy,
      medium: counts.Medium,
      hard: counts.Hard,
      rating: contest?.rating ? Math.round(contest.rating) : undefined,
      contests: contest?.attendedContestsCount,
    });
  } catch (e) {
    res.status(500).json({ error: 'failed to fetch leetcode data' });
  }
}
