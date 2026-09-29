import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { LanguageProvider } from "@/context/LanguageContext";
import { ThemeProvider } from "@/context/ThemeContext";
import WhatsAppButton from "@/components/WhatsAppButton";
import WeldingCursor from "@/components/WeldingCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Vishwakarma Welding Works | Master Tractor Trolley Repair & Lathe Engineering",
  description: "Professional industrial welding, precision lathe machine threading (chhudiya dalna), and heavy-duty tractor trolley manufacturing. Jagadhri, Haryana.",
  keywords: ["Vishwakarma Welding Works", "Welding Expert Haryana", "Tractor Trolley Repair", "Lathe Machine Threading", "Chhudiya Dalna Jagadhri", "Gas Cutting", "Metal Shed Fabrication Jagadhri", "Industrial Fabrication"],
  authors: [{ name: "Vishwakarma Welding Team" }],
  openGraph: {
    title: "Vishwakarma Welding Works | Strong Work. Smart Solutions.",
    description: "If others can't fix it, we will. Expert repairs and custom metal products in Jagadhri, Haryana.",
    images: ["/og-image.jpg"],
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white dark:bg-brand-dark font-sans">
        <AuthProvider>
          <LanguageProvider>
            <ThemeProvider>
              <CartProvider>
                <Navbar />
                <main className="flex-grow">
                  {children}
                </main>
                <Footer />
                <WhatsAppButton />
                <WeldingCursor />
              </CartProvider>
            </ThemeProvider>
          </LanguageProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
