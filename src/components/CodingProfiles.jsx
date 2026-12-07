import React, { useEffect, useState } from 'react';
import { Code, ChefHat, GitBranch, ArrowUpRight } from 'lucide-react';

// Fallback values: API fail ho jaye to ye dikhengi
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

const fmt = (n) => (typeof n === 'number' ? n.toLocaleString() : n);

export default function CodingProfiles() {
  const lc = useStats('/api/leetcode', LC_FALLBACK);
  const cc = useStats('/api/codechef', CC_FALLBACK);

  const profiles = [
    {
      name: 'LeetCode',
      Icon: Code,
      big: fmt(lc.solved),
      bigLabel: 'Problems solved',
      stats: [
        { label: 'Easy', value: fmt(lc.easy) },
        { label: 'Medium', value: fmt(lc.medium) },
        { label: 'Hard', value: fmt(lc.hard) },
        { label: 'Contest rating', value: fmt(lc.rating) },
        { label: 'Contests', value: fmt(lc.contests) },
        { label: 'Max streak', value: '64 days' },
      ],
      note: 'Badges: 50 Days, 100 Days 2026',
      link: 'https://leetcode.com/u/Eren_ashish41/',
    },
    {
      name: 'CodeChef',
      Icon: ChefHat,
      big: fmt(cc.rating),
      bigLabel: '1★ · Div 4',
      stats: [
        { label: 'Global rank', value: fmt(cc.globalRank) },
        { label: 'Country rank', value: fmt(cc.countryRank) },
        { label: 'Contests', value: fmt(cc.contests) },
      ],
      link: 'https://www.codechef.com/users/erenashish_05',
    },
    {
      name: 'GitHub',
      Icon: GitBranch,
      big: 'erenashish',
      bigLabel: 'Username',
      stats: [
        { label: 'Languages', value: 'Java · Python · JavaScript · Dart' },
        { label: 'Focus', value: 'AI, DSA and web projects' },
      ],
      link: 'https://github.com/erenashish',
    },
  ];

  return (
    <section
      id="coding-profiles"
      className="bg-white px-6 py-24 text-[#171717] md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-14 text-center text-4xl font-black tracking-tight md:text-5xl">
          Coding <span className="text-[#F26A21]">Profiles</span>
        </h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {profiles.map(({ name, Icon, big, bigLabel, stats, note, link }) => (
            <article
              key={name}
              className="group flex flex-col rounded-3xl border border-[#A66A42]/25 bg-[#F8F0E9] p-7 shadow-[0_6px_24px_rgba(166,106,66,0.10)] transition duration-300 hover:-translate-y-1 hover:border-[#F26A21]/60 hover:shadow-[0_14px_36px_rgba(242,106,33,0.16)]"
            >
              {/* header */}
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#A66A42]/25 bg-white text-[#F26A21] transition group-hover:border-[#F26A21]/60">
                  <Icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <h3 className="text-sm font-bold uppercase tracking-[0.18em] text-[#A66A42]">
                  {name}
                </h3>
              </div>

              {/* main number */}
              <div className="mt-6">
                <p className="break-words text-4xl font-black leading-none text-[#F26A21]">
                  {big}
                </p>
                <p className="mt-2 text-sm font-medium text-[#171717]/60">
                  {bigLabel}
                </p>
              </div>

              {/* stats */}
              <dl className="mt-6 divide-y divide-[#A66A42]/15 border-t border-[#A66A42]/15">
                {stats.map(({ label, value }) => (
                  <div
                    key={label}
                    className="flex items-baseline justify-between gap-4 py-3 text-sm"
                  >
                    <dt className="text-[#A66A42]">{label}</dt>
                    <dd className="text-right font-bold text-[#171717]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>

              {note && (
                <p className="mt-1 text-sm text-[#171717]/70">{note}</p>
              )}

              {/* link */}
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-bold text-[#171717] transition-colors hover:text-[#F26A21]"
              >
                View profile
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
