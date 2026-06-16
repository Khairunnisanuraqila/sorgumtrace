import React from "react";
import {
  Sprout,
  QrCode,
  Search,
  ShieldCheck,
  Users,
  BarChart3,
  Wheat,
  ClipboardList,
  Factory,
  Smartphone,
  MapPin,
  Calendar,
  User,
  ArrowRight,
} from "lucide-react";

import { ViewState } from "../App";

interface HomeProps {
  onNavigate: (view: ViewState) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <>
      {/* Hero Section */}
      <div className="relative pt-28 pb-40 lg:pt-36 lg:pb-52 bg-slate-900 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=2000"
            alt="Farmer in field"
            className="w-full h-full object-cover object-center opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center">
          <div className="w-full lg:w-3/5 text-white pr-0 lg:pr-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 dark:bg-slate-800/10 backdrop-blur-md border border-white/20 text-sm font-medium mb-6">
              <Sprout size={16} className="text-brand" />
              <span className="text-slate-200">Sistem SCM Sorgum</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] mb-6 tracking-tight">
              Lacak <span className="text-brand">Sorgum</span> dari
              <br />
              Petani ke Meja Anda
            </h1>

            <p className="text-lg lg:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              Sistem transparansi berbasis Blockchain dan QR Code untuk
              memastikan asal-usul, keadilan harga, dan kualitas produk sorgum
              terbaik.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate("scan_product")}
                className="bg-brand hover:bg-brand-dark text-white px-8 py-3.5 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-brand/30"
              >
                <QrCode size={20} />
                Scan Produk
              </button>
              <button
                onClick={() => onNavigate("product_journey")}
                className="bg-white/10 dark:bg-slate-800/10 hover:bg-white/20 dark:hover:bg-slate-800/20 backdrop-blur-md text-white border border-white/30 px-8 py-3.5 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2"
              >
                <Search size={20} />
                Lihat Perjalanan
              </button>
            </div>
          </div>

          <div className="hidden lg:block w-2/5 -mt-10 perspective-1000">
            {/* Mockup Phone */}
            <div className="w-[300px] h-[600px] bg-white dark:bg-slate-800 rounded-[3rem] p-2 shadow-2xl ml-auto border-[8px] border-slate-800 rotate-y-[-10deg] rotate-x-[5deg] transform hover:rotate-0 transition-transform duration-500">
              <div className="w-full h-full bg-slate-50 dark:bg-slate-900 rounded-[2.5rem] overflow-hidden flex flex-col relative">
                {/* Phone Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20"></div>

                {/* Header */}
                <div className="bg-brand text-white pt-10 pb-4 px-4 flex items-center shadow-md">
                  <Sprout size={20} className="mr-2" />
                  <span className="font-bold">SorgumTrace</span>
                </div>

                {/* Content */}
                <div className="p-4 flex-1">
                  <h3 className="font-bold text-sm mb-3">Produk Terlacak</h3>
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center">
                    <QrCode
                      size={120}
                      className="text-slate-800 dark:text-white mb-2"
                    />
                    <div className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center mb-4">
                      <ShieldCheck size={12} className="mr-1" /> Terverifikasi
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 text-center">
                      <p>Asal: Petani Lokal</p>
                      <p>Sorgum Berkualitas</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Banner */}
      <div className="max-w-7xl mx-auto px-6 relative z-20 -mt-16 mb-24">
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 p-8 flex flex-col md:flex-row gap-8 lg:gap-12 justify-between">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0 border border-emerald-100">
              <ShieldCheck className="text-brand" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-1">
                Transparansi Penuh
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Setiap proses tercatat dan dapat ditelusuri dengan aman.
              </p>
            </div>
          </div>

          <div className="hidden md:block w-px bg-slate-100"></div>

          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0 border border-emerald-100">
              <Users className="text-brand" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-1">
                Dukung Petani Lokal
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Memberdayakan petani dan mendorong ekonomi lokal.
              </p>
            </div>
          </div>

          <div className="hidden md:block w-px bg-slate-100"></div>

          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0 border border-emerald-100">
              <BarChart3 className="text-brand" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-1">
                Data Real-time
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Informasi akurat dan terbaru di setiap tahap rantai pasok.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12 xl:gap-8">
          {/* How It Works */}
          <div className="xl:col-span-2">
            <div className="mb-8">
              <div className="text-brand font-bold tracking-wider text-sm mb-2">
                CARA KERJA
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
                Bagaimana <span className="text-brand">SorgumTrace</span>{" "}
                Bekerja?
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mt-12 gap-4 relative">
              {/* Connector Line (hidden on smaller screens) */}
              <div className="hidden sm:block absolute top-[28px] left-[10%] right-[10%] h-[2px] bg-brand/20 z-0 border-t border-dashed border-brand/40"></div>

              {/* Step 1 */}
              <div className="relative z-10 flex flex-col items-center flex-1 w-full text-center group">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-brand shadow-sm border border-emerald-100 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <Wheat size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  1. Panen Sorgum
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 px-2">
                  Petani memanen sorgum dengan kualitas terbaik.
                </p>
              </div>

              <ArrowRight
                className="hidden sm:block text-brand/30 -mt-10"
                size={20}
              />

              {/* Step 2 */}
              <div className="relative z-10 flex flex-col items-center flex-1 w-full text-center group">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-brand shadow-sm border border-emerald-100 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <ClipboardList size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  2. Input Data
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 px-2">
                  Data panen dicatat ke sistem dan diberi barcode.
                </p>
              </div>

              <ArrowRight
                className="hidden sm:block text-brand/30 -mt-10"
                size={20}
              />

              {/* Step 3 */}
              <div className="relative z-10 flex flex-col items-center flex-1 w-full text-center group">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-brand shadow-sm border border-emerald-100 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <Factory size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  3. Proses Produksi
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 px-2">
                  Sorgum diolah menjadi berbagai produk.
                </p>
              </div>

              <ArrowRight
                className="hidden sm:block text-brand/30 -mt-10"
                size={20}
              />

              {/* Step 4 */}
              <div className="relative z-10 flex flex-col items-center flex-1 w-full text-center group">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-brand shadow-sm border border-emerald-100 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <QrCode size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  4. Generate QR
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 px-2">
                  QR Code dibuat untuk setiap produk.
                </p>
              </div>

              <ArrowRight
                className="hidden sm:block text-brand/30 -mt-10"
                size={20}
              />

              {/* Step 5 */}
              <div className="relative z-10 flex flex-col items-center flex-1 w-full text-center group">
                <div className="w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center mb-4 text-brand shadow-sm border border-emerald-100 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                  <Smartphone size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  5. Scan Konsumen
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 px-2">
                  Kosumen bisa scan dan melihat riwayat.
                </p>
              </div>
            </div>
          </div>

          {/* Latest Product */}
          <div className="xl:col-span-1">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
              <div className="flex justify-between items-end mb-6">
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                  Produk Terbaru
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row xl:flex-col gap-6">
                {/* Product Image mockup */}
                <div className="bg-slate-100 rounded-xl p-8 flex items-center justify-center sm:w-1/3 xl:w-full min-h-[200px] relative overflow-hidden group">
                  <div className="w-32 h-40 bg-[#d4c1a1] rounded-sm flex items-center justify-center shadow-lg relative z-10 transform group-hover:scale-105 transition-transform duration-300">
                    <div className="text-center">
                      <div className="font-bold text-[#5c4a3d] text-sm uppercase leading-tight">
                        Tepung
                        <br />
                        Sorgum
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-end opacity-20">
                    <Sprout
                      size={150}
                      className="text-[#a48e65] -mb-10 -ml-10"
                    />
                  </div>
                </div>

                {/* Product Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white mb-2">
                      Tepung Sorgum Premium
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
                      Diproduksi dari sorgum berkualitas tinggi pilihan petani
                      lokal.
                    </p>

                    <div className="space-y-2 mb-6">
                      <div className="flex items-center text-xs text-slate-600 dark:text-slate-300">
                        <MapPin size={14} className="mr-2 text-slate-400" />
                        Kab. Sumba Barat, NTT
                      </div>
                      <div className="flex items-center text-xs text-slate-600 dark:text-slate-300">
                        <Calendar size={14} className="mr-2 text-slate-400" />
                        12 Mei 2024
                      </div>
                      <div className="flex items-center text-xs text-slate-600 dark:text-slate-300">
                        <User size={14} className="mr-2 text-slate-400" />
                        Petani: Bapak Yohanes D.
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 mt-auto w-full">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Barcode ID
                      </span>
                      <div className="w-10 h-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-1.5 shadow-sm">
                        <QrCode className="w-full h-full text-slate-800 dark:text-white" />
                      </div>
                    </div>
                    <div className="flex w-full">
                      <button
                        onClick={() => onNavigate("product_detail")}
                        className="w-full bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-brand border border-emerald-200 dark:border-slate-600 px-3 py-2 rounded-xl font-semibold text-xs text-center transition-colors shadow-sm"
                      >
                        Lihat Detail
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
