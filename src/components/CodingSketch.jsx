import React, { useState } from 'react';

export default function CodingSketch() {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 16, ry: x * 18 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col items-center justify-center select-none"
    >
      <div
        style={{
          transform: `perspective(800px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: 'transform 0.2s ease-out',
        }}
        className="relative w-56 sm:w-64 lg:w-full lg:max-w-[280px]"
      >
        <div className="animate-sketch-3d relative">
          {/* Seamless 3D-tilted Sketch (no cut overlays) */}
          <img
            src="/images/coding-sketch.webp"
            alt="Developer sketching and coding on laptop"
            className="h-auto w-full object-contain drop-shadow-[6px_10px_14px_rgba(20,20,19,0.22)] dark:invert dark:hue-rotate-180 dark:drop-shadow-[0_8px_18px_rgba(193,255,59,0.18)]"
          />

          {/* Tight Circular Finger-Typing Overlay (only fingers over keyboard) */}
          <img
            src="/images/coding-sketch.webp"
            alt=""
            aria-hidden="true"
            style={{ clipPath: 'circle(5.5% at 57% 46%)' }}
            className="animate-sketch-type pointer-events-none absolute inset-0 h-auto w-full object-contain dark:invert dark:hue-rotate-180"
          />

          {/* Floating Coding Indicator */}
          <span
            aria-hidden="true"
            className="font-mono-code pointer-events-none absolute right-[22%] top-[32%] animate-pulse text-xs font-bold text-[#ff3e7f] drop-shadow-sm dark:text-[#c1ff3b]"
          >
            &lt;/&gt;
          </span>
        </div>

        {/* Soft 3D Ground Shadow */}
        <div
          aria-hidden="true"
          className="mx-auto -mt-2 h-3 w-3/4 rounded-full bg-black/15 blur-md transition-transform duration-300 group-hover:scale-90 dark:bg-[#c1ff3b]/10"
        />
      </div>

      <span className="font-mono-code mt-4 rounded-full border border-[var(--border-color)] bg-[var(--bg-surface)] px-3 py-1 text-[10px] font-semibold tracking-widest text-[var(--text-muted)]">
        // building &amp; learning daily
      </span>
    </div>
  );
}
