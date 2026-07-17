"use client";

import { useState, useRef, useEffect } from "react";

const projects = [
  {
    title: "Tractor Trolley Overhaul",
    category: "Restoration",
    before: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2070",
    after: "https://images.unsplash.com/photo-1594488687129-7b9bc6bb2fdc?q=80&w=2070",
    desc: "Complete structural repair of a 15-year-old sagged chassis, reinforced with heavy channel sections and finished with anti-rust paint."
  },
  {
    title: "Lathe Threading Work",
    category: "Precision",
    before: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070",
    after: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070",
    desc: "High-precision lathe boring and cutting of internal/external threads (Chhudiya) for a heavy hydraulic press cylinder."
  },
  {
    title: "Custom Steel Shed",
    category: "Fabrication",
    before: "https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=2070",
    after: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2069",
    desc: "Design and manual gas-cut assembly of a 50x100ft industrial steel truss shed structure built to endure strong winds."
  }
];

function BeforeAfterSlider({ before, after, title }: { before: string; after: string; title: string }) {
  const [sliderPos, setSliderPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState(0);

  useEffect(() => {
    if (containerRef.current) {
      setContainerWidth(containerRef.current.offsetWidth);

      const handleResize = () => {
        if (containerRef.current) {
          setContainerWidth(containerRef.current.offsetWidth);
        }
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPos(percentage);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleMove(e.clientX);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      className="relative w-full h-[280px] sm:h-[380px] md:h-[450px] overflow-hidden rounded-[2rem] sm:rounded-[2.5rem] border border-white/10 select-none cursor-ew-resize group shadow-[0_30px_60px_rgba(0,0,0,0.8)] bg-brand-charcoal"
    >
      {/* After Image (Base) */}
      <img 
        src={after} 
        alt={`${title} After`}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />
      <div className="absolute top-6 right-6 bg-brand-orange text-white px-5 py-2 rounded-full font-black text-xs uppercase tracking-widest z-20 shadow-lg spark-glow border border-brand-orange/40">
        After
      </div>

      {/* Before Image (Clipped overlay) */}
      <div 
        className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none z-10"
        style={{ width: `${sliderPos}%` }}
      >
        <div 
          className="absolute inset-y-0 left-0 h-full"
          style={{ width: containerWidth ? `${containerWidth}px` : "100%" }}
        >
          <img 
            src={before} 
            alt={`${title} Before`}
            className="w-full h-full object-cover grayscale brightness-90"
          />
        </div>
        <div className="absolute top-6 left-6 bg-brand-charcoal text-white px-5 py-2 rounded-full font-black text-xs uppercase tracking-widest z-20 shadow-lg border border-white/10">
          Before
        </div>
      </div>

      {/* Slider Split Line */}
      <div 
        className="absolute inset-y-0 w-1 bg-brand-orange z-30 pointer-events-none shadow-[0_0_15px_#FF5F00]"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 bg-brand-charcoal text-brand-orange rounded-full flex items-center justify-center font-black shadow-[0_0_30px_rgba(255,95,0,0.5)] border-2 border-brand-orange">
          <svg className="w-6 h-6 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.5" d="M8 9l-4 4m0 0l4 4m-4-4h16m-4-4l4 4m0 0l-4 4" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  return (
    <div className="bg-brand-dark min-h-screen py-32 mt-12 md:mt-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] glow-bg blur-[150px] opacity-15" />
      <div className="absolute bottom-0 left-0 w-[50%] h-[50%] glow-bg blur-[150px] opacity-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <h1 className="text-brand-orange font-black tracking-[0.4em] uppercase text-sm mb-6">Expert Demonstrations</h1>
          <p className="text-5xl sm:text-7xl md:text-9xl font-black text-white tracking-tighter leading-[0.8]">DESI METAL <br /><span className="text-gray-700">TRANSFORMED.</span></p>
        </div>

        <div className="space-y-32">
          {projects.map((project, idx) => (
            <div key={idx} className="group glass p-4 sm:p-8 rounded-[2rem] sm:rounded-[3.5rem] border-white/5 bg-white/[0.02]">
              <div className="flex flex-col lg:flex-row gap-6 justify-between items-start lg:items-end mb-8">
                <div>
                  <span className="text-brand-orange font-black text-xs uppercase tracking-widest block mb-2">{project.category} CASE STUDY</span>
                  <h2 className="text-4xl font-black text-white uppercase tracking-tighter">{project.title}</h2>
                </div>
                <p className="text-gray-400 font-medium text-lg max-w-xl">
                  {project.desc}
                </p>
              </div>

              {/* Slider Container */}
              <div className="relative">
                <BeforeAfterSlider 
                  before={project.before} 
                  after={project.after} 
                  title={project.title} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
