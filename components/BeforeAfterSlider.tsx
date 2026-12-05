"use client";

import { useState, useRef } from "react";

interface BeforeAfterSliderProps {
  before: string;
  after: string;
  title: string;
}

export default function BeforeAfterSlider({ before, after, title }: BeforeAfterSliderProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleContainerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    updateFromClientX(e.clientX);
  };

  const handleContainerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      updateFromClientX(e.clientX);
    }
  };

  const handleHandlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handleHandlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons > 0 || e.pointerType !== "mouse") {
      updateFromClientX(e.clientX);
    }
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handleContainerPointerDown}
      onPointerMove={handleContainerPointerMove}
      className="relative w-full h-[230px] min-[400px]:h-[260px] sm:h-[360px] md:h-[420px] overflow-hidden rounded-2xl border border-slate-300 dark:border-slate-700 select-none cursor-ew-resize group bg-[#0B1324] shadow-xl touch-pan-y"
    >
      <img
        src={after}
        alt={`${title} After`}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 bg-[#2563EB] text-white px-2.5 sm:px-3.5 py-1 rounded-full font-bold text-[10px] sm:text-[11px] uppercase tracking-wider z-20 shadow-md">
        After (तैयार)
      </div>

      <div
        className="absolute inset-0 overflow-hidden pointer-events-none z-10"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        <img
          src={before}
          alt={`${title} Before`}
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-90"
        />
        <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 bg-[#0B1324]/90 backdrop-blur-sm text-white px-2.5 sm:px-3.5 py-1 rounded-full font-bold text-[10px] sm:text-[11px] uppercase tracking-wider z-20 shadow-md border border-white/15">
          Before (पहले)
        </div>
      </div>

      <div
        onPointerDown={handleHandlePointerDown}
        onPointerMove={handleHandlePointerMove}
        role="slider"
        aria-label={`Compare ${title} before and after`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(sliderPos)}
        className="absolute inset-y-0 w-12 -translate-x-1/2 z-30 flex items-center justify-center touch-none cursor-ew-resize"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="h-full w-0.5 bg-white shadow-[0_0_12px_rgba(15,23,42,0.5)]" />
        <div className="absolute top-1/2 -translate-y-1/2 w-10 h-10 bg-[#2563EB] text-white rounded-full flex items-center justify-center font-bold shadow-lg border-2 border-white">
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 9l-4 4m0 0l4 4m-4-4h16m-4-4l4 4m0 0l-4 4" />
          </svg>
        </div>
      </div>

      <div className="sm:hidden absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 pointer-events-none rounded-full bg-[#0B1324]/80 backdrop-blur-sm px-3 py-1 text-[10px] font-semibold text-slate-200 border border-white/15 whitespace-nowrap">
        ← Slide / Tap →
      </div>
    </div>
  );
}
