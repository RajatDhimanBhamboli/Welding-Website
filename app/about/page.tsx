"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowRightIcon,
  CogIcon,
  HammerIcon,
  TractorIcon,
  WarehouseIcon,
  WrenchIcon,
} from "@/components/Icons";

export default function AboutPage() {
  const { language } = useLanguage();

  const capabilities = [
    {
      title: language === "hi" ? "व्यावहारिक तकनीकी समाधान" : "Practical Engineering & Craft",
      desc:
        language === "hi"
          ? "जटिल और अटकी हुई यांत्रिक समस्याओं को व्यावहारिक समझ से सुलझाना। जब दूसरे हाथ खड़े कर दें, तब हम रास्ता निकालते हैं।"
          : "Solving structural and mechanical problems with deep practical know-how. If others cannot fix it, we find a way.",
      Icon: WrenchIcon,
    },
    {
      title: language === "hi" ? "सटीक खराद चूड़ी (चूड़ियाँ डालना)" : "Precision Lathe Threading",
      desc:
        language === "hi"
          ? "खराद मशीन पर अंदरूनी और बाहरी चूड़ी काटना, हाइड्रोलिक पिस्टन व कस्टम बुश की माइक्रो-सटीकता से खराद।"
          : "Master lathe operations to cut internal and external threads (Chhudiya) for custom agricultural & industrial machinery.",
      Icon: CogIcon,
    },
    {
      title: language === "hi" ? "ट्रैक्टर ट्रॉली लोड संतुलन" : "Tractor Trolley Load Physics",
      desc:
        language === "hi"
          ? "दशकों का कृषि ज्ञान—ट्रॉली का वजन संतुलन, मजबूत चेसिस वेल्डिंग, और भारी हाइड्रोलिक जैक सिस्टम।"
          : "Decades of engineering knowledge on trolley load balance, reinforced chassis welding, and hydraulic jacks.",
      Icon: TractorIcon,
    },
    {
      title: language === "hi" ? "मजबूत शेड व स्टील स्ट्रक्चर" : "Unbreakable Metal Structures",
      desc:
        language === "hi"
          ? "फैक्ट्री व वेयरहाउस शेड, गैस कटिंग द्वारा मोटी प्लेटों का जोड़ और जीवन भर टिकने वाला पक्का स्ट्रक्चरल निर्माण।"
          : "Industrial factory sheds and agricultural warehouses fabricated with high-penetration structural welding.",
      Icon: WarehouseIcon,
    },
  ];

  const milestones = [
    {
      year: "2000",
      title: language === "hi" ? "कार्यशाला की शुरुआत" : "The Foundation",
      desc: language === "hi" ? "जगाधरी (हरियाणा) में एक समर्पित वेल्डिंग वर्कशॉप के रूप में शुरुआत।" : "Started as a dedicated local welding workshop in Jagadhri, Haryana.",
    },
    {
      year: "2008",
      title: language === "hi" ? "खराद (लेथ) मशीन का आगमन" : "Lathe Machine Integration",
      desc: language === "hi" ? "सटीक खराद मशीनें स्थापित की गईं ताकि चूड़ी डालने का काम उच्च परिशुद्धता से हो सके।" : "Installed heavy lathe machines to deliver precision boring and threading.",
    },
    {
      year: "2016",
      title: language === "hi" ? "भारी ट्रॉली व शेड निर्माण" : "Heavy Structural Fabrication",
      desc: language === "hi" ? "कृषि ट्रॉलियों के बड़े रिपेयर और औद्योगिक शेडों के निर्माण में क्षेत्रीय पहचान बनी।" : "Expanded into large-scale agricultural trolley overhauling and industrial sheds.",
    },
    {
      year: "2026",
      title: language === "hi" ? "डिजिटल युग में प्रवेश" : "Modern Digital Era",
      desc: language === "hi" ? "व्हाट्सएप और ऑनलाइन माध्यम से पूरे क्षेत्र के ग्राहकों को त्वरित सेवाएं।" : "Connecting with regional customers with fast estimates and responsive service.",
    },
  ];

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-screen">
      <section className="bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid py-10 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#38BDF8] font-bold tracking-widest uppercase text-xs block">
            {language === "hi" ? "हमारी विरासत | 2000 से स्थापित" : "Our Heritage | Est. 2000"}
          </span>
          <h1 className="mt-2 font-display text-3xl min-[380px]:text-4xl sm:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
            {language === "hi" ? "लोहे और स्टील की सच्ची कारीगरी" : "The Art of Steel & Precision"}
          </h1>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-slate-300 text-xs sm:text-base leading-relaxed">
            {language === "hi"
              ? "हम केवल लोहा नहीं जोड़ते, बल्कि हर समस्या का मजबूत और स्थायी समाधान बनाते हैं। पिछले 24 वर्षों से विश्वकर्मा वेल्डिंग वर्क्स जगाधरी में भरोसे का दूसरा नाम है।"
              : "We don't just weld metal; we forge reliable solutions. Over the last 24 years, Vishwakarma Welding Works has been Jagadhri's trusted destination for heavy fabrication."}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20 space-y-10 sm:space-y-16">
        <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 min-[400px]:p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl">
          <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-10">
            <div className="lg:w-1/2 w-full h-[210px] sm:h-[340px] lg:h-[380px] rounded-xl sm:rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700">
              <img
                src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070"
                alt="Lathe Machine Workshop"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:w-1/2 w-full">
              <span className="text-[#2563EB] dark:text-[#38BDF8] font-bold text-xs uppercase tracking-widest block mb-1.5 sm:mb-2">
                {language === "hi" ? "हमारा दृष्टिकोण" : "Our Work Philosophy"}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A] dark:text-white uppercase mb-3 sm:mb-4 leading-tight">
                {language === "hi" ? "जहाँ दूसरे मना करें, हम समाधान ढूंढते हैं।" : "When Others Give Up, We Forge Solutions."}
              </h2>
              <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-base leading-relaxed mb-3 sm:mb-4">
                {language === "hi"
                  ? "आजकल हर कोई पुरानी चीज को फेंकने की बात करता है, लेकिन हमारे मुख्य कारीगर का मानना है कि सही तकनीकी ज्ञान और मेहनत से पुरानी मशीन को नया जैसा और मजबूत बनाया जा सकता है।"
                  : "Modern culture quickly advises replacing worn-out parts. But our master craftsman believes that with honest engineering and proper reinforcement, damaged machinery can be made stronger than new."}
              </p>
              <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-base leading-relaxed mb-5 sm:mb-6">
                {language === "hi"
                  ? "चाहे 10-टन की कृषि ट्रॉली का झुका हुआ चेसिस सीधा करना हो, या खराद पर ऐसी चूड़ी काटना जो बाजार में कहीं न मिले—सटीकता और मजबूती हमारा वादा है।"
                  : "Whether it is realigning a heavy tractor trolley chassis or cutting custom lathe threads (Chhudiya), durability and fair pricing are our guarantees."}
              </p>
              <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-4 sm:pt-5 border-t border-slate-300 dark:border-slate-700">
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#1D4ED8] dark:text-[#38BDF8]">24+</p>
                  <p className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-400 font-bold uppercase mt-1">
                    {language === "hi" ? "वर्षों का अनुभव" : "Years Experience"}
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#1D4ED8] dark:text-[#38BDF8]">12,000+</p>
                  <p className="text-[11px] sm:text-xs text-slate-700 dark:text-slate-400 font-bold uppercase mt-1">
                    {language === "hi" ? "सफल मरम्मत कार्य" : "Repairs Completed"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div className="text-center mb-7 sm:mb-10">
            <h2 className="font-display text-2xl sm:text-5xl font-bold text-[#0F172A] dark:text-white uppercase">
              {language === "hi" ? "हमारी कार्यशाला के 4 स्तंभ" : "Our 4 Workshop Pillars"}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {capabilities.map((cap, idx) => (
              <div key={idx} className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm hover:shadow-lg sm:hover:-translate-y-0.5 hover:border-[#2563EB]/45 transition-all p-5 sm:p-8 rounded-2xl">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#DBEAFE] dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#38BDF8] flex items-center justify-center border border-[#2563EB]/25 mb-3.5 sm:mb-4">
                  <cap.Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white uppercase mb-1.5 sm:mb-2">{cap.title}</h3>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">{cap.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#0B1324] dark:bg-[#10192B] border border-slate-800 text-white p-5 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl steel-grid shadow-xl">
          <div className="text-center mb-7 sm:mb-10">
            <span className="text-[#38BDF8] font-bold text-xs uppercase tracking-widest block mb-1">
              {language === "hi" ? "हमारा सफर" : "Our Journey"}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold uppercase">
              {language === "hi" ? "इतिहास की मुख्य कड़ियां" : "Historical Milestones"}
            </h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {milestones.map((m, idx) => (
              <div key={idx} className="bg-[#162238] p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-white/10">
                <span className="font-display text-2xl sm:text-4xl font-bold text-[#38BDF8] block mb-1.5 sm:mb-2">{m.year}</span>
                <h4 className="text-xs sm:text-base font-bold text-white mb-1 sm:mb-1.5 leading-snug">{m.title}</h4>
                <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl font-bold text-xs sm:text-sm shadow-fire transition-all"
          >
            <HammerIcon className="w-4.5 h-4.5 shrink-0" />
            <span>{language === "hi" ? "कारीगर से सलाह लें या रेट पूछें" : "Consult The Craftsman Directly"}</span>
            <ArrowRightIcon className="w-4 h-4 shrink-0" />
          </Link>
        </div>
      </section>
    </div>
  );
}
