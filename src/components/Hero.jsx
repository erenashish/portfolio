import React, { useState } from 'react';
import { ArrowDown, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const hoverPalette = [
  'hover:text-[#ff3e7f]',
  'hover:text-[#3b82f6]',
  'hover:text-[#10b981]',
  'hover:text-[#a855f7]',
  'hover:text-[#f97316]',
  'hover:text-[#c1ff3b]',
];

function InteractiveName({ text, offset = 0 }) {
  return (
    <span className="inline-flex flex-wrap">
      {text.split('').map((char, idx) => {
        const colorClass = hoverPalette[(idx + offset) % hoverPalette.length];
        return (
          <span
            key={`${char}-${idx}`}
            className={`inline-block cursor-default transition-all duration-150 hover:-translate-y-1.5 ${colorClass}`}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        );
      })}
    </span>
  );
}

const pillStyles = [
  'bg-white dark:bg-[var(--bg-surface)]',
  'bg-[#fde8f0] dark:bg-[var(--bg-surface)]',
  'bg-[#e3f0ff] dark:bg-[var(--bg-surface)]',
  'bg-[#fff8d6] dark:bg-[var(--bg-surface)]',
];

export default function Hero() {
  const { hero } = portfolioData;
  const [useAltPhoto, setUseAltPhoto] = useState(true);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden pb-8 pt-12 sm:pt-16"
    >
      <div className="hero-ambient-glow pointer-events-none absolute inset-0" />

      <div className="relative flex w-full flex-1 flex-col justify-between px-6 sm:px-10 lg:px-[5vw]">
        <div>
        {/* Top Full-Width Status Banner with 4-point Star */}
        <div className="relative mb-10">
          {/* Pink 4-point Sparkle Star (slow anticlockwise rotation) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="animate-spin-ccw absolute -top-8 right-3 z-10 h-14 w-14 text-[#ff5c7c] drop-shadow-[3px_3px_0px_#141413] sm:right-6 sm:h-16 sm:w-16"
            fill="currentColor"
          >
            <path d="M18 0 L22 14 L36 18 L22 22 L18 36 L14 22 L0 18 L14 14 Z" />
          </svg>

          <div className="font-mono-code flex w-full items-center justify-between rounded-full border-2 border-[var(--border-color)] bg-[#ffd43b] px-5 py-2.5 text-[11px] font-semibold tracking-widest text-[#141413] shadow-[3px_3px_0px_0px_#141413] dark:bg-[var(--bg-surface)] dark:text-[var(--text-muted)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)]">
            <span className="truncate">{hero.statusBanner}</span>
          </div>
        </div>

        {/* Main Hero Split: Left Content + Right Profile Portrait */}
        <div className="my-auto flex flex-col-reverse items-start justify-between gap-12 py-4 lg:flex-row lg:items-center lg:gap-16">
          <div className="min-w-0 flex-1">
            {/* Giant Display Name with Per-Letter Hover Colors & Full-Width Color Bar */}
            <div className="relative mb-8">
              <h1 className="font-display text-[clamp(3.4rem,8.4vw,8.6rem)] font-bold uppercase leading-[0.95] tracking-[-0.02em]">
                <span className="mb-1 block">
                  <InteractiveName text={hero.firstName} offset={0} />
                </span>
                <span className="relative block">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-[0.04em] left-0 right-0 h-[0.36em] bg-[#ffd233] dark:bg-[#c1ff3b]/30"
                  />
                  <span className="relative z-10">
                    <InteractiveName text={hero.lastName} offset={3} />
                  </span>
                </span>
              </h1>
            </div>

            {/* Monospace Tagline with Blinking Cursor */}
            <p className="font-mono-code mb-8 text-sm leading-relaxed text-[var(--text-primary)]/80 dark:text-[var(--text-muted)] sm:text-[15px]">
              {hero.tagline}
              <span
                aria-hidden="true"
                className="animate-cursor ml-1 inline-block h-4 w-2 translate-y-0.5 bg-emerald-600 dark:bg-[#c1ff3b]"
              />
            </p>

            {/* Pastel Status Pills */}
            <div className="mb-8 flex flex-wrap items-center gap-3.5">
              {hero.pills.map((pill, idx) => {
                const tilts = ['-rotate-1', 'rotate-[0.8deg]', '-rotate-[0.6deg]', 'rotate-1'];
                return (
                  <span
                    key={pill.label}
                    className={`font-mono-code inline-flex items-center gap-2 rounded-full border-2 border-[var(--border-color)] px-4 py-1.5 text-[11px] font-bold tracking-wide text-[var(--text-primary)] shadow-[2px_2px_0px_0px_#141413] dark:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.85)] ${tilts[idx % tilts.length]} ${pillStyles[idx % pillStyles.length]}`}
                  >
                    {pill.active && (
                      <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-blue-600 dark:bg-[#c1ff3b]" />
                    )}
                    {pill.label}
                  </span>
                );
              })}
            </div>

            {/* CTA Buttons */}
            <div className="mb-9 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="font-mono-code inline-flex items-center gap-2 rounded-full border-2 border-[#141413] bg-[#141413] px-6 py-3 text-xs font-bold tracking-wider text-white shadow-[3px_3px_0px_0px_#ff3e7f] transition-transform hover:-translate-y-0.5 dark:border-black/40 dark:bg-[#c1ff3b] dark:text-[#0a0c0a] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.9)]"
              >
                <ArrowDown className="h-3.5 w-3.5" />
                VIEW MY WORK
              </a>

              <a
                href="#thinking"
                className="font-mono-code inline-flex items-center gap-2 rounded-full border-2 border-[var(--border-color)] bg-white px-5 py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_#141413] transition-transform hover:-translate-y-0.5 dark:bg-[var(--bg-surface)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)]"
              >
                <span className="h-2 w-2 rounded-full bg-[#141413] dark:bg-[#c1ff3b]" />
                THINKING &amp; LEARNINGS
              </a>

              <a
                href="#contact"
                className="font-mono-code inline-flex items-center gap-2 rounded-full border-2 border-[var(--border-color)] bg-white px-5 py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_#141413] transition-transform hover:-translate-y-0.5 dark:bg-[var(--bg-surface)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)]"
              >
                GET IN TOUCH
              </a>
            </div>

            {/* Social Circles */}
            <div className="mb-9 flex items-center gap-3.5">
              <a
                href={hero.socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-white/60 text-[var(--text-primary)] transition-colors hover:bg-[#ffd43b] dark:bg-[var(--bg-surface)] dark:text-[var(--text-muted)] dark:hover:border-[#c1ff3b] dark:hover:text-[var(--text-primary)]"
              >
                <FaGithub className="h-4 w-4" />
              </a>
              <a
                href={hero.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-white/60 text-[var(--text-primary)] transition-colors hover:bg-[#ffd43b] dark:bg-[var(--bg-surface)] dark:text-[var(--text-muted)] dark:hover:border-[#c1ff3b] dark:hover:text-[var(--text-primary)]"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${hero.socials.email}`}
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-white/60 text-[var(--text-primary)] transition-colors hover:bg-[#ffd43b] dark:bg-[var(--bg-surface)] dark:text-[var(--text-muted)] dark:hover:border-[#c1ff3b] dark:hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            {/* Specializations Line */}
            <div className="font-mono-code mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--text-muted)]">
              {hero.specializations.map((spec) => (
                <span key={spec} className="inline-flex items-center gap-1.5">
                  <span className="text-[var(--text-primary)] dark:text-[#c1ff3b]">▸</span>
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Right Side: High-Contrast Mirrored Profile Picture Card */}
          <div className="relative mx-auto w-72 shrink-0 sm:w-80 lg:mx-0 lg:w-[420px] xl:w-[460px]">
            <div className="group relative overflow-hidden rounded-3xl border-2 border-[#141413] bg-gradient-to-br from-[#1f1a17] via-[#2c2116] to-[#121210] shadow-[8px_8px_0px_0px_#ff3e7f] transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-1 dark:border-[#c1ff3b]/60 dark:shadow-[8px_8px_0px_0px_#c1ff3b]">
              {/* Subtle top terminal strip */}
              <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <button
                  type="button"
                  onClick={() => setUseAltPhoto((prev) => !prev)}
                  className="font-mono-code rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-neutral-200 transition-colors hover:border-[#ffd233] hover:text-[#ffd233]"
                >
                  {useAltPhoto ? 'ashish.png · switch' : 'profile.png · switch'}
                </button>
              </div>

              {/* Portrait Image */}
              <div className="relative aspect-[4/4.9] w-full overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(255,210,51,0.22),transparent_65%)]"
                />
                <img
                  src={useAltPhoto ? '/images/ashish.png' : '/images/profile.png'}
                  alt="Aashish Singh portrait"
                  className={`relative z-10 h-full w-full object-cover object-top transition-transform duration-500 ${
                    useAltPhoto
                      ? 'group-hover:scale-[1.03]'
                      : '-scale-x-100 group-hover:scale-x-[-1.03] group-hover:scale-y-[1.03]'
                  }`}
                />
              </div>

              {/* Bottom Caption Strip */}
              <div className="flex items-center justify-between border-t border-white/10 bg-black/60 px-4 py-2.5 backdrop-blur-sm">
                <span className="font-mono-code text-[11px] font-bold text-[#ffd233] dark:text-[#c1ff3b]">
                  @erenashish
                </span>
                <span className="font-mono-code inline-flex items-center gap-1.5 text-[10px] text-neutral-200">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  OPEN TO WORK
                </span>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Scroll Cue */}
        <a
          href="#about"
          className="font-mono-code mt-6 inline-block text-[10px] tracking-[0.25em] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
        >
          SCROLL
        </a>
      </div>
    </section>
  );
}
