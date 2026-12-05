"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  ClockIcon,
  CogIcon,
  FlameIcon,
  ShieldCheckIcon,
  TractorIcon,
  WarehouseIcon,
  WhatsAppIcon,
} from "@/components/Icons";

interface ProblemOption {
  id: "trolley" | "lathe" | "gas" | "shed";
  Icon: React.ComponentType<{ className?: string }>;
  titleKey: string;
  descKey: string;
  timeKey: string;
  defaultMsgHi: string;
  defaultMsgEn: string;
}

export default function ProblemEstimator() {
  const { t, language } = useLanguage();
  const [selected, setSelected] = useState<"trolley" | "lathe" | "gas" | "shed">("trolley");
  const phone = "919992645473";

  const options: ProblemOption[] = [
    {
      id: "trolley",
      Icon: TractorIcon,
      titleKey: "est.trolley",
      descKey: "est.trolley.desc",
      timeKey: "est.trolley.time",
      defaultMsgHi: "नमस्ते! मेरी ट्रैक्टर ट्रॉली का चेसिस / जैक खराब है। मुझे इसका रिपेयर रेट और समय जानना है।",
      defaultMsgEn: "Hello! My tractor trolley chassis/jack is damaged. I need a repair estimate and time.",
    },
    {
      id: "lathe",
      Icon: CogIcon,
      titleKey: "est.lathe",
      descKey: "est.lathe.desc",
      timeKey: "est.lathe.time",
      defaultMsgHi: "नमस्ते! मुझे खराद मशीन पर चूड़ी (लेथ वर्क / बुश) बनवानी है। कृपया रेट बताएं।",
      defaultMsgEn: "Hello! I need precision lathe threading (Chhudiya) and custom bushing work. Please share rates.",
    },
    {
      id: "gas",
      Icon: FlameIcon,
      titleKey: "est.gas",
      descKey: "est.gas.desc",
      timeKey: "est.gas.time",
      defaultMsgHi: "नमस्ते! मुझे लोहे की मोटी प्लेट / गर्डर की गैस कटिंग करवानी है। रेट क्या होगा?",
      defaultMsgEn: "Hello! I need heavy plate gas cutting and metal section sizing. Please provide an estimate.",
    },
    {
      id: "shed",
      Icon: WarehouseIcon,
      titleKey: "est.shed",
      descKey: "est.shed.desc",
      timeKey: "est.shed.time",
      defaultMsgHi: "नमस्ते! मुझे नया शेड / वेयरहाउस रूफिंग / गेट का काम करवाना है। मुझे रेट और विजिट का समय जानना है।",
      defaultMsgEn: "Hello! I need a quote for industrial shed fabrication, warehouse trusses, and heavy gates.",
    },
  ];

  const currentOption = options.find((o) => o.id === selected) || options[0];
  const rawMsg = language === "hi" ? currentOption.defaultMsgHi : currentOption.defaultMsgEn;
  const customMsg = encodeURIComponent(rawMsg);

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-[#EAEFF6] dark:bg-[#070C17]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">{t("est.badge")}</p>
          <h2 className="mt-1.5 sm:mt-2 font-display text-2xl min-[380px]:text-3xl sm:text-5xl font-bold uppercase text-[#0F172A] dark:text-white leading-tight">
            {t("est.title")}
          </h2>
          <p className="mt-2 text-xs sm:text-base text-slate-700 dark:text-slate-400">{t("est.desc")}</p>
        </div>

        <div className="mt-7 sm:mt-10 grid gap-5 sm:gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
            {options.map((opt) => {
              const isSelected = selected === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setSelected(opt.id)}
                  className={`flex flex-col items-start justify-between gap-2.5 sm:gap-4 rounded-xl sm:rounded-2xl border-2 p-3.5 sm:p-5 text-left transition-all cursor-pointer min-w-0 ${
                    isSelected
                      ? "border-[#2563EB] bg-[#DBEAFE] dark:bg-[#2563EB]/15 dark:border-[#38BDF8] shadow-lg shadow-[#2563EB]/10"
                      : "border-slate-300 dark:border-slate-800 bg-[#F9FBFD] dark:bg-[#10192B] hover:border-[#2563EB]/50"
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-1.5">
                    <div
                      className={`flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-xl transition-colors shrink-0 ${
                        isSelected
                          ? "bg-[#2563EB] text-white"
                          : "bg-[#DCE5F2] dark:bg-[#152138] text-[#0F172A] dark:text-slate-200"
                      }`}
                    >
                      <opt.Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    {isSelected && (
                      <span className="rounded-full bg-[#2563EB] px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white whitespace-nowrap shrink-0">
                        {language === "hi" ? "चुना" : "Active"}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0 w-full">
                    <h3 className="font-display text-base min-[390px]:text-lg sm:text-2xl font-bold text-[#0F172A] dark:text-white leading-snug">
                      {t(opt.titleKey)}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-slate-700 dark:text-slate-400 line-clamp-2 leading-snug">
                      {t(opt.descKey)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col justify-between rounded-2xl bg-[#0B1324] dark:bg-[#10192B] border border-slate-800 dark:border-slate-700/80 p-5 sm:p-8 text-white shadow-xl">
            <div>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-slate-400">
                {language === "hi" ? "चुना गया काम" : "Selected Job"}
              </p>
              <h3 className="mt-1 font-display text-2xl sm:text-4xl font-bold text-white leading-tight">
                {t(currentOption.titleKey)}
              </h3>
              <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t(currentOption.descKey)}
              </p>

              <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 rounded-lg bg-[#2563EB]/20 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-[#7DD3FC]">
                  <ClockIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>{t(currentOption.timeKey)}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#059669]/20 px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-emerald-300">
                  <ShieldCheckIcon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                  <span>{language === "hi" ? "पक्की गारंटी" : "100% Heavy Steel"}</span>
                </span>
              </div>

              <div className="mt-4 sm:mt-5 rounded-xl border border-white/10 bg-[#162238] p-3.5 sm:p-4 text-xs sm:text-sm italic text-slate-200 leading-relaxed">
                &ldquo;{rawMsg}&rdquo;
              </div>
            </div>

            <a
              href={`https://wa.me/${phone}?text=${customMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 sm:mt-6 flex items-center justify-center gap-2 rounded-xl bg-[#059669] hover:bg-[#047857] py-3.5 px-5 text-sm font-bold text-white shadow-lg shadow-[#059669]/25 transition-all"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{t("est.btn")}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
