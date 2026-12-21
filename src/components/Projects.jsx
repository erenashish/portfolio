import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolioData';

function TerminalPreview({ preview }) {
  return (
    <div className="flex h-full flex-col justify-between bg-[#0b0d0b] p-5 text-neutral-200 sm:p-6">
      <div>
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <span className="font-mono-code ml-2 text-[10px] tracking-wider text-neutral-400">
              {preview.header}
            </span>
          </div>
          <span className="font-mono-code rounded-full border border-[#c1ff3b]/40 bg-[#c1ff3b]/15 px-2.5 py-0.5 text-[10px] font-bold text-[#c1ff3b]">
            ✓ {preview.badge}
          </span>
        </div>

        <div className="font-mono-code mt-4 text-xs text-neutral-400">
          {preview.command}
        </div>

        {/* Pipeline steps */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {preview.steps.map((step, i) => (
            <React.Fragment key={step}>
              <span className="font-mono-code rounded-md border border-neutral-800 bg-[#121512] px-2.5 py-1 text-[11px] text-neutral-200">
                {step}
              </span>
              {i < preview.steps.length - 1 && (
                <span className="text-xs text-[#c1ff3b]">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Inner Box */}
        <div className="mt-5 rounded-xl border border-[#c1ff3b]/30 bg-[#111511] p-4">
          <div className="font-mono-code text-[10px] font-bold tracking-widest text-[#c1ff3b]">
            {preview.cardTitle}
          </div>
          <div className="mt-2 space-y-1 text-xs text-neutral-300">
            {preview.cardLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        {/* Mini 3-stat row */}
        <div className="mt-4 grid grid-cols-3 gap-2.5">
          {preview.stats.map((st) => (
            <div
              key={st.lbl}
              className="rounded-lg border border-neutral-800 bg-[#121512] p-2.5 text-center"
            >
              <div className="font-mono-code text-sm font-bold text-[#c1ff3b]">
                {st.val}
              </div>
              <div className="font-mono-code mt-0.5 text-[9px] tracking-wider text-neutral-500">
                {st.lbl}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Run Log */}
      <div className="font-mono-code mt-6 border-t border-neutral-800 pt-3 text-[11px] text-neutral-500">
        <div className="mb-1 text-[9px] tracking-widest text-neutral-600">RUN LOG</div>
        {preview.log.map((l) => (
          <div key={l} className="truncate text-neutral-400">
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="work" className="mx-auto max-w-[1600px] px-6 py-24 sm:px-10 lg:px-14">
      <SectionHeader
        num="04"
        title="selected"
        mutedTitle="work"
        subtitle="Featured engineering builds combining AI/ML curiosity with hands-on infrastructure and networking."
        colorIdx={3}
      />

      <div className="space-y-10">
        {portfolioData.selectedWork.map((project, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <article
              key={project.id}
              className="neo-card overflow-hidden rounded-2xl"
            >
              <div className="grid lg:grid-cols-12">
                <div
                  className={`border-b border-[var(--border-color)] lg:col-span-6 lg:border-b-0 ${
                    reverse ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                  }`}
                >
                  <TerminalPreview preview={project.terminalPreview} />
                </div>

                <div
                  className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div className="font-mono-code text-[11px] font-semibold tracking-widest text-[#c1ff3b]">
                      PROJECT · {project.number} · {project.year} · {project.tag}
                    </div>

                    <h3 className="font-display mt-2.5 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
                      {project.description}
                    </p>

                    {/* 3 Metrics */}
                    <div className="mt-6 grid grid-cols-3 gap-4 border-y border-dashed border-[var(--border-color)] py-4">
                      {project.metrics.map((m) => (
                        <div key={m.label}>
                          <div className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                            {m.value}
                          </div>
                          <div className="font-mono-code mt-0.5 text-[9px] tracking-wider text-[var(--text-muted)]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Pipeline chips */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      {project.pipeline.map((step, i) => (
                        <React.Fragment key={step}>
                          <span className="font-mono-code rounded border border-[var(--border-color)] bg-[var(--bg-surface-2)] px-2 py-0.5 text-[11px] text-[var(--text-muted)]">
                            {step}
                          </span>
                          {i < project.pipeline.length - 1 && (
                            <span className="text-[11px] text-[var(--text-muted)]">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Outcome */}
                    <div className="mt-5 border-l-2 border-[#c1ff3b] pl-3.5">
                      <div className="font-mono-code text-[10px] font-bold tracking-widest text-[#c1ff3b]">
                        OUTCOME
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                        {project.outcome}
                      </p>
                    </div>

                    {/* Stack Pills */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono-code rounded-full border border-[var(--border-color)] bg-[var(--bg-surface-2)] px-3 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface-2)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[#c1ff3b]"
                      >
                        view code on github
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/40 bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-text)]"
                      >
                        live site
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
