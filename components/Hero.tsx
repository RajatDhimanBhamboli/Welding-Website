"use client";

import Link from "next/link";
import SparkParticles from "./SparkParticles";
import { useState, useEffect } from "react";

// Animated Stat Card Component
function StatCard({ label, targetNum, suffix }: { label: string; targetNum: number; suffix: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = targetNum;
    if (start === end) return;

    // Animate over 2 seconds (120 frames at 60fps)
    const duration = 2000;
    const frameRate = 1000 / 60; // ~16ms
    const totalFrames = duration / frameRate;
    const increment = end / totalFrames;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, frameRate);

    return () => clearInterval(timer);
  }, [targetNum]);

  return (
    <div className="glass p-4 sm:p-6 rounded-2xl border border-white/5 group hover:border-amber-500/50 hover:-translate-y-1.5 transition-all duration-500 shadow-md">
      <p className="text-3xl sm:text-4xl font-black text-white mb-1 group-hover:text-amber-500 transition-colors">
        {count}{suffix}
      </p>
      <p className="text-[9px] sm:text-[10px] text-gray-500 uppercase font-black tracking-widest">{label}</p>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-brand-dark">
      {/* Background Glows - Fixed to Viewport Top */}
      <div className="absolute inset-0 z-0">
        <SparkParticles />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,95,0,0.15)_0%,transparent_70%)]" />
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] glow-bg blur-[120px] rounded-full opacity-30" />
        <div className="absolute -top-[10%] -right-[10%] w-[60%] h-[60%] glow-bg blur-[120px] rounded-full opacity-20" />
        
        {/* Abstract Grid Overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20" />
      </div>

      {/* Content - Pushed down to clear Navbar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-32 md:mt-40">
        <div className="animate-float">
          <span className="inline-block py-2 px-6 rounded-full glass text-amber-500 text-xs font-black tracking-[0.3em] uppercase mb-8 border border-amber-500/30 spark-glow">
            Est. 2000 | Vishwakarma Welding Works
          </span>
        </div>
        
        <h1 className="text-4xl min-[360px]:text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] tracking-tighter mb-8 uppercase">
          WE WELD THE <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-500 to-brand-orange">IMPOSSIBLE.</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-400 font-medium leading-relaxed mb-12">
          From heavy-duty tractor trolleys to precision lathe engineering (Chhudiya). 
          When others say "it can't be fixed," we say <span className="text-white italic underline decoration-amber-500 decoration-4">"watch us."</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link 
            href="/services" 
            className="group relative px-10 py-5 bg-brand-orange text-white rounded-2xl font-black text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(255,95,0,0.4)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              Our Services
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          </Link>
          
          <Link 
            href="/shop" 
            className="px-10 py-5 glass text-white rounded-2xl font-black text-lg hover:bg-white/10 transition-all border-white/10"
          >
            Explore Shop
          </Link>
        </div>

        {/* Floating Stats with count-up animations */}
        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 max-w-4xl mx-auto">
          <StatCard label="Years Experience" targetNum={24} suffix="+" />
          <StatCard label="Repairs Done" targetNum={12} suffix="k+" />
          <StatCard label="Products Sold" targetNum={500} suffix="+" />
          <StatCard label="Customer Trust" targetNum={100} suffix="%" />
        </div>
      </div>
      
      {/* Decorative Spark Lines */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-orange/50 to-transparent" />
    </section>
  );
}
