import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t-2 border-[#141413] bg-[#241f1c] py-6 text-neutral-400 dark:border-[var(--border-color)] dark:bg-[#0a0c0a]">
      <div className="flex w-full flex-col items-center justify-between gap-4 px-6 sm:flex-row sm:px-10 lg:px-[5vw]">
        <div className="font-mono-code text-xs text-neutral-400">
          © {new Date().getFullYear()} Aashish Singh
        </div>

        <div className="font-mono-code text-xs text-neutral-500">
          designed &amp; built with care · thinking in public
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <a
              href={portfolioData.hero.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-neutral-400 transition-colors hover:text-[#ffd233]"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.hero.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-neutral-400 transition-colors hover:text-[#ffd233]"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${portfolioData.hero.socials.email}`}
              aria-label="Email"
              className="text-neutral-400 transition-colors hover:text-[#ffd233]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <span className="font-mono-code hidden items-center gap-1.5 text-[11px] text-emerald-400 sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            seeking internships
          </span>
        </div>
      </div>

      {/* Floating Back to Top Button */}
      <a
        href="#top"
        aria-label="Back to top"
        className="fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#141413] bg-[#ff4f79] text-white shadow-[2px_2px_0px_0px_#141413] transition-transform hover:-translate-y-1 dark:bg-[#c1ff3b] dark:text-[#0a0c0a]"
      >
        <ArrowUp className="h-4 w-4" />
      </a>
    </footer>
  );
}
