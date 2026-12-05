"use client";

import { useLanguage } from "@/context/LanguageContext";
import { useState, useRef } from "react";
import { CogIcon, FlameIcon, MapPinIcon, PhoneIcon, TractorIcon } from "@/components/Icons";

export default function VisitingCard() {
  const { t } = useLanguage();
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || (typeof window !== "undefined" && !window.matchMedia("(hover: hover)").matches)) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left - rect.width / 2;
    const mouseY = e.clientY - rect.top - rect.height / 2;
    setRotate({
      x: -(mouseY / (rect.height / 2)) * 3,
      y: (mouseX / (rect.width / 2)) * 3,
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div className="w-full max-w-4xl mx-auto sm:p-1" style={{ perspective: "1200px" }}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B1324] via-[#162238] to-[#0B1324] border border-slate-700/80 text-white transition-all duration-300 ease-out steel-grid"
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(${isHovered ? 1.01 : 1}, ${isHovered ? 1.01 : 1}, 1)`,
          boxShadow: isHovered
            ? "0 30px 60px -15px rgba(15, 23, 42, 0.45), 0 0 32px rgba(37, 99, 235, 0.22)"
            : "0 20px 45px -15px rgba(15, 23, 42, 0.35)",
        }}
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#2563EB]/25 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#38BDF8]/15 blur-3xl rounded-full pointer-events-none" />

        <div className="p-4 min-[400px]:p-5 sm:p-8 lg:p-10 relative z-10">
          <div className="text-center mb-5 sm:mb-8 border-b border-white/10 pb-3 sm:pb-4">
            <span className="text-[#38BDF8] font-bold tracking-wider sm:tracking-widest text-[10px] sm:text-xs uppercase leading-snug block">
              || विश्वकर्मा हमारी, काम हमारा, समाधान आपका ||
            </span>
          </div>

          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 sm:gap-6 mb-5 sm:mb-8">
            <div className="flex items-center gap-3.5 sm:gap-5 min-w-0 w-full lg:w-auto">
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-[#2563EB] to-[#0284C7] rounded-xl sm:rounded-2xl flex items-center justify-center shadow-fire shrink-0">
                <span className="font-display text-white font-bold text-xl sm:text-3xl tracking-tight">VW</span>
                <div className="absolute inset-1.5 border border-white/25 rounded-lg sm:rounded-xl" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl min-[380px]:text-2xl sm:text-4xl font-bold tracking-tight text-white uppercase leading-none">
                  VISHWAKARMA <span className="text-[#38BDF8]">WELDING WORKS</span>
                </h3>
                <p className="text-[10px] sm:text-xs font-semibold tracking-[0.08em] sm:tracking-[0.2em] text-slate-300 uppercase mt-1.5 sm:mt-2 leading-snug">
                  {t("nav.tagline")}
                </p>
              </div>
            </div>

            <div className="w-full lg:w-auto border border-white/15 bg-white/5 px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl text-left lg:text-right shrink-0">
              <span className="text-[10px] font-bold uppercase text-[#38BDF8] tracking-widest block">
                {t("card.expert.badge")}
              </span>
              <p className="text-xs sm:text-sm font-bold text-white uppercase">{t("card.expert.sub")}</p>
              <p className="text-[11px] sm:text-xs font-semibold text-slate-300">{t("card.expert.title")}</p>
            </div>
          </div>

          <div className="mb-5 sm:mb-8 bg-white/5 p-3.5 sm:p-5 rounded-xl border border-white/10">
            <p className="text-xs sm:text-base text-slate-200 font-medium italic leading-relaxed">
              &ldquo;{t("card.quote")}&rdquo;
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 border-t border-white/10 pt-5 sm:pt-8">
            <div className="space-y-2.5 sm:space-y-3">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                {t("card.portfolio")}
              </h4>

              <div className="flex items-center gap-3 sm:gap-3.5 bg-white/5 p-3 sm:p-3.5 rounded-xl border border-white/10">
                <div className="w-9 h-9 rounded-lg bg-[#2563EB]/25 text-[#38BDF8] flex items-center justify-center shrink-0">
                  <FlameIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h5 className="text-xs sm:text-sm font-bold text-white uppercase">{t("card.welding.title")}</h5>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-snug">{t("card.welding.desc")}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-3.5 bg-white/5 p-3 sm:p-3.5 rounded-xl border border-white/10">
                <div className="w-9 h-9 rounded-lg bg-[#2563EB]/25 text-[#38BDF8] flex items-center justify-center shrink-0">
                  <TractorIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h5 className="text-xs sm:text-sm font-bold text-white uppercase">{t("card.trolley.title")}</h5>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-snug">{t("card.trolley.desc")}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:gap-3.5 bg-white/5 p-3 sm:p-3.5 rounded-xl border border-white/10">
                <div className="w-9 h-9 rounded-lg bg-[#2563EB]/25 text-[#38BDF8] flex items-center justify-center shrink-0">
                  <CogIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h5 className="text-xs sm:text-sm font-bold text-white uppercase">{t("card.lathe.title")}</h5>
                  <p className="text-[11px] sm:text-xs text-slate-300 leading-snug">{t("card.lathe.desc")}</p>
                </div>
              </div>
            </div>

            <div className="space-y-3.5 sm:space-y-4">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                {t("card.channels")}
              </h4>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#2563EB]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                  <PhoneIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    {t("card.phone.label")}
                  </span>
                  <a href="tel:9728945473" className="text-base sm:text-lg font-bold text-white hover:text-[#38BDF8] transition-colors block">
                    +91 97289 45473
                  </a>
                  <a href="tel:9992645473" className="text-base sm:text-lg font-bold text-white hover:text-[#38BDF8] transition-colors block">
                    +91 99926 45473
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#2563EB]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                  <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    {t("card.email.label")}
                  </span>
                  <a href="mailto:vishwakarmaweldingworks@gmail.com" className="text-xs sm:text-sm font-semibold text-white hover:text-[#38BDF8] transition-colors break-all block">
                    vishwakarmaweldingworks@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-3.5">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#2563EB]/20 border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0">
                  <MapPinIcon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                    {t("card.address.label")}
                  </span>
                  <a
                    href="https://maps.google.com/?q=Bhagwangarh,+Ganga+Nagar+Colony,+Jagadhri,+Haryana+135003"
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs sm:text-sm text-white hover:text-[#38BDF8] transition-colors font-medium leading-relaxed block"
                  >
                    {t("card.address.value")}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-4 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-2 text-center lg:text-left">
            <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider leading-relaxed">
              {t("card.footer.left")}
            </span>
            <span className="text-xs font-bold text-[#38BDF8] tracking-wider">
              {t("card.footer.right")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
