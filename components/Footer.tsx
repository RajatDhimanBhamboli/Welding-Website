"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PhoneIcon, WhatsAppIcon, WrenchIcon } from "@/components/Icons";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0B1324] dark:bg-[#050912] text-slate-100 border-t border-slate-800 pt-10 sm:pt-14 pb-24 sm:pb-28 md:pb-12 relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0284C7] text-white flex items-center justify-center shrink-0">
                <WrenchIcon className="w-4.5 h-4.5" />
              </div>
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white uppercase">
                VISHWAKARMA <span className="text-[#38BDF8]">WELDING WORKS</span>
              </span>
            </div>
            <p className="mt-3 sm:mt-4 text-slate-300 max-w-md text-xs sm:text-sm leading-relaxed">
              {t("footer.desc")}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:gap-3">
              <a
                href="tel:+919992645473"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-[#2563EB] text-white rounded-xl text-xs font-bold border border-white/15 transition-all"
              >
                <PhoneIcon className="w-3.5 h-3.5" />
                <span>+91 99926 45473</span>
              </a>
              <a
                href="https://wa.me/919992645473"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold transition-all"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="col-span-1">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 text-[#38BDF8]">{t("footer.links")}</h3>
            <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm font-medium">
              <li><Link href="/services" className="text-slate-300 hover:text-white transition-colors block py-0.5">{t("nav.services")}</Link></li>
              <li><Link href="/shop" className="text-slate-300 hover:text-white transition-colors block py-0.5">{t("nav.shop")}</Link></li>
              <li><Link href="/gallery" className="text-slate-300 hover:text-white transition-colors block py-0.5">{t("nav.gallery")}</Link></li>
              <li><Link href="/about" className="text-slate-300 hover:text-white transition-colors block py-0.5">{t("nav.about")}</Link></li>
              <li><Link href="/contact" className="text-slate-300 hover:text-white transition-colors block py-0.5">{t("nav.contact")}</Link></li>
            </ul>
          </div>

          <div className="col-span-1 min-w-0">
            <h3 className="text-xs font-bold uppercase tracking-widest mb-3 sm:mb-4 text-[#38BDF8]">{t("footer.contact")}</h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
              <li className="text-white font-semibold">Bhagwangarh, Ganga Nagar Colony</li>
              <li>Jagadhri - Buria Road</li>
              <li>Jagadhri, Haryana 135003</li>
              <li className="pt-2 space-y-1">
                <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Direct Phone</span>
                <a href="tel:9992645473" className="text-white hover:text-[#38BDF8] font-bold block">+91 99926 45473</a>
                <a href="tel:9728945473" className="text-white hover:text-[#38BDF8] font-bold block">+91 97289 45473</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2.5 text-slate-400 text-xs font-medium text-center sm:text-left">
          <p>© {new Date().getFullYear()} {t("footer.rights")}</p>
          <p className="text-slate-200 font-semibold">{t("footer.slogan")}</p>
        </div>
      </div>
    </footer>
  );
}
