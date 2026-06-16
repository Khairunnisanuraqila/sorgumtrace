import React, { useState } from "react";
import { ChevronLeft, Mail } from "lucide-react";
import { ViewState } from "../App";

interface ForgotPasswordProps {
  onNavigate: (view: ViewState) => void;
}

export default function ForgotPassword({ onNavigate }: ForgotPasswordProps) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-center bg-slate-900 overflow-y-auto">
      <div className="w-full max-w-[500px] min-h-screen relative flex flex-col bg-slate-900 shadow-2xl">
        {/* Background Image */}
        <div className="absolute top-0 left-0 right-0 h-[40%] z-0">
          <img
            src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=800"
            alt="Leaves background"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => onNavigate("login")}
          className="absolute top-6 left-6 z-20 w-10 h-10 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-full flex items-center justify-center text-slate-800 dark:text-white shadow-sm hover:bg-white dark:bg-slate-800 transition-colors"
        >
          <ChevronLeft size={24} className="-ml-0.5" />
        </button>

        <div className="h-[25vh] shrink-0"></div>

        {/* Content Container */}
        <div className="flex-1 bg-white dark:bg-slate-800 relative z-10 rounded-t-[3rem] px-8 pt-12 pb-10 flex flex-col">
          {!isSubmitted ? (
            <>
              <div className="text-center mb-10">
                <h1 className="text-3xl font-bold text-brand mb-4">
                  Lupa Password?
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Masukkan email yang terdaftar pada akun Anda. Kami akan mengirimkan tautan untuk mereset password.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col flex-1">
                <div className="space-y-6 mb-8">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 pl-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                        size={20}
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="contoh@email.com"
                        required
                        className="w-full pl-12 pr-4 py-4 rounded-2xl bg-emerald-50 dark:bg-slate-900 border border-emerald-100 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand shadow-sm font-medium"
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-auto">
                  <button
                    type="submit"
                    className="w-full bg-brand hover:bg-brand-dark text-white py-4 rounded-2xl font-bold text-lg transition-colors shadow-lg shadow-brand/30"
                  >
                    Kirim Tautan Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate("login")}
                    className="w-full mt-4 text-center text-sm font-bold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    Kembali ke Login
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center flex-1 text-center animate-in fade-in zoom-in duration-300">
              <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-900/20 rounded-full flex items-center justify-center mb-6">
                <Mail size={40} className="text-brand" />
              </div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">
                Cek Email Anda
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mb-8 leading-relaxed max-w-sm">
                Kami telah mengirimkan instruksi untuk mengatur ulang kata sandi Anda ke <span className="font-bold text-slate-700 dark:text-slate-300">{email}</span>. Silakan periksa kotak masuk dan folder spam Anda.
              </p>
              <button
                onClick={() => onNavigate("login")}
                className="bg-brand hover:bg-brand-dark text-white w-full py-4 rounded-2xl font-bold text-lg transition-colors shadow-lg shadow-brand/30"
              >
                Kembali ke Halaman Login
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
