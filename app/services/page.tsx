"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import {
  ArrowRightIcon,
  CheckCircleIcon,
  CogIcon,
  FlameIcon,
  PhoneIcon,
  TractorIcon,
  WarehouseIcon,
  WhatsAppIcon,
  WrenchIcon,
} from "@/components/Icons";

export default function ServicesPage() {
  const { language } = useLanguage();
  const phone = "919992645473";

  const services = [
    {
      title: language === "hi" ? "ट्रैक्टर ट्रॉली निर्माण व भारी मरम्मत" : "Tractor Trolley Fabrication & Heavy Repair",
      desc:
        language === "hi"
          ? "कस्टम साइज ट्रॉली निर्माण, हाइड्रोलिक जैक इंस्टॉलेशन, झुके हुए चेसिस को सीधा करना, एक्सल वेल्डिंग, और हुक रिपेयर। 10-इंच भारी चैनल का प्रयोग।"
          : "Complete manufacturing of heavy-duty trolleys, hydraulic jack systems, chassis straightening, hub axle welding, and heavy hitch reinforcements.",
      details:
        language === "hi"
          ? ["झुके चेसिस को हाइड्रोलिक द्वारा सीधा करना", "10-इंच व 8-इंच भारी चैनल स्टील सुदृढ़ीकरण", "हाइड्रोलिक जैक फिटिंग व लीकेज निवारण", "कस्टम हुक, बंपर व साइड लॉक"]
          : ["Hydraulic Chassis Realignment", "10-Inch & 8-Inch Channel Reinforcement", "Hydraulic Jack System Overhauling", "Custom Drawbar, Hitches & Side Locks"],
      Icon: TractorIcon,
      image: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?q=80&w=2070",
    },
    {
      title: language === "hi" ? "खराद मशीन पर सटीक चूड़ी डालना (लेथ वर्क)" : "Precision Lathe Threading (Chhudiya) & Turning",
      desc:
        language === "hi"
          ? "भारी इंडस्ट्रियल लेथ मशीन पर माइक्रोन स्तर की सटीक चूड़ी काटना, हाइड्रोलिक पिस्टन थ्रेडिंग, एक्सल टर्निंग, और कस्टम बुशिंग तैयार करना।"
          : "Micron-accurate threading on heavy industrial lathe machines, hydraulic cylinder turning, axle repair, and custom brass/iron bushings.",
      details:
        language === "hi"
          ? ["ट्रैक्टर व ट्रॉली एक्सेल पर नई चूड़ी डालना", "हाइड्रोलिक पिस्टन रॉड थ्रेडिंग व पॉलिश", "कस्टम बुश (पीतल व ढलवा लोहा) निर्माण", "सटीक बोरिंग व फेसिंग कार्य"]
          : ["Axle & Spindle Thread Cutting", "Hydraulic Piston Rod Machining", "Custom Brass & Cast-Iron Bushing", "Internal Boring & Precision Facing"],
      Icon: CogIcon,
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070",
    },
    {
      title: language === "hi" ? "भारी इंडस्ट्रियल गैस कटिंग व मेटल सेक्शनिंग" : "Heavy Industrial Gas Cutting & Sectioning",
      desc:
        language === "hi"
          ? "मोटी स्टील प्लेट्स (10mm से 100mm तक), बीम, गर्डर और स्ट्रक्चरल स्टील की सटीक ऑक्सी-एसिटिलीन गैस कटिंग। बेवेल एज और वेल्डिंग प्रीपेरेशन।"
          : "Oxy-acetylene torch cutting for structural steel, heavy plates (10mm to 100mm+), beams, and machine dismantling with clean bevel edges.",
      details:
        language === "hi"
          ? ["100mm तक की मोटी स्टील प्लेट कटिंग", "गर्डर व आई-बीम साइजिंग", "कस्टम फ्लैंज व ब्रैकेट कटिंग", "साइट पर डिसमेंटलिंग सहायता"]
          : ["Heavy Plate Sizing up to 100mm", "I-Beam & Structural Girder Cutting", "Custom Flange & Gusset Plate Cutting", "On-Site Metal Dismantling"],
      Icon: FlameIcon,
      image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070",
    },
    {
      title: language === "hi" ? "औद्योगिक शेड, वेयरहाउस ट्रस व गेट्स" : "Industrial Sheds, Warehouse Trusses & Heavy Gates",
      desc:
        language === "hi"
          ? "फैक्ट्री और वेयरहाउस के लिए मजबूत टिन शेड, ट्रस रूफिंग, भारी सुरक्षा गेट, और लोहे की रेलिंग का डिजाइन व इंस्टॉलेशन।"
          : "Engineered warehouse roof trusses, industrial tin sheds, heavy sliding gates, and structural steel frames built for durability.",
      details:
        language === "hi"
          ? ["वेयरहाउस व वर्कशॉप टिन शेड", "पाइप व एंगल ट्रस फ्रेम", "भारी फैक्ट्री मेन गेट्स", "स्टील सुरक्षा ग्रिल व रेलिंग"]
          : ["Factory & Warehouse Tin Sheds", "Tubular & Angle Truss Roofing", "Heavy Industrial Factory Gates", "Security Grilles & Handrails"],
      Icon: WarehouseIcon,
      image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2069",
    },
    {
      title: language === "hi" ? "कस्टम मेटल फैब्रिकेशन व मशीनरी सुधार" : "Custom Metal Fabrication & Machine Repair",
      desc:
        language === "hi"
          ? "टूटी हुई कृषि मशीनरी, कंबाइन हार्वेस्टर पार्ट्स, क्रशर रोल्स, और कस्टम वेल्डेड स्ट्रक्चर की ऑन-डिमांड मरम्मत।"
          : "On-demand repair of cracked agricultural machinery, combine parts, stone crushers, custom brackets, and reinforced metal structures.",
      details:
        language === "hi"
          ? ["पुरानी मशीनों की ओवरहालिंग", "कस्टम पार्ट का सटीक विकल्प बनाना", "टूटे हुए हिस्सों की मजबूत वेल्डिंग", "लोड व मैकेनिज्म का अनुकूलन"]
          : ["Complete Machine Overhauling", "Custom Part Adaptation & Making", "Structural Joint Recovery", "Mechanical Alignment Optimization"],
      Icon: WrenchIcon,
      image: "https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?q=80&w=2070",
    },
  ];

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-screen">
      <section className="bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid py-10 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#38BDF8] font-bold tracking-widest uppercase text-xs block">
            {language === "hi" ? "हमारी विशेषज्ञता" : "Our Core Capabilities"}
          </span>
          <h1 className="mt-2 font-display text-3xl min-[380px]:text-4xl sm:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
            {language === "hi" ? "व्यावसायिक वेल्डिंग व फैब्रिकेशन सेवाएं" : "Welding & Fabrication Services"}
          </h1>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-slate-300 text-xs sm:text-base leading-relaxed">
            {language === "hi"
              ? "24 से अधिक वर्षों का पक्का अनुभव। हर काम मजबूती और उचित मूल्य की गारंटी के साथ।"
              : "Over 24 years of reliable workshop experience. Quality work guaranteed at fair prices in Jagadhri, Haryana."}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="space-y-6 sm:space-y-10 lg:space-y-12">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 min-[400px]:p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl flex flex-col-reverse ${
                idx % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-6 sm:gap-8 lg:gap-12`}
            >
              <div className="lg:w-1/2 w-full">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#DBEAFE] dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#38BDF8] flex items-center justify-center border border-[#2563EB]/25 mb-3 sm:mb-4">
                  <service.Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#0F172A] dark:text-white uppercase mb-2.5 sm:mb-3 leading-tight">
                  {service.title}
                </h2>
                <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-base leading-relaxed mb-4 sm:mb-6">
                  {service.desc}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-6 sm:mb-8">
                  {service.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#0F172A] dark:text-slate-200 font-medium">
                      <CheckCircleIcon className="w-4 h-4 text-[#2563EB] dark:text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 min-[420px]:flex min-[420px]:flex-wrap items-center gap-2.5 sm:gap-3">
                  <a
                    href={`https://wa.me/${phone}?text=${encodeURIComponent(`नमस्ते! मुझे "${service.title}" के बारे में बात करनी है।`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition-all"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{language === "hi" ? "व्हाट्सएप पर रेट पूछें" : "Inquire on WhatsApp"}</span>
                  </a>
                  <a
                    href={`tel:+${phone}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#DCE5F2] dark:bg-[#152138] hover:bg-[#2563EB] dark:hover:bg-[#2563EB] hover:text-white text-[#0F172A] dark:text-slate-200 rounded-xl text-xs sm:text-sm font-bold border border-slate-300 dark:border-slate-700 transition-all"
                  >
                    <PhoneIcon className="w-4 h-4 shrink-0" />
                    <span>{language === "hi" ? "फोन मिलाएं" : "Call Workshop"}</span>
                  </a>
                </div>
              </div>

              <div className="lg:w-1/2 w-full">
                <div className="rounded-xl sm:rounded-2xl overflow-hidden shadow-md border border-slate-300 dark:border-slate-700 aspect-[16/10] sm:aspect-video lg:aspect-[4/3]">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 sm:mt-16 text-center bg-[#0B1324] dark:bg-[#10192B] border border-slate-800 text-white p-6 sm:p-12 rounded-2xl sm:rounded-3xl max-w-3xl mx-auto shadow-xl steel-grid">
          <h3 className="font-display text-2xl sm:text-4xl font-bold uppercase mb-3">
            {language === "hi" ? "कोई विशेष या कठिन काम है?" : "Have a Custom or Challenging Repair?"}
          </h3>
          <p className="text-slate-300 text-xs sm:text-base mb-6 max-w-lg mx-auto">
            {language === "hi"
              ? "सीधे हमारे कारीगर से बात करें या वर्कशॉप पर आएं। हम हर समस्या का व्यावहारिक समाधान निकालते हैं।"
              : "Talk directly with our master technician. We find practical, durable solutions for every metal problem."}
          </p>
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-sm shadow-fire transition-all"
          >
            <span>{language === "hi" ? "वर्कशॉप संपर्क करें" : "Contact Workshop"}</span>
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
