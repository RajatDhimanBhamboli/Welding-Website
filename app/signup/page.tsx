"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success) {
        router.push("/login");
      } else {
        setError(data.error);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-[80vh] py-10 sm:py-16 flex items-center justify-center px-4">
      <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-5 sm:p-10 rounded-2xl sm:rounded-3xl w-full max-w-md">
        <div className="text-center mb-6 sm:mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#38BDF8]">Workshop Portal</span>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#0F172A] dark:text-white uppercase">
            Create <span className="text-[#2563EB] dark:text-[#38BDF8]">Account</span>
          </h1>
          <p className="text-slate-700 dark:text-slate-400 mt-1 text-xs font-medium">Join Vishwakarma Welding Works</p>
        </div>

        {error && (
          <div className="bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 p-3.5 sm:p-4 rounded-xl mb-5 sm:mb-6 text-xs sm:text-sm font-semibold">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">Full Name</label>
            <input
              type="text"
              required
              className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none text-[#0F172A] dark:text-white font-medium text-base sm:text-sm transition-all"
              placeholder="Rajesh Kumar"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">Email Address</label>
            <input
              type="email"
              required
              className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none text-[#0F172A] dark:text-white font-medium text-base sm:text-sm transition-all"
              placeholder="name@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">Password</label>
            <input
              type="password"
              required
              className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 outline-none text-[#0F172A] dark:text-white font-medium text-base sm:text-sm transition-all"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>
          <button
            disabled={loading}
            className="w-full py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl shadow-fire uppercase tracking-wider text-xs sm:text-sm transition-all disabled:opacity-50 cursor-pointer"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-slate-700 dark:text-slate-400 font-medium text-xs">
          Already have an account?{" "}
          <Link href="/login" className="text-[#2563EB] dark:text-[#38BDF8] font-bold hover:underline">
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
