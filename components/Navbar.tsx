"use client";

import Link from "next/link";
import { useState, useEffect, useSyncExternalStore } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { usePathname } from "next/navigation";
import { MoonIcon, PhoneIcon, SunIcon, WhatsAppIcon, WrenchIcon } from "@/components/Icons";

const emptySubscribe = () => () => {};

export default function Navbar() {
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const { language, toggleLanguage, t } = useLanguage();
  const { colorMode, toggleColorMode } = useTheme();
  const pathname = usePathname();
  const isOpen = openPath === pathname;
  const setIsOpen = (next: boolean) => setOpenPath(next ? pathname : null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const navLinks = [
    {
      name: "Home",
      href: "/",
      translationKey: "nav.home",
      subtitleHi: "मुख्य पेज • विश्वकर्मा वेल्डिंग",
      subtitleEn: "Workshop Overview & Highlights",
    },
    {
      name: "Services",
      href: "/services",
      translationKey: "nav.services",
      subtitleHi: "ट्रॉली रिपेयर, लेथ खराद, चूड़ी",
      subtitleEn: "Trolley Repair, Lathe, Fabrication",
    },
    {
      name: "Shop",
      href: "/shop",
      translationKey: "nav.shop",
      subtitleHi: "रेडीमेड मेटल उत्पाद व टूल्स",
      subtitleEn: "Metal Products & Spare Parts",
    },
    {
      name: "Gallery",
      href: "/gallery",
      translationKey: "nav.gallery",
      subtitleHi: "वर्कशॉप के काम की असली तस्वीरें",
      subtitleEn: "Live Workshop Photos & Projects",
    },
    {
      name: "About",
      href: "/about",
      translationKey: "nav.about",
      subtitleHi: "24+ वर्षों का भरोसा • हमारा हुनर",
      subtitleEn: "24+ Years of Trust in Jagadhri",
    },
    {
      name: "Contact",
      href: "/contact",
      translationKey: "nav.contact",
      subtitleHi: "वर्कशॉप पता, फोन नंबर व मैप",
      subtitleEn: "Location, Phone & Directions",
    },
  ];

  const isLinkActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      <header
        className={`sticky top-0 z-[100] w-full transition-all duration-200 ${
          scrolled
            ? "bg-[#F1F5F9]/95 dark:bg-[#0B1324]/95 backdrop-blur-xl border-b border-slate-300 dark:border-slate-800 shadow-[0_8px_24px_-12px_rgba(15,23,42,0.16)]"
            : "bg-[#F1F5F9] dark:bg-[#0B1324] border-b border-slate-300 dark:border-slate-800"
        }`}
      >
        <div className="h-0.5 w-full bg-gradient-to-r from-[#0F172A] via-[#2563EB] to-[#0284C7] dark:from-slate-800 dark:via-[#38BDF8] dark:to-slate-800" />

        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 py-2 sm:py-3">
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 lg:gap-4 min-w-0">
            {/* Brand Logo */}
            <Link href="/" className="group flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1 lg:flex-initial">
              <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0284C7] text-white flex items-center justify-center shadow-md shadow-[#2563EB]/25 ring-1 ring-[#0F172A]/10 dark:ring-white/15 group-hover:from-[#1D4ED8] group-hover:to-[#0369A1] transition-all shrink-0">
                <WrenchIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#059669] border-2 border-[#F1F5F9] dark:border-[#0B1324]" />
              </div>

              <div className="flex flex-col min-w-0 text-left">
                <div className="flex items-baseline gap-1 min-w-0 leading-none">
                  <span className="font-display text-sm min-[380px]:text-base sm:text-xl font-bold tracking-tight text-[#0F172A] dark:text-white uppercase truncate">
                    Vishwakarma
                  </span>
                  <span className="font-display text-sm min-[380px]:text-base sm:text-xl font-bold tracking-tight text-[#2563EB] dark:text-[#38BDF8] uppercase shrink-0">
                    Welding
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider text-slate-700 dark:text-slate-400 uppercase mt-0.5 flex items-center gap-1 min-w-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#059669] shrink-0 inline-block" />
                  <span className="truncate">{language === "hi" ? "लेथ व वेल्डिंग • जगाधरी" : "Lathe & Welding • Jagadhri"}</span>
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-[#DCE5F2] dark:bg-[#152138] rounded-full px-1.5 py-1 border border-slate-300 dark:border-slate-700/80 shrink-0">
              {navLinks.map((item) => {
                const isActive = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-2.5 xl:px-4 py-1.5 text-[11px] xl:text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-150 whitespace-nowrap shrink-0 ${
                      isActive
                        ? "bg-[#2563EB] text-white shadow-sm"
                        : "text-[#0F172A] dark:text-slate-300 hover:bg-[#F9FBFD] dark:hover:text-white dark:hover:bg-slate-700/70"
                    }`}
                  >
                    {t(item.translationKey)}
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0">
              <a
                href="tel:+919992645473"
                className="hidden md:inline-flex lg:hidden xl:inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/20 hover:bg-[#2563EB] text-[#1D4ED8] dark:text-[#7DD3FC] hover:text-white border border-[#2563EB]/30 text-xs font-bold transition-all whitespace-nowrap shrink-0"
                title="Call +91 99926 45473"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#059669] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#059669]" />
                </span>
                <PhoneIcon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden xl:inline font-bold">+91 99926 45473</span>
                <span className="xl:hidden font-bold">{language === "hi" ? "कॉल करें" : "Call"}</span>
              </a>

              {/* Light / Dark Mode Toggle */}
              <button
                onClick={toggleColorMode}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#0F172A] dark:text-slate-200 bg-[#DCE5F2] dark:bg-[#152138] hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg sm:rounded-xl transition-all border border-slate-300 dark:border-slate-700 cursor-pointer shrink-0"
                title={mounted && colorMode === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
                aria-label="Toggle color theme"
              >
                {mounted ? (
                  colorMode === "dark" ? <SunIcon className="w-4 h-4 text-[#38BDF8]" /> : <MoonIcon className="w-4 h-4" />
                ) : (
                  <MoonIcon className="w-4 h-4" />
                )}
              </button>

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="h-8 sm:h-9 px-2 sm:px-2.5 flex items-center justify-center text-[#0F172A] dark:text-slate-100 bg-[#DCE5F2] dark:bg-[#152138] hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg sm:rounded-xl transition-all border border-slate-300 dark:border-slate-700 font-bold text-xs uppercase cursor-pointer select-none whitespace-nowrap shrink-0"
                title={language === "en" ? "हिन्दी में बदलें" : "Switch to English"}
              >
                <span className="text-[11px] font-extrabold text-[#1D4ED8] dark:text-[#38BDF8] min-[390px]:hidden">
                  {language === "en" ? "हिं" : "EN"}
                </span>
                <span className="hidden min-[390px]:inline text-[11px] font-extrabold text-[#1D4ED8] dark:text-[#38BDF8]">
                  {language === "en" ? "EN / हि" : "हि / EN"}
                </span>
              </button>

              {/* Cart */}
              <Link
                href="/cart"
                className="relative w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center text-[#0F172A] dark:text-slate-200 bg-[#DCE5F2] dark:bg-[#152138] hover:bg-slate-300 dark:hover:bg-slate-700 rounded-lg sm:rounded-xl transition-all border border-slate-300 dark:border-slate-700 shrink-0"
                aria-label="View Shopping Cart"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#2563EB] text-white text-[10px] font-bold w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center shadow-sm border-2 border-[#F1F5F9] dark:border-[#0B1324]">
                    {totalItems}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="hidden lg:flex items-center gap-1.5 shrink-0">
                  <Link href="/admin" className="text-xs font-bold text-[#0F172A] dark:text-white hover:text-[#2563EB] uppercase bg-[#DCE5F2] dark:bg-[#152138] px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 whitespace-nowrap max-w-[110px] truncate">
                    {user.name}
                  </Link>
                  <button
                    onClick={logout}
                    className="p-2 bg-[#DCE5F2] dark:bg-[#152138] hover:bg-red-100 dark:hover:bg-red-950/50 text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400 rounded-xl transition-all border border-slate-300 dark:border-slate-700 shrink-0 cursor-pointer"
                    title="Logout"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                  </button>
                </div>
              ) : (
                <Link
                  href="/login"
                  className="hidden lg:inline-flex items-center gap-1.5 px-2.5 xl:px-3 py-2 bg-[#DCE5F2] dark:bg-[#152138] hover:bg-slate-300 dark:hover:bg-slate-700 text-[#0F172A] dark:text-slate-200 dark:hover:text-white rounded-xl font-bold text-xs border border-slate-300 dark:border-slate-700 transition-all uppercase tracking-wider whitespace-nowrap shrink-0"
                >
                  <svg className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#38BDF8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Admin</span>
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-lg sm:rounded-xl focus:outline-none lg:hidden border transition-all cursor-pointer shrink-0 ${
                  isOpen
                    ? "bg-[#2563EB] text-white border-[#2563EB]"
                    : "bg-[#DCE5F2] dark:bg-[#152138] hover:bg-slate-300 dark:hover:bg-slate-700 text-[#0F172A] dark:text-white border-slate-300 dark:border-slate-700"
                }`}
                aria-label="Toggle Menu"
                aria-expanded={isOpen}
              >
                <div className="w-4.5 h-4.5 flex flex-col justify-center items-center gap-1">
                  <span className={`h-0.5 w-4.5 bg-current rounded-full transition-all duration-200 ${isOpen ? "rotate-45 translate-y-1.5" : ""}`} />
                  <span className={`h-0.5 w-4.5 bg-current rounded-full transition-all duration-200 ${isOpen ? "opacity-0 scale-0" : ""}`} />
                  <span className={`h-0.5 w-4.5 bg-current rounded-full transition-all duration-200 ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`} />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-slate-950/65 backdrop-blur-sm z-[110] lg:hidden"
            onClick={() => setIsOpen(false)}
          />

          <div className="fixed top-[54px] sm:top-[64px] inset-x-2.5 sm:inset-x-6 z-[115] lg:hidden max-h-[calc(100dvh-4.5rem)] overflow-y-auto bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-700 rounded-2xl p-3.5 sm:p-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-300 dark:border-slate-700">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#0F172A] dark:text-white">
                  {language === "hi" ? "विश्वकर्मा वर्कशॉप मेन्यू" : "Workshop Navigation"}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 bg-[#DCE5F2] dark:bg-[#152138] px-2.5 py-0.5 rounded-full border border-slate-300 dark:border-slate-700">
                Jagadhri • 8 AM – 8 PM
              </span>
            </div>

            <div className="space-y-1.5">
              {navLinks.map((item) => {
                const isActive = isLinkActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between p-3 rounded-xl transition-all ${
                      isActive
                        ? "bg-[#2563EB] text-white shadow-sm"
                        : "bg-[#EAEFF6] dark:bg-[#152138] hover:bg-[#DCE5F2] dark:hover:bg-slate-800 text-[#0F172A] dark:text-slate-100 border border-slate-300/80 dark:border-slate-700/80"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="flex flex-col text-left">
                      <span className="text-sm font-bold uppercase tracking-wide">
                        {t(item.translationKey)}
                      </span>
                      <span className={`text-xs ${isActive ? "text-white/90" : "text-slate-700 dark:text-slate-400"}`}>
                        {language === "hi" ? item.subtitleHi : item.subtitleEn}
                      </span>
                    </div>
                    <svg className={`w-4 h-4 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-300 dark:border-slate-700 space-y-2">
              <a
                href="tel:+919992645473"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl text-sm shadow-sm transition-all"
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <span>{language === "hi" ? "फोन मिलाएं: +91 99926 45473" : "Call Workshop: +91 99926 45473"}</span>
              </a>

              <a
                href={`https://wa.me/919992645473?text=${encodeURIComponent(language === "hi" ? "नमस्ते! मुझे अपने काम की फोटो भेजकर रेट पूछना है।" : "Hello! I want to share a photo and get a price estimate.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl text-sm shadow-sm transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>{language === "hi" ? "व्हाट्सएप पर फोटो भेजें" : "Send Photo on WhatsApp"}</span>
              </a>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                {user ? (
                  <div className="flex items-center justify-between w-full">
                    <Link href="/admin" className="font-bold text-[#2563EB] dark:text-[#38BDF8] hover:underline" onClick={() => setIsOpen(false)}>
                      {user.name} (Admin)
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setIsOpen(false);
                      }}
                      className="text-red-600 dark:text-red-400 font-bold"
                    >
                      {language === "hi" ? "लॉगआउट" : "Logout"}
                    </button>
                  </div>
                ) : (
                  <Link href="/login" className="font-bold text-slate-700 dark:text-slate-300 hover:text-[#2563EB] py-1" onClick={() => setIsOpen(false)}>
                    {language === "hi" ? "दुकानदार / एडमिन लॉगिन →" : "Owner / Admin Login →"}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
