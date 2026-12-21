import React, { useState } from 'react';
import { Mail, Copy, Check, ArrowUpRight, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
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
      <div className="-mx-4 my-6 rotate-1 border-y-2 border-[var(--border-color)] bg-[#ff4f79] py-2.5 dark:bg-[var(--bg-surface-2)]">
        <div className="animate-marquee font-mono-code flex items-center gap-8 whitespace-nowrap text-xs font-bold tracking-widest text-white dark:text-[var(--text-primary)]">
          {repeated.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span className="text-[#ffd233] dark:text-[#c1ff3b]">♦</span>
            </span>
          ))}
        </div>
      </div>

      <section className="mx-auto flex min-h-[75vh] max-w-5xl flex-col justify-center px-6 py-20 text-center sm:px-10">
        <div className="mb-8">
          <div className="flex items-center justify-center gap-3">
            <span className="font-mono-code inline-flex items-center justify-center rounded-full border border-[#141413] bg-sky-500 px-2.5 py-0.5 text-xs font-bold text-white shadow-[2px_2px_0px_0px_#141413]">
              07
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              <span>say</span>{' '}
              <span className="font-normal text-[var(--text-muted)]">hello</span>
            </h2>
          </div>
          <div className="mx-auto mt-5 max-w-3xl border-b border-dashed border-[var(--border-color)]/40" />
        </div>

        <div>
          <h2 className="font-display lets-build-3d inline-block cursor-default select-none text-6xl font-extrabold uppercase leading-[0.95] tracking-[0.03em] sm:text-8xl lg:text-[7rem]">
            LET&apos;S BUILD
          </h2>
        </div>

        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
          I&apos;m a B.Tech AI &amp; ML student with hands-on IT infrastructure &amp; CCNA
          networking experience. If you&apos;re looking for someone who learns fast and ships
          reliably, my inbox is open.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${email}`}
            className="font-mono-code inline-flex items-center gap-2 rounded-full border-2 border-[#141413] bg-[#141413] px-6 py-3 text-xs font-bold tracking-wider text-white shadow-[3px_3px_0px_0px_#ff3e7f] transition-transform hover:-translate-y-0.5 dark:border-black/40 dark:bg-[var(--accent)] dark:text-[var(--accent-text)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)]"
          >
            <Mail className="h-3.5 w-3.5" />
            EMAIL ME
          </a>

          <button
            type="button"
            onClick={handleCopy}
            className="font-mono-code inline-flex items-center gap-2 rounded-full border-2 border-[var(--border-color)] bg-white px-5 py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_#ffd233] transition-transform hover:-translate-y-0.5 dark:bg-[var(--bg-surface)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] dark:hover:border-[#c1ff3b]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-[#c1ff3b]" />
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
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-color)] bg-white px-5 py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_#ffd233] transition-transform hover:-translate-y-0.5 dark:bg-[var(--bg-surface)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] dark:hover:border-[#c1ff3b]"
          >
            <FaLinkedinIn className="h-3.5 w-3.5" />
            LINKEDIN
            <ArrowUpRight className="h-3 w-3" />
          </a>

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-color)] bg-white px-5 py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_#ffd233] transition-transform hover:-translate-y-0.5 dark:bg-[var(--bg-surface)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] dark:hover:border-[#c1ff3b]"
          >
            <FaGithub className="h-3.5 w-3.5" />
            GITHUB
          </a>

          <a
            href={leetcode}
            target="_blank"
            rel="noreferrer"
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--border-color)] bg-white px-5 py-3 text-xs font-bold tracking-wider text-[var(--text-primary)] shadow-[3px_3px_0px_0px_#ffd233] transition-transform hover:-translate-y-0.5 dark:bg-[var(--bg-surface)] dark:shadow-[3px_3px_0px_0px_rgba(0,0,0,0.65)] dark:hover:border-[#c1ff3b]"
          >
            <Code2 className="h-3.5 w-3.5" />
            LEETCODE
          </a>
        </div>

        <div className="font-mono-code mt-10 inline-flex items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500 dark:bg-[#c1ff3b]" />
          available now · internships &amp; projects · Noida / remote
        </div>
      </section>
    </div>
  );
}
