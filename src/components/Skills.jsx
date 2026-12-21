import React from 'react';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const techMarquee = ['PYTHON', 'CCNA', 'JAVA', 'LINUX', 'AI & ML', 'SERVER CONFIG'];
  const repeated = [...techMarquee, ...techMarquee, ...techMarquee];

  return (
    <div id="stack">
      {/* Giant Outlined Tech Marquee */}
      <div className="my-6 overflow-hidden border-y border-[var(--border-color)] py-5">
        <div className="animate-marquee-reverse font-display text-outline flex items-center gap-8 whitespace-nowrap text-4xl font-bold uppercase tracking-wider sm:text-6xl">
          {repeated.map((word, idx) => (
            <span key={`${word}-${idx}`} className="inline-flex items-center gap-8">
              <span>{word}</span>
              <span className="text-2xl text-[#c1ff3b]/40">•</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-14">
        <SectionHeader
          num="06"
          title="the"
          mutedTitle="stack"
          subtitle="Grouped by what each tool is actually used for — from AI/ML pipelines to Cisco routing and Linux systems."
          colorIdx={5}
        />

        <div className="space-y-8">
          {portfolioData.stack.map((group) => (
            <div key={group.group}>
              <div className="mb-4 flex items-center gap-4">
                <span className="font-mono-code shrink-0 text-[11px] font-bold tracking-[0.2em] text-[var(--text-muted)]">
                  {group.group}
                </span>
                <div className="h-px w-full bg-[var(--border-color)]" />
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="neo-card rounded-xl px-4 py-4 text-center transition-transform hover:-translate-y-0.5"
                  >
                    <div className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {item.name}
                    </div>
                    <div className="font-mono-code mt-1 text-[11px] text-[var(--text-muted)]">
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
