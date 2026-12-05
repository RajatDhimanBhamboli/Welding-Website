"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { WhatsAppIcon } from "@/components/Icons";

interface Product {
  _id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addToCart } = useCart();
  const { language } = useLanguage();
  const phone = "919992645473";

  const handleAdd = (product: Product) => {
    addToCart({ id: product._id, name: product.name, price: product.price, image: product.image });
    setAddedId(product._id);
    setTimeout(() => {
      setAddedId((prev) => (prev === product._id ? null : prev));
    }, 1500);
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success && data.data && data.data.length > 0) {
          setProducts(data.data);
        } else {
          setProducts([
            {
              _id: "p1",
              name: "Titan Heavy Bike Box (Diggi)",
              price: 2499,
              description: "High-grade 1.6mm heavy steel side box with dual locking mechanism and waterproof rubber beading. Built for daily rough use.",
              image: "https://images.unsplash.com/photo-1558981403-c5f91cbba527?q=80&w=2070&auto=format&fit=crop",
              category: "Motorcycle Accessories",
            },
            {
              _id: "p2",
              name: "Iron-Core Heavy Desi Bed (Manja)",
              price: 4999,
              description: "All-steel welded square pipe bed frame with anti-rust coating. Lifetime durability, solid non-collapsible construction.",
              image: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=2070&auto=format&fit=crop",
              category: "Fabricated Furniture",
            },
            {
              _id: "p3",
              name: "Heavy-Duty Agricultural Trolley Hub & Axle Set",
              price: 6500,
              description: "Precision-lathed agricultural tractor trolley hub and high-tensile axle set with pre-greased bearings.",
              image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=2070&auto=format&fit=crop",
              category: "Tractor Parts",
            },
          ]);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-screen">
      <section className="bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid py-10 sm:py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-4">
          <div>
            <span className="text-[#38BDF8] font-bold tracking-widest uppercase text-xs block">
              {language === "hi" ? "कार्यशाला के उत्पाद" : "Workshop Products & Parts"}
            </span>
            <h1 className="mt-1.5 sm:mt-2 font-display text-3xl min-[380px]:text-4xl sm:text-6xl font-bold text-white uppercase tracking-tight">
              {language === "hi" ? "मजबूत लोहे का निर्माण" : "Built With Solid Steel"}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 font-medium">
            {language === "hi" ? "होम डिलीवरी व दुकान से पिकअप उपलब्ध" : "Direct delivery & workshop pickup available"}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 animate-pulse">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 h-[340px] sm:h-[380px] rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm hover:shadow-lg sm:hover:-translate-y-0.5 hover:border-[#2563EB]/45 transition-all rounded-2xl overflow-hidden flex flex-col">
                <div className="relative h-48 sm:h-56 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 bg-[#0B1324]/90 rounded-full text-white text-[10px] font-bold uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>

                <div className="p-4 sm:p-6 flex flex-col flex-grow">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white uppercase mb-1.5 sm:mb-2">
                    {product.name}
                  </h2>
                  <p className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm mb-5 sm:mb-6 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-slate-300 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-2.5">
                    <div>
                      <span className="text-[10px] text-slate-600 dark:text-slate-400 font-bold uppercase block tracking-wider">
                        Price
                      </span>
                      <span className="font-display text-2xl font-bold text-[#1D4ED8] dark:text-[#38BDF8]">₹{product.price}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`https://wa.me/${phone}?text=${encodeURIComponent(`नमस्ते! मुझे "${product.name}" (₹${product.price}) के बारे में जानकारी चाहिए और ऑर्डर करना है।`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-[#059669] hover:bg-[#047857] text-white rounded-xl text-xs font-bold transition-all shadow-sm"
                        title="Order on WhatsApp"
                      >
                        <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                        <span>WhatsApp</span>
                      </a>

                      <button
                        onClick={() => handleAdd(product)}
                        className={`min-w-[42px] h-[38px] px-2.5 flex items-center justify-center rounded-xl border transition-all cursor-pointer font-bold text-xs ${
                          addedId === product._id
                            ? "bg-[#2563EB] text-white border-[#2563EB]"
                            : "bg-[#DCE5F2] dark:bg-[#152138] hover:bg-[#2563EB] hover:text-white text-[#0F172A] dark:text-white border-slate-300 dark:border-slate-700"
                        }`}
                        title="Add to Cart"
                      >
                        {addedId === product._id ? (
                          <span>✓</span>
                        ) : (
                          <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
