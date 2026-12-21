import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Code2, ChefHat, GitBranch } from 'lucide-react';
import SectionHeader from './SectionHeader';
import CodingSketch from './CodingSketch';
import { portfolioData } from '../data/portfolioData';

const LC_FALLBACK = {
  solved: 210,
  easy: 123,
  medium: 79,
  hard: 8,
  rating: 1410,
  contests: 5,
};

const CC_FALLBACK = {
  rating: 891,
  globalRank: 168614,
  countryRank: 163766,
  contests: 4,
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

export default function EarlierBuilds() {
  const lc = useStats('/api/leetcode', LC_FALLBACK);
  const cc = useStats('/api/codechef', CC_FALLBACK);

  const mantra = ['SHIP', 'BREAK', 'FIX', 'LEARN', 'REPEAT'];
  const repeated = [...mantra, ...mantra, ...mantra, ...mantra];

  return (
    <div id="archive">
      {/* Giant Outlined Marquee */}
      <div className="my-8 overflow-hidden border-y border-[var(--border-color)] py-5">
        <div className="animate-marquee font-display text-outline flex items-center gap-8 whitespace-nowrap text-4xl font-bold uppercase tracking-wider sm:text-6xl">
          {repeated.map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-flex items-center gap-8">
              <span>{word}</span>
              <span className="text-2xl text-[#c1ff3b]/40">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* Experience & Coding Profiles */}
      <section className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-14">
        <SectionHeader
          num="05"
          title="experience"
          mutedTitle="& coding archive"
          subtitle="Hands-on industry roles, academic milestones, and live competitive programming stats."
          colorIdx={4}
        />

        {/* Left: Animated Sketch | Right: Experience & Coding Profiles */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <CodingSketch />
          </div>

          <div className="lg:col-span-9">
            {/* 4-column Experience & Education Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {portfolioData.experienceTimeline.map((item) => (
                <article
                  key={item.index}
                  className="neo-card flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="font-mono-code text-[10px] font-semibold tracking-widest text-[var(--text-muted)]">
                      {item.index}
                    </div>
                    <h3 className="font-display mt-2 text-lg font-bold text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <div className="mt-1 text-xs font-medium text-[#c1ff3b]">
                      {item.org}
                    </div>
                    <div className="font-mono-code mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {item.period}
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono-code rounded-full border border-[var(--border-color)] bg-[var(--bg-surface-2)] px-2.5 py-0.5 text-[10px] text-[var(--text-primary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            {/* Coding Profiles Strip */}
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {/* LeetCode */}
              <a
                href={portfolioData.hero.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className="neo-card group rounded-2xl p-5 transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code inline-flex items-center gap-2 text-xs font-bold text-[#c1ff3b]">
                    <Code2 className="h-4 w-4" />
                    LEETCODE
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[#c1ff3b]" />
                </div>
                <div className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)]">
                  {lc.solved} <span className="text-xs font-normal text-[var(--text-muted)]">solved</span>
                </div>
                <div className="font-mono-code mt-2 text-[11px] text-[var(--text-muted)]">
                  Easy {lc.easy} · Med {lc.medium} · Hard {lc.hard} · Rating {lc.rating}
                </div>
              </a>

              {/* CodeChef */}
              <a
                href={portfolioData.hero.socials.codechef}
                target="_blank"
                rel="noreferrer"
                className="neo-card group rounded-2xl p-5 transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code inline-flex items-center gap-2 text-xs font-bold text-amber-400">
                    <ChefHat className="h-4 w-4" />
                    CODECHEF
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[#c1ff3b]" />
                </div>
                <div className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)]">
                  {cc.rating} <span className="text-xs font-normal text-[var(--text-muted)]">1★ Div 4</span>
                </div>
                <div className="font-mono-code mt-2 text-[11px] text-[var(--text-muted)]">
                  Global #{cc.globalRank?.toLocaleString?.() ?? cc.globalRank} · {cc.contests} contests
                </div>
              </a>

              {/* GitHub */}
              <a
                href={portfolioData.hero.socials.github}
                target="_blank"
                rel="noreferrer"
                className="neo-card group rounded-2xl p-5 transition-transform hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-code inline-flex items-center gap-2 text-xs font-bold text-sky-400">
                    <GitBranch className="h-4 w-4" />
                    GITHUB
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)] group-hover:text-[#c1ff3b]" />
                </div>
                <div className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)]">
                  @erenashish
                </div>
                <div className="font-mono-code mt-2 text-[11px] text-[var(--text-muted)]">
                  Java · Python · JS · AI &amp; Infra Projects
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
