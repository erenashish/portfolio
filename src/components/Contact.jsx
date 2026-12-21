import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import SectionHeader from './SectionHeader';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { email, linkedin, github, leetcode } = portfolioData.hero.socials;

  const ribbon = [
    'AI & ML SYSTEMS',
    'CCNA CERTIFIED',
    'NOIDA / REMOTE',
    '210+ LEETCODE',
    'INFRASTRUCTURE & LINUX',
    'ALWAYS LEARNING',
  ];
  const repeated = [...ribbon, ...ribbon, ...ribbon];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div id="contact" className="overflow-hidden">
      {/* Tilted Bottom Ribbon */}
      <div className="-mx-4 my-6 rotate-1 border-y border-[var(--border-color)] bg-[var(--bg-surface-2)] py-2.5">
        <div className="animate-marquee font-mono-code flex items-center gap-8 whitespace-nowrap text-xs font-semibold tracking-widest text-[var(--text-primary)]">
          {repeated.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#c1ff3b]">♦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <div className="flex justify-center">
          <SectionHeader num="07" title="say" mutedTitle="hello" colorIdx={6} />
        </div>

        <h2 className="font-display text-outline-strong text-5xl font-bold uppercase tracking-tight sm:text-7xl">
          LET&apos;S BUILD
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          I&apos;m a B.Tech AI &amp; ML student with hands-on IT infrastructure &amp; CCNA
          networking experience. If you&apos;re looking for someone who learns fast and ships
          reliably, my inbox is open.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${email}`}
            className="font-mono-code inline-flex items-center gap-2 rounded-full border border-black/40 bg-[var(--accent)] px-6 py-3 text-xs font-bold tracking-wider text-[var(--accent-text)] shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)] transition-transform hover:-translate-y-0.5"
          >
            <Mail className="h-3.5 w-3.5" />
            EMAIL ME
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="font-mono-code inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-semibold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] transition-colors hover:border-[#c1ff3b]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#c1ff3b]" />
                COPIED!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                COPY EMAIL
              </>
            )}
          </button>

          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-semibold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] transition-colors hover:border-[#c1ff3b]"
          >
            <FaLinkedinIn className="h-3.5 w-3.5" />
            LINKEDIN
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-semibold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] transition-colors hover:border-[#c1ff3b]"
          >
            <FaGithub className="h-3.5 w-3.5" />
            GITHUB
          </a>

          <a
            href={leetcode}
            target="_blank"
            rel="noreferrer"
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-5 py-3 text-xs font-semibold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] transition-colors hover:border-[#c1ff3b]"
          >
            <Code2 className="h-3.5 w-3.5" />
            LEETCODE
          </a>
        </div>

        <div className="font-mono-code mt-8 inline-flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#c1ff3b]" />
          available now · internships &amp; projects · Noida / remote
        </div>
      </section>
    </div>
  );
}
