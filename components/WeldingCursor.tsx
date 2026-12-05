"use client";

import { useEffect, useState } from "react";

export default function WeldingCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(hover: hover)").matches;
  });

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover)");
    const handleHoverChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    hoverQuery.addEventListener("change", handleHoverChange);
    return () => hoverQuery.removeEventListener("change", handleHoverChange);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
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
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes arc-flicker {
          0%, 100% { transform: scale(1) translate(-50%, -50%); opacity: 0.95; }
          50% { transform: scale(1.15) translate(-50%, -50%); opacity: 1; }
        }
        .animate-arc { animation: arc-flicker 0.12s infinite linear; }
      `}} />
      <div className="relative w-0 h-0 overflow-visible">
        {isClicked && (
          <div
            className="absolute rounded-full pointer-events-none origin-center animate-arc"
            style={{
              width: "32px",
              height: "32px",
              background: "radial-gradient(circle, #FFFFFF 15%, var(--brand-primary) 50%, transparent 100%)",
              boxShadow: "0 0 18px #FFFFFF, 0 0 36px var(--brand-primary)",
              left: "1.4px",
              top: "1.4px",
            }}
          />
        )}
      </div>
    </div>
  );
}
