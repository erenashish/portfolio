import React from 'react';

const badgeColors = [
  'bg-pink-500 text-white',
  'bg-sky-500 text-white',
  'bg-[#c1ff3b] text-[#0a0c0a]',
  'bg-amber-400 text-[#0a0c0a]',
  'bg-emerald-400 text-[#0a0c0a]',
  'bg-purple-500 text-white',
  'bg-sky-500 text-white',
];

export default function SectionHeader({ num, title, mutedTitle, subtitle, colorIdx = 0 }) {
  const pillColor = badgeColors[colorIdx % badgeColors.length];

  return (
    <div className="mb-10">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className={`font-mono-code inline-flex items-center justify-center rounded-full border border-black/40 px-2.5 py-0.5 text-xs font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)] ${pillColor}`}
        >
          {num}
        </span>
        <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
          <span>{title}</span>{' '}
          {mutedTitle && (
            <span className="font-normal text-[var(--text-muted)]">{mutedTitle}</span>
          )}
        </h2>
      </div>
      <div className="my-4 border-b border-dashed border-[var(--border-color)]" />
      {subtitle && (
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
