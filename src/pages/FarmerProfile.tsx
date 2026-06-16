import React from "react";
import {
  ArrowLeft,
  User,
  MapPin,
  Sprout,
  Phone,
  CalendarCheck,
  Award,
  BookOpen,
  Tractor,
  PackageCheck,
  ShieldCheck,
  Calendar,
  Barcode,
  Package,
} from "lucide-react";
import { ViewState } from "../App";

interface FarmerProfileProps {
  onNavigate: (view: ViewState) => void;
}

export default function FarmerProfile({ onNavigate }: FarmerProfileProps) {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <button
        onClick={() => onNavigate("product_journey")}
        className="flex items-center text-brand font-medium hover:text-brand-dark transition-colors mb-6"
      >
        <ArrowLeft size={20} className="mr-2" />
        Kembali ke Riwayat Perjalanan
      </button>

      <div className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
          Profil <span className="text-brand">Petani</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
          Informasi lengkap mengenai petani yang menghasilkan sorgum
          berkualitas.
        </p>
      </div>

      {/* Main Profile Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8 mb-8 flex flex-col xl:flex-row gap-8 lg:gap-12">
        {/* Left: Image & Basic Info */}
        <div className="flex flex-col sm:flex-row xl:flex-col items-center sm:items-start xl:items-center gap-6 xl:w-1/4 flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=400"
            alt="Bapak Yohanes D."
            className="w-48 h-48 rounded-full object-cover shadow-md border-4 border-emerald-50 dark:border-slate-700 mix-blend-multiply dark:mix-blend-normal"
          />
          <div className="space-y-5 text-center sm:text-left xl:text-left xl:w-full">
            <div className="flex items-start gap-3">
              <User
                className="text-brand flex-shrink-0 mt-0.5 hidden sm:block"
                size={20}
              />
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Nama Petani
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-lg">
                  Bapak Yohanes D.
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin
                className="text-brand flex-shrink-0 mt-0.5 hidden sm:block"
                size={20}
              />
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Lokasi
                </div>
                <div className="font-bold text-slate-800 dark:text-white">
                  Kab. Sumba Barat, NTT
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Sprout
                className="text-brand flex-shrink-0 mt-0.5 hidden sm:block"
                size={20}
              />
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Jenis Sorgum
                </div>
                <div className="font-bold text-slate-800 dark:text-white">
                  Sorgum Lokal
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle: About & Stats */}
        <div className="flex-1 border-t xl:border-t-0 xl:border-l border-slate-200 dark:border-slate-700 pt-8 xl:pt-0 xl:pl-8">
          <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-3">
            Tentang Petani
          </h3>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
            Bapak Yohanes D. adalah petani sorgum lokal dari Sumba Barat yang
            telah menekuni budidaya sorgum selama lebih dari 12 tahun. Beliau
            berkomitmen menghasilkan sorgum berkualitas tinggi dengan cara
            bertani yang alami, ramah lingkungan, dan berkelanjutan.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-4 flex items-center gap-4 border border-slate-100 dark:border-slate-700">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-brand flex-shrink-0 border border-emerald-100 dark:border-slate-700">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Luas Lahan
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-lg">
                  1,5 Hektar
                </div>
              </div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-4 flex items-center gap-4 border border-slate-100 dark:border-slate-700">
              <div className="w-12 h-12 bg-emerald-50 dark:bg-slate-800 rounded-full flex items-center justify-center text-brand flex-shrink-0 border border-emerald-100 dark:border-slate-700">
                <User size={24} />
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Pengalaman Bertani
                </div>
                <div className="font-bold text-slate-800 dark:text-white text-lg">
                  12 Tahun
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contact Info */}
        <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 xl:w-72 flex-shrink-0 self-start w-full">
          <h3 className="font-bold text-sm text-slate-800 dark:text-white mb-6">
            Informasi Kontak
          </h3>
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-slate-800 flex items-center justify-center text-brand flex-shrink-0">
                <Phone size={14} />
              </div>
              <span className="text-slate-700 dark:text-slate-300 font-medium text-sm">
                0812-3456-7890
              </span>
            </div>
            <div className="w-full h-px bg-slate-200 dark:bg-slate-700"></div>
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-slate-800 flex items-center justify-center text-brand flex-shrink-0 mt-0.5">
                <MapPin size={14} />
              </div>
              <span className="text-slate-700 dark:text-slate-300 font-medium text-sm leading-relaxed">
                Desa Waikabubak,
                <br />
                Kab. Sumba Barat, NTT
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Riwayat Aktivitas Petani */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-8">
            Riwayat Aktivitas Petani
          </h3>

          <div className="relative pt-4 overflow-x-auto pb-4 custom-scrollbar">
            {/* Timeline Line */}
            <div className="absolute top-[28px] left-[5%] right-[5%] min-w-[500px] h-px border-t-2 border-dashed border-emerald-200 dark:border-slate-600 z-0"></div>

            <div className="flex gap-4 min-w-[600px] justify-between">
              {/* Step 1 */}
              <div className="relative z-10 flex flex-col items-center text-center w-28 shrink-0">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-3 text-brand dark:text-emerald-400 border border-emerald-100 dark:border-slate-600">
                  <Sprout size={24} />
                </div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-white mb-1">
                  Bergabung
                </h4>
                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-2">
                  10 Jan 2023
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Petani bergabung dengan SorgumTrace
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative z-10 flex flex-col items-center text-center w-28 shrink-0">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-3 text-brand dark:text-emerald-400 border border-emerald-100 dark:border-slate-600">
                  <CalendarCheck size={24} />
                </div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-white mb-1">
                  Verifikasi Lahan
                </h4>
                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-2">
                  15 Jan 2023
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Lahan diverifikasi dan dinyatakan layak
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 flex flex-col items-center text-center w-28 shrink-0">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-3 text-brand dark:text-emerald-400 border border-emerald-100 dark:border-slate-600">
                  <BookOpen size={24} />
                </div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-white mb-1">
                  Pelatihan
                </h4>
                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-2">
                  20 Jan 2023
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Mengikuti pelatihan budidaya sorgum
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative z-10 flex flex-col items-center text-center w-28 shrink-0">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-3 text-brand dark:text-emerald-400 border border-emerald-100 dark:border-slate-600">
                  <Tractor size={24} />
                </div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-white mb-1">
                  Panen Pertama
                </h4>
                <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400 mb-2">
                  10 Mei 2023
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Panen pertama dengan kualitas terjamin
                </p>
              </div>

              {/* Step 5 */}
              <div className="relative z-10 flex flex-col items-center text-center w-28 shrink-0">
                <div className="w-14 h-14 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-3 text-brand dark:text-emerald-400 border border-emerald-100 dark:border-slate-600">
                  <PackageCheck size={24} />
                </div>
                <h4 className="font-bold text-xs text-slate-800 dark:text-white mb-1">
                  Produksi Berkelanjutan
                </h4>
                <div className="text-[10px] font-medium text-brand mb-2">
                  Mei 2023 - Sekarang
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Terus menghasilkan sorgum berkualitas
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Produk dari Petani Ini */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-6">
            Produk dari Petani Ini
          </h3>
          <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
            <div className="w-40 h-40 bg-slate-100 dark:bg-slate-900 rounded-2xl flex-shrink-0 flex items-center justify-center relative overflow-hidden group border border-slate-200 dark:border-slate-700">
              <div className="w-24 h-32 bg-[#d4c1a1] rounded flex items-center justify-center shadow-lg relative z-10 p-2">
                <div className="text-center w-full h-full border border-[#5c4a3d] border-opacity-20 flex flex-col items-center justify-center pt-2">
                  <div className="font-bold text-[#5c4a3d] text-xs uppercase leading-none tracking-tight">
                    TEPUNG
                    <br />
                    SORGUM
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 flex items-end opacity-10">
                <Sprout size={150} className="text-[#a48e65] -mb-10 -ml-10" />
              </div>
            </div>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4 className="font-bold text-lg text-slate-800 dark:text-white">
                  Tepung Sorgum Premium
                </h4>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-brand text-[10px] font-semibold border border-emerald-100">
                  Produk Olahan
                </span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4">
                Tepung sorgum berkualitas tinggi yang diproduksi dari biji
                sorgum pilihan petani lokal.
              </p>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-3 gap-x-2">
                <div className="flex items-start gap-1.5">
                  <Package
                    size={14}
                    className="text-slate-400 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Berat Bersih
                    </div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-white">
                      500 gram
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-1.5">
                  <Calendar
                    size={14}
                    className="text-slate-400 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Tanggal Produksi
                    </div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-white">
                      12 Mei 2024
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-1.5 col-span-2 lg:col-span-1">
                  <Barcode
                    size={14}
                    className="text-slate-400 mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400">
                      Kode Produk
                    </div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-white">
                      AGT-TS-120524
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Commitment Alert */}
      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 flex items-start sm:items-center gap-4">
        <div className="w-12 h-12 bg-emerald-50 dark:bg-slate-800 rounded-xl flex items-center justify-center text-brand flex-shrink-0 border border-emerald-100 dark:border-slate-700">
          <ShieldCheck size={24} />
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-sm font-medium leading-relaxed">
          Petani ini berkomitmen untuk menghasilkan sorgum berkualitas tinggi
          dengan cara bertani yang alami, ramah lingkungan, dan berkelanjutan.
        </p>
      </div>
    </div>
  );
}
