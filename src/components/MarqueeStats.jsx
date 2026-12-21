import React from 'react';
import { portfolioData } from '../data/portfolioData';

export default function MarqueeStats() {
  const items = [...portfolioData.marqueeTop, ...portfolioData.marqueeTop];

  return (
    <div className="relative overflow-hidden">
      {/* Tilted Marquee Strip */}
      <div className="-mx-4 my-2 -rotate-1 border-y-2 border-[var(--border-color)] bg-[#ffd43b] py-2.5 dark:bg-[var(--bg-surface-2)]">
        <div className="animate-marquee font-mono-code flex items-center gap-8 whitespace-nowrap text-xs font-bold tracking-widest text-[#141413] dark:text-[var(--text-primary)]">
          {items.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#ff3e7f] dark:text-[#c1ff3b]">♦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 4-Column Stats Grid */}
      <div className="border-y border-[var(--border-color)] bg-[var(--bg-surface)]">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 divide-x divide-y divide-[var(--border-color)] sm:grid-cols-4 sm:divide-y-0">
          {portfolioData.stats.map((stat) => (
            <div key={stat.label} className="px-6 py-7 text-center">
              <div className={`font-display text-3xl font-bold sm:text-4xl ${stat.color}`}>
                {stat.value}
              </div>
              <div className="font-mono-code mt-1.5 text-[10px] tracking-[0.2em] text-[var(--text-muted)]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
