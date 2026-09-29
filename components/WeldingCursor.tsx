"use client";

import { useEffect, useState } from "react";

export default function WeldingCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check if device supports hover (desktop)
    const hoverQuery = window.matchMedia("(hover: hover)");
    setIsDesktop(hoverQuery.matches);

    const handleHoverChange = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
    };

    hoverQuery.addEventListener("change", handleHoverChange);
    return () => hoverQuery.removeEventListener("change", handleHoverChange);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    // Add active class to body to hide default cursor
    document.body.classList.add("custom-cursor-active");

    const moveCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isDesktop, isVisible]);

  if (!isDesktop || !isVisible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[9999] overflow-visible"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      {/* Inline styles for custom high-performance keyframe animations */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes arc-flicker {
          0%, 100% { transform: scale(1) translate(-50%, -50%); opacity: 0.95; filter: brightness(1.2); }
          25% { transform: scale(1.15) translate(-50%, -50%); opacity: 1; filter: brightness(1.4); }
          50% { transform: scale(0.9) translate(-50%, -50%); opacity: 0.85; filter: brightness(1); }
          75% { transform: scale(1.2) translate(-50%, -50%); opacity: 1; filter: brightness(1.5); }
        }
        @keyframes electric-rotate {
          0% { transform: translate(-50%, -50%) rotate(0deg) scale(1); }
          50% { transform: translate(-50%, -50%) rotate(180deg) scale(1.2); }
          100% { transform: translate(-50%, -50%) rotate(360deg) scale(1); }
        }
        @keyframes spark-shoot-1 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-20px, -20px) scale(0.2); opacity: 0; }
        }
        @keyframes spark-shoot-2 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(-30px, 8px) scale(0.2); opacity: 0; }
        }
        @keyframes spark-shoot-3 {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(8px, -30px) scale(0.2); opacity: 0; }
        }
        .animate-arc {
          animation: arc-flicker 0.12s infinite linear;
        }
        .animate-electric {
          animation: electric-rotate 0.25s infinite linear;
        }
      `}} />

      {/* Custom Cursor Wrapper */}
      <div className="relative w-0 h-0 overflow-visible">
        
        {/* Welding Holder / Torch SVG */}
        <div 
          className="absolute origin-top-left transition-transform duration-150"
          style={{
            transform: `scale(${isClicked ? 0.92 : 1})`,
            left: "0px",
            top: "0px",
          }}
        >
          <svg
            width="100"
            height="100"
            viewBox="0 0 110 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]"
          >
            {/* Rotate the group around (0,0) hotspot so the holder extends down-right. 
                Drawing is centered around y=0 so that the tip of the rod at (0,0) is the center of rotation. */}
            <g transform="rotate(45 0 0)">
              
              {/* 1. The consumable welding electrode rod (Tip at 2,0 running horizontally to jaws at 46,0) */}
              <line
                x1="2"
                y1="0"
                x2="46"
                y2="0"
                stroke="#9CA3AF"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              
              {/* Thermal glow on the rod near the clamp jaws */}
              <line
                x1="26"
                y1="0"
                x2="46"
                y2="0"
                stroke="#FF5F00"
                strokeWidth="2.5"
                strokeLinecap="round"
                opacity="0.8"
              />

              {/* 2. Copper/Brass contacts inside jaws */}
              <rect x="42" y="-4" width="13" height="8" rx="0.5" fill="#D97706" />
              <path d="M42 -1.5 H55 M42 1.5 H55" stroke="#92400E" strokeWidth="0.8" />

              {/* 3. Red Insulated Jaw Tips (upper and lower jaws covering the clamp jaws) */}
              {/* Upper Red Jaw */}
              <path
                d="M38 -9 H56 V-3 H38 Z"
                fill="#DC2626"
                stroke="#991B1B"
                strokeWidth="0.8"
              />
              {/* Lower Red Jaw */}
              <path
                d="M38 3 H56 V9 H38 Z"
                fill="#DC2626"
                stroke="#991B1B"
                strokeWidth="0.8"
              />
              {/* Jaw grip detail lines */}
              <line x1="44" y1="-9" x2="44" y2="-3" stroke="#991B1B" strokeWidth="0.8" />
              <line x1="50" y1="-9" x2="50" y2="-3" stroke="#991B1B" strokeWidth="0.8" />
              <line x1="44" y1="3" x2="44" y2="9" stroke="#991B1B" strokeWidth="0.8" />
              <line x1="50" y1="3" x2="50" y2="9" stroke="#991B1B" strokeWidth="0.8" />

              {/* 4. Black Connector / Barrel Sleeve */}
              <rect x="56" y="-7" width="18" height="14" rx="2" fill="#1F2937" stroke="#111827" strokeWidth="1" />
              
              {/* 5. Lever / Thumb Trigger (Black, pivots above barrel, arches over handle) */}
              <path
                d="M 58 -7 L 58 -20 C 58 -25, 64 -26, 70 -26 L 95 -26 L 95 -19 L 80 -19 C 75 -19, 73 -14, 73 -7 Z"
                fill="#1F2937"
                stroke="#111827"
                strokeWidth="1"
              />
              {/* Lever thumb grooves */}
              <line x1="82" y1="-26" x2="82" y2="-23" stroke="#111827" strokeWidth="1" />
              <line x1="87" y1="-26" x2="87" y2="-23" stroke="#111827" strokeWidth="1" />
              <line x1="92" y1="-26" x2="92" y2="-23" stroke="#111827" strokeWidth="1" />

              {/* 6. Slim Black Cylindrical Handle Sleeve */}
              <rect x="74" y="-5" width="50" height="10" rx="1.5" fill="#111827" stroke="#030712" strokeWidth="1" />
              {/* Handle connection ring */}
              <rect x="74" y="-6" width="2" height="12" fill="#374151" />

              {/* Handle Ribs */}
              {Array.from({ length: 8 }).map((_, index) => {
                const rx = 80 + index * 5;
                return (
                  <rect
                    key={index}
                    x={rx}
                    y="-4"
                    width="1.8"
                    height="8"
                    rx="0.3"
                    fill="#0F0F11"
                  />
                );
              })}

            </g>
          </svg>
        </div>

        {/* --- PREMIUM ORIGINAL WELDING SPARK STRIKE --- */}
        {isClicked && (
          <>
            {/* Plasma Glow Arc corona (Flickering) - centered at electrode tip (1.4px, 1.4px) */}
            <div
              className="absolute rounded-full pointer-events-none origin-center animate-arc"
              style={{
                width: "34px",
                height: "34px",
                background: "radial-gradient(circle, #FFFFFF 15%, var(--color-brand-orange) 45%, rgba(255, 255, 255, 0.15) 75%, transparent 100%)",
                boxShadow: "0 0 20px #FFFFFF, 0 0 40px var(--color-brand-orange), 0 0 65px var(--color-brand-orange)",
                left: "1.4px",
                top: "1.4px",
              }}
            >
              {/* Inner White-hot core */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-white rounded-full blur-[0.5px] shadow-[0_0_8px_#FFFFFF]" />
            </div>

            {/* Crackling electric lightning arcs - rotating centered at electrode tip */}
            <div 
              className="absolute w-12 h-12 animate-electric pointer-events-none" 
              style={{ left: "1.4px", top: "1.4px" }}
            >
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <path d="M20 20 L15 12 L18 8 L10 5" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9" />
                <path d="M20 20 L27 15 L24 9 L32 4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.95" />
                <path d="M20 20 L14 26 L10 23 L4 32" stroke="var(--color-brand-orange)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8" />
                <path d="M20 20 L26 27 L32 25 L38 35" stroke="var(--color-brand-orange)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.9" />
              </svg>
            </div>

            {/* Micro-spark particles flying away - originating exactly at electrode tip */}
            <div className="absolute w-1.5 h-1.5 bg-brand-orange rounded-full opacity-80" style={{ left: "1.4px", top: "1.4px", animation: "spark-shoot-1 0.4s infinite linear" }} />
            <div className="absolute w-1 h-1 bg-white rounded-full" style={{ left: "1.4px", top: "1.4px", animation: "spark-shoot-2 0.3s infinite linear" }} />
            <div className="absolute w-1.2 h-1.2 bg-brand-orange rounded-full" style={{ left: "1.4px", top: "1.4px", animation: "spark-shoot-3 0.35s infinite linear" }} />
          </>
        )}
      </div>
    </div>
  );
}
