"use client";

import { useLanguage } from "@/context/LanguageContext";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export default function MobileActionBar() {
  const { language } = useLanguage();
  const phone = "919992645473";
  const whatsappMsg = encodeURIComponent(
    language === "hi"
      ? "नमस्ते! मुझे वेल्डिंग / खराद (लेथ) / ट्रॉली मरम्मत के बारे में बात करनी है।"
      : "Hello! I want to inquire about welding, lathe machine, or trolley repair services."
  );

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-[90] bg-[#F1F5F9]/95 dark:bg-[#0B1324]/95 backdrop-blur-xl border-t border-slate-300 dark:border-slate-800 px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.1)]">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={`tel:+${phone}`}
          className="flex flex-col items-center justify-center min-h-[48px] py-1.5 px-1 rounded-xl bg-[#DCE5F2] dark:bg-[#152138] text-[#0F172A] dark:text-white border border-slate-300 dark:border-slate-700 active:scale-95 transition-transform"
        >
          <PhoneIcon className="w-4.5 h-4.5 text-[#2563EB] dark:text-[#38BDF8] mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight leading-none">
            {language === "hi" ? "कॉल करें" : "Call Now"}
          </span>
        </a>

        <a
          href={`https://wa.me/${phone}?text=${whatsappMsg}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[48px] py-1.5 px-1 rounded-xl bg-[#059669] hover:bg-[#047857] text-white font-bold shadow-md shadow-[#059669]/25 active:scale-95 transition-transform"
        >
          <WhatsAppIcon className="w-4.5 h-4.5 text-white mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight leading-none">
            {language === "hi" ? "व्हाट्सएप" : "WhatsApp"}
          </span>
        </a>

        <a
          href="https://maps.google.com/?q=Bhagwangarh,+Ganga+Nagar+Colony,+Jagadhri,+Haryana+135003"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[48px] py-1.5 px-1 rounded-xl bg-[#DCE5F2] dark:bg-[#152138] text-[#0F172A] dark:text-white border border-slate-300 dark:border-slate-700 active:scale-95 transition-transform"
        >
          <MapPinIcon className="w-4.5 h-4.5 text-[#0F172A] dark:text-slate-200 mb-0.5" />
          <span className="text-[11px] font-bold tracking-tight leading-none">
            {language === "hi" ? "लोकेशन" : "Location"}
          </span>
        </a>
      </div>
    </div>
  );
}
