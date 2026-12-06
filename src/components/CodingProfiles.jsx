import React from 'react';

const profiles = [
  {
    name: 'LeetCode',
    headline: '210 solved',
    lines: [
      'Easy 123 · Medium 79 · Hard 8',
      'Contest rating 1,410 · 5 contests',
      'Badges: 50 Days, 100 Days 2026',
      'Max streak: 64 days',
    ],
    link: 'https://leetcode.com/u/Eren_ashish41/',
  },
  {
    name: 'CodeChef',
    headline: '891 · 1★ (Div 4)',
    lines: [
      'Global rank 168614',
      'Country rank 163766',
      '4 contests participated',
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

export default function CodingProfiles() {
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
              <p key={l} className="text-slate-600 text-sm leading-relaxed">
                {l}
              </p>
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
