import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileActionBar from "@/components/MobileActionBar";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Vishwakarma Welding Works | Master Tractor Trolley Repair & Lathe Engineering",
  description: "Professional industrial welding, precision lathe machine threading (chhudiya dalna), gas cutting and heavy-duty tractor trolley manufacturing in Jagadhri, Haryana.",
  keywords: ["Vishwakarma Welding Works", "Welding Expert Haryana", "Tractor Trolley Repair", "Lathe Machine Threading", "Chhudiya Dalna Jagadhri", "Gas Cutting", "Metal Shed Fabrication Jagadhri", "Industrial Fabrication"],
  authors: [{ name: "Vishwakarma Welding Team" }],
  openGraph: {
    title: "Vishwakarma Welding Works | Strong Work. Honest Solutions.",
    description: "Unbreakable welding & precision lathe work since 2000 in Jagadhri, Haryana.",
    images: ["/visiting-card.jpg"],
  },
  robots: "index, follow",
};

const themeInitScript = `(function(){try{var m=localStorage.getItem('vw_color_mode');var d=m==='dark'||(m!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);document.documentElement.classList.toggle('light',!d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[#EAEFF6] dark:bg-[#070C17] text-[#0F172A] dark:text-slate-100 font-sans selection:bg-[#2563EB] selection:text-white transition-colors duration-200">
        <AuthProvider>
          <LanguageProvider>
            <ThemeProvider>
              <CartProvider>
                <Navbar />
                <main className="flex-grow">
                  {children}
                </main>
                <Footer />
                <div className="hidden md:block">
                  <WhatsAppButton />
                </div>
                <MobileActionBar />
              </CartProvider>
            </ThemeProvider>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
