import React, { useState } from 'react';
import { Mail, Moon, Sun, Menu, X, Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { portfolioData } from '../data/portfolioData';

const navLinks = [
  { label: 'about', href: '#about' },
  { label: 'now', href: '#now' },
  { label: 'thinking', href: '#thinking' },
  { label: 'work', href: '#work' },
  { label: 'archive', href: '#archive' },
  { label: 'stack', href: '#stack' },
  { label: 'contact', href: '#contact' },
];

export default function Navbar({ isDark, toggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-[1.5px] border-[var(--border-color)] bg-[#fff9ed]/95 backdrop-blur-md dark:bg-[var(--bg-primary)]/90">
      <div className="flex h-16 w-full items-center justify-between px-6 sm:px-10 lg:px-[5vw]">
        <a
          href="#top"
          className="font-mono-code text-sm font-bold tracking-tight text-[var(--text-primary)] hover:text-[#c1ff3b] transition-colors"
        >
          {portfolioData.brand}
        </a>

        {/* Desktop Nav + Right Actions */}
        <div className="flex items-center gap-6">
          <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-mono-code text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 sm:flex">
            <a
              href={portfolioData.hero.socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[#c1ff3b] hover:text-[var(--text-primary)]"
            >
              <FaGithub className="h-3.5 w-3.5" />
            </a>
            <a
              href={portfolioData.hero.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[#c1ff3b] hover:text-[var(--text-primary)]"
            >
              <FaLinkedinIn className="h-3.5 w-3.5" />
            </a>
            <a
              href={`mailto:${portfolioData.hero.socials.email}`}
              aria-label="Email"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-muted)] transition-colors hover:border-[#c1ff3b] hover:text-[var(--text-primary)]"
            >
              <Mail className="h-3.5 w-3.5" />
            </a>
          </div>

          <a
            href="#contact"
            className="font-mono-code inline-flex items-center gap-1.5 rounded-full border border-black/40 bg-[var(--accent)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent-text)] shadow-[2px_2px_0px_0px_rgba(0,0,0,0.85)] transition-transform hover:-translate-y-0.5"
          >
            <Download className="h-3 w-3" />
            resume
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[#c1ff3b]"
          >
            {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] px-6 py-5 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono-code text-sm text-[var(--text-muted)] hover:text-[#c1ff3b]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
