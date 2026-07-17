"use client";

import React, { useState, useRef } from "react";

export default function TiltCard() {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Width and height of card
    const width = rect.width;
    const height = rect.height;

    // Mouse coordinates relative to card center
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    // Calculate rotation angles (max 15 degrees tilt)
    const rX = -(mouseY / (height / 2)) * 10;
    const rY = (mouseX / (width / 2)) * 10;

    setRotate({ x: rX, y: rY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const downloadCard = () => {
    // Triggers download of the image
    const link = document.createElement("a");
    link.href = "/visiting-card.jpg";
    link.download = "Vishwakarma-Welding-Works-Visiting-Card.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center gap-6">
      {/* 3D Perspective Wrapper */}
      <div 
        className="w-full relative cursor-pointer"
        style={{ perspective: "1000px" }}
      >
        {/* Tilt Card Container */}
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onClick={downloadCard}
          className="relative w-full rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden border border-amber-500/20 shadow-2xl transition-all duration-300 ease-out select-none"
          style={{
            transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(${isHovered ? 1.02 : 1}, ${isHovered ? 1.02 : 1}, 1)`,
            boxShadow: isHovered 
              ? `0 35px 60px -15px rgba(251, 191, 36, 0.25), ${-rotate.y * 3}px ${rotate.x * 3}px 25px rgba(251, 191, 36, 0.15)`
              : "0 25px 50px -12px rgba(0, 0, 0, 0.8)",
          }}
        >
          {/* Card Image */}
          <img 
            src="/visiting-card.jpg" 
            alt="Vishwakarma Welding Works Visiting Card" 
            className="w-full h-auto object-cover pointer-events-none"
          />

          {/* Glowing reflection overlay */}
          <div 
            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none"
            style={{
              background: `radial-gradient(circle at ${isHovered ? "50%" : "0%"} 50%, rgba(255,255,255,0.08) 0%, transparent 60%)`
            }}
          />
        </div>
      </div>

      {/* Action Download Button */}
      <button 
        onClick={downloadCard}
        className="px-4 py-3 sm:px-8 sm:py-4 bg-gradient-to-r from-amber-500 to-brand-orange text-white font-black rounded-xl sm:rounded-2xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/30 hover:scale-105 active:scale-95 transition-all text-[10px] sm:text-xs uppercase tracking-widest flex items-center gap-3 border border-amber-400/25"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Save Scanned Card Image
      </button>
    </div>
  );
}
