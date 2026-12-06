import React, { useEffect, useState } from 'react';

// Fallback values: API fail ho jaye to ye dikhenge
const LC_FALLBACK = {
  solved: 210, easy: 123, medium: 79, hard: 8,
  rating: 1410, contests: 5,
};
const CC_FALLBACK = {
  rating: 891, globalRank: 168614, countryRank: 163766, contests: 4,
};

function useStats(url, fallback) {
  const [data, setData] = useState(fallback);
  useEffect(() => {
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => setData((prev) => ({ ...prev, ...d })))
      .catch(() => {});
  }, [url]);
  return data;
}

export default function CodingProfiles() {
  const lc = useStats('/api/leetcode', LC_FALLBACK);
  const cc = useStats('/api/codechef', CC_FALLBACK);

  const profiles = [
    {
      name: 'LeetCode',
      headline: `${lc.solved} solved`,
      lines: [
        `Easy ${lc.easy} · Medium ${lc.medium} · Hard ${lc.hard}`,
        `Contest rating ${lc.rating.toLocaleString()} · ${lc.contests} contests`,
        'Badges: 50 Days, 100 Days 2026',
        'Max streak: 64 days',
      ],
      link: 'https://leetcode.com/u/Eren_ashish41/',
    },
    {
      name: 'CodeChef',
      headline: `${cc.rating} · 1★ (Div 4)`,
      lines: [
        `Global rank ${cc.globalRank}`,
        `Country rank ${cc.countryRank}`,
        `${cc.contests} contests participated`,
      ],
      link: 'https://www.codechef.com/users/erenashish_05',
    },
    {
      name: 'GitHub',
      headline: 'erenashish',
      lines: ['Java · Python · JavaScript · Dart', 'Projects in AI, DSA and web'],
      link: 'https://github.com/erenashish',
    },
  ];

  return (
    <section id="coding-profiles" className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">
        Coding <span className="text-orange-500">Profiles</span>
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {profiles.map((p) => (
          <div
            key={p.name}
            className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {p.name}
            </h3>
            <p className="text-2xl font-bold text-orange-500 mt-1 mb-3">
              {p.headline}
            </p>
            {p.lines.map((l) => (
              <p key={l} className="text-slate-600 text-sm leading-relaxed">{l}</p>
            ))}
            <a
              href={p.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-4 font-semibold text-orange-500 hover:text-orange-600"
            >
              View profile →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
