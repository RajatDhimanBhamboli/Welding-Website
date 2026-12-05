"use client";

import React, { useState, useRef } from "react";
import { DownloadIcon } from "@/components/Icons";

export default function TiltCard() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || (typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches)) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -(mouseY / (rect.height / 2)) * 5,
      y: (mouseX / (rect.width / 2)) * 5,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const downloadCard = () => {
    const link = document.createElement("a");
    link.href = "/visiting-card.jpg";
    link.download = "Vishwakarma-Welding-Works-Visiting-Card.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center gap-4 sm:gap-6">
      <div className="w-full relative" style={{ perspective: "1000px" }}>
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="relative w-full rounded-xl sm:rounded-3xl overflow-hidden border border-slate-300 dark:border-slate-700 shadow-xl transition-all duration-300 ease-out select-none bg-[#0B1324]"
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
          }}
        >
          <img
            src="/visiting-card.jpg"
            alt="Vishwakarma Welding Works Visiting Card"
            className="w-full h-auto object-cover pointer-events-none"
          />
        </div>
      </div>

      <button
        onClick={downloadCard}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl shadow-fire hover:scale-[1.02] active:scale-95 transition-all text-xs sm:text-sm uppercase tracking-wider cursor-pointer"
      >
        <DownloadIcon className="w-4 h-4 shrink-0" />
        <span>Download Visiting Card</span>
      </button>
    </div>
  );
}
