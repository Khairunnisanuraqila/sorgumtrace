import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  CheckCircle2,
  User,
  MapPin,
  Calendar,
  Scale,
  ArrowRight,
  ShieldCheck,
  Leaf,
  Truck,
  Users,
} from "lucide-react";

import { ViewState } from "../App";

interface ProductListProps {
  onNavigate: (view: ViewState) => void;
  onSelectProduct?: (id: number) => void;
}

const categories = [
  "Semua Produk",
  "Tepung",
  "Biji",
  "Snack",
  "Sereal",
  "Minuman",
  "Beras",
  "Bumbu",
];

export default function ProductList({ onNavigate, onSelectProduct }: ProductListProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua Produk");
  const [selectedStatus, setSelectedStatus] = useState("Terverifikasi");
  const [productsList, setProductsList] = useState<any[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const catParam = selectedCategory === "Semua Produk" ? "Semua" : selectedCategory;
        const statusParam = selectedStatus === "Semua Status" ? "Semua" : selectedStatus;
        const res = await fetch(`/api/products?search=${encodeURIComponent(search)}&category=${encodeURIComponent(catParam)}&status=${encodeURIComponent(statusParam)}`);
        if (res.ok) {
          const data = await res.json();
          setProductsList(data);
        }
      } catch (err) {
        console.error("Error fetching user products:", err);
      }
    };
    fetchProducts();
  }, [search, selectedCategory, selectedStatus]);

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      {/* Header & Search */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-2">
            Produk <span className="text-brand">Sorgum</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-md">
            Temukan berbagai produk olahan sorgum berkualitas tinggi dari petani
            lokal yang terverifikasi.
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-80">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />
            <input
              type="text"
              placeholder="Cari produk sorgum..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand text-sm shadow-sm bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100"
            />
          </div>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium hover:bg-slate-50 dark:bg-slate-900 transition-colors shadow-sm bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brand appearance-none bg-no-repeat pr-10"
            style={{ 
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, 
              backgroundSize: '16px', 
              backgroundPosition: 'right 14px center' 
            }}
          >
            <option value="Semua Status">Semua Status</option>
            <option value="Terverifikasi">Terverifikasi</option>
            <option value="Aktif">Aktif</option>
            <option value="Nonaktif">Nonaktif</option>
            <option value="Menunggu">Menunggu</option>
          </select>
        </div>
      </div>

      {/* Categories */}
      <div className="flex overflow-x-auto pb-4 mb-2 gap-3 no-scrollbar">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-semibold transition-colors border shadow-sm ${
              selectedCategory === category
                ? "bg-brand text-white border-brand"
                : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-brand hover:text-brand"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
        {productsList.length === 0 ? (
          <div className="col-span-full text-center py-12 text-slate-500 dark:text-slate-400 font-medium bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
            Tidak ada produk yang cocok dengan pencarian Anda.
          </div>
        ) : (
          productsList.map((product) => {
            const colors = ["#d4c1a1", "#ccb09c", "#ba9473", "#e0d8cc", "#a68a6f"];
            const colorIndex = product.id % colors.length;
            const imageColor = colors[colorIndex];
            const imageText = product.name ? product.name.split(" ").slice(0, 2).join("\n") : "SORGUM\nTRACE";

            return (
              <div
                key={product.id}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col group hover:shadow-md transition-shadow"
              >
                {/* Image Placeholder */}
                <div className="relative h-48 bg-slate-100 dark:bg-slate-900 p-4 flex flex-col items-center justify-end overflow-hidden">
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-emerald-50/90 dark:bg-emerald-950/90 backdrop-blur text-brand dark:text-emerald-400 text-[10px] font-semibold border border-emerald-100/50 dark:border-emerald-800/50 z-10">
                    <CheckCircle2 size={12} />
                    {product.status || "Terverifikasi"}
                  </div>
                  {product.imageUrl ? (
                    <img 
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="w-full h-full object-cover absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div
                      className="w-24 h-32 rounded shadow-lg flex items-center justify-center relative translate-y-2 group-hover:-translate-y-1 transition-transform duration-300 z-10"
                      style={{ backgroundColor: imageColor }}
                    >
                      <div className="text-center px-2">
                        <div className="font-bold text-[#5c4a3d] text-[10px] uppercase leading-tight whitespace-pre-line opacity-80">
                          {imageText}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Details */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="font-bold text-slate-800 dark:text-white text-base mb-1.5 leading-tight truncate">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 leading-relaxed flex-1 line-clamp-2">
                    {product.description || "Tidak ada deskripsi produk."}
                  </p>

                  <div className="space-y-2.5 mb-5 text-left">
                    <div className="flex items-start gap-2">
                      <User size={14} className="text-brand shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[10px] text-slate-400 leading-none mb-0.5">Petani</div>
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-tight">
                          {product.farmer || "Petani Sorgum"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin size={14} className="text-brand shrink-0 mt-0.5" />
                      <div>
                        <div className="text-[10px] text-slate-400 leading-none mb-0.5">Lokasi</div>
                        <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-tight">
                          {product.location || "Nusa Tenggara Timur"}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-slate-400 shrink-0" />
                      <div className="text-xs text-slate-600 dark:text-slate-300 flex gap-1">
                        <span className="text-slate-400">Terdaftar</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {product.createdAt ? new Date(product.createdAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                          }) : "-"}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Scale size={14} className="text-slate-400 shrink-0" />
                      <div className="text-xs text-slate-600 dark:text-slate-300 flex gap-1">
                        <span className="text-slate-400">Berat</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {product.weight}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (onSelectProduct) {
                        onSelectProduct(product.id);
                      }
                      onNavigate("product_detail");
                    }}
                    className="w-full mt-auto py-2.5 rounded-xl border border-emerald-200 dark:border-slate-700 text-brand dark:text-emerald-400 font-semibold text-sm hover:bg-emerald-50 dark:hover:bg-slate-700/50 transition-colors flex items-center justify-center gap-2 group-hover:border-brand dark:group-hover:border-emerald-500"
                  >
                    Lihat Detail
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>


      {/* Feature Footers */}
      <div className="bg-emerald-50/50 dark:bg-slate-800/80 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center justify-between border border-emerald-100 dark:border-slate-700">
        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">
              100% Terverifikasi
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Semua produk diverifikasi untuk menjamin keaslian dan kualitas.
            </p>
          </div>
        </div>

        <div className="hidden md:block w-px h-12 bg-emerald-200"></div>

        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100">
            <Leaf size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">
              Dukung Petani Lokal
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Setiap pembelian membantu kesejahteraan petani sorgum lokal.
            </p>
          </div>
        </div>

        <div className="hidden md:block w-px h-12 bg-emerald-200"></div>

        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100">
            <Truck size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">
              Distribusi Aman
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Produk dikirim dengan standar kebersihan dan keamanan terjamin.
            </p>
          </div>
        </div>

        <div className="hidden lg:block w-px h-12 bg-emerald-200"></div>

        <div className="flex items-center gap-4 flex-1">
          <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100">
            <Users size={24} />
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">
              Transparansi Penuh
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Lacak setiap proses dari panen hingga sampai ke konsumen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
