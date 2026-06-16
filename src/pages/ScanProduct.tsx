import React, { useEffect, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import {
  QrCode,
  Scan,
  Search,
  ShieldCheck,
  CheckCircle2,
  Leaf,
  Truck,
  Users,
  CameraOff,
  ArrowLeft,
  User,
  Sprout,
  ClipboardList,
  Factory,
  Info,
} from "lucide-react";

import { ViewState } from "../App";

interface ScanProductProps {
  onNavigate: (view: ViewState) => void;
}

import ProductJourney from "./ProductJourney";

export default function ScanProduct({ onNavigate }: ScanProductProps) {
  const [cameraError, setCameraError] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [hasScanned, setHasScanned] = useState(false);

  useEffect(() => {
    let html5QrCode: Html5Qrcode | null = null;
    let isScanning = false;

    const startScanner = async () => {
      if (hasScanned) return;

      try {
        setCameraError(false);
        if (!html5QrCode) {
          html5QrCode = new Html5Qrcode("qr-reader");
        }
        await html5QrCode.start(
          { facingMode: "environment" },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.333334,
          },
          (decodedText) => {
            if (isScanning) {
              isScanning = false;
              html5QrCode
                ?.stop()
                .then(() => {
                  setHasScanned(true);
                })
                .catch(console.error);
            }
          },
          (errorMessage) => {
            // ignore continuous scanning errors
          },
        );
        isScanning = true;
      } catch (err) {
        console.error("Camera start failed:", err);
        setCameraError(true);
      }
    };

    // Small delay to ensure the div is rendered
    let timer: NodeJS.Timeout | null = null;
    if (!hasScanned) {
      timer = setTimeout(() => {
        startScanner();
      }, 100);
    }

    return () => {
      if (timer) clearTimeout(timer);
      if (html5QrCode && html5QrCode.isScanning) {
        html5QrCode.stop().catch(console.error);
      }
    };
  }, [hasScanned]);

  const retryCamera = () => {
    setCameraError(false);
    window.location.reload();
  };

  const handleManualCheck = () => {
    if (inputValue.trim()) {
      setHasScanned(true);
    }
  };

  if (hasScanned) {
    return (
      <ProductJourney
        onNavigate={onNavigate}
        onBack={() => setHasScanned(false)}
      />
    );
  }

  return (
    <div className="pt-20">
      {/* Header Banner */}
      <div className="bg-emerald-50/60 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent z-10"></div>
        <div className="max-w-7xl mx-auto px-6 pt-16 pb-20 relative z-20 flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-800 dark:text-white mb-4">
              Scan <span className="text-brand">Produk</span>
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed max-w-md">
              Pindai QR Code pada kemasan produk sorgum untuk melihat informasi
              lengkap dan riwayat perjalanan produk.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-end">
            <div className="relative">
              {/* Product illustration mockup */}
              <div className="bg-[#e4d4b8] w-64 h-72 rounded-t-3xl rounded-b-xl shadow-2xl relative z-10 flex flex-col pt-8 items-center border border-[#d6c3a2]">
                <div className="text-center mb-4">
                  <div className="font-bold text-[#5c4a3d] text-2xl uppercase leading-tight">
                    Tepung
                    <br />
                    Sorgum
                  </div>
                  <div className="text-[#8b7355] text-sm font-semibold tracking-wide">
                    PREMIUM
                  </div>
                </div>
                <Leaf
                  className="text-brand opacity-60 mt-auto mb-10"
                  size={32}
                />
              </div>
              <div className="absolute -left-12 bottom-12 w-28 h-28 bg-white dark:bg-slate-800 p-3 rounded-2xl shadow-xl z-20 border border-slate-100 dark:border-slate-800 flex items-center justify-center">
                <QrCode className="w-full h-full text-slate-800 dark:text-white" />
              </div>
              {/* Decorative leaves */}
              <div className="absolute -right-12 bottom-0 text-emerald-800/20 opacity-50 z-0">
                <Leaf size={150} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 -mt-10 relative z-30 mb-20">
        <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 dark:border-slate-800 p-8 md:p-12 flex flex-col md:flex-row gap-12 lg:gap-20">
          {/* Scanner Area */}
          <div className="md:w-1/2 flex flex-col items-center">
            <div className="w-full aspect-[4/3] bg-slate-50 dark:bg-slate-900 rounded-3xl border-2 border-slate-100 dark:border-slate-800 relative flex items-center justify-center mb-6 overflow-hidden">
              <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-brand rounded-tl-xl z-20"></div>
              <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-brand rounded-tr-xl z-20"></div>
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-brand rounded-bl-xl z-20"></div>
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-brand rounded-br-xl z-20"></div>

              {cameraError ? (
                <div className="flex flex-col items-center text-slate-400 p-6 text-center z-10 w-full h-full justify-center bg-slate-50 dark:bg-slate-800">
                  <CameraOff
                    size={48}
                    className="mb-4 opacity-50 text-slate-500"
                  />
                  <p className="font-semibold text-sm text-slate-600 dark:text-slate-300">
                    Tidak dapat mengakses kamera
                  </p>
                  <p className="text-xs mt-2 opacity-80 text-slate-500 max-w-[200px] mb-4">
                    Pastikan Anda telah memberikan izin akses kamera ke browser.
                  </p>
                  <button
                    onClick={retryCamera}
                    className="bg-brand text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-brand-dark transition-colors"
                  >
                    Coba Lagi
                  </button>
                </div>
              ) : (
                <div
                  id="qr-reader"
                  className="w-full h-full z-10 [&_video]:object-cover [&_video]:w-full [&_video]:h-full"
                ></div>
              )}
            </div>

            <p className="text-slate-600 dark:text-slate-300 font-medium mb-6">
              Arahkan kamera ke QR Code produk
            </p>

            <div className="flex items-center w-full max-w-sm">
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
              <span className="px-4 text-xs font-semibold text-slate-400">
                ATAU
              </span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700"></div>
            </div>
          </div>

          {/* Manual Input Area */}
          <div className="md:w-1/2 flex flex-col justify-center">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">
              Masukkan Kode Produk
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed text-sm">
              Jika tidak dapat memindai, masukkan kode QR / ID produk secara
              manual untuk melihat informasi.
            </p>

            <div className="space-y-6">
              <div className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={20}
                />
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Contoh: AGT-2024-05-12-0001"
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand shadow-sm text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800"
                />
              </div>

              <button
                onClick={handleManualCheck}
                className="w-full bg-brand hover:bg-brand-dark text-white py-4 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 shadow-md shadow-brand/20"
              >
                <Scan size={20} />
                Cek Produk
              </button>

              <div className="bg-emerald-50 dark:bg-slate-800 rounded-xl p-4 flex items-start gap-3 border border-emerald-100 dark:border-slate-700">
                <ShieldCheck className="text-brand shrink-0 mt-0.5" size={20} />
                <p className="text-sm text-emerald-800 dark:text-emerald-400 leading-relaxed font-medium">
                  Pastikan kode yang dimasukkan benar untuk mendapatkan
                  informasi produk yang akurat dan terverifikasi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Footers matching the design */}
      <div className="max-w-7xl mx-auto px-6 mb-20">
        <div className="bg-emerald-50/50 dark:bg-slate-800/80 rounded-3xl p-8 lg:p-10 flex flex-col lg:flex-row gap-8 items-center justify-between border border-emerald-100 dark:border-slate-700">
          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100 dark:border-slate-600">
              <CheckCircle2 size={24} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                Aman & Terverifikasi
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Setiap produk telah diverifikasi untuk menjamin keaslian dan
                kualitasnya.
              </p>
            </div>
          </div>

          <div className="hidden lg:block w-px h-12 bg-emerald-200 dark:bg-slate-700"></div>

          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100 dark:border-slate-600">
              <Leaf size={24} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                Transparan
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Lihat seluruh perjalanan produk dari petani hingga ke konsumen.
              </p>
            </div>
          </div>

          <div className="hidden lg:block w-px h-12 bg-emerald-200 dark:bg-slate-700"></div>

          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100 dark:border-slate-600">
              <Truck size={24} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                Dapat Dipercaya
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Informasi akurat dan dapat dipertanggungjawabkan.
              </p>
            </div>
          </div>

          <div className="hidden lg:block w-px h-12 bg-emerald-200 dark:bg-slate-700"></div>

          <div className="flex items-start gap-4 flex-1">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex flex-shrink-0 items-center justify-center shadow-sm text-brand border border-emerald-100 dark:border-slate-600">
              <Users size={24} />
            </div>
            <div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-white mb-1">
                Dukung Petani Lokal
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Setiap pembelian membantu kesejahteraan petani sorgum.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
