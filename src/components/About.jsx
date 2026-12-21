import React from 'react';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14">
      <SectionHeader
        num="01"
        title="about"
        mutedTitle="- $ whoami"
        subtitle={about.intro}
        colorIdx={0}
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Terminal Window */}
        <div className="neo-card overflow-hidden rounded-2xl bg-[#0b0d0b] text-neutral-200 lg:col-span-6">
          <div className="flex items-center justify-between border-b border-neutral-800 bg-[#121512] px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/90" />
              <span className="h-3 w-3 rounded-full bg-amber-400/90" />
              <span className="h-3 w-3 rounded-full bg-emerald-400/90" />
            </div>
            <span className="font-mono-code text-[11px] text-neutral-400">
              {about.terminal.user}
            </span>
            <div className="w-10" />
          </div>

          <div className="font-mono-code space-y-3.5 p-5 text-xs leading-relaxed sm:p-6 sm:text-[13px]">
            {about.terminal.commands.map((item, idx) => (
              <div key={idx}>
                <div className="text-neutral-400">
                  <span className="text-[#c1ff3b]">$</span> {item.cmd}
                </div>
                {item.out && (
                  <div
                    className={`mt-1 whitespace-pre-line ${
                      item.highlight ? 'text-[#c1ff3b]' : 'text-neutral-100'
                    }`}
                  >
                    {item.out}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Structured Details Card */}
        <div className="neo-card flex flex-col justify-between rounded-2xl p-6 sm:p-7 lg:col-span-6">
          <div className="space-y-6">
            <div>
              <div className="font-mono-code mb-2 text-[11px] font-bold tracking-widest text-[#c1ff3b]">
                // EDUCATION
              </div>
              <div className="space-y-3">
                {about.education.map((edu) => (
                  <div key={edu.school}>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {edu.school}
                    </div>
                    <div className="text-xs text-[var(--text-muted)]">{edu.degree}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-dashed border-[var(--border-color)] pt-5">
              <div className="font-mono-code mb-2.5 text-[11px] font-bold tracking-widest text-[#c1ff3b]">
                // CURRENTLY
              </div>
              <div className="space-y-2 text-xs">
                {about.currently.map((row) => (
                  <div key={row.label} className="flex flex-col sm:flex-row sm:gap-2">
                    <span className="font-semibold text-[var(--text-primary)]">
                      {row.label} -
                    </span>
                    <span className="text-[var(--text-muted)]">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-dashed border-[var(--border-color)] pt-5">
              <div className="font-mono-code mb-2 text-[11px] font-bold tracking-widest text-[#c1ff3b]">
                // CERTIFICATION &amp; LANGUAGES
              </div>
              <p className="text-xs font-medium text-[var(--text-primary)]">
                {about.certifications[0]}
              </p>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Languages: {about.languages}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
