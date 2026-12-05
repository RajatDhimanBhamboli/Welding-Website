"use client";

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/Icons";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const phone = "919992645473";

  const handleCheckoutWhatsApp = () => {
    const lines = cart.map((item) => `• ${item.name} x${item.quantity} = ₹${item.price * item.quantity}`);
    const text = encodeURIComponent(
      `नमस्ते! मुझे ये उत्पाद ऑर्डर करने हैं:\n${lines.join("\n")}\n\nकुल राशि: ₹${totalPrice}`
    );
    window.open(`https://wa.me/${phone}?text=${text}`, "_blank");
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#EAEFF6] dark:bg-[#070C17] py-20 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#DCE5F2] dark:bg-[#152138] border border-slate-300 dark:border-slate-700 flex items-center justify-center text-[#0F172A] dark:text-white mb-6">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white mb-3 uppercase">
          Your Cart is Empty
        </h1>
        <p className="text-slate-700 dark:text-slate-400 text-sm mb-8 max-w-sm">
          Looks like you haven&apos;t added any workshop tools or fabricated products to your cart yet.
        </p>
        <Link
          href="/shop"
          className="px-7 py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl shadow-fire transition-all uppercase tracking-wider text-xs sm:text-sm"
        >
          Explore Workshop Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-screen">
      <section className="bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#38BDF8] font-bold tracking-widest uppercase text-xs block">
            Workshop Order
          </span>
          <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-white uppercase">
            Shopping Cart ({totalItems})
          </h1>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
          <div className="lg:w-2/3 space-y-3.5 sm:space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 sm:p-6 rounded-2xl flex flex-col min-[420px]:flex-row items-stretch min-[420px]:items-center gap-3.5 sm:gap-6 text-left"
              >
                <div className="flex items-center gap-3.5 flex-grow min-w-0">
                  <img src={item.image} alt={item.name} className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0 border border-slate-300 dark:border-slate-700" />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg sm:text-2xl font-bold text-[#0F172A] dark:text-white uppercase leading-snug">{item.name}</h3>
                    <p className="text-[#1D4ED8] dark:text-[#38BDF8] font-bold text-base sm:text-lg mt-0.5">₹{item.price}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between min-[420px]:justify-end gap-3 pt-2 min-[420px]:pt-0 border-t min-[420px]:border-t-0 border-slate-300/80 dark:border-slate-700/80 shrink-0">
                  <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-xl overflow-hidden bg-[#DCE5F2] dark:bg-[#152138]">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3.5 py-2 hover:bg-slate-300 dark:hover:bg-slate-700 text-[#0F172A] dark:text-white font-bold cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3.5 py-2 font-bold text-sm text-[#0F172A] dark:text-white">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3.5 py-2 hover:bg-slate-300 dark:hover:bg-slate-700 text-[#0F172A] dark:text-white font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 p-2.5 rounded-xl transition-all cursor-pointer"
                    aria-label="Remove item"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:w-1/3">
            <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-5 sm:p-8 rounded-2xl lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white mb-6 uppercase">Order Summary</h2>
              <div className="space-y-3 mb-8 text-sm">
                <div className="flex justify-between text-slate-700 dark:text-slate-400">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#0F172A] dark:text-white">₹{totalPrice}</span>
                </div>
                <div className="flex justify-between text-slate-700 dark:text-slate-400">
                  <span>Pickup / Delivery</span>
                  <span className="text-[#059669] dark:text-emerald-400 font-bold">Workshop Direct</span>
                </div>
                <div className="pt-4 border-t border-slate-300 dark:border-slate-700 flex justify-between items-baseline">
                  <span className="font-bold text-[#0F172A] dark:text-white text-base">Total</span>
                  <span className="font-display text-3xl font-bold text-[#1D4ED8] dark:text-[#38BDF8]">₹{totalPrice}</span>
                </div>
              </div>
              <button
                onClick={handleCheckoutWhatsApp}
                className="w-full py-4 bg-[#059669] hover:bg-[#047857] text-white font-bold rounded-xl shadow-lg shadow-[#059669]/20 transition-all uppercase tracking-wider text-xs sm:text-sm cursor-pointer flex items-center justify-center gap-2"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Order via WhatsApp</span>
              </button>
              <p className="mt-4 text-center text-xs text-slate-600 dark:text-slate-400">
                Vishwakarma Welding Works • Jagadhri
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
