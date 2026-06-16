import React, { useState, useRef, useEffect } from "react";
import {
  Sprout,
  Moon,
  Sun,
  User,
  Instagram,
  Facebook,
  Twitter,
  ChevronDown,
  LogOut,
  LayoutDashboard,
  Bell,
  Package,
  ShieldCheck,
} from "lucide-react";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import ProductDetail from "./pages/ProductDetail";
import Features from "./pages/Features";
import AboutUs from "./pages/AboutUs";
import ScanProduct from "./pages/ScanProduct";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import ForgotPassword from "./pages/ForgotPassword";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";

import ProductJourney from "./pages/ProductJourney";
import FarmerProfile from "./pages/FarmerProfile";

export type ViewState =
  | "home"
  | "product_list"
  | "product_detail"
  | "product_journey"
  | "features"
  | "about_us"
  | "scan_product"
  | "login"
  | "register"
  | "profile"
  | "farmer_profile"
  | "admin_dashboard"
  | "forgot_password";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentView, setCurrentView] = useState<ViewState>(() => {
    if (typeof window !== "undefined") {
      const path = window.location.pathname;
      if (path === "/") return "home";
      if (path === "/features") return "features";
      if (path === "/products") return "product_list";
      if (path.startsWith("/products/")) return "product_detail";
      if (path.startsWith("/admin/products/")) return "product_detail";
      if (path === "/about-us") return "about_us";
      if (path === "/scan") return "scan_product";
      if (path === "/login") return "login";
      if (path === "/register") return "register";
      if (path === "/profile") return "profile";
      if (path === "/admin-dashboard") {
        const token = localStorage.getItem("authToken");
        const storedUser = localStorage.getItem("user");
        const storedRole = localStorage.getItem("role");
        let isAdmin = false;
        if (storedRole && storedRole.toLowerCase() === "admin") {
          isAdmin = true;
        }
        if (!isAdmin && storedUser) {
          try {
            const parsed = JSON.parse(storedUser);
            isAdmin = (parsed.role || "").toLowerCase() === "admin";
          } catch (e) {
            console.error(e);
          }
        }
        if (!token || !isAdmin) {
          if (storedRole !== "admin") {
            return "login";
          }
        }
        return "admin_dashboard";
      }
      if (path === "/forgot-password") return "forgot_password";
    }
    return "home";
  });
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    if (typeof window !== "undefined") {
      return !!localStorage.getItem("authToken");
    }
    return false;
  });
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const [selectedProductId, setSelectedProductId] = useState<number | null>(null);

  const [notificationsList, setNotificationsList] = useState<any[]>([]);
  const [showNotificationMenu, setShowNotificationMenu] = useState(false);
  const notificationMenuRef = useRef<HTMLDivElement>(null);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) return;
      const res = await fetch("/api/notifications", {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setNotificationsList(data);
      }
    } catch (e) {
      console.error("Failed to fetch notifications", e);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      const token = localStorage.getItem("authToken");
      if (!token) return;
      const res = await fetch("/api/notifications/mark-as-read", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      if (res.ok) {
        fetchNotifications();
      }
    } catch (e) {
      console.error("Failed to mark notifications as read", e);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "-";
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Baru saja";
    if (diffMins < 60) return `${diffMins} menit yang lalu`;
    if (diffHours < 24) return `${diffHours} jam yang lalu`;
    if (diffDays === 1) return "Kemarin";
    if (diffDays < 7) return `${diffDays} hari yang lalu`;
    
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  const unreadCount = notificationsList.filter(n => !n.is_read).length;

  const [userProfile, setUserProfile] = useState(() => {
    const defaultProfile = {
      name: "Khairunnisa",
      email: "khairunnisa@email.com",
      phone: "+62 812-3456-7890",
      dob: "2002-05-20",
      gender: "Perempuan",
      location: "Makassar, Sulawesi Selatan",
      role: "User",
      image:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
      createdAt: "2024-05-12T10:00:00.000Z",
    };
    if (typeof window !== "undefined") {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          const isAdmin = (parsed.role || "").toLowerCase() === "admin";
          const cacheKey = isAdmin ? "sorgum_admin_profile" : "sorgum_user_profile";
          const cachedProfile = localStorage.getItem(cacheKey);
          if (cachedProfile) {
            const parsedCache = JSON.parse(cachedProfile);
            parsedCache.role = isAdmin ? "Admin" : "User";
            return parsedCache;
          }
          return {
            name: parsed.nama_lengkap || parsed.name || parsed.username || (isAdmin ? "Admin" : "User"),
            email: parsed.email,
            role: isAdmin ? "Admin" : "User",
            image: parsed.foto_profil || null,
            createdAt: parsed.created_at || "2024-05-12T10:00:00.000Z",
          };
        } catch (e) {
          console.error("Failed to parse user data or cache", e);
        }
      }
      
      const stored = localStorage.getItem("sorgum_user_profile") || localStorage.getItem("sorgum_admin_profile");
      if (stored) {
        try {
          const parsedStored = JSON.parse(stored);
          if (parsedStored && parsedStored.role) {
            parsedStored.role = (parsedStored.role || "").toLowerCase() === "admin" ? "Admin" : "User";
          }
          return parsedStored;
        } catch (e) {
          console.error("Failed to parse profile data", e);
        }
      }
    }
    return defaultProfile;
  });

  const handleUpdateProfile = (newProfile: any) => {
    const roleNormalized = (newProfile.role || "").toLowerCase() === "admin" ? "Admin" : "User";
    const updatedProfile = { ...newProfile, role: roleNormalized };
    setUserProfile(updatedProfile);
    if (roleNormalized === "Admin") {
      localStorage.setItem("sorgum_admin_profile", JSON.stringify(updatedProfile));
    } else {
      localStorage.setItem("sorgum_user_profile", JSON.stringify(updatedProfile));
    }
  };

  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        return savedTheme === "dark";
      }
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  const showNavFooter = currentView !== "login" && currentView !== "register" && currentView !== "forgot_password" && currentView !== "admin_dashboard";

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDarkMode]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(event.target as Node)
      ) {
        setShowProfileMenu(false);
      }
      if (
        notificationMenuRef.current &&
        !notificationMenuRef.current.contains(event.target as Node)
      ) {
        setShowNotificationMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isLoggedIn) {
      fetchNotifications();
      const interval = setInterval(fetchNotifications, 10000);
      return () => clearInterval(interval);
    } else {
      setNotificationsList([]);
    }
  }, [isLoggedIn]);

  // Auth Guard for Admin Dashboard
  useEffect(() => {
    if (currentView === "admin_dashboard") {
      const token = localStorage.getItem("authToken");
      const storedUser = localStorage.getItem("user");
      const storedRole = localStorage.getItem("role");
      let isAdmin = false;
      if (storedRole && storedRole.toLowerCase() === "admin") {
        isAdmin = true;
      }
      if (!isAdmin && storedUser) {
        try {
          const parsed = JSON.parse(storedUser);
          isAdmin = (parsed.role || "").toLowerCase() === "admin";
        } catch (e) {
          console.error("Failed to parse stored user", e);
        }
      }
      if (!token || !isAdmin) {
        if (storedRole !== "admin") {
          setCurrentView("login");
          navigate("/login");
        }
      }
    }
  }, [currentView, isLoggedIn, userProfile.role, navigate]);

  // Sync state to URL
  useEffect(() => {
    if (currentView === "home" && location.pathname !== "/") {
      navigate("/");
    } else if (currentView === "features" && location.pathname !== "/features") {
      navigate("/features");
    } else if (currentView === "product_list" && location.pathname !== "/products") {
      navigate("/products");
    } else if (currentView === "product_detail" && selectedProductId) {
      const targetPath = `/products/${selectedProductId}`;
      if (location.pathname !== targetPath && !location.pathname.startsWith("/admin/products/")) {
        navigate(targetPath);
      }
    } else if (currentView === "about_us" && location.pathname !== "/about-us") {
      navigate("/about-us");
    } else if (currentView === "scan_product" && location.pathname !== "/scan") {
      navigate("/scan");
    } else if (currentView === "login" && location.pathname !== "/login") {
      navigate("/login");
    } else if (currentView === "register" && location.pathname !== "/register") {
      navigate("/register");
    } else if (currentView === "profile" && location.pathname !== "/profile") {
      navigate("/profile");
    } else if (currentView === "admin_dashboard" && location.pathname !== "/admin-dashboard") {
      navigate("/admin-dashboard");
    } else if (currentView === "forgot_password" && location.pathname !== "/forgot-password") {
      navigate("/forgot-password");
    }
  }, [currentView, selectedProductId, navigate, location.pathname]);

  // Sync URL to state
  useEffect(() => {
    const path = location.pathname;
    if (path === "/") {
      setCurrentView("home");
    } else if (path === "/features") {
      setCurrentView("features");
    } else if (path === "/products") {
      setCurrentView("product_list");
    } else if (path.startsWith("/products/")) {
      const idStr = path.split("/").pop();
      const id = idStr ? parseInt(idStr, 10) : null;
      if (id && !isNaN(id)) {
        setSelectedProductId(id);
        setCurrentView("product_detail");
      }
    } else if (path.startsWith("/admin/products/")) {
      const idStr = path.split("/").pop();
      const id = idStr ? parseInt(idStr, 10) : null;
      if (id && !isNaN(id)) {
        setSelectedProductId(id);
        setCurrentView("product_detail");
      }
    } else if (path === "/about-us") {
      setCurrentView("about_us");
    } else if (path === "/scan") {
      setCurrentView("scan_product");
    } else if (path === "/login") {
      setCurrentView("login");
    } else if (path === "/register") {
      setCurrentView("register");
    } else if (path === "/profile") {
      setCurrentView("profile");
    } else if (path === "/admin-dashboard") {
      setCurrentView("admin_dashboard");
    } else if (path === "/forgot-password") {
      setCurrentView("forgot_password");
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100 flex flex-col relative transition-colors duration-300">
      {/* Navbar */}
      {showNavFooter && (
        <nav className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm px-6 py-4 fixed w-full top-0 z-50 shadow-sm dark:shadow-slate-800/50 transition-all duration-300">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => setCurrentView("home")}
            >
              <div className="text-brand dark:text-emerald-500">
                <Sprout size={32} />
              </div>
              <div>
                <div className="font-bold text-xl tracking-tight leading-none text-slate-800 dark:text-white">
                  Sorgum
                  <span className="text-brand dark:text-emerald-500">
                    Trace
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                  Trace Sorgum, Trust Future
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600 dark:text-slate-300">
              <button
                onClick={() => setCurrentView("home")}
                className={`relative transition-colors ${currentView === "home" ? "text-brand dark:text-emerald-400" : "hover:text-brand dark:hover:text-emerald-400"}`}
              >
                Home
                {currentView === "home" && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand dark:bg-emerald-400 rounded-full"></span>
                )}
              </button>
              <button
                onClick={() => setCurrentView("features")}
                className={`relative transition-colors ${currentView === "features" ? "text-brand dark:text-emerald-400" : "hover:text-brand dark:hover:text-emerald-400"}`}
              >
                Fitur
                {currentView === "features" && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand dark:bg-emerald-400 rounded-full"></span>
                )}
              </button>
              <button
                onClick={() => setCurrentView("product_list")}
                className={`relative transition-colors ${currentView === "product_list" || currentView === "product_detail" ? "text-brand dark:text-emerald-400" : "hover:text-brand dark:hover:text-emerald-400"}`}
              >
                Produk
                {(currentView === "product_list" ||
                  currentView === "product_detail") && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand dark:bg-emerald-400 rounded-full"></span>
                )}
              </button>
              <button
                onClick={() => setCurrentView("scan_product")}
                className={`relative transition-colors ${currentView === "scan_product" ? "text-brand dark:text-emerald-400" : "hover:text-brand dark:hover:text-emerald-400"}`}
              >
                Scan Produk
                {currentView === "scan_product" && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand dark:bg-emerald-400 rounded-full"></span>
                )}
              </button>
              <button
                onClick={() => setCurrentView("about_us")}
                className={`relative transition-colors ${currentView === "about_us" ? "text-brand dark:text-emerald-400" : "hover:text-brand dark:hover:text-emerald-400"}`}
              >
                Tentang Kami
                {currentView === "about_us" && (
                  <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-brand dark:bg-emerald-400 rounded-full"></span>
                )}
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors p-2"
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>

              {isLoggedIn && (
                <div className="relative" ref={notificationMenuRef}>
                  <button
                    onClick={() => setShowNotificationMenu(!showNotificationMenu)}
                    className="text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors p-2 relative rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                  >
                    <Bell size={20} />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 bg-red-500 text-white text-[9px] font-bold w-4.5 h-4.5 flex items-center justify-center rounded-full scale-90">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  
                  {showNotificationMenu && (
                    <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-black/50 border border-slate-100 dark:border-slate-700 py-2 z-50 overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                        <span className="font-bold text-sm text-slate-800 dark:text-white">Notifikasi</span>
                        <button
                          onClick={handleMarkAllAsRead}
                          className="text-xs text-brand dark:text-emerald-400 hover:underline font-bold"
                        >
                          Tandai semua telah dibaca
                        </button>
                      </div>
                      <div className="max-h-80 overflow-y-auto divide-y divide-slate-50 dark:divide-slate-700/50">
                        {notificationsList.length === 0 ? (
                          <div className="px-4 py-6 text-center text-xs text-slate-500 dark:text-slate-400 font-medium">
                            Belum ada notifikasi.
                          </div>
                        ) : (
                          notificationsList.map((notif) => (
                            <div key={notif.id} className={`p-3.5 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors flex gap-3 ${!notif.is_read ? 'bg-emerald-50/20 dark:bg-emerald-950/10' : ''}`}>
                              <div className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shrink-0 border ${!notif.is_read ? 'bg-emerald-100 text-brand border-emerald-200 dark:bg-emerald-900/30 dark:border-emerald-800' : 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-700 dark:border-slate-600'}`}>
                                {notif.title === "Scan Berhasil" ? <Package size={15} /> :
                                 notif.title === "Profil Diperbarui" ? <ShieldCheck size={15} /> :
                                 <Bell size={15} />}
                              </div>
                              <div className="flex-1 min-w-0 text-left">
                                <div className="text-xs font-bold text-slate-800 dark:text-white truncate">{notif.title}</div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal line-clamp-2 mt-0.5">{notif.message}</div>
                                <div className="text-[9px] text-slate-400 mt-1 font-medium">{formatTimeAgo(notif.created_at)}</div>
                              </div>
                              {!notif.is_read && (
                                <div className="w-2 h-2 rounded-full bg-brand shrink-0 mt-1.5"></div>
                              )}
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {!isLoggedIn ? (
                <button
                  onClick={() => setCurrentView("login")}
                  className="bg-brand hover:bg-brand-dark dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white px-5 py-2 rounded-full font-medium text-sm transition-colors flex items-center gap-2 shadow-md shadow-brand/20 dark:shadow-emerald-900/20"
                >
                  <User size={16} />
                  Login
                </button>
              ) : (
                <div className="relative" ref={profileMenuRef}>
                  <button
                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                    className="flex items-center gap-3 bg-emerald-50 hover:bg-emerald-100 dark:bg-slate-800 dark:hover:bg-slate-700 border border-emerald-100 dark:border-slate-700 pl-1 pr-3 py-1 rounded-full transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <img
                        src={userProfile.image || userProfile.foto_profil || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'}
                        onError={(e) => { e.currentTarget.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'; }}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col items-start pr-1 hidden sm:flex">
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-none">
                        Hi, {userProfile.name.split(" ")[0]}
                      </span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                        {userProfile.role || 'user'}
                      </span>
                    </div>
                    <ChevronDown
                      size={16}
                      className={`text-slate-500 dark:text-slate-400 transition-transform ${showProfileMenu ? "rotate-180" : ""}`}
                    />
                  </button>

                  {/* Dropdown Menu */}
                  {showProfileMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-2xl shadow-xl dark:shadow-black/50 border border-slate-100 dark:border-slate-700 py-2 z-50 overflow-hidden">
                      <button
                        onClick={() => {
                          setCurrentView("profile");
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-emerald-50 dark:hover:bg-slate-700 hover:text-brand dark:hover:text-emerald-400 transition-colors flex items-center gap-2"
                      >
                        <User size={16} />
                        Profil Saya
                      </button>
                      <button
                        onClick={() => {
                          localStorage.removeItem("authToken");
                          localStorage.removeItem("user");
                          setIsLoggedIn(false);
                          setShowProfileMenu(false);
                          setCurrentView("home");
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-2 border-t border-slate-50 dark:border-slate-700 mt-1"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </nav>
      )}

      <div className="transition-opacity duration-300 flex-grow">
        {currentView === "home" && <Home onNavigate={setCurrentView} />}
        {currentView === "features" && <Features />}
        {currentView === "product_list" && (
          <ProductList onNavigate={setCurrentView} onSelectProduct={setSelectedProductId} />
        )}
        {currentView === "product_detail" && (
          <Routes>
            <Route path="/products/:id" element={<ProductDetail onNavigate={setCurrentView} productId={selectedProductId} />} />
            <Route path="/admin/products/:id" element={<ProductDetail onNavigate={setCurrentView} productId={selectedProductId} />} />
            <Route path="*" element={<ProductDetail onNavigate={setCurrentView} productId={selectedProductId} />} />
          </Routes>
        )}
        {currentView === "product_journey" && (
          <ProductJourney onNavigate={setCurrentView} />
        )}
        {currentView === "scan_product" && (
          <ScanProduct onNavigate={setCurrentView} />
        )}
        {currentView === "about_us" && <AboutUs />}
        {currentView === "login" && (
          <Login
            onNavigate={setCurrentView}
            onLogin={() => setIsLoggedIn(true)}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
        {currentView === "forgot_password" && (
          <ForgotPassword onNavigate={setCurrentView} />
        )}
        {currentView === "register" && (
          <Register
            onNavigate={setCurrentView}
            onLogin={() => setIsLoggedIn(true)}
            onUpdateProfile={handleUpdateProfile}
          />
        )}
        {currentView === "profile" && (
          <Profile
            onNavigate={setCurrentView}
            onLogout={() => {
              localStorage.removeItem("authToken");
              localStorage.removeItem("user");
              setIsLoggedIn(false);
            }}
            userProfile={userProfile}
            onUpdateProfile={handleUpdateProfile}
            isDarkMode={isDarkMode}
            setIsDarkMode={setIsDarkMode}
          />
        )}
        {currentView === "farmer_profile" && (
          <FarmerProfile onNavigate={setCurrentView} />
        )}
        {currentView === "admin_dashboard" && (
          <AdminDashboard 
            onNavigate={setCurrentView} 
            onLogout={() => {
              localStorage.removeItem("authToken");
              localStorage.removeItem("user");
              setIsLoggedIn(false);
            }}
            userProfile={userProfile} 
            onUpdateProfile={handleUpdateProfile}
          />
        )}
      </div>

      {/* Footer */}
      {showNavFooter && (
        <footer className="bg-brand-dark text-white/90 py-6 mt-10">
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-medium">
            <div className="flex items-center gap-2">
              <Sprout size={20} className="text-white" />
              <div>
                <span className="font-bold">SorgumTrace</span>
                <span className="text-white/60 ml-2 text-xs">
                  Trace Sorgum, Trust Future
                </span>
              </div>
            </div>
            <div>© 2024 SorgumTrace. All rights reserved.</div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-white transition-colors">
                Kebijakan Privasi
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Syarat & Ketentuan
              </a>
              <a href="#" className="hover:text-white transition-colors">
                Kontak Kami
              </a>
              <div className="flex items-center gap-4 ml-2">
                <a
                  href="#"
                  className="hover:text-white transition-colors bg-white/10 p-1.5 rounded-full"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="#"
                  className="hover:text-white transition-colors bg-white/10 p-1.5 rounded-full"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="#"
                  className="hover:text-white transition-colors bg-white/10 p-1.5 rounded-full"
                >
                  <Twitter size={16} />
                </a>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
