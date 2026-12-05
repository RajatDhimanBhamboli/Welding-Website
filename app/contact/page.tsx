"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { CheckCircleIcon, MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";

export default function Contact() {
  const { t, language } = useLanguage();
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    subject: "Tractor Trolley Work",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      if (res.ok) {
        setSubmitted(true);
        const text = encodeURIComponent(
          `नमस्ते! मेरी इंक्वायरी इस प्रकार है:\nनाम: ${formState.name}\nफोन: ${formState.phone}\nकाम: ${formState.subject}\nविवरण: ${formState.message}`
        );
        window.open(`https://wa.me/919992645473?text=${text}`, "_blank");
        setFormState({ name: "", phone: "", subject: "Tractor Trolley Work", message: "" });
      } else {
        alert("Something went wrong. Please call us directly.");
      }
    } catch {
      alert("Failed to submit inquiry. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-screen">
      <section className="bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid py-10 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#38BDF8] font-bold tracking-widest uppercase text-xs block">
            {language === "hi" ? "सीधा संपर्क" : "Direct Contact"}
          </span>
          <h1 className="mt-2 font-display text-3xl min-[380px]:text-4xl sm:text-6xl font-bold text-white uppercase tracking-tight leading-tight">
            {t("contact.title")}
          </h1>
          <p className="mt-3 sm:mt-4 max-w-2xl mx-auto text-slate-300 text-xs sm:text-base leading-relaxed">
            {t("contact.desc")}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10 items-start">
          <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 min-[400px]:p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F172A] dark:text-white uppercase mb-1.5 sm:mb-2">
              {language === "hi" ? "काम की जानकारी भेजें" : "Send Work Details"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-400 mb-5 sm:mb-7">
              {language === "hi"
                ? "फॉर्म भरने पर यह सीधे हमारे व्हाट्सएप पर खुलेगा ताकि हम तुरंत जवाब दे सकें।"
                : "Submitting this form connects directly to our WhatsApp for a fast response."}
            </p>

            {submitted && (
              <div className="mb-5 sm:mb-6 p-3.5 sm:p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-bold flex items-center gap-3">
                <CheckCircleIcon className="w-5 h-5 shrink-0" />
                <span>{language === "hi" ? "धन्यवाद! आपका संदेश दर्ज हो गया है।" : "Thank you! Your inquiry was sent."}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">
                    {t("contact.name")} <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none text-[#0F172A] dark:text-white text-base sm:text-sm font-medium transition-all"
                    placeholder={language === "hi" ? "जैसे: राजेश कुमार" : "e.g. Rajesh Kumar"}
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">
                    {t("contact.phone")} <span className="text-[#2563EB]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none text-[#0F172A] dark:text-white text-base sm:text-sm font-medium transition-all"
                    placeholder="98765 43210"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">{t("contact.service")}</label>
                <select
                  className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none text-[#0F172A] dark:text-white text-base sm:text-sm font-medium transition-all cursor-pointer"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                >
                  <option value="Tractor Trolley Work">
                    {language === "hi" ? "ट्रैक्टर ट्रॉली रिपेयर / निर्माण" : "Tractor Trolley Repair / Manufacturing"}
                  </option>
                  <option value="Precision Lathe Threading (Chhudiya)">
                    {language === "hi" ? "खराद मशीन चूड़ी (चूड़ियाँ डालना)" : "Precision Lathe Threading (Chhudiya)"}
                  </option>
                  <option value="Heavy Gas Cutting">
                    {language === "hi" ? "गैस कटिंग और प्लेट वर्क" : "Industrial Gas Cutting"}
                  </option>
                  <option value="Metal Shed / Roofing">
                    {language === "hi" ? "लोहे का शेड या स्ट्रक्चर" : "Metal Shed / Roof Structure"}
                  </option>
                  <option value="Custom Bike Diggi / Iron Bed">
                    {language === "hi" ? "बाइक डिग्गी / लोहे की चारपाई (मांजा)" : "Bike Side Box / Iron Bed"}
                  </option>
                  <option value="Other Machine Repair">
                    {language === "hi" ? "अन्य मशीनरी का काम" : "Other Machinery Repair"}
                  </option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">
                  {language === "hi" ? "काम का विवरण या समस्या" : "Work Details or Problem Description"}
                </label>
                <textarea
                  rows={4}
                  required
                  className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none text-[#0F172A] dark:text-white text-base sm:text-sm font-medium transition-all leading-relaxed"
                  placeholder={language === "hi" ? "कृपया बताएं क्या खराबी है या क्या नया बनवाना है..." : "Describe what needs repair or custom building..."}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              <button
                disabled={loading}
                className="w-full py-4 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl shadow-lg shadow-[#059669]/20 uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>{loading ? "कृपया प्रतीक्षा करें..." : t("contact.submit")}</span>
              </button>
            </form>
          </div>

          <div className="space-y-4 sm:space-y-6">
            <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 min-[400px]:p-5 sm:p-8 rounded-2xl sm:rounded-3xl flex items-start gap-3.5 sm:gap-5">
              <div className="w-11 h-11 sm:w-12 sm:h-12 bg-[#DBEAFE] dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#38BDF8] rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border border-[#2563EB]/25">
                <PhoneIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest block mb-1">
                  {t("contact.direct")}
                </span>
                <div className="space-y-1">
                  <a href="tel:9992645473" className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white hover:text-[#2563EB] block transition-colors">
                    +91 99926 45473
                  </a>
                  <a href="tel:9728945473" className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white hover:text-[#2563EB] block transition-colors">
                    +91 97289 45473
                  </a>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-400 mt-2 font-medium">{t("contact.hours")}</p>
              </div>
            </div>

            <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 min-[400px]:p-5 sm:p-8 rounded-2xl sm:rounded-3xl flex items-start gap-3.5 sm:gap-5">
              <div className="w-11 h-11 sm:w-12 sm:h-12 bg-[#DBEAFE] dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#38BDF8] rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0 border border-[#2563EB]/25">
                <MapPinIcon className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest block mb-1">
                  {t("card.address.label")}
                </span>
                <p className="text-xs sm:text-base font-bold text-[#0F172A] dark:text-white leading-snug">
                  {t("card.address.value")}
                </p>
                <a
                  href="https://maps.google.com/?q=Bhagwangarh,+Ganga+Nagar+Colony,+Jagadhri,+Haryana+135003"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#2563EB] dark:text-[#38BDF8] font-bold hover:underline mt-2.5"
                >
                  <span>Google Maps पर दिशा देखें →</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-300 dark:border-slate-700 h-[230px] sm:h-[280px] shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13788.196349386345!2d77.29424855427187!3d30.164319409893738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ef9bd26fb8a2d%3A0x6e8e89f81f1b6238!2sBhagwan+Garh%2C+Jagadhri%2C+Haryana+135003!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen={true}
                loading="lazy"
                title="Workshop Map"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
