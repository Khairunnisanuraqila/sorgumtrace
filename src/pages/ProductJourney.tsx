import React from "react";
import {
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Leaf,
  Truck,
  Users,
  ArrowLeft,
  User,
  Sprout,
  ClipboardList,
  Factory,
  Info,
} from "lucide-react";
import { ViewState } from "../App";

interface ProductJourneyProps {
  onNavigate: (view: ViewState) => void;
  onBack?: () => void;
}

export default function ProductJourney({
  onNavigate,
  onBack,
}: ProductJourneyProps) {
  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <button
        onClick={() => (onBack ? onBack() : onNavigate("product_list"))}
        className="flex items-center text-brand font-medium hover:text-brand-dark transition-colors mb-6"
      >
        <ArrowLeft size={20} className="mr-2" />
        {onBack ? "Kembali ke Scan" : "Kembali"}
      </button>

      <div className="mb-8">
        <h1 className="text-3xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
          Detail <span className="text-brand">Produk</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
          Informasi lengkap dan transparan dari produk sorgum mulai dari petani
          hingga sampai ke konsumen.
        </p>
      </div>

      {/* Main Product Info & QR */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8 mb-8 flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Product Image */}
        <div className="lg:w-1/3 flex-shrink-0">
          <div className="bg-slate-100 dark:bg-slate-900 rounded-2xl w-full aspect-square flex items-center justify-center relative overflow-hidden group">
            <div className="w-56 h-72 bg-[#d4c1a1] rounded flex items-center justify-center shadow-xl relative z-10 p-4">
              <div className="text-center w-full h-full border-2 border-[#5c4a3d] border-opacity-20 flex flex-col items-center justify-center pt-8">
                <div className="font-bold text-[#5c4a3d] text-2xl uppercase leading-none tracking-tight">
                  TEPUNG
                  <br />
                  SORGUM
                </div>
              </div>
            </div>
            <div className="absolute inset-0 flex items-end opacity-10">
              <Sprout size={250} className="text-[#a48e65] -mb-16 -ml-16" />
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col justify-center">
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-brand text-xs font-semibold mb-4 border border-emerald-100">
              <CheckCircle2 size={14} />
              Terverifikasi
            </div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-3">
              Tepung Sorgum Premium
            </h2>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm md:text-base">
              Tepung sorgum berkualitas tinggi yang diproduksi dari biji sorgum
              pilihan petani lokal. Diproses secara higienis tanpa bahan
              tambahan, aman dan sehat untuk keluarga.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-y border-slate-100 dark:border-slate-700 mt-auto">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Kategori
              </div>
              <div className="font-semibold text-slate-800 dark:text-white">
                Produk Olahan
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Berat Bersih
              </div>
              <div className="font-semibold text-slate-800 dark:text-white">
                500 gram
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Tanggal Produksi
              </div>
              <div className="font-semibold text-slate-800 dark:text-white">
                12 Mei 2024
              </div>
            </div>
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                Kode Produk
              </div>
              <div className="font-semibold text-slate-800 dark:text-white">
                AGT-TS-120524
              </div>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="lg:w-64 flex flex-col items-center justify-center border border-slate-200 dark:border-slate-700 rounded-2xl p-6 bg-slate-50 dark:bg-slate-900 mx-auto">
          <div className="w-40 h-40 bg-white dark:bg-slate-800 rounded-xl p-2 shadow-sm border border-slate-200 dark:border-slate-700 mb-4 flex items-center justify-center relative">
            <QrCode className="w-full h-full text-slate-800 dark:text-white" />
            <div className="absolute inset-0 m-auto w-10 h-10 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-700">
              <Leaf size={20} className="text-brand" />
            </div>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 text-center mb-1">
            ID Traceability
          </div>
          <div className="font-bold text-brand text-sm mb-3">
            AGT-2024-05-12-0001
          </div>
          <div className="flex items-start text-[10px] text-slate-400 text-center">
            <Info size={12} className="mr-1 mt-0.5 flex-shrink-0" />
            Scan QR code untuk memverifikasi keaslian produk ini
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Informasi Petani } */}
        <div className="col-span-1 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <div className="flex items-center gap-2 text-slate-800 dark:text-white font-bold mb-6">
            <User className="text-brand" size={20} />
            Informasi Petani
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-6 items-center lg:items-start text-center sm:text-left lg:text-center xl:text-left">
            <img
              src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=300"
              alt="Petani"
              className="w-28 h-28 rounded-full object-cover shadow-sm border-4 border-emerald-50 dark:border-slate-700 mix-blend-multiply dark:mix-blend-normal"
            />
            <div className="space-y-4 flex-1">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Nama Petani
                </div>
                <div className="font-bold text-slate-800 dark:text-white">
                  Bapak Yohanes D.
                </div>
              </div>
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                  Lokasi Lahan
                </div>
                <div className="font-semibold text-slate-800 dark:text-white text-sm">
                  Kab. Sumba Barat, NTT
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-left mx-auto max-w-xs sm:mx-0">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                    Tanggal Panen
                  </div>
                  <div className="font-semibold text-slate-800 dark:text-white text-sm">
                    10 Mei 2024
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                    Jenis Sorgum
                  </div>
                  <div className="font-semibold text-slate-800 dark:text-white text-sm">
                    Sorgum Lokal
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => onNavigate("farmer_profile")}
            className="w-full mt-6 py-2.5 rounded-xl border border-brand text-brand font-semibold text-sm hover:bg-emerald-50 dark:hover:bg-slate-700 transition-colors flex items-center justify-center gap-2"
          >
            <User size={16} />
            Lihat Profil Petani
          </button>
        </div>

        {/* Perjalanan Produk */}
        <div className="col-span-1 lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8">
          <div className="mb-8">
            <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-1">
              Perjalanan Produk
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Setiap proses tercatat dan dapat ditelusuri dengan aman melalui
              sistem kami.
            </p>
          </div>

          <div className="relative pt-4 overflow-x-auto pb-4 custom-scrollbar">
            {/* Timeline Line (Mobile hidden, horizontal scroll handles it) */}
            <div className="absolute top-[32px] left-[5%] right-[5%] min-w-[600px] h-px border-t-2 border-dashed border-emerald-200 dark:border-slate-600 z-0"></div>

            <div className="flex md:grid md:grid-cols-5 gap-6 md:gap-2 min-w-[700px] md:min-w-0">
              {/* Step 1 */}
              <div className="relative z-10 flex flex-col items-center text-center w-36 md:w-auto shrink-0">
                <div className="absolute -top-3 right-4 md:right-1/2 md:translate-x-6 w-5 h-5 bg-brand text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-sm z-20">
                  1
                </div>
                <div className="w-16 h-16 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-brand dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-slate-600">
                  <Sprout size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  Panen Sorgum
                </h4>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  10 Mei 2024
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 px-2 leading-relaxed">
                  Sorgum dipanen oleh petani lokal dengan kualitas terbaik.
                </p>
              </div>

              {/* Step 2 */}
              <div className="relative z-10 flex flex-col items-center text-center w-36 md:w-auto shrink-0">
                <div className="absolute -top-3 right-4 md:right-1/2 md:translate-x-6 w-5 h-5 bg-brand text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-sm z-20">
                  2
                </div>
                <div className="w-16 h-16 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-brand dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-slate-600">
                  <ClipboardList size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  Input Data
                </h4>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  10 Mei 2024
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 px-2 leading-relaxed">
                  Data panen dicatat ke sistem dan diberi barcode unik.
                </p>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 flex flex-col items-center text-center w-36 md:w-auto shrink-0">
                <div className="absolute -top-3 right-4 md:right-1/2 md:translate-x-6 w-5 h-5 bg-brand text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-sm z-20">
                  3
                </div>
                <div className="w-16 h-16 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-brand dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-slate-600">
                  <Factory size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  Proses Produksi
                </h4>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  11 Mei 2024
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 px-2 leading-relaxed">
                  Sorgum diolah menjadi tepung di fasilitas bersertifikasi.
                </p>
              </div>

              {/* Step 4 */}
              <div className="relative z-10 flex flex-col items-center text-center w-36 md:w-auto shrink-0">
                <div className="absolute -top-3 right-4 md:right-1/2 md:translate-x-6 w-5 h-5 bg-brand text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-sm z-20">
                  4
                </div>
                <div className="w-16 h-16 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-brand dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-slate-600">
                  <QrCode size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  Generate QR Code
                </h4>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  12 Mei 2024
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 px-2 leading-relaxed">
                  QR Code dibuat untuk menjamin transparansi dan keaslian
                  produk.
                </p>
              </div>

              {/* Step 5 */}
              <div className="relative z-10 flex flex-col items-center text-center w-36 md:w-auto shrink-0">
                <div className="absolute -top-3 right-4 md:right-1/2 md:translate-x-6 w-5 h-5 bg-brand text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-sm z-20">
                  5
                </div>
                <div className="w-16 h-16 bg-emerald-50 dark:bg-slate-700 rounded-full flex items-center justify-center mb-4 text-brand dark:text-emerald-400 shadow-sm border border-emerald-100 dark:border-slate-600">
                  <Truck size={28} />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                  Sampai ke Konsumen
                </h4>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                  13 Mei 2024
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 px-2 leading-relaxed">
                  Produk siap didistribusikan dan sampai ke tangan konsumen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Komitmen Kami */}
      <div className="bg-emerald-50 dark:bg-slate-800/80 rounded-3xl p-6 md:p-8 flex flex-col lg:flex-row gap-8 items-center border border-emerald-100 dark:border-slate-700">
        <div className="lg:w-1/3 flex items-start gap-4">
          <div className="w-14 h-14 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand dark:text-emerald-400 border border-emerald-100 dark:border-slate-600">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h3 className="font-bold text-slate-800 dark:text-white mb-2">
              Komitmen Kami
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Kami berkomitmen untuk memberikan transparansi penuh dalam setiap
              proses, mendukung petani lokal, dan menghadirkan produk sorgum
              berkualitas terbaik.
            </p>
          </div>
        </div>

        <div className="lg:w-2/3 grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm border-2 border-white dark:border-slate-800">
              <Leaf size={18} />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">
                100% Alami
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Tanpa bahan tambahan berbahaya
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm border-2 border-white dark:border-slate-800">
              <CheckCircle2 size={18} />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">
                Aman & Terverifikasi
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Setiap produk melalui proses ketat
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand text-white rounded-full flex items-center justify-center flex-shrink-0 shadow-sm border-2 border-white dark:border-slate-800">
              <Users size={18} />
            </div>
            <div>
              <div className="font-bold text-sm text-slate-800 dark:text-white mb-0.5">
                Dukung Petani Lokal
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                Memberdayakan petani dan ekonomi
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
