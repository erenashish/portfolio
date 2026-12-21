import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-surface)] py-6">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-10 lg:px-14">
        <div className="font-mono-code text-xs text-[var(--text-muted)]">
          {portfolioData.brand} · Aashish Singh · {new Date().getFullYear()}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={portfolioData.hero.socials.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[var(--text-muted)] transition-colors hover:text-[#c1ff3b]"
          >
            <FaGithub className="h-4 w-4" />
          </a>
          <a
            href={portfolioData.hero.socials.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--text-muted)] transition-colors hover:text-[#c1ff3b]"
          >
            <FaLinkedinIn className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${portfolioData.hero.socials.email}`}
            aria-label="Email"
            className="text-[var(--text-muted)] transition-colors hover:text-[#c1ff3b]"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <a
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-black/40 bg-[var(--accent)] text-[var(--accent-text)] shadow-[2px_2px_0px_0px_rgba(0,0,0,0.85)] transition-transform hover:-translate-y-1"
      >
        <ArrowUp className="h-4 w-4" />
      </a>
    </footer>
  );
}
