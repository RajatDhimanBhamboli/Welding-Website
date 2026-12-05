"use client";

import { useState, useEffect } from "react";

interface ProductItem {
  _id: string;
  name: string;
  price: number | string;
  description: string;
  image: string;
  category: string;
}

interface InquiryItem {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [activeTab, setActiveTab] = useState<"products" | "inquiries">("products");
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    category: "Armor",
  });
  const [uploading, setUploading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        const prodRes = await fetch("/api/products");
        const prodData = await prodRes.json();
        if (active && prodData.success) {
          setProducts(prodData.data);
        }

        const inqRes = await fetch("/api/inquiry/all");
        const inqData = await inqRes.json();
        if (active && inqData.success) {
          setInquiries(inqData.data);
        }
      } catch {
        // ignore
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, [refreshKey]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      try {
        const formData = new FormData();
        formData.append("file", reader.result as string);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await res.json();
        if (data.success) {
          setNewProduct({ ...newProduct, image: data.url });
        }
      } catch {
        alert("Upload failed!");
      } finally {
        setUploading(false);
      }
    };
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.image) return alert("Please upload an image first!");

    const res = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProduct),
    });
    if (res.ok) {
      setNewProduct({ name: "", price: "", description: "", image: "", category: "Armor" });
      setRefreshKey((prev) => prev + 1);
      alert("Product added to inventory!");
    }
  };

  const deleteProduct = async (id: string) => {
    if (!confirm("Are you sure?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    setRefreshKey((prev) => prev + 1);
  };

  return (
    <div className="bg-[#EAEFF6] dark:bg-[#070C17] min-h-screen">
      <section className="bg-[#0B1324] dark:bg-[#060A13] text-white steel-grid py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-5 sm:gap-6">
          <div>
            <span className="text-[#38BDF8] font-bold tracking-widest uppercase text-xs block">Command Center</span>
            <h1 className="mt-1 font-display text-3xl sm:text-6xl font-bold text-white uppercase">Admin Panel</h1>
          </div>
          <div className="w-full md:w-auto grid grid-cols-2 md:inline-flex gap-1.5 sm:gap-2 bg-[#162238] p-1.5 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab("products")}
              className={`px-4 sm:px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer text-center ${
                activeTab === "products" ? "bg-[#2563EB] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              Inventory
            </button>
            <button
              onClick={() => setActiveTab("inquiries")}
              className={`px-4 sm:px-6 py-2.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all cursor-pointer text-center ${
                activeTab === "inquiries" ? "bg-[#2563EB] text-white" : "text-slate-300 hover:text-white"
              }`}
            >
              Inquiries
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {activeTab === "products" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="lg:col-span-1">
              <div className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-5 sm:p-8 rounded-2xl lg:sticky lg:top-24">
                <h2 className="font-display text-2xl font-bold text-[#0F172A] dark:text-white mb-5 sm:mb-6 uppercase">Add New Product</h2>
                <form onSubmit={handleAddProduct} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Product Name"
                    required
                    className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-white text-base sm:text-sm focus:border-[#2563EB] outline-none"
                    value={newProduct.name}
                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                  />
                  <input
                    type="number"
                    placeholder="Price (₹)"
                    required
                    className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-white text-base sm:text-sm focus:border-[#2563EB] outline-none"
                    value={newProduct.price}
                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                  />
                  <select
                    className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-white text-base sm:text-sm focus:border-[#2563EB] outline-none"
                    value={newProduct.category}
                    onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                  >
                    <option value="Armor">Armor</option>
                    <option value="Structure">Structure</option>
                    <option value="Custom">Custom</option>
                  </select>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#0F172A] dark:text-slate-200">Product Image</label>
                    <div className="relative group cursor-pointer">
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        onChange={handleImageUpload}
                      />
                      <div className="w-full p-5 sm:p-6 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl text-center group-hover:border-[#2563EB]/50 transition-all bg-white dark:bg-[#070C17]">
                        {newProduct.image ? (
                          <img src={newProduct.image} className="w-24 h-24 object-cover mx-auto rounded-lg shadow-sm" alt="Preview" />
                        ) : (
                          <div className="text-slate-600 dark:text-slate-400">
                            <p className="text-sm font-bold">{uploading ? "Uploading..." : "Click to Upload Photo"}</p>
                            <p className="text-[11px] mt-1">PNG, JPG up to 10MB</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <textarea
                    placeholder="Technical Description"
                    required
                    rows={3}
                    className="w-full px-3.5 sm:px-4 py-3 bg-white dark:bg-[#070C17] border border-slate-300 dark:border-slate-700 rounded-xl text-[#0F172A] dark:text-white text-base sm:text-sm focus:border-[#2563EB] outline-none"
                    value={newProduct.description}
                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                  />
                  <button
                    disabled={uploading}
                    className="w-full py-3.5 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold rounded-xl shadow-fire uppercase tracking-wider text-xs disabled:opacity-50 cursor-pointer"
                  >
                    {uploading ? "Waiting for Image..." : "Add Product"}
                  </button>
                </form>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3.5 sm:space-y-4">
              {products.map((product) => (
                <div key={product._id} className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-3.5 sm:p-5 rounded-2xl flex items-center gap-3.5 sm:gap-5">
                  <img src={product.image} className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl border border-slate-300 dark:border-slate-700 shrink-0" alt={product.name} />
                  <div className="flex-grow min-w-0">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#0F172A] dark:text-white uppercase truncate">{product.name}</h3>
                    <p className="text-[#1D4ED8] dark:text-[#38BDF8] font-bold text-sm sm:text-base">₹{product.price}</p>
                    <p className="text-slate-600 dark:text-slate-400 text-[11px] sm:text-xs uppercase font-semibold">{product.category}</p>
                  </div>
                  <button
                    onClick={() => deleteProduct(product._id)}
                    className="p-2.5 sm:p-3 bg-red-50 dark:bg-red-950/60 text-red-600 dark:text-red-400 rounded-xl hover:bg-red-600 hover:text-white transition-all cursor-pointer shrink-0"
                    aria-label="Delete product"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {inquiries.length === 0 ? (
              <p className="text-center text-slate-600 dark:text-slate-400 py-16 sm:py-20 font-bold uppercase tracking-widest text-sm">
                No Inquiries Received
              </p>
            ) : (
              inquiries.map((inquiry) => (
                <div key={inquiry._id} className="bg-[#F9FBFD] dark:bg-[#10192B] border border-slate-300 dark:border-slate-800 shadow-sm p-4 sm:p-8 rounded-2xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">From</p>
                      <p className="text-base sm:text-lg font-bold text-[#0F172A] dark:text-white break-words">
                        {inquiry.name} <span className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm font-normal break-all">({inquiry.email})</span>
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-[#DBEAFE] dark:bg-[#2563EB]/20 text-[#1D4ED8] dark:text-[#38BDF8] rounded-full text-[11px] sm:text-xs font-bold shrink-0">
                      {new Date(inquiry.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#1D4ED8] dark:text-[#38BDF8] uppercase mb-2">{inquiry.subject}</p>
                  <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm leading-relaxed bg-white dark:bg-[#070C17] p-3.5 sm:p-4 rounded-xl border border-slate-300 dark:border-slate-700 break-words">
                    &ldquo;{inquiry.message}&rdquo;
                  </p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
