"use client";

import { useLanguage } from "@/context/LanguageContext";
import { CheckCircleIcon, StarIcon } from "@/components/Icons";

export default function Testimonials() {
  const { t, language } = useLanguage();

  const reviews = [
    {
      name: language === "hi" ? "रामेश्वर त्यागी" : "Rameshwar Tyagi",
      role: language === "hi" ? "किसान, रादौर (यमुनानगर)" : "Farmer, Radaur (Yamunanagar)",
      work: language === "hi" ? "12-टन ट्रैक्टर ट्रॉली चेसिस मरम्मत" : "12-Ton Trolley Chassis Repair",
      text:
        language === "hi"
          ? "मेरी ट्रॉली का चेसिस गन्ने के सीजन में नीचे दब गया था। विश्वकर्मा वर्क्स पर लाया, इन्होंने 10-इंच का भारी चैनल लगाकर ऐसा मजबूत वेल्ड किया कि 2 साल से लगातार ट्रॉली चल रही है।"
          : "My 12-ton trolley chassis bent under heavy load during sugarcane harvest. Vishwakarma Works aligned and reinforced it with 10-inch channel steel — running strong for 2 years.",
    },
    {
      name: language === "hi" ? "सरदार गुरप्रीत सिंह" : "Sardar Gurpreet Singh",
      role: language === "hi" ? "ट्रांसपोर्ट व ट्रैक्टर मालिक, जगाधरी" : "Transport Owner, Jagadhri",
      work: language === "hi" ? "हाइड्रोलिक जैक व खराद चूड़ी (लेथ वर्क)" : "Hydraulic Jack & Lathe Threading",
      text:
        language === "hi"
          ? "इनका लेथ मशीन पर चूड़ी डालने का काम पूरे जगाधरी-यमुनानगर में सबसे सटीक है। हाइड्रोलिक पिस्टन की चूड़ी ऐसी बैठी कि एक बूंद तेल भी लीक नहीं होता।"
          : "Their lathe threading is the most accurate in the district. Piston threading and custom brass bushing fit with zero hydraulic leakage, at honest pricing.",
    },
    {
      name: language === "hi" ? "विकास अग्रवाल" : "Vikas Aggarwal",
      role: language === "hi" ? "फैक्ट्री मैनेजर, इंडस्ट्रियल एरिया जगाधरी" : "Factory Manager, Jagadhri Industrial Area",
      work: language === "hi" ? "औद्योगिक वेयरहाउस शेड व गैस कटिंग" : "Warehouse Shed & Gas Cutting",
      text:
        language === "hi"
          ? "फैक्ट्री शेड के 40-फुट के गर्डर और भारी प्लेट कटिंग का काम सौंपा था। तय समय पर काम पूरा किया और वेल्डिंग जोड़ों की मजबूती बेहतरीन है।"
          : "Contracted them for 40-foot warehouse trusses and heavy plate cutting. Delivered strictly on schedule with strong weld penetration and clean balance.",
    },
  ];

  return (
    <section className="py-12 sm:py-16 lg:py-24 bg-[#EAEFF6] dark:bg-[#070C17]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">{t("test.badge")}</p>
          <h2 className="mt-1.5 sm:mt-2 font-display text-2xl min-[380px]:text-3xl sm:text-5xl font-bold uppercase text-[#0F172A] dark:text-white leading-tight">
            {t("test.title")}
          </h2>
          <p className="mt-2 text-xs sm:text-base text-slate-700 dark:text-slate-400">{t("test.desc")}</p>
        </div>

        <div className="mt-7 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {reviews.map((rev, idx) => (
            <figure
              key={idx}
              className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm hover:shadow-lg sm:hover:-translate-y-0.5 hover:border-[#2563EB]/45 transition-all rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5 text-[#2563EB] dark:text-[#38BDF8]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="h-4 w-4" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300 uppercase">
                    <CheckCircleIcon className="h-3 w-3" />
                    Verified
                  </span>
                </div>

                <blockquote className="mt-4 text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                  &ldquo;{rev.text}&rdquo;
                </blockquote>
              </div>

              <figcaption className="mt-6 pt-4 border-t border-slate-300 dark:border-slate-700/80 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  {rev.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0F172A] dark:text-white truncate">{rev.name}</div>
                  <div className="text-xs font-semibold text-[#1D4ED8] dark:text-[#38BDF8] truncate">{rev.role}</div>
                  <div className="text-[11px] text-slate-700 dark:text-slate-400 truncate">{rev.work}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
