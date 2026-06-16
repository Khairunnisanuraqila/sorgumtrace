import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  FileText,
  Tag,
  Scale,
  Package,
  MapPin,
  Calendar,
  Barcode,
} from "lucide-react";

import { ViewState } from "../App";

interface ProductDetailProps {
  onNavigate: (view: ViewState) => void;
  productId: number | null;
}

export default function ProductDetail({ onNavigate, productId }: ProductDetailProps) {
  const { id } = useParams<{ id: string }>();
  const activeProductId = id ? parseInt(id, 10) : productId;

  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetail = async () => {
      if (!activeProductId) {
        setLoading(false);
        return;
      }
      try {
        const res = await fetch(`/api/products/${activeProductId}`);
        if (res.ok) {
          const data = await res.json();
          setProduct(data);
        }
      } catch (err) {
        console.error("Error fetching product detail:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [activeProductId]);

  if (loading) {
    return (
      <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 flex flex-col items-center justify-center min-h-[50vh]">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-500 dark:text-slate-400 font-medium">Memuat detail produk...</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-28 pb-20 max-w-7xl mx-auto px-6 flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-slate-500 dark:text-slate-400 font-medium">Produk tidak ditemukan.</p>
        <button
          onClick={() => onNavigate("product_list")}
          className="mt-4 px-6 py-2.5 bg-brand text-white font-semibold rounded-xl hover:bg-brand-dark transition-colors"
        >
          Kembali ke Produk
        </button>
      </div>
    );
  }

  const colors = ["#d4c1a1", "#ccb09c", "#ba9473", "#e0d8cc", "#a68a6f"];
  const colorIndex = product.id % colors.length;
  const imageColor = colors[colorIndex];
  const imageText = product.name ? product.name.split(" ").slice(0, 2).join("\n") : "SORGUM\nTRACE";

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      {/* Back Button & Title */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <button
            onClick={() => onNavigate("product_list")}
            className="flex items-center text-brand font-semibold text-sm hover:text-brand-dark transition-colors mb-4"
          >
            <ArrowLeft size={16} className="mr-2" />
            Kembali ke Produk
          </button>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-2">
            Detail <span className="text-brand">Produk</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
            Informasi lengkap mengenai produk sorgum yang kami tawarkan untuk Anda.
          </p>
        </div>
      </div>

      {/* Main Product Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8 mb-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="lg:w-1/3 flex-shrink-0">
            <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl w-full aspect-square flex items-center justify-center relative overflow-hidden group border border-slate-200 dark:border-slate-700">
              {product.imageUrl ? (
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div
                  className="w-56 h-72 rounded flex items-center justify-center shadow-xl relative z-10 p-4"
                  style={{ backgroundColor: imageColor }}
                >
                  <div className="text-center w-full h-full border-2 border-[#5c4a3d] border-opacity-20 flex flex-col items-center justify-center pt-8">
                    <div className="font-bold text-[#5c4a3d] text-2xl uppercase leading-none tracking-tight">
                      {imageText}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1 flex flex-col">
            <div className="mb-10 text-left">
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
                {product.name}
              </h2>
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <div className="inline-flex items-center px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-brand dark:text-emerald-400 text-xs font-semibold rounded border border-emerald-100 dark:border-emerald-800">
                  {product.category}
                </div>
                {product.status && (
                  <span className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded border ${
                    product.status === 'Terverifikasi' || product.status === 'Aktif'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-800'
                      : product.status === 'Nonaktif'
                      ? 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-800'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700'
                  }`}>
                    {product.status}
                  </span>
                )}
              </div>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl font-medium">
                {product.description || "Tidak ada deskripsi produk."}
              </p>
            </div>

            {/* Properties Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 pt-8 border-t border-slate-100 dark:border-slate-700 w-full mt-auto text-left">
              <div>
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  <Tag size={14} className="mr-1.5" />
                  Kategori
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-sm capitalize">
                  {product.category}
                </div>
              </div>
              <div>
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  <Scale size={14} className="mr-1.5" />
                  Berat Bersih
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">
                  {product.weight}
                </div>
              </div>
              <div>
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  <Package size={14} className="mr-1.5" />
                  Produsen
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">
                  {product.farmer || "Petani Sorgum"}
                </div>
              </div>
              <div>
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  <MapPin size={14} className="mr-1.5" />
                  Asal Produk
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">
                  {product.location || "Nusa Tenggara Timur"}
                </div>
              </div>
              <div>
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  <Calendar size={14} className="mr-1.5" />
                  Tanggal Dibuat
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">
                  {product.createdAt ? new Date(product.createdAt).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "short",
                    year: "numeric"
                  }) : "-"}
                </div>
              </div>
              <div>
                <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 mb-2 font-medium">
                  <Barcode size={14} className="mr-1.5" />
                  Kode Produk
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-sm">
                  {product.batchNumber || product.id}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Description Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
        <div className="flex items-center gap-2 text-slate-800 dark:text-white font-bold mb-6 text-lg">
          <FileText className="text-brand" size={20} />
          Deskripsi Lengkap
        </div>

        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-8 text-left font-medium">
          {product.description || "Tidak ada deskripsi produk."}
        </p>

        <div className="border-t border-slate-100 dark:border-slate-700 pt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-brand flex-shrink-0" size={18} />
            <span className="text-slate-700 dark:text-slate-200 font-semibold text-sm">
              100% alami tanpa bahan tambahan
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-brand flex-shrink-0" size={18} />
            <span className="text-slate-700 dark:text-slate-200 font-semibold text-sm">
              Diproses secara higienis
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-brand flex-shrink-0" size={18} />
            <span className="text-slate-700 dark:text-slate-200 font-semibold text-sm">
              Tinggi serat dan bebas gluten
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-brand flex-shrink-0" size={18} />
            <span className="text-slate-700 dark:text-slate-200 font-semibold text-sm">
              Rasa netral, mudah diolah
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-brand flex-shrink-0" size={18} />
            <span className="text-slate-700 dark:text-slate-200 font-semibold text-sm">
              Cocok untuk makanan sehat
            </span>
          </div>
          <div className="flex items-center gap-3">
            <CheckCircle2 className="text-brand flex-shrink-0" size={18} />
            <span className="text-slate-700 dark:text-slate-200 font-semibold text-sm">
              Mendukung petani lokal
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
