"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { ArrowRightIcon, ClockIcon, PhoneIcon, StarIcon, TractorIcon, WhatsAppIcon } from "@/components/Icons";

function StatCard({ label, targetNum, suffix }: { label: string; targetNum: number; suffix: string }) {
  const [count, setCount] = useState(targetNum);

  useEffect(() => {
    let start = 0;
    const end = targetNum;
    const duration = 900;
    const stepMs = 30;
    const increment = end / (duration / stepMs);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepMs);

    return () => clearInterval(timer);
  }, [targetNum]);

  return (
    <div className="rounded-xl border border-white/15 bg-[#162238]/85 p-4 backdrop-blur-md">
      <p className="font-display text-3xl sm:text-4xl font-bold text-[#38BDF8] leading-none">
        {count}
        {suffix}
      </p>
      <p className="mt-1.5 text-xs font-medium text-slate-300">{label}</p>
    </div>
  );
}

export default function Hero() {
  const { t, language } = useLanguage();
  const phone = "919992645473";
  const whatsappMsg = encodeURIComponent(
    language === "hi"
      ? "नमस्ते! मुझे अपने पार्ट की फोटो भेजनी है, रेट बताइए।"
      : "Hello! I want to share photos of my part and get a price estimate."
  );

  return (
    <section className="relative overflow-hidden bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid">
      <img
        src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop"
        alt={t("hero.card.title")}
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1324]/95 via-[#0B1324]/88 to-[#0B1324]/95 md:bg-gradient-to-r md:from-[#0B1324] md:via-[#0B1324]/90 md:to-[#0B1324]/45 dark:from-[#060A13]/95 dark:via-[#060A13]/88 dark:to-[#060A13]/95 dark:md:bg-gradient-to-r dark:md:from-[#060A13] dark:md:via-[#060A13]/90 dark:md:to-[#060A13]/45" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#38BDF8]/30 bg-[#2563EB]/15 px-3 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-sky-100 backdrop-blur-sm max-w-full leading-snug">
          <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#10B981]" />
          <span>{t("hero.badge")}</span>
        </span>

        <h1 className="mt-4 sm:mt-6 max-w-3xl font-display text-[2rem] min-[380px]:text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight leading-[1.06]">
          {language === "hi" ? "लोहे का पक्का काम।" : "UNBREAKABLE WELDING"}
          <br />
          <span className="text-[#38BDF8]">
            {language === "hi" ? "खराद का सच्चा हुनर।" : "& PRECISION LATHE."}
          </span>
        </h1>

        <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
          {t("hero.desc")}
        </p>

        <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-200 font-medium">
          <span className="flex items-center gap-1.5">
            <StarIcon className="h-4 w-4 text-[#38BDF8] shrink-0" />
            <span>4.9/5 (800+ {language === "hi" ? "ग्राहक" : "customers"})</span>
          </span>
          <span className="flex items-center gap-1.5">
            <TractorIcon className="h-4 w-4 text-slate-300 shrink-0" />
            <span>5,000+ {language === "hi" ? "ट्रॉली रिपेयर" : "trolley repairs"}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <ClockIcon className="h-4 w-4 text-[#34D399] shrink-0" />
            <span>{language === "hi" ? "सेम-डे डिलीवरी" : "Same-day service"}</span>
          </span>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
          <a
            href={`https://wa.me/${phone}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="col-span-2 sm:col-span-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#059669] hover:bg-[#047857] px-5 sm:px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#059669]/25 transition-all"
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            <span>{t("hero.btn.whatsapp")}</span>
          </a>

          <a
            href={`tel:+${phone}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-3.5 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-fire transition-all"
          >
            <PhoneIcon className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0" />
            <span>{t("hero.btn.call")}</span>
          </a>

          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-3.5 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition-all"
          >
            <span>{t("hero.btn.services")}</span>
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Link>
        </div>

        <div className="mt-8 sm:mt-12 grid max-w-3xl grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-4">
          <StatCard label={t("hero.stat.exp")} targetNum={24} suffix="+" />
          <StatCard label={t("hero.stat.repairs")} targetNum={12} suffix="k+" />
          <StatCard label={t("hero.stat.products")} targetNum={500} suffix="+" />
          <StatCard label={t("hero.stat.trust")} targetNum={100} suffix="%" />
        </div>
      </div>
    </section>
  );
}
