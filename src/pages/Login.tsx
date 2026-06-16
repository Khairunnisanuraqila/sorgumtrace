import React, { useState } from "react";
import { ChevronLeft, Mail, Lock, Eye, EyeOff } from "lucide-react";
import { ViewState } from "../App";


interface LoginProps {
  onNavigate: (view: ViewState) => void;
  onLogin: () => void;
  onUpdateProfile: (profile: any) => void;
}

export default function Login({ onNavigate, onLogin, onUpdateProfile }: LoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    setIsLoading(true);

    // DEMO ADMIN BYPASS
    if (email === "admin@sorgumtrace.com" && password === "admin123") {
      try {
        const mockToken = "admin-demo-token";
        const res = await fetch("/api/auth/demo-admin", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${mockToken}`
            }
        });
        if (!res.ok) throw new Error("Failed demo sync");
        const userData = await res.json();
        const profile = {
            name: userData.name || "Admin SorgumTrace",
            email: userData.email,
            phone: userData.phone || "-",
            dob: "1990-01-01",
            gender: "Laki-laki",
            location: userData.address || "Jakarta, Indonesia",
            role: userData.role || "Admin",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200",
        };
        localStorage.setItem("authToken", mockToken);
        localStorage.setItem("role", "admin");
        onUpdateProfile(profile);
        onLogin();
        onNavigate("admin_dashboard");
        return;
      } catch (e) {
        console.error(e);
        setError("Admin bypass failed.");
      } finally {
        setIsLoading(false);
      }
    }

    // MySQL Login
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }
      if (data.token) {
        localStorage.setItem("authToken", data.token);
      }
      
      const responseUser = data.user || data;
      localStorage.setItem("user", JSON.stringify(responseUser));

      const userRole = (responseUser.role || "user").toLowerCase();
      localStorage.setItem("role", userRole);

      const profile = {
        name: responseUser.nama_lengkap || responseUser.name || responseUser.username || "User",
        email: responseUser.email,
        role: userRole === "admin" ? "Admin" : "User",
        image: responseUser.foto_profil || null,
        createdAt: responseUser.created_at || "2024-05-12T10:00:00.000Z",
      };
      onUpdateProfile(profile);
      onLogin();
      if (userRole === "admin") {
        onNavigate("admin_dashboard");
      } else {
        onNavigate("home");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Login gagal. Periksa kembali email dan password Anda.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-center bg-slate-900 overflow-y-auto">
      <div className="w-full max-w-[500px] min-h-screen relative flex flex-col bg-slate-900 shadow-2xl">
        {/* Background Image */}
        <div className="absolute top-0 left-0 right-0 h-[40%] z-0">
          <img
            src="https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=800"
            alt="Leaves background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Back Button */}
        <button
          onClick={() => onNavigate("home")}
          className="absolute top-6 left-6 z-20 w-10 h-10 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-full flex items-center justify-center text-slate-800 dark:text-white shadow-sm hover:bg-white dark:bg-slate-800 transition-colors"
        >
          <ChevronLeft size={24} className="-ml-0.5" />
        </button>

        <div className="h-[25vh] shrink-0"></div>

        {/* Content Container */}
        <div className="flex-1 bg-white dark:bg-slate-800 relative z-10 rounded-t-[3rem] px-8 pt-12 pb-10 flex flex-col">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-bold text-brand mb-2">
              Selamat Datang
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Masuk untuk melacak perjalanan sorgum Anda
            </p>
          </div>

          {error && (
            <div className="p-4 mb-6 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm font-medium border border-red-100 dark:border-red-900/50">
              {error}
            </div>
          )}

          <div className="space-y-4 mb-4">
            <div className="relative">
              <Mail
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                size={20}
              />
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-emerald-50 dark:bg-slate-800 border border-emerald-100 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand shadow-sm font-medium"
              />
            </div>

            <div className="relative">
              <Lock
                className="absolute left-4 top-1/2 -translate-y-1/2 text-brand"
                size={20}
              />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white dark:bg-slate-800 border border-brand text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand shadow-sm font-medium"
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
          </div>

          <div className="flex items-center justify-between mb-8">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded text-brand border-slate-300 focus:ring-brand accent-brand"
              />
              <span className="text-sm text-slate-600 dark:text-slate-300 font-medium">
                Ingat Saya
              </span>
            </label>
            <button
              onClick={() => onNavigate("forgot_password")}
              className="text-sm text-brand font-bold hover:underline"
            >
              Lupa Password?
            </button>
          </div>

          <button
            onClick={handleLogin}
            disabled={isLoading}
            className="w-full bg-brand hover:bg-brand-dark text-white py-4 rounded-2xl font-bold text-lg transition-colors shadow-lg shadow-brand/30 mb-8 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {isLoading ? (
               <div className="w-5 h-5 border-2 border-white/50 border-t-white rounded-full animate-spin"></div>
            ) : "Login"}
          </button>

          <div className="flex items-center w-full mb-8">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="px-4 text-xs font-semibold text-slate-400">
              Atau masuk dengan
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
              Belum punya akun?{" "}
            </span>
            <button
              onClick={() => onNavigate("register")}
              className="text-sm font-bold text-brand hover:underline"
            >
              Daftar Sekarang
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
