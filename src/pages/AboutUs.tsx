import React from "react";
import {
  Eye,
  Flag,
  Heart,
  Users,
  CheckSquare,
  Building2,
  HeartHandshake,
} from "lucide-react";

export default function AboutUs() {
  return (
    <div className="pt-28 pb-0 max-w-7xl mx-auto px-6">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 mb-20">
        {/* Left Content */}
        <div className="lg:w-1/2">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-6">
            Tentang <span className="text-brand">SorgumTrace</span>
          </h1>
          <div className="space-y-4 text-slate-600 dark:text-slate-300 leading-relaxed mb-10">
            <p>
              SorgumTrace adalah platform traceability berbasis teknologi QR
              Code yang dirancang untuk memastikan transparansi dan
              keberlanjutan produk sorgum dari petani hingga ke konsumen.
            </p>
            <p>
              Kami percaya bahwa transparansi adalah kunci untuk membangun
              kepercayaan, mendukung petani lokal, dan menghadirkan produk
              berkualitas bagi masyarakat.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <div className="w-10 h-10 bg-emerald-50 rounded-full flex flex-shrink-0 items-center justify-center text-brand mb-3 border border-emerald-100">
                <Eye size={20} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white text-sm mb-2">
                Visi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Menjadi platform traceability terdepan dalam mendukung pertanian
                berkelanjutan dan kesejahteraan petani.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-emerald-50 rounded-full flex flex-shrink-0 items-center justify-center text-brand mb-3 border border-emerald-100">
                <Flag size={20} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white text-sm mb-2">
                Misi
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Menghadirkan sistem traceability yang mudah, akurat, dan
                bermanfaat bagi semua pihak.
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-emerald-50 rounded-full flex flex-shrink-0 items-center justify-center text-brand mb-3 border border-emerald-100">
                <Heart size={20} />
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white text-sm mb-2">
                Nilai Kami
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Transparansi, Integritas, Keberlanjutan, dan Dukungan untuk
                Petani Lokal.
              </p>
            </div>
          </div>
        </div>

        {/* Right Content - Image & Quote */}
        <div className="lg:w-1/2 relative">
          <div className="rounded-[2.5rem] overflow-hidden shadow-xl aspect-[4/3] lg:aspect-auto lg:h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1595841696677-6489ff3f8cd1?auto=format&fit=crop&q=80&w=1000"
              alt="Farmer smiling in field"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Quote Card */}
          <div className="absolute -bottom-8 lg:bottom-12 -left-6 lg:-left-16 bg-white dark:bg-slate-800 rounded-3xl p-6 lg:p-8 shadow-2xl border border-slate-100 dark:border-slate-800 max-w-sm">
            <div className="text-brand text-4xl font-serif leading-none mb-2">
              "
            </div>
            <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed text-sm mb-4">
              Kami berkomitmen untuk membangun ekosistem pertanian sorgum yang
              transparan, adil, dan berkelanjutan untuk masa depan yang lebih
              baik.
            </p>
            <div className="font-bold text-slate-800 dark:text-white text-sm">
              — Tim SorgumTrace
            </div>
          </div>
        </div>
      </div>

      {/* Stats Banner Full Width (Breaking out of container visually by adjusting padding on parent if needed, but keeping it inside here for now as rounded banner) */}
      <div className="bg-brand text-white rounded-t-3xl lg:rounded-3xl p-8 lg:p-10 mb-0 lg:mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-emerald-500/30">
          <div className="flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-4 lg:px-4">
            <div className="w-12 h-12 bg-white/10 dark:bg-slate-800/10 rounded-full flex items-center justify-center">
              <Users size={24} className="text-emerald-100" />
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">100+</div>
              <div className="text-xs font-medium text-emerald-100">
                Petani Bergabung
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-4 lg:px-4">
            <div className="w-12 h-12 bg-white/10 dark:bg-slate-800/10 rounded-full flex items-center justify-center">
              <CheckSquare size={24} className="text-emerald-100" />
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">50+</div>
              <div className="text-xs font-medium text-emerald-100">
                Produk Terverifikasi
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-4 lg:px-4">
            <div className="w-12 h-12 bg-white/10 dark:bg-slate-800/10 rounded-full flex items-center justify-center">
              <Building2 size={24} className="text-emerald-100" />
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">10+</div>
              <div className="text-xs font-medium text-emerald-100">
                Mitra Distribusi
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center justify-center text-center lg:text-left gap-4 lg:px-4">
            <div className="w-12 h-12 bg-white/10 dark:bg-slate-800/10 rounded-full flex items-center justify-center">
              <HeartHandshake size={24} className="text-emerald-100" />
            </div>
            <div>
              <div className="text-3xl font-bold mb-1">1000+</div>
              <div className="text-xs font-medium text-emerald-100">
                Konsumen Terpercaya
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
