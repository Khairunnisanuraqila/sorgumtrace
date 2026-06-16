import React, { useState } from "react";
import { ChevronLeft, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { ViewState } from "../App";
// Firebase imports removed; using MySQL registration endpoint

interface RegisterProps {
  onNavigate: (view: ViewState) => void;
  onLogin: () => void;
  onUpdateProfile: (profile: any) => void;
}

export default function Register({ onNavigate, onLogin, onUpdateProfile }: RegisterProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    setError("");
    if (password !== confirmPassword) {
      setError("Password dan Konfirmasi Password tidak sama.");
      return;
    }
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          username: name, 
          email, 
          password, 
          role: email.toLowerCase().includes("admin") ? "admin" : "user" 
        })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Registrasi gagal");
      }
      // Registration succeeded - proceed to login flow if needed
      onLogin();
      onNavigate("login");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Registrasi gagal. Coba lagi dengan email lain atau periksa koneksi Anda.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-center bg-slate-900 overflow-y-auto">
      <div className="w-full max-w-[500px] min-h-screen relative flex flex-col bg-slate-900 shadow-2xl">
        {/* Background Image */}
        <div className="absolute top-0 left-0 right-0 h-[30%] z-0">
          <img
            src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=800"
            alt="Leaves background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => onNavigate("login")}
          className="absolute top-6 left-6 z-20 w-10 h-10 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-full flex items-center justify-center text-slate-800 dark:text-white shadow-sm hover:bg-white dark:bg-slate-800 transition-colors"
        >
          <ChevronLeft size={24} className="-ml-0.5" />
        </button>

        <div className="h-[15vh] shrink-0"></div>

        {/* Content Container */}
        <div className="flex-1 bg-white dark:bg-slate-800 relative z-10 rounded-t-[3rem] px-8 pt-10 pb-8 flex flex-col">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-brand mb-2">Daftar Akun</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Bergabung untuk mendukung petani sorgum lokal
            </p>
          </div>

          {error && (
            <div className="p-4 mb-6 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-medium border border-red-100 dark:border-red-900/50">
              {error}
            </div>
          )}

          <div className="space-y-4 mb-8">
            <div className="relative">
              <User
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama Lengkap"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand shadow-sm font-medium"
              />
            </div>

            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand shadow-sm font-medium"
              />
            </div>

            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand shadow-sm font-medium"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Konfirmasi Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand shadow-sm font-medium"
              />
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                tabIndex={-1}
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <button
            onClick={handleRegister}
            disabled={isLoading}
            className="w-full bg-brand hover:bg-brand-dark text-white py-4 rounded-2xl font-bold text-lg transition-colors shadow-lg shadow-brand/30 mb-8 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isLoading ? (
               <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
            ) : "Daftar"}
          </button>

          <div className="flex items-center w-full mb-8">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="px-4 text-xs font-semibold text-slate-400">
              Atau daftar dengan
            </span>
            <div className="flex-1 h-px bg-slate-200"></div>
          </div>

          <div className="flex justify-center gap-4 mb-8">
            <button className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:bg-slate-900 transition-colors shadow-sm">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
            </button>
            <button className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:bg-slate-900 transition-colors shadow-sm text-slate-800 dark:text-white">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.19 2.31-.88 3.5-.8 1.49.07 2.76.71 3.49 1.94-3.03 1.83-2.55 5.86.32 7.06-.69 1.7-1.63 3.32-2.39 4.02zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
            </button>
            <button className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:bg-slate-900 transition-colors shadow-sm text-[#1877F2]">
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
          </div>

          <div className="text-center mt-auto">
            <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
              Sudah punya akun?{" "}
            </span>
            <button
              onClick={() => onNavigate("login")}
              className="text-sm font-bold text-brand hover:underline"
            >
              Login Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
