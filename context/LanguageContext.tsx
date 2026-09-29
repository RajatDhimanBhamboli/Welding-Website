"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navbar
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.shop": "Shop",
    "nav.gallery": "Gallery",
    "nav.about": "About",
    "nav.access": "Access Panel",
    "nav.tagline": "Workspace • Innovate • Build • Solve",

    // Footer
    "footer.desc": "Professional welding and fabrication services since 2000. Specializing in heavy-duty tractor trolley repairs, lathe machine precision (Chhudiya), and custom metal structures in Haryana.",
    "footer.links": "Quick Links",
    "footer.contact": "Contact",
    "footer.rights": "Vishwakarma Welding Works. All rights reserved.",
    "footer.slogan": "Strong Work. Smart Solutions.",

    // Hero
    "hero.est": "Est. 2000 | Vishwakarma Welding Works",
    "hero.title1": "WE WELD THE",
    "hero.title2": "IMPOSSIBLE.",
    "hero.desc": "From heavy-duty tractor trolleys to precision lathe engineering (Chhudiya). When others say \"it can't be fixed,\" we say \"watch us.\"",
    "hero.btn.services": "Our Services",
    "hero.btn.shop": "Explore Shop",
    "hero.stat.exp": "Years Experience",
    "hero.stat.repairs": "Repairs Done",
    "hero.stat.products": "Products Sold",
    "hero.stat.trust": "Customer Trust",

    // Card Showcase
    "showcase.verify": "Direct Verification",
    "showcase.title": "VISITING CARD PORTFOLIO",
    "showcase.desc": "Save our official contact coordinates. Tap the toggle below to switch between the modern interactive card and the original physical visiting card image.",
    "showcase.btn.digital": "Interactive Card",
    "showcase.btn.scan": "Original Card Scan",

    // Visiting Card
    "card.expert.badge": "Expert In",
    "card.expert.sub": "WELDING & TECHNICAL",
    "card.expert.title": "SOLUTIONS",
    "card.quote": "Where skill meets vision, we weld solutions for every problem.",
    "card.portfolio": "Service Portfolio",
    "card.welding.title": "All Types of Welding",
    "card.welding.desc": "High-penetration structural fabrication",
    "card.trolley.title": "Professional Trolley Work",
    "card.trolley.desc": "Custom design, manufacturing & heavy-duty repair",
    "card.lathe.title": "Technical Problem Solving",
    "card.lathe.desc": "Precision lathe threading & custom solutions",
    "card.channels": "Official Channels",
    "card.phone.label": "Voice / Signal Lines",
    "card.email.label": "Electronic Mail",
    "card.address.label": "Workshop Coordinates",
    "card.address.value": "Bhagwangarh, Ganga Nagar Colony (Jagadhri Buria), Jagadhri, Haryana 135003",
    "card.footer.left": "Quality Work • Skilled Workers • Technical Expertise • On-time Delivery",
    "card.footer.right": "STRONG WORK. SMART SOLUTIONS.",

    // Bento Services
    "bento.capabilities": "Service Capabilities",
    "bento.engineered": "ENGINEERED",
    "bento.last": "TO LAST.",
    "bento.all": "See All Expertise",
    "bento.trolley.title": "Tractor Trolley Expert",
    "bento.trolley.desc": "Old to New. Structural reinforcement for heavy agricultural loads.",
    "bento.lathe.title": "Lathe Precision",
    "bento.lathe.desc": "Chhudiya cutting & custom machine components.",
    "bento.gas.title": "Gas Cutting",
    "bento.gas.desc": "Industrial grade sheet and plate accuracy.",
    "bento.shed.title": "Metal Sheds",
    "bento.shed.desc": "Heavy structural fabrication built for generations.",

    // Technician
    "tech.mastery": "DESI TECHNICAL MASTERY",
    "tech.title1": "WHERE PRECISION",
    "tech.title2": "MEETS PASSION.",
    "tech.desc": "At Vishwakarma Welding Works, our master technician doesn't just weld metal; he solves complex load and threading challenges with absolute precision. With 24+ years of hands-on experience, we specialize in heavy-duty repairs and design innovations.",
    "tech.spec1": "Specialist in Tractor-Trolley Structural Physics",
    "tech.spec2": "Master of Precision Lathe Threading (Chhudiya)",
    "tech.spec3": "Expert in Heavy-Duty Hydraulic Systems",
    "tech.spec4": "Legacy Industrial Machinery Restoration",
    "tech.consult": "Consult the Expert",

    // Products Showcase
    "prod.manufacturing": "Precision Manufacturing",
    "prod.outlast": "BUILT TO OUTLAST.",
    "prod.shop": "Visit the Shop",
    "prod.t1.title": "THE TITAN SIDE BOX",
    "prod.t1.desc": "Indestructible steel fabrication for heavy-duty storage. Custom built for your bike's chassis with aerodynamic precision.",
    "prod.t2.title": "IRON-CORE DESI BED",
    "prod.t2.desc": "The legendary Manja, reimagined with structural steel. Unbreakable, comfortable, and designed to last generations.",
    "prod.badge.acc": "Premium Accessory",
    "prod.badge.furn": "Masterpiece Furniture",

    // Quote
    "quote.title": "TECHNOLOGY CHANGES, BUT PURE CRAFTSMANSHIP IS ETERNAL.",
    "quote.author": "THE MASTER TECHNICIAN"
  },
  hi: {
    // Navbar
    "nav.home": "होम",
    "nav.services": "सेवाएं",
    "nav.shop": "दुकान",
    "nav.gallery": "गैलरी",
    "nav.about": "हमारे बारे में",
    "nav.access": "एक्सेस पैनल",
    "nav.tagline": "कार्यक्षेत्र • नवाचार • निर्माण • समाधान",

    // Footer
    "footer.desc": "2000 से पेशेवर वेल्डिंग और फैब्रिकेशन सेवाएं। हरियाणा में भारी-भरकम ट्रैक्टर ट्रॉली मरम्मत, खराद (लेथ) मशीन सटीकता (चूड़ियाँ), और कस्टम धातु संरचनाओं में विशेषज्ञता।",
    "footer.links": "त्वरित लिंक",
    "footer.contact": "संपर्क",
    "footer.rights": "विश्वकर्मा वेल्डिंग वर्क्स। सर्वाधिकार सुरक्षित।",
    "footer.slogan": "मजबूत काम। स्मार्ट समाधान।",

    // Hero
    "hero.est": "स्थापना 2000 | विश्वकर्मा वेल्डिंग वर्क्स",
    "hero.title1": "हम वेल्ड करते हैं जो",
    "hero.title2": "असंभव है।",
    "hero.desc": "भारी-भरकम ट्रैक्टर ट्रॉली से लेकर सटीक खराद मशीन इंजीनियरिंग (चूड़ियाँ) तक। जब बाकी कहें \"यह ठीक नहीं हो सकता,\" हम कहते हैं \"हमें देखो।\"",
    "hero.btn.services": "हमारी सेवाएं",
    "hero.btn.shop": "दुकान देखें",
    "hero.stat.exp": "वर्षों का अनुभव",
    "hero.stat.repairs": "पूरी की गई मरम्मत",
    "hero.stat.products": "बेचे गए उत्पाद",
    "hero.stat.trust": "ग्राहकों का भरोसा",

    // Card Showcase
    "showcase.verify": "सीधा सत्यापन",
    "showcase.title": "विजिटिंग कार्ड पोर्टफोलियो",
    "showcase.desc": "हमारे आधिकारिक संपर्क विवरण सहेजें। आधुनिक इंटरैक्टिव कार्ड और मूल भौतिक विजिटिंग कार्ड छवि के बीच स्विच करने के लिए नीचे दिए गए टॉगल पर टैप करें।",
    "showcase.btn.digital": "इंटरैक्टिव कार्ड",
    "showcase.btn.scan": "मूल कार्ड स्कैन",

    // Visiting Card
    "card.expert.badge": "विशेषज्ञ",
    "card.expert.sub": "वेल्डिंग और तकनीकी",
    "card.expert.title": "समाधान",
    "card.quote": "जहाँ हुनर मिले सोच से, हम बनाएँ समाधान हर समस्या का।",
    "card.portfolio": "सेवा पोर्टफोलियो",
    "card.welding.title": "सभी प्रकार की वेल्डिंग",
    "card.welding.desc": "उच्च-मजबूती वाली संरचनात्मक फैब्रिकेशन",
    "card.trolley.title": "पेशेवर ट्रॉली कार्य",
    "card.trolley.desc": "कस्टम डिज़ाइन, निर्माण और भारी-भरकम मरम्मत",
    "card.lathe.title": "तकनीकी समस्या समाधान",
    "card.lathe.desc": "सटीक खराद चूड़ी (चूड़ियाँ) और कस्टम समाधान",
    "card.channels": "आधिकारिक चैनल",
    "card.phone.label": "फ़ोन / संपर्क लाइन",
    "card.email.label": "ईमेल पता",
    "card.address.label": "कार्यशाला का पता",
    "card.address.value": "भगवानगढ़, गंगा नगर कॉलोनी (जगाधरी बुड़िया रोड), जगाधरी, हरियाणा 135003",
    "card.footer.left": "गुणवत्तापूर्ण कार्य • कुशल कारीगर • तकनीकी विशेषज्ञता • समय पर डिलीवरी",
    "card.footer.right": "मजबूत काम। स्मार्ट समाधान।",

    // Bento Services
    "bento.capabilities": "सेवा क्षमताएं",
    "bento.engineered": "लंबे समय तक चलने",
    "bento.last": "के लिए निर्मित।",
    "bento.all": "सभी विशेषज्ञता देखें",
    "bento.trolley.title": "ट्रैक्टर ट्रॉली विशेषज्ञ",
    "bento.trolley.desc": "पुराने से नया। भारी कृषि भार के लिए संरचनात्मक सुदृढ़ीकरण।",
    "bento.lathe.title": "सटीक खराद (लेथ)",
    "bento.lathe.desc": "चूड़ी (चूड़ियाँ) काटना और कस्टम मशीन पार्ट्स।",
    "bento.gas.title": "गैस कटिंग",
    "bento.gas.desc": "औद्योगिक ग्रेड शीट और प्लेट सटीकता।",
    "bento.shed.title": "धातु के शेड",
    "bento.shed.desc": "पीढ़ियों के लिए निर्मित भारी संरचनात्मक फैब्रिकेशन।",

    // Technician
    "tech.mastery": "देसी तकनीकी विशेषज्ञता",
    "tech.title1": "जहाँ सटीकता",
    "tech.title2": "और जुनून मिलते हैं।",
    "tech.desc": "विश्वकर्मा वेल्डिंग वर्क्स में, हमारे मास्टर कारीगर केवल धातु को वेल्ड नहीं करते; वे सटीक लोडिंग और चूड़ी की चुनौतियों को दूर करते हैं। 24+ वर्षों के अनुभव के साथ, हम भारी मरम्मत और डिज़ाइन में माहिर हैं।",
    "tech.spec1": "ट्रैक्टर-ट्रॉली संरचनात्मक भौतिकी के विशेषज्ञ",
    "tech.spec2": "सटीक खराद चूड़ी (चूड़ियाँ) काटने के मास्टर",
    "tech.spec3": "भारी-भरकम हाइड्रोलिक सिस्टम के विशेषज्ञ",
    "tech.spec4": "विरासत औद्योगिक मशीनरी की बहाली",
    "tech.consult": "विशेषज्ञ से सलाह लें",

    // Products Showcase
    "prod.manufacturing": "सटीक विनिर्माण",
    "prod.outlast": "मजबूती और टिकाऊपन।",
    "prod.shop": "दुकान पर जाएं",
    "prod.t1.title": "द टाइटन साइड बॉक्स",
    "prod.t1.desc": "भारी-भरकम सामान रखने के लिए अटूट स्टील फैब्रिकेशन। बाइक चेसिस के लिए सटीक और एयरोडायनामिक डिज़ाइन।",
    "prod.t2.title": "आयरन-कोर देसी बिस्तर",
    "prod.t2.desc": "मजबूत संरचनात्मक स्टील से बना शानदार देसी चारपाई (मांजा)। आरामदायक, अटूट और पीढ़ियों तक चलने वाला।",
    "prod.badge.acc": "प्रीमियम एक्सेसरी",
    "prod.badge.furn": "शानदार फर्नीचर",

    // Quote
    "quote.title": "तकनीक बदलती है, लेकिन शुद्ध कारीगरी शाश्वत है।",
    "quote.author": "मास्टर कारीगर"
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  // Load language preference from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("vw_lang") as Language;
    if (saved === "en" || saved === "hi") {
      setLanguage(saved);
    }
  }, []);

  const toggleLanguage = () => {
    const next = language === "en" ? "hi" : "en";
    setLanguage(next);
    localStorage.setItem("vw_lang", next);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations["en"][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
