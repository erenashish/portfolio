import React from 'react';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolioData';

export default function NowBuilding() {
  return (
    <section id="now" className="mx-auto max-w-[1600px] px-6 py-20 sm:px-10 lg:px-14">
      <SectionHeader
        num="02"
        title="now"
        mutedTitle="building"
        subtitle="Active builds and daily engineering practice. Updated as things ship."
        colorIdx={1}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {portfolioData.nowBuilding.map((card) => (
          <article
            key={card.title}
            className="neo-card flex flex-col justify-between rounded-2xl p-6 sm:p-7"
          >
            <div>
              <span className="font-mono-code inline-block rounded-full border border-[var(--border-color)] bg-[var(--bg-surface-2)] px-3 py-1 text-[10px] font-semibold tracking-widest text-[var(--text-muted)]">
                {card.badge}
              </span>

              <h3 className="font-display mt-4 text-xl font-bold leading-snug text-[#c1ff3b]">
                {card.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                {card.description}
              </p>

              <div className="mt-5 rounded-xl border border-dashed border-[#c1ff3b]/35 bg-[#c1ff3b]/[0.04] p-4">
                <div className="font-mono-code mb-1.5 text-[10px] font-bold tracking-widest text-[#c1ff3b]">
                  STATUS
                </div>
                <p className="font-mono-code text-xs leading-relaxed text-[var(--text-primary)]">
                  {card.status}
                </p>
              </div>
            </div>

            <a
              href={card.targetId}
              className="font-mono-code mt-5 inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] transition-colors hover:text-[#c1ff3b]"
            >
              ↓ {card.linkText}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
