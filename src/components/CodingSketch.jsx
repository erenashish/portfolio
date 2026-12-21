import React from 'react';

export default function CodingSketch() {
  return (
    <div className="group flex flex-col items-center justify-center select-none">
      <div className="animate-sketch-bob relative w-56 transition-transform duration-300 group-hover:-translate-y-1.5 sm:w-64 lg:w-full lg:max-w-[270px]">
        {/* Base Sketch: crisp in light mode, sharp inverted lines in dark mode */}
        <img
          src="/images/coding-sketch.png"
          alt="Developer sketching and coding on laptop"
          className="h-auto w-full object-contain dark:invert dark:hue-rotate-180"
        />

        {/* Independent Typing Hand & Lower Arm Layer */}
        <img
          src="/images/coding-sketch.png"
          alt=""
          aria-hidden="true"
          style={{ clipPath: 'inset(38% 30% 47% 36%)' }}
          className="animate-sketch-type pointer-events-none absolute inset-0 h-auto w-full object-contain dark:invert dark:hue-rotate-180"
        />

        {/* Independent Leg Forward/Back Movement Layer */}
        <img
          src="/images/coding-sketch.png"
          alt=""
          aria-hidden="true"
          style={{ clipPath: 'inset(58% 8% 12% 42%)' }}
          className="animate-sketch-leg pointer-events-none absolute inset-0 h-auto w-full object-contain dark:invert dark:hue-rotate-180"
        />

        {/* Subtle Coding Keystroke Indicator */}
        <span
          aria-hidden="true"
          className="font-mono-code pointer-events-none absolute right-[24%] top-[33%] animate-pulse text-[11px] font-bold text-[#ff3e7f] dark:text-[#c1ff3b]"
        >
          &lt;/&gt;
        </span>
      </div>

      <span className="font-mono-code mt-3 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 text-[10px] font-semibold tracking-widest text-[var(--text-muted)]">
        // building &amp; learning daily
      </span>
    </div>
  );
}
