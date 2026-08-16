"use client";

import { useEffect, useState } from "react";

export default function GalleryNav({ total }: { total: number }) {
  const [current, setCurrent] = useState(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const scroller = document.getElementById("gallery-scroller");
    if (!scroller) return;

    const onScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = scroller;
      const max = scrollHeight - clientHeight;
      setProgress(max > 0 ? scrollTop / max : 0);

      const idx = Math.min(
        total - 1,
        Math.max(0, Math.round(scrollTop / clientHeight)),
      );
      setCurrent(idx + 1);
    };

    onScroll();
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  return (
    <>
      {/* Reading progress bar */}
      <div className="fixed inset-x-0 top-0 z-20 h-0.5 bg-black/10">
        <div
          className="h-full bg-[#0a66c2] transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Header */}
      <header className="fixed inset-x-0 top-0 z-10 flex items-center justify-between bg-white/70 px-4 py-2 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-[#0a66c2] text-base font-bold text-white">
            in
          </div>
          <span className="text-sm font-semibold text-zinc-900">
            LinkedIn Post Gallery
          </span>
        </div>
        <span className="rounded-full bg-[#edf3f8] px-3 py-1 text-xs font-medium tabular-nums text-zinc-600">
          {current} / {total}
        </span>
      </header>

      {/* Scroll hint on the first screen */}
      {progress < 0.02 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-10 flex justify-center">
          <div className="flex items-center gap-1.5 rounded-full bg-zinc-900/80 px-4 py-2 text-xs font-medium text-white backdrop-blur">
            Scroll to explore
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>
      )}
    </>
  );
}
