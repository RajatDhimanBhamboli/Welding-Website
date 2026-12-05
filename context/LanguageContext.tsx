"use client";

import React, { createContext, useContext, useState } from "react";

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
    "nav.contact": "Contact",
    "nav.access": "Admin Portal",
    "nav.tagline": "Craftsmanship • Precision • Durability",
    "nav.call": "Call Now",

    // Footer
    "footer.desc": "Trusted industrial welding and fabrication workshop in Jagadhri, Haryana since 2000. Specializing in heavy-duty tractor trolley repairs, precision lathe machine threading (Chhudiya), and long-lasting steel structures.",
    "footer.links": "Quick Links",
    "footer.contact": "Workshop Address",
    "footer.rights": "Vishwakarma Welding Works. All rights reserved.",
    "footer.slogan": "Strong Work. Honest Rates. Smart Solutions.",

    // Hero
    "hero.est": "Est. 2000 | 24+ Years of Trust in Jagadhri, Haryana",
    "hero.title1": "STRONG WORK.",
    "hero.title2": "HONEST SOLUTIONS.",
    "hero.desc": "Master tractor trolley repair & fabrication, precision lathe machine threading (Chhudiya), gas cutting, and heavy industrial sheds. When others say it cannot be fixed, bring it to us.",
    "hero.btn.whatsapp": "Send Photo on WhatsApp",
    "hero.btn.call": "Call Directly",
    "hero.btn.services": "Our Services",
    "hero.btn.shop": "Browse Products",
    "hero.badge": "#1 Industrial Welding & Lathe Center • Jagadhri (Haryana)",
    "hero.point1": "Heavy 10-Inch Channel Steel",
    "hero.point2": "Same-Day Emergency Service",
    "hero.point3": "Guaranteed Lathe Precision",
    "hero.rating": "4.9/5 Rating (800+ Regional Farmers)",
    "hero.card.title": "Master Craftsman At Work",
    "hero.card.sub": "Bhagwangarh Workshop",
    "hero.card.trolleys": "5,000+ Trolleys Repaired",
    "hero.card.lathe": "Precision Chhudiya Threading",
    "hero.stat.exp": "Years Experience",
    "hero.stat.repairs": "Repairs Completed",
    "hero.stat.products": "Trolleys & Parts",
    "hero.stat.trust": "Customer Satisfaction",

    // Quick Estimator Widget
    "est.badge": "Instant Online Estimate",
    "est.title": "What Problem Are You Facing?",
    "est.desc": "Tap your issue below to get immediate turnaround time and an instant quote on WhatsApp.",
    "est.trolley": "Tractor Trolley Damaged",
    "est.trolley.desc": "Bent chassis, broken hydraulic jack, cracked leaf spring pin, or rusted floor sheets.",
    "est.trolley.time": "Typical Time: 4 - 8 Hours",
    "est.lathe": "Lathe Threading (Chhudiya)",
    "est.lathe.desc": "Custom male/female threads, hydraulic piston re-turning, precision steel bushings.",
    "est.lathe.time": "Typical Time: 1 - 3 Hours",
    "est.gas": "Heavy Plate Gas Cutting",
    "est.gas.desc": "Clean cutting of thick metal girders, angle channels, and industrial baseplates.",
    "est.gas.time": "Typical Time: Same Day",
    "est.shed": "Industrial Shed & Gates",
    "est.shed.desc": "Truss welding, warehouse roofing, factory shed framing, heavy sliding gates.",
    "est.shed.time": "Custom Schedule",
    "est.btn": "Get Free Rate on WhatsApp",

    // Testimonials
    "test.badge": "Customer Trust",
    "test.title": "What Regional Farmers & Factories Say",
    "test.desc": "Real feedback from local tractor owners, farmers, and factory managers across Jagadhri, Yamunanagar, and Radaur.",

    // Card Showcase
    "showcase.verify": "Official Credentials",
    "showcase.title": "WORKSHOP VISITING CARD",
    "showcase.desc": "Save our official contact details. Switch between the interactive digital card and the original physical card scan.",
    "showcase.btn.digital": "Interactive Card",
    "showcase.btn.scan": "Original Card Scan",

    // Visiting Card
    "card.expert.badge": "Master Craftsman",
    "card.expert.sub": "WELDING & MECHANICAL",
    "card.expert.title": "SOLUTIONS",
    "card.quote": "Where traditional skill meets precision engineering, we weld solutions for every problem.",
    "card.portfolio": "Our Core Specialties",
    "card.welding.title": "Heavy Structural Welding",
    "card.welding.desc": "High-penetration arc welding for agricultural & industrial machinery",
    "card.trolley.title": "Tractor Trolley Work",
    "card.trolley.desc": "Hydraulic jacks, chassis reinforcement & new trolley manufacturing",
    "card.lathe.title": "Precision Lathe Threading",
    "card.lathe.desc": "Internal & external threading (Chhudiya), custom nuts, bolts & shafts",
    "card.channels": "Direct Contact Details",
    "card.phone.label": "Direct Mobile Numbers",
    "card.email.label": "Email Address",
    "card.address.label": "Workshop Address",
    "card.address.value": "Bhagwangarh, Ganga Nagar Colony (Jagadhri-Buria Road), Jagadhri, Haryana 135003",
    "card.footer.left": "Quality Material • Experienced Technicians • Fair Pricing • Reliable Delivery",
    "card.footer.right": "STRONG WORK. SMART SOLUTIONS.",

    // Bento Services
    "bento.capabilities": "Workshop Capabilities",
    "bento.engineered": "BUILT FOR HEAVY LOAD.",
    "bento.last": "ENGINEERED TO LAST.",
    "bento.all": "View All Services",
    "bento.trolley.title": "Tractor Trolley Specialist",
    "bento.trolley.desc": "Old trolley overhaul, hydraulic jack alignment, chassis reinforcement for heavy agricultural loads.",
    "bento.lathe.title": "Lathe Threading (Chhudiya)",
    "bento.lathe.desc": "High-accuracy internal and external thread cutting, custom shafts, and machine components.",
    "bento.gas.title": "Gas Cutting & Plate Work",
    "bento.gas.desc": "Precision cutting for heavy steel plates, agricultural frames, and brackets.",
    "bento.shed.title": "Industrial Steel Sheds",
    "bento.shed.desc": "Factory roofs, agricultural warehouses, and heavy steel trusses built to endure.",

    // Technician
    "tech.mastery": "24+ YEARS WORKSHOP CRAFTSMANSHIP",
    "tech.title1": "WHERE LOCAL CRAFT",
    "tech.title2": "MEETS HONEST WORK.",
    "tech.desc": "At Vishwakarma Welding Works, our master technician brings over 24 years of hands-on mechanical experience in Jagadhri. We don't just replace parts; we diagnose load physics, reinforce structural joints, and breathe new life into broken machinery.",
    "tech.spec1": "Tractor Trolley Hydraulic & Balance Physics Expert",
    "tech.spec2": "Master of Precision Lathe Threading (Chhudiya Dalna)",
    "tech.spec3": "Agricultural & Factory Machinery Restoration",
    "tech.spec4": "Heavy Industrial Gas Cutting & Steel Shed Fabrication",
    "tech.consult": "Talk to the Craftsman",

    // Products Showcase
    "prod.manufacturing": "Handcrafted Products",
    "prod.outlast": "BUILT WITH SOLID STEEL.",
    "prod.shop": "Visit the Shop",
    "prod.t1.title": "THE TITAN MOTORCYCLE DIGGI",
    "prod.t1.desc": "Heavy-duty steel motorcycle side box with secure locking and weather-resistant finish. Perfect for cruisers and daily rides.",
    "prod.t2.title": "SOLID IRON-CORE MANJA",
    "prod.t2.desc": "Traditional Indian charpai reimagined with heavy structural iron pipes. Unbreakable, comfortable, and designed to last generations.",
    "prod.badge.acc": "Bestseller Accessory",
    "prod.badge.furn": "Masterpiece Furniture",
    "prod.order": "Order on WhatsApp",

    // Quote
    "quote.title": "MACHINES MAY CHANGE, BUT HONEST WORK AND CRAFTSMANSHIP REMAIN FOREVER.",
    "quote.author": "MASTER CRAFTSMAN • VISHWAKARMA WELDING WORKS",

    // Contact Form
    "contact.title": "Get in Touch",
    "contact.desc": "Need a repair quote or have a custom fabrication requirement? Call us directly or send photos on WhatsApp.",
    "contact.name": "Your Full Name",
    "contact.phone": "Mobile Number",
    "contact.service": "Required Service",
    "contact.message": "Describe your requirement or problem...",
    "contact.submit": "Send via WhatsApp & Email",
    "contact.direct": "Direct Phone Lines",
    "contact.hours": "Working Hours: Monday - Sunday, 8:00 AM - 8:00 PM"
  },
  hi: {
    // Navbar
    "nav.home": "होम",
    "nav.services": "सेवाएं",
    "nav.shop": "दुकान",
    "nav.gallery": "गैलरी",
    "nav.about": "हमारे बारे में",
    "nav.contact": "संपर्क",
    "nav.access": "एडमिन पैनल",
    "nav.tagline": "मजबूती • हुनर • पक्का समाधान",
    "nav.call": "कॉल करें",

    // Footer
    "footer.desc": "2000 से जगाधरी (हरियाणा) में विश्वसनीय वेल्डिंग और फैब्रिकेशन वर्कशॉप। भारी ट्रैक्टर ट्रॉली मरम्मत, खराद मशीन पर चूड़ी डालना (लेथ वर्क), और लोहे के मजबूत स्ट्रक्चर में विशेषज्ञता।",
    "footer.links": "त्वरित लिंक",
    "footer.contact": "वर्कशॉप का पता",
    "footer.rights": "विश्वकर्मा वेल्डिंग वर्क्स। सर्वाधिकार सुरक्षित।",
    "footer.slogan": "मजबूत काम। सही दाम। पक्का समाधान।",

    // Hero
    "hero.est": "स्थापना 2000 | जगाधरी (हरियाणा) में 24+ वर्षों का पक्का भरोसा",
    "hero.title1": "मजबूत काम।",
    "hero.title2": "पक्का समाधान।",
    "hero.desc": "भारी-भरकम ट्रैक्टर ट्रॉली मरम्मत व निर्माण, खराद (लेथ) मशीन पर सटीक चूड़ी डालना, गैस कटिंग और लोहे के शेड। जब कोई दूसरा न कर सके, तो हमारे पास आएं।",
    "hero.btn.whatsapp": "व्हाट्सएप पर फोटो भेजें / रेट पूछें",
    "hero.btn.call": "सीधा फोन करें",
    "hero.btn.services": "हमारी सेवाएं",
    "hero.btn.shop": "उत्पाद देखें",
    "hero.badge": "नंबर 1 वेल्डिंग व लेथ खराद सेंटर • जगाधरी (हरियाणा)",
    "hero.point1": "भारी 10-इंच चैनल व मजबूत स्टील",
    "hero.point2": "इमरजेंसी में उसी दिन रिपेयर",
    "hero.point3": "सटीक खराद चूड़ी की पक्की गारंटी",
    "hero.rating": "4.9/5 रेटिंग (800+ संतुष्ट किसान व ड्राइवर)",
    "hero.card.title": "कारीगरी का जीवंत प्रमाण",
    "hero.card.sub": "भगवानगढ़ वर्कशॉप, जगाधरी",
    "hero.card.trolleys": "5,000+ ट्रॉलियों की सफल मरम्मत",
    "hero.card.lathe": "सटीक खराद चूड़ी व बुश",
    "hero.stat.exp": "वर्षों का अनुभव",
    "hero.stat.repairs": "पूरी की गई मरम्मत",
    "hero.stat.products": "ट्रॉलियां व पार्ट्स",
    "hero.stat.trust": "ग्राहकों का भरोसा",

    // Quick Estimator Widget
    "est.badge": "त्वरित रेट अनुमान",
    "est.title": "आपकी क्या समस्या है?",
    "est.desc": "नीचे अपनी समस्या पर टैप करें और व्हाट्सएप पर तुरंत काम का समय व रेट पूछें।",
    "est.trolley": "ट्रैक्टर ट्रॉली चेसिस / जैक खराब",
    "est.trolley.desc": "टेढ़ा चेसिस, हाइड्रोलिक जैक पिन लीकेज, टूटी कमानी, या जंग लगी चादरें।",
    "est.trolley.time": "अनुमानित समय: 4 - 8 घंटे",
    "est.lathe": "खराद पर चूड़ी डालना (लेथ वर्क)",
    "est.lathe.desc": "अंदरूनी/बाहरी सटीक चूड़ी, हाइड्रोलिक पिस्टन, शाफ्ट टर्निंग और कस्टम बुश।",
    "est.lathe.time": "अनुमानित समय: 1 - 3 घंटे",
    "est.gas": "गैस कटिंग व प्लेट बेंडिंग",
    "est.gas.desc": "मोटी लोहे की प्लेटों, गर्डरों, भारी चैनल और एंगल की सटीक गैस कटिंग।",
    "est.gas.time": "अनुमानित समय: उसी दिन",
    "est.shed": "फैक्ट्री शेड व गेट फैब्रिकेशन",
    "est.shed.desc": "वेयरहाउस रूफिंग, मजबूत शेड, चैनल गेट और भारी औद्योगिक ढांचे।",
    "est.shed.time": "साइट के अनुसार समय",
    "est.btn": "व्हाट्सएप पर रेट पूछें",

    // Testimonials
    "test.badge": "ग्राहकों का विश्वास",
    "test.title": "क्षेत्रीय किसानों और फैक्ट्रियों की राय",
    "test.desc": "जगाधरी, यमुनानगर, और रादौर के किसानों, ट्रांसपोर्टरों और फैक्ट्री प्रबंधकों के सच्चे अनुभव।",

    // Card Showcase
    "showcase.verify": "आधिकारिक संपर्क",
    "showcase.title": "वर्कशॉप विजिटिंग कार्ड",
    "showcase.desc": "हमारा आधिकारिक संपर्क विवरण सहेजें। आधुनिक डिजिटल कार्ड और मूल छपे हुए कार्ड की फोटो देखने के लिए नीचे टैप करें।",
    "showcase.btn.digital": "डिजिटल कार्ड",
    "showcase.btn.scan": "मूल कार्ड फोटो",

    // Visiting Card
    "card.expert.badge": "मुख्य कारीगर",
    "card.expert.sub": "वेल्डिंग व मैकेनिकल",
    "card.expert.title": "विशेषज्ञ",
    "card.quote": "जहाँ हुनर मिले अनुभव से, हम बनाएं समाधान हर समस्या का।",
    "card.portfolio": "हमारी मुख्य सेवाएं",
    "card.welding.title": "भारी वेल्डिंग कार्य",
    "card.welding.desc": "खेती और फैक्ट्रियों की मशीनों के लिए हाई-लोड पक्की वेल्डिंग",
    "card.trolley.title": "ट्रैक्टर ट्रॉली का काम",
    "card.trolley.desc": "हाइड्रोलिक जैक रिपेयर, चेसिस मजबूती और नई ट्रॉली निर्माण",
    "card.lathe.title": "खराद मशीन चूड़ी (लेथ वर्क)",
    "card.lathe.desc": "अंदरूनी व बाहरी चूड़ी (चूड़ियाँ) काटना, कस्टम शाफ्ट, बुश व नट-बोल्ट",
    "card.channels": "सीधा संपर्क विवरण",
    "card.phone.label": "फोन / मोबाइल नंबर",
    "card.email.label": "ईमेल पता",
    "card.address.label": "वर्कशॉप का पता",
    "card.address.value": "भगवानगढ़, गंगा नगर कॉलोनी (जगाधरी-बुड़िया रोड), जगाधरी, हरियाणा 135003",
    "card.footer.left": "उत्तम मटीरियल • अनुभवी कारीगर • उचित दाम • समय पर काम",
    "card.footer.right": "मजबूत काम। सही दाम। पक्का समाधान।",

    // Bento Services
    "bento.capabilities": "कार्यशाला की क्षमताएं",
    "bento.engineered": "भारी लोड के लिए तैयार।",
    "bento.last": "सालों-साल टिकने वाला निर्माण।",
    "bento.all": "सभी सेवाएं देखें",
    "bento.trolley.title": "ट्रैक्टर ट्रॉली विशेषज्ञ",
    "bento.trolley.desc": "पुरानी ट्रॉली की पूरी ओवरहालिंग, हाइड्रोलिक जैक रिपेयर, और भारी कृषि भार के लिए मजबूत चेसिस।",
    "bento.lathe.title": "सटीक खराद (चूड़ी डालना)",
    "bento.lathe.desc": "खराद मशीन पर अंदरूनी व बाहरी चूड़ी (चूड़ियाँ) काटना, शाफ्ट व कस्टम पार्ट्स।",
    "bento.gas.title": "गैस कटिंग व प्लेट वर्क",
    "bento.gas.desc": "मोटी लोहे की प्लेटों की साफ और सटीक कटिंग औद्योगिक जरूरतों के लिए।",
    "bento.shed.title": "लोहे के शेड व स्ट्रक्चर",
    "bento.shed.desc": "फैक्ट्री और खेतों के लिए भारी लोहे के शेड, जो तूफानों में भी अडिग रहते हैं।",

    // Technician
    "tech.mastery": "24+ वर्षों का खरा अनुभव",
    "tech.title1": "जहाँ स्थानीय हुनर और तकनीक",
    "tech.title2": "का पक्का संगम है।",
    "tech.desc": "विश्वकर्मा वेल्डिंग वर्क्स में हमारे मुख्य कारीगर 24 से अधिक वर्षों से जगाधरी में जटिल यांत्रिक समस्याओं को सुलझा रहे हैं। हम सिर्फ पार्ट्स बदलते नहीं, बल्कि लोड और संतुलन समझकर मशीन को जीवन भर की मजबूती देते हैं।",
    "tech.spec1": "ट्रैक्टर-ट्रॉली हाइड्रोलिक जैक और चेसिस संतुलन में महारत",
    "tech.spec2": "सटीक खराद चूड़ी (चूड़ियाँ डालना) और बुशिंग में विशेषज्ञ",
    "tech.spec3": "खेती और फैक्ट्री की पुरानी मशीनों की नई जैसी बहाली",
    "tech.spec4": "भारी औद्योगिक गैस कटिंग और लोहे के शेड फैब्रिकेशन",
    "tech.consult": "कारीगर से सीधे बात करें",

    // Products Showcase
    "prod.manufacturing": "हाथ से निर्मित उत्पाद",
    "prod.outlast": "मजबूत लोहे से निर्मित।",
    "prod.shop": "दुकान देखें",
    "prod.t1.title": "द टाइटन बाइक डिग्गी (साइड बॉक्स)",
    "prod.t1.desc": "भारी स्टील से बनी अटूट बाइक डिग्गी, वाटरप्रूफ लॉकिंग के साथ। बुलेट और अन्य बाइकों के लिए सबसे उपयुक्त।",
    "prod.t2.title": "मजबूत लोहे का देसी मांजा (चारपाई)",
    "prod.t2.desc": "मजबूत पाइप फ्रेम से बनी टिकाऊ देसी चारपाई। आरामदायक, कभी न टूटने वाली और पीढ़ियों तक चलने वाली।",
    "prod.badge.acc": "बेस्टसेलर एक्सेसरी",
    "prod.badge.furn": "उत्कृष्ट फर्नीचर",
    "prod.order": "व्हाट्सएप पर ऑर्डर करें",

    // Quote
    "quote.title": "मशीनें बदलती हैं, लेकिन शुद्ध कारीगरी और ईमानदारी का काम हमेशा टिकता है।",
    "quote.author": "मास्टर कारीगर • विश्वकर्मा वेल्डिंग वर्क्स",

    // Contact Form
    "contact.title": "हमसे संपर्क करें",
    "contact.desc": "मरम्मत का रेट पूछना हो या कोई नया काम करवाना हो? हमें सीधे फोन करें या व्हाट्सएप पर काम की फोटो भेजें।",
    "contact.name": "आपका नाम",
    "contact.phone": "मोबाइल नंबर",
    "contact.service": "काम का प्रकार",
    "contact.message": "काम की जानकारी या समस्या लिखें...",
    "contact.submit": "व्हाट्सएप पर भेजें",
    "contact.direct": "सीधा फोन नंबर",
    "contact.hours": "कार्य समय: सोमवार - रविवार, सुबह 8:00 से शाम 8:00 बजे"
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window === "undefined") return "en";
    try {
      const saved = localStorage.getItem("vw_lang") as Language;
      return saved === "en" || saved === "hi" ? saved : "en";
    } catch {
      return "en";
    }
  });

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
