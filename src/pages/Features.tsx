import React from "react";
import {
  QrCode,
  ShieldCheck,
  User,
  Route,
  Award,
  Sprout,
  Eye,
  Leaf,
  Shield,
  ClipboardList,
  Factory,
  Truck,
  CheckCircle2,
  Scan,
} from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <QrCode size={24} />,
      title: "Traceability Produk",
      description:
        "Lacak asal-usul produk sorgum secara lengkap melalui QR Code, mulai dari petani hingga ke konsumen.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Verifikasi Keaslian",
      description:
        "Setiap produk diverifikasi untuk memastikan keaslian, kualitas, dan keamanan sebelum sampai ke tangan Anda.",
    },
    {
      icon: <User size={24} />,
      title: "Informasi Petani",
      description:
        "Kenali petani lokal di balik setiap produk sorgum dan dukung kesejahteraan mereka melalui transparansi.",
    },
    {
      icon: <Route size={24} />,
      title: "Riwayat Perjalanan",
      description:
        "Lihat setiap tahapan perjalanan produk sorgum, mulai dari panen, proses produksi, hingga distribusi.",
    },
    {
      icon: <Award size={24} />,
      title: "Kualitas Terjamin",
      description:
        "Produk sorgum diproses dengan standar tinggi untuk menjaga kualitas nutrisi dan kebersihannya.",
    },
    {
      icon: <Sprout size={24} />,
      title: "Dukung Petani Lokal",
      description:
        "Setiap pembelian membantu meningkatkan kesejahteraan petani sorgum lokal dan perekonomian daerah.",
    },
    {
      icon: <Eye size={24} />,
      title: "Transparansi Penuh",
      description:
        "Informasi terbuka dan dapat dipercaya untuk membangun kepercayaan antara produsen dan konsumen.",
    },
    {
      icon: <Leaf size={24} />,
      title: "Ramah Lingkungan",
      description:
        "Mendukung pertanian berkelanjutan dan ramah lingkungan untuk masa depan yang lebih baik.",
    },
  ];

  const steps = [
    {
      icon: <Sprout size={28} />,
      title: "Panen Sorgum",
      description:
        "Petani memanen sorgum dengan kualitas terbaik dan mencatat data panen ke sistem.",
    },
    {
      icon: <ClipboardList size={28} />,
      title: "Input Data",
      description:
        "Data panen, lokasi, dan informasi produk diinput ke sistem SorgumTrace.",
    },
    {
      icon: <Factory size={28} />,
      title: "Proses Produksi",
      description:
        "Sorgum diolah menjadi produk berkualitas dengan proses terstandar dan tercatat.",
    },
    {
      icon: <QrCode size={28} />,
      title: "Generate QR Code",
      description:
        "Setiap produk mendapatkan QR Code unik yang berisi informasi lengkap.",
    },
    {
      icon: <Truck size={28} />,
      title: "Distribusi",
      description:
        "Produk didistribusikan ke toko/konsumen dan dapat dilacak oleh semua pihak.",
    },
  ];

  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-6">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">
          Fitur <span className="text-brand">SorgumTrace</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
          Fitur lengkap untuk memastikan transparansi, kualitas, dan
          keberlanjutan produk sorgum dari hulu ke hilir.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white dark:bg-slate-800 rounded-3xl p-8 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
          >
            <div className="w-14 h-14 bg-emerald-50 dark:bg-slate-700 text-brand dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6 border border-emerald-100 dark:border-slate-600">
              {feature.icon}
            </div>
            <h3 className="font-bold text-slate-800 dark:text-white mb-3">
              {feature.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>

      <div className="mb-16">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
          Cara Kerja <span className="text-brand">SorgumTrace</span>
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl">
          SorgumTrace memastikan setiap produk sorgum dapat dilacak dengan mudah
          dan transparan melalui teknologi QR Code.
        </p>
      </div>

      {/* Timeline Section */}
      <div className="relative mb-24 mt-8">
        {/* Connecting Line */}
        <div className="hidden lg:block absolute top-[44px] left-[10%] right-[10%] h-[2px] bg-brand/20 border-t border-dashed border-brand/40 z-0"></div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="absolute -top-3 right-0 lg:right-1/2 lg:translate-x-8 w-6 h-6 bg-brand text-white rounded-full text-xs font-bold flex items-center justify-center shadow-sm z-20">
                {index + 1}
              </div>
              <div className="w-20 h-20 bg-emerald-50 dark:bg-slate-800 rounded-full flex items-center justify-center mb-6 text-brand shadow-sm border border-emerald-100 dark:border-slate-700 group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                {step.icon}
              </div>
              <h3 className="font-bold text-slate-800 dark:text-white mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed px-4">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scan & Info Section */}
      <div className="bg-emerald-50/50 dark:bg-slate-800/80 rounded-3xl p-8 lg:p-12 border border-emerald-100 dark:border-slate-700 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 mb-20">
        <div className="lg:w-1/3 flex justify-center relative">
          {/* Subtle Blob Background */}
          <div className="absolute inset-0 bg-brand/10 rounded-full blur-3xl transform scale-150"></div>

          {/* Phone Mockup Hand */}
          <div className="relative z-10 w-[240px] h-[480px] bg-slate-900 rounded-[2.5rem] p-3 shadow-2xl border-4 border-slate-800">
            <div className="w-full h-full bg-slate-50 dark:bg-slate-900 rounded-[2rem] overflow-hidden flex flex-col relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-slate-900 rounded-b-xl z-20"></div>

              <div className="flex-1 flex flex-col items-center justify-center p-6 mt-6">
                <div className="text-center mb-6">
                  <Scan
                    className="mx-auto text-slate-800 dark:text-white mb-2"
                    size={48}
                  />
                  <h3 className="font-bold text-slate-800 dark:text-white text-sm">
                    Scan QR Code
                  </h3>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">
                    Arahkan kamera ke QR Code
                  </p>
                </div>

                <div className="relative p-2 border-2 border-dashed border-brand rounded-xl">
                  <QrCode
                    size={120}
                    className="text-slate-800 dark:text-white"
                  />
                  {/* Scanning animation line */}
                  <div className="absolute left-0 right-0 h-1 bg-brand/50 blur-[1px] rounded-full animate-[ping_2s_ease-in-out_infinite]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-2/3">
          <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">
            Scan & Lihat Informasi
          </h2>
          <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed max-w-xl">
            Konsumen cukup memindai QR Code pada kemasan untuk melihat informasi
            lengkap dan riwayat perjalanan produk sorgum secara transparan.
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-200 font-medium">
                Informasi petani
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-200 font-medium">
                Lokasi panen
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-200 font-medium">
                Proses produksi
              </span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-brand flex-shrink-0" size={20} />
              <span className="text-slate-700 dark:text-slate-200 font-medium">
                Distribusi hingga ke konsumen
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 dark:bg-slate-800/80 rounded-3xl p-6 lg:p-8 flex items-start gap-4 border border-emerald-100 dark:border-slate-700">
        <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-full flex items-center justify-center text-brand flex-shrink-0 shadow-sm border border-emerald-100 dark:border-slate-600">
          <Shield size={24} />
        </div>
        <div>
          <h3 className="font-bold text-slate-800 dark:text-white mb-1">
            Komitmen Kami
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            SorgumTrace berkomitmen untuk menghadirkan sistem traceability yang
            akurat, transparan, dan bermanfaat bagi semua pihak.
          </p>
        </div>
      </div>
    </div>
  );
}
