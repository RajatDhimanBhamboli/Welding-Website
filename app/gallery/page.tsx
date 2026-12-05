"use client";

import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "@/components/Icons";

export default function Gallery() {
  const { language } = useLanguage();
  const phone = "919992645473";

  const projects = [
    {
      title: language === "hi" ? "ट्रैक्टर ट्रॉली चेसिस सुदृढ़ीकरण" : "Tractor Trolley Chassis Straightening",
      category: language === "hi" ? "ट्रॉली रिपेयर" : "Trolley Repair",
      desc:
        language === "hi"
          ? "15 साल पुरानी झुकी हुई गन्ने की ट्रॉली को हाइड्रोलिक प्रेस द्वारा सीधा करके 10-इंच भारी चैनल वेल्ड किया गया।"
          : "Complete alignment of a bent sugarcane trolley chassis reinforced with heavy 10-inch channel steel.",
      before: "https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?q=80&w=2070",
      after: "https://images.unsplash.com/photo-1594488687129-7b9bc6bb2fdc?q=80&w=2070",
    },
    {
      title: language === "hi" ? "खराद मशीन पर हाइड्रोलिक जैक व चूड़ी (लेथ वर्क)" : "Hydraulic Jack Rebuild & Lathe Threading",
      category: language === "hi" ? "लेथ खराद" : "Lathe Engineering",
      desc:
        language === "hi"
          ? "घिसे हुए हाइड्रोलिक पिस्टन रॉड की सटीक लेथ टर्निंग, नई चूड़ी काटना और कस्टम ब्रास बुश फिटिंग।"
          : "Precision turning on heavy lathe machine, fresh internal/external threading, and custom brass bushing.",
      before: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070",
      after: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070",
    },
    {
      title: language === "hi" ? "इंडस्ट्रियल वेयरहाउस शेड ट्रस व वेल्डिंग" : "Warehouse Roof Trusses & Structural Welding",
      category: language === "hi" ? "शेड व स्ट्रक्चर" : "Industrial Sheds",
      desc:
        language === "hi"
          ? "40-फुट लंबे हैवी एंगल ट्रस की सटीक कटिंग, फुल-पेनेट्रेशन वेल्डिंग और एंटी-रस्ट कोटिंग।"
          : "Fabrication of 40-foot angle roof trusses, heavy structural welding joints, and industrial tin roofing.",
      before: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2069",
      after: "https://images.unsplash.com/photo-1541888946425-d0fbb186f5f7?q=80&w=2070",
    },
  ];

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-screen">
      <section className="bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid py-10 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#38BDF8] font-bold tracking-widest uppercase text-xs block">
            {language === "hi" ? "काम का सबूत" : "Proof of Craftsmanship"}
          </span>
          <h1 className="mt-2 font-display text-3xl min-[380px]:text-4xl sm:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
            {language === "hi" ? "हमारे काम की गैलरी (पहले और बाद में)" : "Real Work Gallery (Before & After)"}
          </h1>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-slate-300 text-xs sm:text-base leading-relaxed">
            {language === "hi"
              ? "बीच की लाइन को बाएं-दाएं खींचकर देखें कि पुरानी या टूटी मशीन को हमारे कारीगर कैसे नया बना देते हैं।"
              : "Drag the center divider slider to inspect how worn-out and broken machinery is restored to solid strength."}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="space-y-6 sm:space-y-12">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 min-[400px]:p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl">
              <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 justify-between items-start lg:items-end mb-4 sm:mb-6">
                <div>
                  <span className="text-[#2563EB] dark:text-[#38BDF8] font-bold text-xs uppercase tracking-wider block mb-1">
                    {project.category}
                  </span>
                  <h2 className="font-display text-xl min-[380px]:text-2xl sm:text-4xl font-bold text-[#0F172A] dark:text-white uppercase leading-tight">
                    {project.title}
                  </h2>
                </div>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
                  {project.desc}
                </p>
              </div>

              <div className="mb-4 sm:mb-6">
                <BeforeAfterSlider before={project.before} after={project.after} title={project.title} />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-4 border-t border-slate-300 dark:border-slate-700/80">
                <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-400 font-medium">
                  {language === "hi" ? "क्या आपको भी ऐसा काम करवाना है?" : "Need a similar repair or fabrication?"}
                </span>
                <a
                  href={`https://wa.me/${phone}?text=${encodeURIComponent(`नमस्ते! मैंने आपकी गैलरी में "${project.title}" देखा। मुझे भी ऐसा काम करवाना है।`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>{language === "hi" ? "व्हाट्सएप पर रेट पूछें" : "Inquire on WhatsApp"}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
