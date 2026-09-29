"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-brand-dark text-white border-t border-brand-charcoal pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold tracking-tighter text-amber-500 uppercase">
              VISHWAKARMA<span className="text-white"> WELDING WORKS</span>
            </span>
            <p className="mt-4 text-gray-400 max-w-md text-sm leading-relaxed">
              {t("footer.desc")}
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4 text-amber-500">{t("footer.links")}</h3>
            <ul className="space-y-2 text-sm font-semibold">
              <li><Link href="/services" className="text-gray-400 hover:text-white transition-colors">{t("nav.services")}</Link></li>
              <li><Link href="/shop" className="text-gray-400 hover:text-white transition-colors">{t("nav.shop")}</Link></li>
              <li><Link href="/gallery" className="text-gray-400 hover:text-white transition-colors">{t("nav.gallery")}</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white transition-colors">{t("nav.about")}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-amber-500">{t("footer.contact")}</h3>
            <ul className="space-y-2 text-sm text-gray-400 font-semibold">
              <li>Bhagwangarh, Ganga Nagar Colony</li>
              <li>Jagadhri, Haryana 135003</li>
              <li>Phone: +91 97289 45473</li>
              <li>Email: vishwakarmaweldingworks@gmail.com</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-brand-charcoal text-center text-gray-500 text-xs font-bold uppercase tracking-wider">
          <p>© {new Date().getFullYear()} {t("footer.rights")}</p>
          <p className="mt-2 italic text-amber-500">{t("footer.slogan")}</p>
        </div>
      </div>
    </footer>
  );
}
