"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState, useRef } from "react";

export default function VisitingCard() {
  const { t } = useLanguage();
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

    // Calculate rotation angles (max 6 degrees tilt to keep interactive content readable)
    const rX = -(mouseY / (height / 2)) * 6;
    const rY = (mouseX / (width / 2)) * 6;

    setRotate({ x: rX, y: rY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <div 
      className="w-full max-w-4xl mx-auto p-1"
      style={{ perspective: "1200px" }}
    >
      {/* Outer Card with Gold Glow Border and 3D Tilt Effect */}
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-[1.5rem] sm:rounded-[2.5rem] overflow-hidden bg-brand-charcoal border border-amber-500/20 sm:border-2 sm:border-amber-500/30 hover:border-amber-500/60 transition-all duration-300 ease-out group"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(${isHovered ? 1.015 : 1}, ${isHovered ? 1.015 : 1}, 1)`,
          boxShadow: isHovered 
            ? `0 35px 60px -15px rgba(251, 191, 36, 0.25), ${-rotate.y * 3}px ${rotate.x * 3}px 30px rgba(251, 191, 36, 0.15)`
            : "0 20px 50px rgba(251, 191, 36, 0.15)",
        }}
      >
        
        {/* Card Background Patterns */}
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />
        <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-amber-500/10 to-transparent blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-brand-orange/10 to-transparent blur-3xl rounded-full pointer-events-none" />

        {/* Card Inner Content */}
        <div className="p-4 sm:p-8 lg:p-12 relative z-10">
          
          {/* Slogan Banner */}
          <div className="text-center mb-10 border-b border-white/10 pb-6">
            <span className="text-amber-500 font-black tracking-widest text-[8px] sm:text-xs uppercase">
              || विश्वकर्मा हमारी, काम हमारा, समाधान आपका ||
            </span>
          </div>

          {/* Main Logo & Name Header */}
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 mb-12">
            
            {/* Logo + Title block */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
              {/* Gold Gear VW Logo */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:rotate-[360deg] transition-transform duration-1000 flex-shrink-0">
                <span className="text-brand-dark font-black text-2xl sm:text-3xl tracking-tighter">VW</span>
                <div className="absolute inset-2 border border-brand-dark/20 rounded-xl" />
                <div className="absolute -inset-1 border border-amber-500/50 rounded-2xl animate-pulse" />
              </div>
              
              <div className="flex-grow">
                <h2 className="text-[20px] min-[360px]:text-2xl sm:text-4xl lg:text-5xl font-black tracking-tighter text-white uppercase leading-none">
                  VISHWAKARMA <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600 font-extrabold">
                    WELDING WORKS
                  </span>
                </h2>
                <div className="flex items-center gap-2 mt-4 justify-center md:justify-start">
                  <span className="text-[7px] min-[360px]:text-[8px] sm:text-[9px] font-black tracking-[0.2em] sm:tracking-[0.3em] text-gray-400 uppercase">
                    {t("nav.tagline")}
                  </span>
                </div>
              </div>
            </div>

            {/* Expert Badge */}
            <div className="border border-amber-500/30 bg-amber-500/5 px-6 py-4 rounded-2xl text-center shadow-inner relative group-hover:border-amber-500 transition-colors">
              <span className="text-[8px] font-black uppercase text-amber-500 tracking-widest block mb-1">{t("card.expert.badge")}</span>
              <p className="text-sm font-black text-white uppercase tracking-tighter">{t("card.expert.sub")}</p>
              <p className="text-xs font-bold text-amber-500 tracking-wider">{t("card.expert.title")}</p>
            </div>
          </div>

          {/* Hindi Slogan Quote */}
          <div className="text-center md:text-left mb-12 bg-white/5 p-6 rounded-2xl border border-white/5 relative overflow-hidden">
            <p className="text-base sm:text-lg text-gray-300 font-bold italic leading-relaxed z-10 relative">
              "{t("card.quote")}"
            </p>
            <div className="absolute -right-4 -bottom-4 text-white/5 text-8xl font-serif select-none pointer-events-none">”</div>
          </div>

          {/* Main Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 border-t border-white/10 pt-10">
            
            {/* Left: Key Focus Badges */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2">{t("card.portfolio")}</h4>
              
              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                <span className="text-2xl">⚡</span>
                <div>
                  <h5 className="text-sm font-black text-white uppercase">{t("card.welding.title")}</h5>
                  <p className="text-xs text-gray-400">{t("card.welding.desc")}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                <span className="text-2xl">🚜</span>
                <div>
                  <h5 className="text-sm font-black text-white uppercase">{t("card.trolley.title")}</h5>
                  <p className="text-xs text-gray-400">{t("card.trolley.desc")}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                <span className="text-2xl">⚙️</span>
                <div>
                  <h5 className="text-sm font-black text-white uppercase">{t("card.lathe.title")}</h5>
                  <p className="text-xs text-gray-400">{t("card.lathe.desc")}</p>
                </div>
              </div>
            </div>

            {/* Right: Contact Details */}
            <div className="space-y-6 flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">{t("card.channels")}</h4>
                
                <div className="space-y-4">
                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block">{t("card.phone.label")}</span>
                      <a href="tel:9728945473" className="text-lg font-black text-white hover:text-amber-500 transition-colors block leading-tight">+91 97289 45473</a>
                      <a href="tel:9992645473" className="text-lg font-black text-white hover:text-amber-500 transition-colors block leading-tight">+91 99926 45473</a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block">{t("card.email.label")}</span>
                      <a href="mailto:vishwakarmaweldingworks@gmail.com" className="text-sm font-bold text-white hover:text-amber-500 transition-colors">
                        vishwakarmaweldingworks@gmail.com
                      </a>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest block">{t("card.address.label")}</span>
                      <a 
                        href="https://maps.google.com/?q=Bhagwangarh,+Ganga+Nagar+Colony,+Jagadhri,+Haryana+135003" 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-xs text-white hover:text-amber-500 transition-colors font-bold leading-relaxed block"
                      >
                        {t("card.address.value")}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Text */}
          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-4 text-center lg:text-left">
            <span className="text-[8px] sm:text-[10px] font-black text-gray-500 uppercase tracking-widest">
              {t("card.footer.left")}
            </span>
            <span className="text-xs font-black text-amber-500 tracking-wider">
              {t("card.footer.right")}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}
