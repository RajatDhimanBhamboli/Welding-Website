"use client";

import Hero from "@/components/Hero";
import Link from "next/link";
import VisitingCard from "@/components/VisitingCard";
import TiltCard from "@/components/TiltCard";
import ProblemEstimator from "@/components/ProblemEstimator";
import Testimonials from "@/components/Testimonials";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  FlameIcon,
  HammerIcon,
  WhatsAppIcon,
} from "@/components/Icons";

export default function Home() {
  const [cardType, setCardType] = useState<"digital" | "scan">("digital");
  const { t, language } = useLanguage();
  const phone = "919992645473";
  const whatsappMsg = encodeURIComponent(
    language === "hi"
      ? "नमस्ते! मुझे अपने काम की फोटो भेजकर रेट पूछना है।"
      : "Hello! I want to share photos of my work and get a price estimate."
  );

  const ribbon = [
    t("bento.trolley.title"),
    t("bento.lathe.title"),
    t("bento.gas.title"),
    t("bento.shed.title"),
    "Jagadhri • Est. 2000",
  ];

  return (
    <div className="flex flex-col bg-[#EAEFF6] dark:bg-[#070C17] text-[#0F172A] dark:text-slate-100 overflow-x-clip">
      {/* 1. Dark Titanium Steel Hero */}
      <Hero />

      {/* 2. Electric Cobalt-to-Cyan Marquee Ribbon */}
      <div className="overflow-hidden bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#0284C7] py-2.5 sm:py-3 text-white shadow-sm">
        <div className="flex w-max animate-marquee gap-6 sm:gap-10 whitespace-nowrap font-display text-base sm:text-xl md:text-2xl font-bold uppercase tracking-wide">
          {[...ribbon, ...ribbon, ...ribbon, ...ribbon].map((item, i) => (
            <span key={i} className="flex items-center gap-6 sm:gap-10">
              <span>{item}</span>
              <span className="opacity-70">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Problem Estimator */}
      <ProblemEstimator />

      {/* 4. Services Bento Grid */}
      <section className="bg-[#DCE5F2] dark:bg-[#0D1526] py-12 sm:py-16 lg:py-24 border-y border-slate-300 dark:border-slate-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <SectionTitle eyebrow={t("bento.capabilities")} title={t("bento.engineered")} />
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto md:self-auto rounded-xl bg-[#F9FBFD] dark:bg-[#10192B] hover:bg-[#2563EB] dark:hover:bg-[#2563EB] hover:text-white text-[#0F172A] dark:text-white font-bold text-xs sm:text-sm px-5 py-2.5 border border-slate-300 dark:border-slate-700 transition-all shadow-xs"
            >
              <span>{t("bento.all")}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 sm:mt-10 grid gap-3.5 sm:gap-4 md:grid-cols-3 md:grid-rows-2">
            <BentoCard
              className="md:col-span-2 md:row-span-2 min-h-[210px] sm:min-h-[300px] md:min-h-[360px]"
              img="https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?q=80&w=2070"
              title={t("bento.trolley.title")}
              sub={t("bento.trolley.desc")}
            />
            <BentoCard
              img="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070"
              title={t("bento.lathe.title")}
              sub={t("bento.lathe.desc")}
            />
            <BentoCard
              img="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2069"
              title={t("bento.shed.title")}
              sub={t("bento.shed.desc")}
            />
          </div>

          {/* Gas Cutting Horizontal Feature Bar */}
          <div className="mt-3.5 sm:mt-4 bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm rounded-2xl p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#DBEAFE] dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#38BDF8] flex items-center justify-center shrink-0 border border-[#2563EB]/25">
              <FlameIcon className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">{t("bento.gas.title")}</p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">{t("bento.gas.desc")}</p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 shrink-0 text-xs sm:text-sm font-bold text-[#2563EB] dark:text-[#38BDF8] hover:underline"
            >
              <span>{t("bento.all")}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Before & After Split Showcase */}
      <section className="mx-auto max-w-6xl w-full grid items-center gap-7 sm:gap-10 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 md:grid-cols-2">
        <div>
          <SectionTitle
            eyebrow={language === "hi" ? "काम का सबूत" : "Proof of Work"}
            title={
              language === "hi"
                ? "12-टन ट्रॉली चेसिस: पहले vs तैयार"
                : "12-Ton Trolley Chassis: Before vs After"
            }
          />
          <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {language === "hi"
              ? "बीच की लाइन को बाएं-दाएं खिसकाकर देखें कि 15 साल पुरानी झुकी हुई ट्रैक्टर ट्रॉली को हमने 10-इंच भारी चैनल से कैसे नया और मजबूत बनाया।"
              : "Drag the divider line to inspect how we realigned and reinforced a bent 15-year-old tractor trolley chassis with 10-inch channel steel."}
          </p>
          <div className="mt-4 sm:mt-5 inline-flex flex-wrap items-center gap-2 rounded-lg bg-[#DCE5F2] dark:bg-[#152138] border border-slate-300 dark:border-slate-700 px-3 sm:px-3.5 py-2 text-xs font-semibold text-[#0F172A] dark:text-slate-200 max-w-full">
            <span>Project:</span>
            <span className="text-slate-700 dark:text-slate-400">12-Ton Trolley Realignment • Radaur</span>
          </div>
          <div className="mt-5 sm:mt-6">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#2563EB] dark:text-[#38BDF8] hover:underline"
            >
              <span>{language === "hi" ? "पूरी गैलरी देखें" : "See full gallery"}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <BeforeAfterSlider
          before="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2070"
          after="https://images.unsplash.com/photo-1594488687129-7b9bc6bb2fdc?q=80&w=2070"
          title="Tractor Trolley Chassis"
        />
      </section>

      {/* 6. High-Contrast WhatsApp Photo Quote Banner */}
      <section className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start gap-4 sm:gap-6 rounded-2xl bg-gradient-to-r from-[#047857] to-[#059669] p-5 sm:p-8 text-white md:flex-row md:items-center md:p-10 shadow-xl shadow-[#059669]/15">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
            <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase tracking-tight leading-tight">
              {language === "hi"
                ? "टूटे पार्ट की फोटो भेजें, तुरंत रेट पाएं"
                : "Send a Photo of Your Part, Get a Rate Instantly"}
            </h2>
            <p className="mt-1.5 text-xs sm:text-base text-emerald-50">
              {language === "hi"
                ? "दुकान आने की ज़रूरत नहीं — फोटो देखकर हम बताएंगे सही काम और खर्चा।"
                : "No need to visit first — share a photo on WhatsApp for a quick work & cost estimate."}
            </p>
          </div>
          <a
            href={`https://wa.me/${phone}?text=${whatsappMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto text-center shrink-0 rounded-xl bg-[#0B1324] hover:bg-[#162238] px-6 py-3.5 text-sm font-bold text-white shadow-md transition-all"
          >
            {language === "hi" ? "फोटो भेजें (WhatsApp)" : "Send Photo"}
          </a>
        </div>
      </section>

      {/* 7. Digital Visiting Card Showcase */}
      <section className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <SectionTitle eyebrow={t("showcase.verify")} title={t("showcase.title")} />
          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex gap-1.5 sm:gap-2 bg-[#DCE5F2] dark:bg-[#152138] p-1.5 rounded-xl sm:rounded-full border border-slate-300 dark:border-slate-700">
            {(["digital", "scan"] as const).map((k) => (
              <button
                key={k}
                onClick={() => setCardType(k)}
                className={`rounded-lg sm:rounded-full px-3 sm:px-5 py-2.5 sm:py-2 text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center whitespace-nowrap ${
                  cardType === k
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-[#0F172A] dark:text-slate-300 hover:bg-[#F9FBFD] dark:hover:bg-transparent dark:hover:text-white"
                }`}
              >
                {k === "digital" ? t("showcase.btn.digital") : t("showcase.btn.scan")}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-3 max-w-2xl text-xs sm:text-sm text-slate-700 dark:text-slate-400">{t("showcase.desc")}</p>

        <div className="mt-6 sm:mt-8">
          {cardType === "digital" ? <VisitingCard /> : <TiltCard />}
        </div>
      </section>

      {/* 8. Master Craftsman Dark Titanium Steel Band */}
      <section className="steel-grid bg-[#0B1324] dark:bg-[#060A13] py-12 sm:py-16 lg:py-24 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-7 sm:gap-10 px-4 sm:px-6 lg:px-8 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070&auto=format&fit=crop"
              alt="Master Craftsman & Lathe Workshop"
              loading="lazy"
              className="aspect-[16/10] sm:aspect-[4/3] w-full object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              {t("tech.mastery")}
            </p>
            <h2 className="mt-1.5 sm:mt-2 font-display text-3xl sm:text-5xl font-bold uppercase leading-tight text-white">
              {t("tech.title1")} <span className="text-[#38BDF8]">{t("tech.title2")}</span>
            </h2>
            <p className="mt-3 sm:mt-4 text-xs sm:text-base text-slate-300 leading-relaxed">
              {t("tech.desc")}
            </p>

            <ul className="mt-5 sm:mt-6 grid gap-2.5 sm:gap-3">
              {[t("tech.spec1"), t("tech.spec2"), t("tech.spec3"), t("tech.spec4")].map((item) => (
                <li key={item} className="flex items-start gap-2.5 sm:gap-3 text-xs sm:text-sm text-slate-200 font-medium">
                  <CheckCircleIcon className="h-4.5 w-4.5 sm:h-5 sm:w-5 shrink-0 text-[#38BDF8] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 min-[420px]:flex min-[420px]:flex-wrap gap-2.5 sm:gap-3">
              <a
                href={`tel:+${phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-5 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-white shadow-fire transition-all"
              >
                <HammerIcon className="h-4 w-4 sm:h-4.5 sm:w-4.5 shrink-0" />
                <span>{t("tech.consult")}</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 hover:bg-white/20 px-5 sm:px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition-all"
              >
                <span>{t("nav.contact")}</span>
                <ArrowRightIcon className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Testimonials */}
      <Testimonials />

      {/* 10. Featured Products */}
      <section className="bg-[#DCE5F2] dark:bg-[#0D1526] py-12 sm:py-16 lg:py-24 border-y border-slate-300 dark:border-slate-800">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
            <SectionTitle eyebrow={t("prod.manufacturing")} title={t("prod.outlast")} />
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] dark:text-[#38BDF8] hover:underline"
            >
              <span>{t("prod.shop")}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 sm:mt-10 grid gap-5 sm:gap-6 md:grid-cols-2">
            <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm hover:shadow-lg sm:hover:-translate-y-0.5 hover:border-[#2563EB]/45 transition-all rounded-2xl overflow-hidden flex flex-col">
              <div className="h-48 sm:h-64 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1558981403-c5f91cbba527?q=80&w=2070&auto=format&fit=crop"
                  alt="Titan Motorcycle Diggi"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 px-3 py-1 rounded-full bg-[#0B1324]/90 text-white text-[10px] font-bold uppercase tracking-wider">
                  {t("prod.badge.acc")}
                </span>
              </div>
              <div className="p-4 sm:p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white uppercase">
                  {t("prod.t1.title")}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex-1">
                  {t("prod.t1.desc")}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-300 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 block">
                      Price
                    </span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#1D4ED8] dark:text-[#38BDF8]">₹2,499</span>
                  </div>
                  <a
                    href={`https://wa.me/${phone}?text=${encodeURIComponent("नमस्ते! मुझे Titan Bike Diggi (Side Box) ऑर्डर करनी है।")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{t("prod.order")}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm hover:shadow-lg sm:hover:-translate-y-0.5 hover:border-[#2563EB]/45 transition-all rounded-2xl overflow-hidden flex flex-col">
              <div className="h-48 sm:h-64 overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=2070&auto=format&fit=crop"
                  alt="Solid Iron-Core Manja"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 sm:top-3.5 sm:left-3.5 px-3 py-1 rounded-full bg-[#0B1324]/90 text-white text-[10px] font-bold uppercase tracking-wider">
                  {t("prod.badge.furn")}
                </span>
              </div>
              <div className="p-4 sm:p-6 flex flex-col flex-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white uppercase">
                  {t("prod.t2.title")}
                </h3>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex-1">
                  {t("prod.t2.desc")}
                </p>
                <div className="mt-5 pt-4 border-t border-slate-300 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 block">
                      Price
                    </span>
                    <span className="font-display text-2xl sm:text-3xl font-bold text-[#1D4ED8] dark:text-[#38BDF8]">₹4,999</span>
                  </div>
                  <a
                    href={`https://wa.me/${phone}?text=${encodeURIComponent("नमस्ते! मुझे Iron-Core Desi Bed (मांजा) ऑर्डर करना है।")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{t("prod.order")}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Editorial Trust Quote */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-14 sm:py-24 text-center">
        <div className="mx-auto mb-5 sm:mb-6 h-1 w-14 rounded-full bg-[#2563EB]" />
        <p className="font-display text-2xl min-[380px]:text-3xl sm:text-5xl font-bold leading-tight text-[#0F172A] dark:text-white">
          &ldquo;{t("quote.title")}&rdquo;
        </p>
        <p className="mt-5 sm:mt-6 text-xs sm:text-sm font-bold uppercase tracking-widest text-slate-700 dark:text-slate-400">
          — {t("quote.author")} • Jagadhri
        </p>
      </section>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">{eyebrow}</p>
      <h2 className="mt-1.5 sm:mt-2 font-display text-2xl min-[380px]:text-3xl sm:text-5xl font-bold uppercase text-[#0F172A] dark:text-white leading-tight">
        {title}
      </h2>
    </div>
  );
}

function BentoCard({
  img,
  title,
  sub,
  className = "",
}: {
  img: string;
  title: string;
  sub: string;
  className?: string;
}) {
  return (
    <Link
      href="/services"
      className={`group relative min-h-[185px] sm:min-h-[220px] overflow-hidden rounded-2xl bg-[#0B1324] shadow-md ${className}`}
    >
      <img
        src={img}
        alt={title}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-75 transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324] via-[#0B1324]/45 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 text-white">
        <p className="font-display text-xl sm:text-3xl font-bold uppercase group-hover:text-[#38BDF8] transition-colors">
          {title}
        </p>
        <p className="mt-1 text-xs sm:text-sm text-slate-200 line-clamp-2">{sub}</p>
      </div>
    </Link>
  );
}
