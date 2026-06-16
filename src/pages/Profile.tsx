import React, { useState } from "react";
import {
  User,
  Mail,
  Calendar,
  MapPin,
  Camera,
  History,
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  Edit,
  Eye,
  EyeOff,
  ScanSearch,
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Sun,
  Download,
  LayoutList,
  Trash2,
  ShieldCheck,
  Phone,
  MessageSquare,
  BookOpen,
  Package,
  ChevronLeft,
  Leaf,
  X,
} from "lucide-react";

import { ViewState } from "../App";

interface ProfileProps {
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
  userProfile: any;
  onUpdateProfile: (profile: any) => void;
  isDarkMode?: boolean;
  setIsDarkMode?: (dark: boolean) => void;
}

export default function Profile({
  onNavigate,
  onLogout,
  userProfile,
  onUpdateProfile,
  isDarkMode,
  setIsDarkMode,
}: ProfileProps) {
  const [activeTab, setActiveTab] = useState("profil");
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState(userProfile);

  const [prefs, setPrefs] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("sorgum_prefs");
      if (stored) return JSON.parse(stored);
    }
    return {
      twoFactor: false,
      language: "Bahasa Indonesia",
    };
  });

  const handleUpdatePref = (key: string, value: any) => {
    const newPrefs = { ...prefs, [key]: value };
    setPrefs(newPrefs);
    localStorage.setItem("sorgum_prefs", JSON.stringify(newPrefs));
  };

  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ old: "", new: "", confirm: "" });
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);

  const fetchActivities = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch("/api/auth/activity", {
        headers: {
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        }
      });
      if (res.ok) {
        const data = await res.json();
        setActivities(data);
      }
    } catch (e) {
      console.error("Failed to fetch activities", e);
    }
  };

  // Fetch profile on mount from MySQL database
  React.useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch("/api/auth/profile", {
          headers: {
            ...(token ? { "Authorization": `Bearer ${token}` } : {})
          }
        });
        if (res.ok) {
          const data = await res.json();
          // Map database columns to user profile keys
          const mappedProfile = {
            name: data.nama_lengkap || data.username || "",
            email: data.email || "",
            phone: data.nomor_telepon || "",
            dob: data.tanggal_lahir ? new Date(data.tanggal_lahir).toISOString().split('T')[0] : "",
            gender: data.jenis_kelamin || "Perempuan",
            location: data.lokasi || "",
            role: (data.role || "").toLowerCase() === "admin" ? "Admin" : "User",
            image: data.foto_profil || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
            createdAt: data.created_at || "2024-05-12T10:00:00.000Z",
          };
          onUpdateProfile(mappedProfile);
        } else {
          console.error("Gagal mengambil profil dari MySQL:", res.statusText);
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    fetchProfile();
    fetchActivities();
    fetchNotifications();
  }, []);

  // Sync edit form when userProfile changes natively or editing begins
  React.useEffect(() => {
    setEditForm(userProfile);
  }, [userProfile, isEditingProfile]);

  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem("authToken");
      // Map frontend editForm keys back to MySQL column names
      const payload = {
        nama_lengkap: editForm.name,
        tanggal_lahir: editForm.dob || null,
        jenis_kelamin: editForm.gender,
        nomor_telepon: editForm.phone,
        lokasi: editForm.location,
        foto_profil: editForm.image || null,
      };

      const res = await fetch("/api/auth/profile/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        const data = await res.json();
        // Map database columns to user profile keys
        const mappedProfile = {
          name: data.nama_lengkap || data.username || "",
          email: data.email || "",
          phone: data.nomor_telepon || "",
          dob: data.tanggal_lahir ? new Date(data.tanggal_lahir).toISOString().split('T')[0] : "",
          gender: data.jenis_kelamin || "Perempuan",
          location: data.lokasi || "",
          role: data.role || "User",
          image: data.foto_profil || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
          createdAt: data.created_at || "2024-05-12T10:00:00.000Z",
        };
        onUpdateProfile(mappedProfile);
        fetchActivities(); // Refresh activities list
        setIsEditingProfile(false);
      } else {
        const errData = await res.json().catch(() => ({}));
        alert("Gagal menyimpan profil: " + (errData.message || res.statusText));
      }
    } catch (err: any) {
      console.error("Error saving profile:", err);
      alert("Terjadi kesalahan koneksi saat menyimpan profil: " + err.message);
    }
  };

  const handleChangePassword = async () => {
    if (!passwordForm.old || !passwordForm.new || !passwordForm.confirm) {
      alert("Harap isi semua input password!");
      return;
    }
    if (passwordForm.new !== passwordForm.confirm) {
      alert("Password baru dan konfirmasi password tidak cocok!");
      return;
    }
    
    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch("/api/auth/profile/password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        },
        body: JSON.stringify({
          oldPassword: passwordForm.old,
          newPassword: passwordForm.new
        })
      });
      
      const data = await res.json();
      if (res.ok) {
        alert("Password berhasil diubah!");
        setPasswordForm({ old: "", new: "", confirm: "" });
        fetchActivities(); // Refresh activities
      } else {
        alert("Gagal mengubah password: " + (data.message || res.statusText));
      }
    } catch (err: any) {
      console.error(err);
      alert("Terjadi kesalahan koneksi saat mengubah password.");
    }
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Ukuran gambar maksimal 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm({ ...editForm, image: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const scanHistory = [
    {
      id: 1,
      name: "Tepung Sorgum Premium",
      category: "Produk Olahan",
      date: "20 Mei 2024",
      time: "10:30 WIB",
      location: "Sumba Barat",
      province: "Nusa Tenggara Timur",
      code: "AGT-2024-001",
      imageColor: "#d4c1a1",
      imageText: "TEPUNG\nSORGUM",
    },
    {
      id: 2,
      name: "Biji Sorgum Putih",
      category: "Bahan Baku",
      date: "18 Mei 2024",
      time: "16:45 WIB",
      location: "Bima",
      province: "Nusa Tenggara Barat",
      code: "AGT-2024-002",
      imageColor: "#ccb09c",
      imageText: "BIJI\nSORGUM",
    },
    {
      id: 3,
      name: "Tepung Sorgum Organik",
      category: "Produk Olahan",
      date: "15 Mei 2024",
      time: "09:15 WIB",
      location: "Kupang",
      province: "Nusa Tenggara Timur",
      code: "AGT-2024-003",
      imageColor: "#ba9473",
      imageText: "TEPUNG\nSORGUM",
    },
    {
      id: 4,
      name: "Biji Sorgum Merah",
      category: "Bahan Baku",
      date: "10 Mei 2024",
      time: "14:20 WIB",
      location: "Wajo",
      province: "Sulawesi Selatan",
      code: "AGT-2024-004",
      imageColor: "#c59d74",
      imageText: "BIJI\nSORGUM",
    },
  ];

  const [notificationsList, setNotificationsList] = useState<any[]>([]);
  const [expandedNotif, setExpandedNotif] = useState<number | null>(null);

  const fetchNotifications = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const res = await fetch("/api/notifications", {
        headers: {
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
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
      const res = await fetch("/api/notifications/mark-as-read", {
        method: "POST",
        headers: {
          ...(token ? { "Authorization": `Bearer ${token}` } : {})
        }
      });
      if (res.ok) {
        fetchNotifications();
      }
    } catch (e) {
      console.error("Failed to mark notifications as read", e);
    }
  };

  const handleNotifClick = (id: number) => {
    setNotificationsList((prev) =>
      prev.map((notif) =>
        notif.id === id ? { ...notif, is_read: true } : notif,
      ),
    );
    setExpandedNotif(expandedNotif === id ? null : id);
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

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      {/* Profile Header Banner */}
      <div className="bg-brand rounded-3xl p-8 md:p-10 mb-8 relative overflow-hidden flex flex-col md:flex-row gap-6 md:gap-10 items-center justify-between shadow-sm">
        {/* Decorative Background */}
        <div className="absolute right-0 top-0 bottom-0 opacity-[0.08] pointer-events-none transform translate-x-1/4 -translate-y-1/4 w-96 h-96">
          <Leaf className="w-full h-full text-white" />
        </div>

        {/* Left Side: Avatar & Basic Info */}
        <div className="flex flex-col sm:flex-row gap-6 md:gap-8 items-center sm:items-start z-10 w-full md:w-auto text-center sm:text-left">
          <div className="relative group shrink-0">
            <div className="w-28 h-28 md:w-32 md:h-32 rounded-full border-[6px] border-emerald-600/30 overflow-hidden shadow-lg bg-white/10 dark:bg-slate-800/10 flex items-center justify-center">
              <img
                src={userProfile.image}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-1 right-1 w-9 h-9 bg-brand border-2 border-white rounded-full flex items-center justify-center text-white hover:bg-emerald-600 transition-colors shadow-sm">
              <Camera size={16} />
            </button>
          </div>

          <div className="flex flex-col justify-center h-full pt-1">
            <h1 className="text-2xl md:text-3xl font-bold mb-3 text-white">
              {userProfile.name}
            </h1>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/20 text-white text-xs font-semibold mb-3 self-center sm:self-start bg-white/10 dark:bg-slate-800/10">
              <User size={14} />
              {userProfile.role || "User"}
            </div>
            <p className="text-emerald-50 text-sm leading-relaxed max-w-[280px]">
              Selamat datang di SorgumTrace! Terima kasih telah berkontribusi
              dalam mendukung pertanian sorgum yang transparan.
            </p>
          </div>
        </div>

        {/* Right Side: Additional Details */}
        <div className="w-full md:w-auto grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-col gap-5 md:gap-6 z-10 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 sm:border-transparent md:pl-10">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 dark:bg-slate-800/10 flex items-center justify-center text-white shrink-0 border border-white/20">
              <Mail size={18} />
            </div>
            <div className="pt-0.5">
              <div className="text-[12px] text-emerald-100/80 font-medium mb-0.5">
                Email
              </div>
              <div className="text-sm font-semibold text-white">
                {userProfile.email}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/10 dark:bg-slate-800/10 flex items-center justify-center text-white shrink-0 border border-white/20">
              <Calendar size={18} />
            </div>
            <div className="pt-0.5">
              <div className="text-[12px] text-emerald-100/80 font-medium mb-0.5">
                Bergabung sejak
              </div>
              <div className="text-sm font-semibold text-white">
                {userProfile.createdAt ? new Date(userProfile.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : "12 Mei 2024"}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-4 sm:col-span-2 md:col-span-1">
            <div className="w-10 h-10 rounded-xl bg-white/10 dark:bg-slate-800/10 flex items-center justify-center text-white shrink-0 border border-white/20">
              <MapPin size={18} />
            </div>
            <div className="pt-0.5">
              <div className="text-[12px] text-emerald-100/80 font-medium mb-0.5">
                Lokasi
              </div>
              <div className="text-sm font-semibold text-white">
                {userProfile.location}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-72 shrink-0">
          {/* Menu Card */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-200 dark:border-slate-700">
            <h3 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-4 px-4 pt-2">
              Menu Akun
            </h3>
            <div className="space-y-1">
              <button
                onClick={() => {
                  setActiveTab("profil");
                  setIsEditingProfile(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${activeTab === "profil" ? "bg-emerald-50 text-brand" : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:bg-slate-900"}`}
              >
                <User size={18} />
                Profil Saya
              </button>
              <button
                onClick={() => setActiveTab("history")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${activeTab === "history" ? "bg-emerald-50 text-brand" : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:bg-slate-900"}`}
              >
                <ScanSearch size={18} />
                Riwayat Scan
              </button>
              <button
                onClick={() => {
                  setActiveTab("notifikasi");
                  fetchNotifications();
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${activeTab === "notifikasi" ? "bg-emerald-50 text-brand" : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:bg-slate-900"}`}
              >
                <div className="flex items-center gap-3">
                  <Bell size={18} />
                  Notifikasi
                </div>
                {unreadCount > 0 && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setActiveTab("pengaturan")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${activeTab === "pengaturan" ? "bg-emerald-50 text-brand" : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:bg-slate-900"}`}
              >
                <Settings size={18} />
                Pengaturan Akun
              </button>
              <button
                onClick={() => setActiveTab("bantuan")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-colors ${activeTab === "bantuan" ? "bg-emerald-50 text-brand" : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:bg-slate-900"}`}
              >
                <HelpCircle size={18} />
                Bantuan
              </button>
            </div>

            <div className="h-px bg-slate-100 my-4 mx-4"></div>

            <button
              onClick={() => {
                onLogout();
                onNavigate("home");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold text-rose-500 hover:bg-rose-50 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === "profil" && !isEditingProfile && (
            <div className="space-y-8">
              {/* Informasi Akun Card */}
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-bold text-brand mb-6">
                  Informasi Akun
                </h2>

                <div className="flex flex-col md:flex-row gap-8">
                  {/* Left Col */}
                  <div className="flex-1 space-y-8 md:border-r border-slate-100 dark:border-slate-800 md:pr-8">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand flex items-center justify-center shrink-0 border border-emerald-100">
                        <User size={18} />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">
                          Nama Lengkap
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-white text-sm">
                          {userProfile.name}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand flex items-center justify-center shrink-0 border border-emerald-100">
                        <Phone size={18} />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">
                          Nomor Telepon
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-white text-sm">
                          {userProfile.phone}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Col */}
                  <div className="flex-1 space-y-8 flex flex-col justify-between">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand flex items-center justify-center shrink-0 border border-emerald-100">
                        <Mail size={18} />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">
                          Email
                        </div>
                        <div className="font-semibold text-slate-800 dark:text-white text-sm">
                          {userProfile.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-brand flex items-center justify-center shrink-0 border border-emerald-100">
                          <User size={18} />
                        </div>
                        <div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mb-1">
                            Peran
                          </div>
                          <div className="font-semibold text-slate-800 dark:text-white text-sm">
                            {userProfile.role || "User"}
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setIsEditingProfile(true)}
                        className="flex items-center gap-2 px-5 py-2.5 border border-emerald-200 rounded-xl text-sm font-semibold text-brand hover:bg-emerald-50 transition-colors shadow-sm"
                      >
                        <Edit size={16} />
                        Edit Profil
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "profil" && isEditingProfile && (
            <div>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                  Profil Saya
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Kelola informasi profil dan data pribadi Anda.
                </p>
              </div>

              <div className="space-y-6">
                {/* Informasi Pribadi */}
                <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                  <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-6">
                    Informasi Pribadi
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) =>
                          setEditForm({ ...editForm, name: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Tanggal Lahir
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          value={editForm.dob}
                          onChange={(e) =>
                            setEditForm({ ...editForm, dob: e.target.value })
                          }
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium bg-white dark:bg-slate-800 [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full [&::-webkit-calendar-picker-indicator]:cursor-pointer z-10 bg-transparent"
                        />
                        <Calendar
                          size={18}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) =>
                          setEditForm({ ...editForm, email: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Jenis Kelamin
                      </label>
                      <div className="relative">
                        <select
                          value={editForm.gender}
                          onChange={(e) =>
                            setEditForm({ ...editForm, gender: e.target.value })
                          }
                          className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm appearance-none bg-white dark:bg-slate-800 focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium"
                        >
                          <option value="Perempuan">Perempuan</option>
                          <option value="Laki-laki">Laki-laki</option>
                        </select>
                        <ChevronDown
                          size={18}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Nomor Telepon
                      </label>
                      <input
                        type="text"
                        value={editForm.phone}
                        onChange={(e) =>
                          setEditForm({ ...editForm, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium bg-white dark:bg-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                        Lokasi
                      </label>
                      <input
                        type="text"
                        value={editForm.location}
                        onChange={(e) =>
                          setEditForm({ ...editForm, location: e.target.value })
                        }
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium bg-white dark:bg-slate-800"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button
                      onClick={handleSaveProfile}
                      className="bg-brand hover:bg-brand-dark text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-sm"
                    >
                      Simpan Perubahan
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                  {/* Ubah Password */}
                  <div className="lg:col-span-3 bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col">
                    <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-6">
                      Ubah Password
                    </h2>
                    <div className="space-y-5 mb-8">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                          Password Saat Ini
                        </label>
                        <div className="relative">
                          <input
                            type={showOldPassword ? "text" : "password"}
                            placeholder="Masukkan password saat ini"
                            value={passwordForm.old}
                            onChange={(e) => setPasswordForm({ ...passwordForm, old: e.target.value })}
                            className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium placeholder:font-normal placeholder:text-slate-400"
                          />
                          <button
                            type="button"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            onClick={() => setShowOldPassword(!showOldPassword)}
                            tabIndex={-1}
                          >
                            {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                          Password Baru
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            placeholder="Masukkan password baru"
                            value={passwordForm.new}
                            onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
                            className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium placeholder:font-normal placeholder:text-slate-400"
                          />
                          <button
                            type="button"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            tabIndex={-1}
                          >
                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                          Konfirmasi Password Baru
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Konfirmasi password baru"
                            value={passwordForm.confirm}
                            onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                            className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand text-slate-800 dark:text-white font-medium placeholder:font-normal placeholder:text-slate-400"
                          />
                          <button
                            type="button"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            tabIndex={-1}
                          >
                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end mt-auto">
                      <button 
                        type="button"
                        onClick={handleChangePassword}
                        className="bg-brand hover:bg-brand-dark text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-colors shadow-sm"
                      >
                        Ubah Password
                      </button>
                    </div>
                  </div>

                  {/* Foto Profil */}
                  <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col relative overflow-hidden">
                    <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-8">
                      Foto Profil
                    </h2>

                    <div className="flex-1 flex flex-col items-center justify-center -mt-4">
                      {/* Avatar decoration */}
                      <div className="w-48 h-48 rounded-full border border-dashed border-slate-200 dark:border-slate-700 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                      <div className="w-64 h-64 rounded-full border border-dashed border-slate-100 dark:border-slate-800 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>

                      <div className="relative group mb-6 z-10">
                        <div className="w-28 h-28 rounded-full border-4 border-white shadow-md p-1 bg-white dark:bg-slate-800 relative">
                          <div className="w-full h-full rounded-full overflow-hidden border border-slate-200 dark:border-slate-700 text-center flex items-center justify-center bg-slate-50 dark:bg-slate-900">
                            <img
                              src={editForm.image}
                              alt="Profile"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <button className="absolute bottom-1 -right-1 w-8 h-8 bg-brand border-2 border-white rounded-full flex items-center justify-center text-white hover:bg-brand-dark transition-colors shadow-sm group-hover:scale-110 pointer-events-none">
                            <Camera size={14} />
                          </button>
                        </div>
                      </div>

                      <div className="text-center z-10 mb-6">
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 mb-1 font-medium">
                          Format file: JPG, PNG
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                          Ukuran maksimal: 2MB
                        </div>
                      </div>

                      <label className="w-32 py-2.5 rounded-xl text-sm font-bold text-brand border border-emerald-200 hover:bg-emerald-50 transition-colors shadow-sm z-10 bg-white dark:bg-slate-800 text-center cursor-pointer">
                        Ganti Foto
                        <input
                          type="file"
                          accept="image/jpeg,image/png"
                          className="hidden"
                          onChange={handleImageChange}
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifikasi" && (
            <div>
              <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                    Notifikasi
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Lihat informasi terbaru dan pemberitahuan penting dari
                    SorgumTrace.
                  </p>
                </div>
                <button
                  onClick={handleMarkAllAsRead}
                  className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 dark:text-emerald-400 text-xs font-bold rounded-xl border border-emerald-100 dark:border-emerald-500/20 transition-colors self-start sm:self-auto"
                >
                  Tandai semua telah dibaca
                </button>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                <div className="space-y-4">
                  {notificationsList.length === 0 ? (
                    <div className="text-center py-8 text-slate-500 dark:text-slate-400 text-sm font-medium">
                      Belum ada notifikasi.
                    </div>
                  ) : (
                    notificationsList.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => handleNotifClick(notif.id)}
                        className={`flex gap-4 p-4 rounded-xl cursor-pointer transition-colors border border-transparent ${!notif.is_read ? "bg-emerald-50/50 dark:bg-emerald-900/10 hover:bg-emerald-50 dark:hover:bg-emerald-900/20" : "hover:bg-slate-50 dark:hover:bg-slate-800/50"} ${expandedNotif === notif.id ? "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700" : "border-b border-slate-100 dark:border-slate-800 last:border-0"}`}
                      >
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 border transition-colors ${!notif.is_read ? "bg-emerald-100/80 text-brand border-emerald-200" : "bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:border-slate-700"}`}
                        >
                          {notif.title === "Scan Berhasil" ? <Package size={20} /> :
                           notif.title === "Profil Diperbarui" ? <ShieldCheck size={20} /> :
                           <Bell size={20} />}
                        </div>
                        <div className="flex-1 pt-1">
                          <div className="flex items-center justify-between mb-1">
                            <div
                              className={`font-semibold ${!notif.is_read ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}
                            >
                              {notif.title}
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] text-slate-400 font-medium md:hidden">
                                {formatTimeAgo(notif.created_at)}
                              </span>
                              <ChevronDown
                                size={16}
                                className={`text-slate-400 transition-transform duration-300 ${expandedNotif === notif.id ? "rotate-180" : ""}`}
                              />
                            </div>
                          </div>
                          <div
                            className={`text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed overflow-hidden transition-all duration-300 ${expandedNotif === notif.id ? "mt-1" : "max-h-5 line-clamp-1"}`}
                          >
                            {notif.message}
                          </div>
                          {expandedNotif === notif.id && (
                            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-2 duration-300">
                              <span className="text-xs text-slate-400 font-medium hidden md:block">
                                SorgumTrace System
                              </span>
                            </div>
                          )}
                        </div>
                        <div className="hidden md:flex flex-col items-end gap-2 pt-1 shrink-0 ml-4">
                          <span className="text-[11px] text-slate-400 font-medium">
                            {formatTimeAgo(notif.created_at)}
                          </span>
                          {!notif.is_read && (
                            <div className="w-2.5 h-2.5 rounded-full bg-brand"></div>
                          )}
                        </div>
                        {/* Unread indicator for mobile */}
                        {!notif.is_read && (
                          <div className="w-2.5 h-2.5 rounded-full bg-brand absolute top-4 right-4 md:hidden"></div>
                        )}
                      </div>
                    ))
                  )}
                </div>
                <div className="mt-8 text-[13px] text-slate-400 font-medium">
                  Semua notifikasi telah dimuat.
                </div>
              </div>
            </div>
          )}

          {activeTab === "history" && (
            <div>
              <div className="mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                    Riwayat Scan
                  </h1>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">
                    Daftar produk sorgum yang telah Anda scan sebelumnya.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors bg-white dark:bg-slate-800 shadow-sm">
                    <Download size={16} />
                    Download CSV
                  </button>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">Produk</th>
                        <th className="px-6 py-4">Tanggal & Waktu</th>
                        <th className="px-6 py-4">Lokasi Asal</th>
                        <th className="px-6 py-4">Kode Produk</th>
                        <th className="px-6 py-4">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {scanHistory.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-12 h-12 rounded-lg shrink-0 flex items-center justify-center text-white text-[8px] font-bold text-center leading-tight shadow-inner"
                                style={{ backgroundColor: item.imageColor }}
                              >
                                {item.imageText}
                              </div>
                              <div>
                                <h3 className="font-bold text-slate-800 dark:text-white text-sm">
                                  {item.name}
                                </h3>
                                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                                  {item.category}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">{item.date}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{item.time}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-start gap-2">
                              <MapPin size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                              <div>
                                <div className="text-sm font-semibold text-slate-700 dark:text-slate-300">{item.location}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Nusa Tenggara Timur</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/30">
                              {item.code}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => onNavigate("product_journey")}
                              className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 font-semibold text-xs transition-colors"
                            >
                              <Eye size={16} />
                              Lihat Detail
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 border-t border-slate-100 dark:border-slate-700/50 flex items-center justify-center gap-2">
                  <button className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50" disabled>
                    <ChevronLeft size={16} />
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-sm transition-colors">
                    1
                  </button>
                  <button className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 font-medium text-sm hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    2
                  </button>
                  <button className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "pengaturan" && (
            <div>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                  Pengaturan Akun
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Kelola preferensi akun dan keamanan Anda.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  {/* Pengaturan Akun */}
                  <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-6">
                      Pengaturan Akun
                    </h2>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                          Email
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={userProfile.email}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm focus:outline-none"
                        />
                        <p className="text-[10px] text-slate-400 mt-1.5 mx-1 font-medium">
                          Email tidak dapat diubah.
                        </p>
                      </div>

                      {isChangingPassword ? (
                        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-4">
                          <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                              Password Lama
                            </label>
                            <div className="relative">
                              <input
                                type={showOldPassword ? "text" : "password"}
                                value={passwordForm.old}
                                onChange={(e) =>
                                  setPasswordForm({
                                    ...passwordForm,
                                    old: e.target.value,
                                  })
                                }
                                className="w-full pl-4 pr-10 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand"
                              />
                              <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                onClick={() => setShowOldPassword(!showOldPassword)}
                                tabIndex={-1}
                              >
                                {showOldPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2">
                              Password Baru
                            </label>
                            <div className="relative">
                              <input
                                type={showNewPassword ? "text" : "password"}
                                value={passwordForm.new}
                                onChange={(e) =>
                                  setPasswordForm({
                                    ...passwordForm,
                                    new: e.target.value,
                                  })
                                }
                                className="w-full pl-4 pr-10 py-2 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:border-brand"
                              />
                              <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                tabIndex={-1}
                              >
                                {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                              </button>
                            </div>
                          </div>
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => setIsChangingPassword(false)}
                              className="px-4 py-2 text-sm font-semibold text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                            >
                              Batal
                            </button>
                            <button
                              onClick={() => {
                                alert("Password berhasil diubah!");
                                setIsChangingPassword(false);
                                setPasswordForm({ old: "", new: "" });
                              }}
                              className="px-4 py-2 text-sm font-bold text-white bg-brand hover:bg-brand-dark rounded-lg transition-colors"
                            >
                              Simpan
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setIsChangingPassword(true)}
                          className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-brand hover:bg-emerald-50 transition-colors group"
                        >
                          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-brand">
                            Ubah Password
                          </span>
                          <ChevronRight
                            size={18}
                            className="text-slate-400 group-hover:text-brand"
                          />
                        </button>
                      )}

                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 rounded-xl border border-slate-200 dark:border-slate-700 gap-4">
                        <div>
                          <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                            Autentikasi Dua Faktor
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                            Tambahkan lapisan keamanan ekstra untuk melindungi
                            akun Anda.
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            handleUpdatePref("twoFactor", !prefs.twoFactor)
                          }
                          className={`w-10 h-6 rounded-full relative shrink-0 transition-colors ${prefs.twoFactor ? "bg-brand" : "bg-slate-300 dark:bg-slate-600"}`}
                        >
                          <div
                            className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all ${prefs.twoFactor ? "left-5" : "left-1 dark:bg-slate-800"}`}
                          ></div>
                        </button>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-200 mb-2 mt-2">
                          Bahasa
                        </label>
                        <div className="relative">
                          <select
                            value={prefs.language}
                            onChange={(e) => {
                              handleUpdatePref("language", e.target.value);
                              alert(`Bahasa berhasil diubah ke ${e.target.value}`);
                            }}
                            className="w-full px-4 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 appearance-none bg-white dark:bg-slate-800 focus:outline-none focus:border-brand"
                          >
                            <option value="Bahasa Indonesia">
                              Bahasa Indonesia
                            </option>
                            <option value="English">English</option>
                          </select>
                          <ChevronDown
                            size={16}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                          />
                        </div>
                      </div>

                      <button 
                        onClick={() => setShowHistoryModal(true)}
                        className="w-full flex items-start gap-4 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-brand hover:bg-emerald-50 transition-colors group text-left mt-2"
                      >
                        <div className="mt-0.5 text-brand bg-emerald-50 p-1.5 rounded-lg border border-emerald-100 group-hover:bg-white dark:bg-slate-800">
                          <LayoutList size={16} />
                        </div>
                        <div className="flex-1">
                          <div className="text-sm font-bold text-slate-700 dark:text-slate-200 group-hover:text-brand">
                            Riwayat Aktivitas Masuk
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                            Lihat aktivitas login dan perubahan akun Anda.
                          </div>
                        </div>
                        <ChevronRight
                          size={18}
                          className="text-slate-400 group-hover:text-brand mt-1"
                        />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Akun */}
                  <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-6">
                      Akun
                    </h2>

                    <div className="space-y-6 flex flex-col h-[calc(100%-44px)]">
                      <div className="space-y-5">
                        <div className="flex items-center justify-between pb-5 border-b border-slate-100 dark:border-slate-800">
                          <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                            Status Akun
                          </span>
                          <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-100">
                            Aktif
                          </span>
                        </div>

                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                            Bergabung Sejak
                          </span>
                          <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                            {userProfile.createdAt ? new Date(userProfile.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : "12 Mei 2024"}
                          </span>
                        </div>
                      </div>

                      <div className="pt-6 mt-auto">
                        <button
                          onClick={() => {
                            if (
                              window.confirm(
                                "Apakah Anda yakin ingin menghapus akun? Tindakan ini tidak dapat dibatalkan.",
                              )
                            ) {
                              onLogout();
                              onNavigate("home");
                            }
                          }}
                          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-rose-200 text-sm font-bold text-rose-500 hover:bg-rose-50 hover:border-rose-300 transition-colors shadow-sm"
                        >
                          <Trash2 size={16} />
                          Hapus Akun
                        </button>
                        <p className="text-[10px] text-slate-400 text-center mt-3 font-medium">
                          Tindakan ini tidak dapat dibatalkan.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "bantuan" && (
            <div>
              <div className="mb-8">
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                  Bantuan
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-sm">
                  Temukan jawaban atas pertanyaan Anda atau hubungi tim dukungan
                  kami.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-6">
                      Pertanyaan yang Sering Diajukan (FAQ)
                    </h2>

                    <div className="space-y-3">
                      {[
                        {
                          q: "Apa itu SorgumTrace?",
                          a: "SorgumTrace adalah platform traceability berbasis teknologi QR Code untuk produk sorgum.",
                          i: HelpCircle,
                        },
                        {
                          q: "Bagaimana cara scan produk?",
                          a: "Buka menu Scan Produk, arahkan kamera ke QR Code pada kemasan produk.",
                          i: Camera,
                        },
                        {
                          q: "Apa informasi yang bisa saya lihat setelah scan?",
                          a: "Anda dapat melihat informasi produk, asal, petani, proses produksi, hingga distribusi.",
                          i: Eye,
                        },
                        {
                          q: "Apakah data saya aman?",
                          a: "Ya, kami menjaga keamanan data Anda sesuai dengan kebijakan privasi kami.",
                          i: ShieldCheck,
                        },
                        {
                          q: "Bagaimana cara menghubungi dukungan SorgumTrace?",
                          a: "Anda dapat menghubungi kami melalui email, WhatsApp, atau form kontak di samping.",
                          i: Phone,
                        },
                      ].map((faq, index) => (
                        <div
                          key={index}
                          className={`w-full rounded-xl border ${activeFaq === index ? "border-brand bg-emerald-50/50 dark:bg-emerald-900/10" : "border-slate-100 dark:border-slate-800"} transition-all overflow-hidden`}
                        >
                          <button
                            onClick={() =>
                              setActiveFaq(activeFaq === index ? null : index)
                            }
                            className="w-full flex items-center justify-between p-4 group text-left hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                          >
                            <div className="flex items-center gap-4">
                              <div className="text-brand bg-emerald-50 p-1.5 rounded-lg border border-emerald-100 group-hover:bg-white dark:bg-slate-800 transition-colors">
                                <faq.i size={16} />
                              </div>
                              <div
                                className={`text-sm font-bold transition-colors ${activeFaq === index ? "text-brand" : "text-slate-700 dark:text-slate-200 group-hover:text-brand"}`}
                              >
                                {faq.q}
                              </div>
                            </div>
                            <ChevronDown
                              size={18}
                              className={`text-slate-400 group-hover:text-brand transition-transform duration-200 ${activeFaq === index ? "rotate-180 text-brand" : ""}`}
                            />
                          </button>
                          {activeFaq === index && (
                            <div className="px-4 pb-4 pt-1 pl-[60px] animate-in slide-in-from-top-2 fade-in duration-200">
                              <div className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
                                {faq.a}
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-4">
                      Hubungi Kami
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                      Tim kami siap membantu Anda melalui kanal berikut.
                    </p>

                    <div className="space-y-3">
                      <button className="w-full flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-emerald-50 hover:text-brand transition-colors text-left border border-transparent hover:border-emerald-100 group">
                        <div className="text-brand shrink-0 mt-0.5">
                          <Mail size={16} />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 group-hover:text-brand">
                            Email
                          </div>
                          <div className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">
                            support@sorgumtrace.id
                          </div>
                        </div>
                      </button>

                      <button className="w-full flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-emerald-50 hover:text-brand transition-colors text-left border border-transparent hover:border-emerald-100 group">
                        <div className="text-brand shrink-0 mt-0.5">
                          <MessageSquare size={16} />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 group-hover:text-brand">
                            WhatsApp
                          </div>
                          <div className="text-xs font-semibold text-slate-800 dark:text-white mt-0.5">
                            +62 812-3456-7890
                          </div>
                        </div>
                      </button>

                      <button className="w-full flex items-start gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-emerald-50 hover:text-brand transition-colors text-left border border-transparent hover:border-emerald-100 group">
                        <div className="text-brand shrink-0 mt-0.5">
                          <Edit size={16} />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold text-slate-700 dark:text-slate-200 group-hover:text-brand">
                            Formulir Kontak
                          </div>
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                            Kirim pesan melalui formulir
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200 dark:border-slate-700">
                    <h2 className="text-[11px] font-bold text-brand uppercase tracking-wider mb-4">
                      Panduan Penggunaan
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
                      Pelajari cara menggunakan SorgumTrace dengan panduan
                      singkat.
                    </p>

                    <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:border-brand hover:text-brand hover:bg-emerald-50 transition-colors shadow-sm">
                      <BookOpen size={16} />
                      Lihat Panduan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showHistoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-slate-800 rounded-3xl w-full max-w-md shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white">Riwayat Aktivitas Masuk</h3>
              <button 
                onClick={() => setShowHistoryModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
              {activities.length === 0 ? (
                <div className="text-center text-slate-500 dark:text-slate-400 py-6 text-sm font-semibold">
                  Belum ada riwayat aktivitas.
                </div>
              ) : (
                activities.map((log: any, idx: number) => (
                  <div key={log.id || idx} className="flex gap-4 p-4 rounded-xl border border-slate-100 dark:border-slate-700 flex-col sm:flex-row sm:items-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-brand flex items-center justify-center shrink-0">
                      <LayoutList size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800 dark:text-white">{log.activity}</div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        SorgumTrace Web Client
                      </div>
                    </div>
                    <div className="sm:ml-auto text-xs text-slate-400 mt-2 sm:mt-0 whitespace-nowrap">
                      {log.created_at ? new Date(log.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      }) : ""}
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="p-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex justify-end">
              <button 
                onClick={() => setShowHistoryModal(false)}
                className="px-6 py-2.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-sm font-bold rounded-xl transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
