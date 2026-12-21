import React, { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Preloader({ onDone }) {
  const [progress, setProgress] = useState(1);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const duration = 900; // Fast millisecond boot sequence (900ms)
    const start = performance.now();
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out curve for crisp, fast counting
      const eased = 1 - Math.pow(1 - ratio, 2);
      const nextCount = Math.max(1, Math.min(100, Math.round(1 + eased * 99)));

      setProgress(nextCount);
      setElapsedMs(Math.min(duration, Math.round(elapsed)));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setExiting(true);
        setTimeout(() => {
          onDone();
        }, 320);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onDone]);

  return (
    <div
      aria-live="polite"
      className={`bg-dot-grid fixed inset-0 z-[100] flex flex-col justify-between bg-[#ffe39f] px-6 py-8 text-[#141413] transition-all duration-300 dark:bg-[#0a0c0a] dark:text-[#f2f4f0] sm:px-10 lg:px-[5vw] ${
        exiting ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <span className="font-mono-code text-sm font-bold tracking-tight">
          {portfolioData.brand}
        </span>
        <span className="font-mono-code rounded-full border-2 border-[#141413] bg-[#ffd233] px-3.5 py-1 text-[11px] font-bold tracking-widest text-[#141413] shadow-[2px_2px_0px_0px_#141413] dark:border-[#c1ff3b]/50 dark:bg-[#121512] dark:text-[#c1ff3b] dark:shadow-none">
          // LOADING · {String(elapsedMs).padStart(3, '0')}ms
        </span>
      </div>

      {/* Center Giant Counter */}
      <div className="my-auto">
        <div className="font-mono-code mb-3 text-xs font-semibold uppercase tracking-[0.25em] opacity-70">
          INITIALIZING AASHISH SINGH PORTFOLIO...
        </div>
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[clamp(4.5rem,16vw,12rem)] font-bold leading-none tracking-tighter">
            {String(progress).padStart(2, '0')}
          </span>
          <span className="font-display text-3xl font-bold text-[#ff3e7f] dark:text-[#c1ff3b] sm:text-5xl">
            %
          </span>
        </div>

        {/* Neo-brutalist Progress Bar */}
        <div className="mt-6 h-4 w-full overflow-hidden rounded-full border-2 border-[#141413] bg-white shadow-[3px_3px_0px_0px_#141413] dark:border-[#262c25] dark:bg-[#121512] dark:shadow-none">
          <div
            className="h-full bg-[#ffd233] transition-[width] duration-75 dark:bg-[#c1ff3b]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Bottom Status */}
      <div className="font-mono-code flex items-center justify-between text-[11px] uppercase tracking-widest opacity-70">
        <span>AI &amp; ML · CCNA · SYSTEMS</span>
        <span>{progress === 100 ? 'READY' : 'BOOTING'}</span>
      </div>
    </div>
  );
}
