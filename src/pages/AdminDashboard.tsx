import React, { useState, useEffect, useCallback } from "react";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  ScanLine, 
  Bell, 
  Settings, 
  LogOut, 
  Menu,
  X,
  TrendingUp,
  Box,
  Leaf,
  Sprout,
  QrCode,
  UserCog,
  FileText,
  ChevronDown,
  ShieldCheck,
  AlertTriangle,
  Camera,
  Mail,
  Calendar,
  MapPin,
  Eye,
  EyeOff,
  Lock,
  History,
  LockKeyhole,
  CheckCircle2,
  Save,
  ArrowRight,
  Download,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Tag,
  CheckCircle,
  PauseCircle,
  MoreVertical,
  User,
  UserCheck,
  UserX,
  UploadCloud,
  Activity,
  AlertOctagon,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  Printer,
  Minus,
  Shield,
  Link2,
  LogIn,
  BellRing,
  Edit2
} from "lucide-react";
import { ViewState } from "../App";
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as LineTooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell, Tooltip as PieTooltip,
  AreaChart, Area
} from "recharts";
import { getLocalData, saveLocalData, initialProducts, initialFarmers, initialUsers, initialQRs } from "../lib/adminData";

// Scan array dummy data
const initialScans = [
  { id: "s1", no: 1, c: "SGT-TP-042-001", n: "Tepung Sorgum Premium", by: "Budi Santoso", time: "13 Mei 2024", loc: "Bandung", stat: "Berhasil", sCol: "emerald" },
  { id: "s2", no: 2, c: "SGT-BJ-021-002", n: "Biji Sorgum Unggul", by: "Siti Aminah", time: "13 Mei 2024", loc: "Semarang", stat: "Berhasil", sCol: "emerald" },
  { id: "s3", no: 3, c: "SGT-SN-015-003", n: "Snack Sorgum Original", by: "Ahmad Fauzi", time: "12 Mei 2024", loc: "Surabaya", stat: "Berhasil", sCol: "emerald" },
  { id: "s4", no: 4, c: "SGT-TP-041-004", n: "Tepung Sorgum Organik", by: "Rina Mayasari", time: "12 Mei 2024", loc: "Yogyakarta", stat: "Berhasil", sCol: "emerald" },
  { id: "s5", no: 5, c: "SGT-SN-014-005", n: "Stick Sorgum Keju", by: "Dedi K", time: "11 Mei 2024", loc: "Malang", stat: "Gagal", sCol: "rose" },
  { id: "s6", no: 6, c: "SGT-BJ-022-006", n: "Biji Sorgum Merah", by: " Joko A", time: "10 Mei 2024", loc: "Boyolali", stat: "Berhasil", sCol: "emerald" },
  { id: "s7", no: 7, c: "SGT-TP-042-007", n: "Tepung Sorgum Premium", by: "Sri M", time: "10 Mei 2024", loc: "Kendal", stat: "Berhasil", sCol: "emerald" },
  { id: "s8", no: 8, c: "SGT-SN-016-008", n: "Cookies Sorgum Choco", by: "Wati K", time: "09 Mei 2024", loc: "Bantul", stat: "Gagal", sCol: "rose" }
];

const initialNotifs = [
  { id: "n1", type: "system", title: "Sistem Update", desc: "Update versi 2.4.1 selesai", time: "10 menit yang lalu", unread: true },
  { id: "n2", type: "user", title: "User Baru", desc: "Siti Aminah terdaftar sebagai Petani", time: "1 jam yang lalu", unread: true },
  { id: "n3", type: "scan", title: "Scan Mencurigakan", desc: "Lokasi scan tidak wajar di Jakarta", time: "3 jam yang lalu", unread: false },
  { id: "n4", type: "alert", title: "Stok Menipis", desc: "Biji Sorgum Unggul (Batch SGT-BJ-021)", time: "Kemarin, 14:20", unread: false },
  { id: "n5", type: "system", title: "Backup Selesai", desc: "Database berhasil di-backup rutin", time: "Kemarin, 02:00", unread: false },
  { id: "n6", type: "scan", title: "Scan Gagal", desc: "QR Code tidak valid dipindai", time: "12 Mei, 10:15", unread: false },
  { id: "n7", type: "user", title: "User Dinonaktifkan", desc: "Dedi Kurniawan dinonaktifkan Admin", time: "11 Mei, 16:30", unread: false },
  { id: "n8", type: "alert", title: "Laporan Baru", desc: "Laporan bulanan April 2024 siap diunduh", time: "10 Mei, 09:00", unread: false }
];

const initialReports = [
  { id: "r1", no: 1, type: "Laporan Scan Produk", desc: "Laporan aktivitas scan produk selama periode tertentu", period: "01 Mei 2024 - 31 Mei 2024", by: "Admin SorgumTrace", time: "31 Mei 2024, 10:30 WIB", iconType: "FileText", tCol: "emerald" },
  { id: "r2", no: 2, type: "Laporan Produk", desc: "Laporan data produk yang terdaftar", period: "01 Mei 2024 - 31 Mei 2024", by: "Admin SorgumTrace", time: "31 Mei 2024, 10:15 WIB", iconType: "FileText", tCol: "emerald" },
  { id: "r3", no: 3, type: "Laporan Petani", desc: "Laporan data petani dan wilayah", period: "01 Mei 2024 - 31 Mei 2024", by: "Admin SorgumTrace", time: "31 Mei 2024, 09:45 WIB", iconType: "Users", tCol: "orange" },
  { id: "r4", no: 4, type: "Laporan QR Code", desc: "Laporan pembuatan QR Code produk", period: "01 Mei 2024 - 31 Mei 2024", by: "Admin SorgumTrace", time: "31 Mei 2024, 09:30 WIB", iconType: "QrCode", tCol: "blue" },
  { id: "r5", no: 5, type: "Laporan Aktivitas Sistem", desc: "Laporan aktivitas sistem secara keseluruhan", period: "01 Mei 2024 - 31 Mei 2024", by: "Admin SorgumTrace", time: "31 Mei 2024, 09:00 WIB", iconType: "Activity", tCol: "purple" },
  { id: "r6", no: 6, type: "Laporan Keamanan", desc: "Laporan insiden keamanan sistem", period: "01 Mei 2024 - 31 Mei 2024", by: "Admin SorgumTrace", time: "01 Jun 2024, 10:00 WIB", iconType: "ShieldCheck", tCol: "rose" }
];

interface AdminDashboardProps {
  onNavigate: (view: ViewState) => void;
  onLogout: () => void;
  userProfile: any;
  onUpdateProfile?: (profile: any) => void;
}

const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };
      img.onerror = reject;
      img.src = event.target?.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

export default function AdminDashboard({ onNavigate, onLogout, userProfile, onUpdateProfile }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const openSidebar = useCallback(() => {
    setIsSidebarOpen(true);
  }, []);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  // States for CRUD
  const [products, setProducts] = useState<any[]>(getLocalData("admin_products", initialProducts));
  const [farmers, setFarmers] = useState<any[]>(getLocalData("admin_farmers", initialFarmers));
  const [users, setUsers] = useState<any[]>(getLocalData("admin_users", initialUsers));
  const [qrs, setQrs] = useState<any[]>(getLocalData("admin_qrs", initialQRs));
  const [scans, setScans] = useState<any[]>([]);
  const [notifs, setNotifs] = useState<any[]>(initialNotifs);
  const [reports, setReports] = useState<any[]>(initialReports);

  const [localProfile, setLocalProfile] = useState<any>(userProfile);
  const [activities, setActivities] = useState<any[]>([]);
  const [stats, setStats] = useState({
    total: 1248,
    active: 1156,
    inactive: 92,
    categories: 8
  });
  
  const [passwordForm, setPasswordForm] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
        setLocalProfile(mappedProfile);
        if (onUpdateProfile) {
          onUpdateProfile(mappedProfile);
        }
      }
    } catch (e) {
      console.error("Failed to fetch profile in admin dashboard", e);
    }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch("/api/products/stats");
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.error("Failed to fetch product stats:", e);
    }
  };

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
      console.error("Failed to fetch activities in admin dashboard", e);
    }
  };

  const handleSaveProfile = async () => {
    try {
      const token = localStorage.getItem("authToken");
      const payload = {
        nama_lengkap: localProfile.name,
        tanggal_lahir: localProfile.dob || null,
        jenis_kelamin: localProfile.gender || "Laki-laki",
        nomor_telepon: localProfile.phone,
        lokasi: localProfile.location,
        foto_profil: localProfile.image || null,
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
        showToast("Profil berhasil diperbarui!", "success");
        await fetchProfile();
        await fetchActivities();
      } else {
        const errData = await res.json().catch(() => ({}));
        showToast("Gagal menyimpan profil: " + (errData.message || res.statusText), "error");
      }
    } catch (err: any) {
      console.error(err);
      showToast("Terjadi kesalahan saat menyimpan profil: " + err.message, "error");
    }
  };

  const handleUpdatePassword = async () => {
    if (!passwordForm.oldPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      showToast("Harap isi semua input password!", "error");
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      showToast("Password baru dan konfirmasi password tidak cocok!", "error");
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
          oldPassword: passwordForm.oldPassword,
          newPassword: passwordForm.newPassword
        })
      });
      
      const data = await res.json();
      if (res.ok) {
        showToast("Password berhasil diubah!", "success");
        setPasswordForm({ oldPassword: "", newPassword: "", confirmPassword: "" });
        await fetchActivities();
      } else {
        showToast("Gagal mengubah password: " + (data.message || res.statusText), "error");
      }
    } catch (err: any) {
      console.error(err);
      showToast("Terjadi kesalahan saat mengubah password.", "error");
    }
  };

  const formatJoinDate = (dateString?: string) => {
    if (!dateString) return "12 Mei 2024";
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "12 Mei 2024";
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  };

  const fetchProducts = async (search = "", category = "Semua", status = "Semua") => {
    try {
      const catParam = category === "Semua Kategori" ? "Semua" : category;
      const statusParam = status === "Semua Status" ? "Semua" : status;
      const res = await fetch(`/api/products?search=${encodeURIComponent(search)}&category=${encodeURIComponent(catParam)}&status=${encodeURIComponent(statusParam)}`);
      if (res.ok) {
        const data = await res.json();
        const mapped = data.map((p: any) => ({
          id: p.id,
          name: p.name,
          cat: p.category || '-',
          code: p.batchNumber || p.id,
          date: new Date(p.createdAt || new Date()).toLocaleDateString("id-ID", {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }),
          stat: p.status || 'Menunggu',
          w: p.weight || '1 kg',
          type: (p.status || '').toLowerCase() === 'terverifikasi' ? 'success' : ((p.status || '').toLowerCase() === 'nonaktif' ? 'error' : 'warning'),
          ...p
        }));
        // sort by id desc
        mapped.sort((a: any, b: any) => b.id - a.id);
        setProducts(mapped);
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Fetch scan history on component mount
  useEffect(() => {
    const fetchScans = async () => {
      try {
        const token = localStorage.getItem("authToken");
        const res = await fetch('/api/scans/history', {
          headers: {
            ...(token ? { "Authorization": `Bearer ${token}` } : {})
          }
        });
        if (res.ok) {
          const data = await res.json();
          setScans(data);
        } else {
          console.error('Failed to fetch scan history', res.status);
        }
      } catch (err) {
        console.error('Error fetching scan history', err);
      }
    };
    fetchScans();
    fetchProfile();
    fetchActivities();
    fetchStats();
  }, []);

  // Screen-size resize listener to automatically close the mobile sidebar on desktop widths
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Modals state
  const [modalType, setModalType] = useState<string | null>(null);
  const [modalEntity, setModalEntity] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState("");
  const [filter1, setFilter1] = useState("Semua");
  const [filter2, setFilter2] = useState("Semua");

  // QR Gen form
  const [qrInputProduct, setQrInputProduct] = useState("");
  const [qrInputBatch, setQrInputBatch] = useState("");
  const [qrInputAmount, setQrInputAmount] = useState(100);

  // Pagination
  const [page, setPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Fetch products when activeTab, searchQuery, filter1, or filter2 changes
  React.useEffect(() => {
    fetchProducts(searchQuery, filter1, filter2);
  }, [activeTab, searchQuery, filter1, filter2]);

  const showToast = (message: string, type: 'success' | 'error') => {
    setToast({message, type});
    setTimeout(() => setToast(null), 3000);
  };


  React.useEffect(() => {
    setPage(1);
  }, [searchQuery, filter1, filter2, activeTab]);

  // Derived state filtering for products
  const filteredProducts = products.filter(p => {
    return (filter1 === "Semua" || p.cat === filter1) &&
           (filter2 === "Semua" || p.stat === filter2) &&
           (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.code.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const currentProducts = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalProductPages = Math.ceil(filteredProducts.length / itemsPerPage);

  // Derived state filtering for farmers
  const filteredFarmers = farmers.filter(f => {
    return (filter1 === "Semua" || f.cat === filter1) &&
           (filter2 === "Semua" || f.stat === filter2) &&
           (f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.loc.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const currentFarmers = filteredFarmers.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalFarmerPages = Math.ceil(filteredFarmers.length / itemsPerPage);

  // Derived state filtering for users
  const filteredUsers = users.filter(u => {
    return (filter1 === "Semua" || u.role === filter1) &&
           (filter2 === "Semua" || u.stat === filter2) &&
           (u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const currentUsers = filteredUsers.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalUserPages = Math.ceil(filteredUsers.length / itemsPerPage);

  // Derived state filtering for qrs
  const filteredQrs = qrs.filter(q => {
    return (filter1 === "Semua" || q.stat === filter1) &&
           (q.name.toLowerCase().includes(searchQuery.toLowerCase()) || q.code.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const currentQrs = filteredQrs.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalQrPages = Math.ceil(filteredQrs.length / itemsPerPage);

  // Derived state filtering for scans
  const filteredScans = scans.filter(s => {
    return (filter1 === "Semua" || s.stat === filter1) &&
           (s.n.toLowerCase().includes(searchQuery.toLowerCase()) || s.c.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const currentScans = filteredScans.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalScanPages = Math.ceil(filteredScans.length / itemsPerPage);

  // Derived state filtering for notifs
  const filteredNotifs = notifs.filter(n => {
    return (filter1 === "Semua" || (filter1 === "Belum Dibaca" ? n.unread : filter1 === "Sudah Dibaca" ? !n.unread : true)) &&
           (n.title.toLowerCase().includes(searchQuery.toLowerCase()) || n.desc.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const currentNotifs = filteredNotifs.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalNotifPages = Math.ceil(filteredNotifs.length / itemsPerPage);

  // Derived state for reports
  const filteredReports = reports.filter(r => {
    return (filter1 === "Semua" || filter1 === "Semua Laporan" || r.type === filter1) &&
           (r.type.toLowerCase().includes(searchQuery.toLowerCase()) || r.desc.toLowerCase().includes(searchQuery.toLowerCase()));
  });
  const currentReports = filteredReports.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalReportPages = Math.ceil(filteredReports.length / itemsPerPage);

  const handleSaveData = async () => {
    setIsSaving(true);
    if (modalEntity === "produk") {
      if (modalType !== "delete" && !formData.name) {
         showToast("Nama produk tidak boleh kosong.", "error");
         setIsSaving(false);
         return;
      }
      try {
        const token = localStorage.getItem("authToken");
        let method = "POST";
        let url = "/api/products";
        if (modalType === "delete") {
            method = "DELETE";
            url = `/api/products/${editData.id}`;
        } else if (modalType === "edit") {
            method = "PUT";
            url = `/api/products/${editData.id}`;
        }

        const body = (modalType === "add" || modalType === "edit") ? JSON.stringify({
            name: formData.name,
            category: formData.cat,
            batchNumber: formData.code,
            weight: formData.w,
            status: formData.stat || 'Terverifikasi',
            description: formData.description,
            imageUrl: formData.imageUrl
        }) : undefined;

        const res = await fetch(url, {
             method,
             headers: {
                 "Content-Type": "application/json",
                 ...(token ? {"Authorization": `Bearer ${token}`} : {})
             },
             body
        });

        if (!res.ok) {
           const errData = await res.json().catch(() => ({}));
           console.error("Failed to save product", errData);
           showToast("Gagal menyimpan produk: " + (errData.error || errData.message || res.statusText), "error");
           setIsSaving(false);
           return;
        }
        
        const resData = await res.json().catch(() => ({}));
        showToast(resData.message || "Berhasil menyimpan produk!", "success");
        await fetchProducts(searchQuery, filter1, filter2);
        await fetchStats();
        setModalType(null);
      } catch (err: any) {
          console.error(err);
          showToast("Gagal menghubungi server. Periksa koneksi internet atau ukuran foto Anda: " + err.message, "error");
      }
      setIsSaving(false);
      return;
    }

    let list: any[], setList: any, key: string;
    if (modalEntity === "petani") { list = farmers; setList = setFarmers; key = "admin_farmers"; }
    else if (modalEntity === "kelola_user") { list = users; setList = setUsers; key = "admin_users"; }
    else if (modalEntity === "generate_qr") { list = qrs; setList = setQrs; key = "admin_qrs"; }
    else return;

    let newList;
    if (modalType === "delete") {
      newList = list.filter(item => item.id !== editData.id);
    } else if (modalType === "edit") {
      newList = list.map(item => item.id === editData.id ? { ...item, ...formData } : item);
    } else if (modalType === "add") {
      newList = [{ ...formData, id: Date.now().toString(), date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) }, ...list];
    } else return;
    
    setList(newList);
    saveLocalData(key, newList);
    setModalType(null);
  };

  const handleGenerateQR = () => {
    if (!qrInputProduct) return;
    const newQR = {
      id: Date.now().toString(),
      name: qrInputProduct,
      code: qrInputBatch || `SGT-QR-${Math.floor(Math.random() * 1000)}`,
      amount: qrInputAmount,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      by: "Admin SorgumTrace",
      stat: "Selesai"
    };
    const newList = [newQR, ...qrs];
    setQrs(newList);
    saveLocalData("admin_qrs", newList);
    setQrInputProduct("");
    setQrInputBatch("");
    setQrInputAmount(100);
  };

  const menuItems: { id: string, label: string, icon: any, badge?: number }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "produk", label: "Produk", icon: Package },
    { id: "petani", label: "Data Petani", icon: Users },
    { id: "scan", label: "Scan Produk", icon: ScanLine },
    { id: "generate_qr", label: "Generate QR", icon: QrCode },
    { id: "notifikasi", label: "Notifikasi", icon: Bell },
    { id: "kelola_user", label: "Kelola User", icon: UserCog },
    { id: "laporan", label: "Laporan", icon: FileText },
    { id: "pengaturan", label: "Pengaturan", icon: Settings },
  ];

  const activityData = [
    { name: 'Des 2023', scan: 1000, terverifikasi: 2000, petani: 500 },
    { name: 'Jan 2024', scan: 4000, terverifikasi: 2500, petani: 1000 },
    { name: 'Feb 2024', scan: 4000, terverifikasi: 2500, petani: 1000 },
    { name: 'Mar 2024', scan: 5500, terverifikasi: 3500, petani: 1500 },
    { name: 'Apr 2024', scan: 6000, terverifikasi: 4000, petani: 2200 },
    { name: 'Mei 2024', scan: 7500, terverifikasi: 5000, petani: 3000 },
  ];

  const donutData = [
    { name: 'Tepung Sorgum', value: 45, color: '#059669' }, // emerald-600
    { name: 'Biji Sorgum', value: 30, color: '#84cc16' },   // lime-500
    { name: 'Snack Sorgum', value: 15, color: '#eab308' },  // yellow-500
    { name: 'Lainnya', value: 10, color: '#cbd5e1' },      // slate-300
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-4 right-4 z-50 animate-in fade-in slide-in-from-top-2">
          <div className={`px-6 py-4 rounded-xl shadow-lg flex items-center gap-3 ${
            toast.type === 'success' 
              ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-500/10 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20' 
              : 'bg-rose-50 text-rose-800 dark:bg-rose-500/10 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20'
          }`}>
            <span className="font-semibold text-sm">{toast.message}</span>
            <button onClick={() => setToast(null)} className="ml-2 hover:opacity-75">
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden transition-opacity"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar - Dark Green Brand */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-[#0a3f2d] dark:bg-slate-900 border-r border-[#0a3f2d] dark:border-slate-800 
        transform transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 flex flex-col shadow-xl lg:shadow-none
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex-1 flex flex-col h-full overflow-y-auto">
          {/* Logo Area */}
          <div className="h-24 flex flex-col justify-center px-6 border-b border-white/5 dark:border-slate-800 shrink-0">
            <div className="flex items-center gap-2">
              <Sprout size={28} className="text-white" />
              <span className="text-2xl font-bold text-white">Sorgum<span className="text-emerald-400">Trace</span></span>
            </div>
            <div className="text-xs font-medium text-white/50 pl-9">Admin Panel</div>
          </div>
          
          <button 
            onClick={closeSidebar}
            className="absolute top-5 right-4 lg:hidden text-white/50 hover:text-white"
          >
            <X size={24} />
          </button>

          {/* Nav Items */}
          <div className="flex-1 py-6 px-4 space-y-1">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    closeSidebar();
                  }}
                  className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive 
                      ? "bg-emerald-600/90 text-white shadow-sm" 
                      : "text-white/70 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <item.icon size={20} className={isActive ? "text-emerald-50" : ""} />
                    {item.label}
                  </div>
                  {item.badge && (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                      isActive ? "bg-white text-emerald-600" : "bg-red-500 text-white"
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="p-4 border-t border-white/5 dark:border-slate-800 shrink-0">
            <button
              onClick={() => {
                onLogout();
                onNavigate("home");
              }}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-rose-300 hover:bg-rose-500/20 hover:text-rose-200 transition-colors"
            >
              <LogOut size={20} />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        {/* Header */}
        <header className="h-[76px] bg-white dark:bg-slate-800 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between px-4 lg:px-8 shrink-0 sticky top-0 z-30 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={openSidebar}
              className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-bold text-slate-800 dark:text-white capitalize tracking-tight flex items-center gap-3">
              {activeTab === 'dashboard' ? 'Dashboard' : activeTab.replace('_', ' ')}
            </h1>
          </div>

          <div className="flex items-center gap-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 p-2 rounded-xl transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden ring-2 ring-emerald-500/20">
                <img
                  src={localProfile?.image || localProfile?.foto_profil || userProfile.image || userProfile.foto_profil || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'}
                  onError={(e) => { e.currentTarget.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'; }}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left hidden md:block">
                <div className="text-sm font-bold text-slate-800 dark:text-white">
                  {localProfile?.name || userProfile.name}
                </div>
                <div className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-500">
                  {localProfile?.role || userProfile.role || 'user'}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 p-4 lg:p-8 bg-slate-50/50 dark:bg-slate-900/50">
          {activeTab === "dashboard" && (
            <div className="space-y-6 max-w-7xl mx-auto">
              {/* Greeting */}
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                  Halo, Admin! 👋
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  Selamat datang di dashboard SorgumTrace. Kelola supply chain sorgum dengan mudah.
                </p>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {[
                  { title: "Total Produk", value: "1,248", up: true, pct: "12%", sub: "Dari seluruh produk", icon: Box, col: "bg-emerald-50 text-emerald-600" },
                  { title: "Total Petani", value: "342", up: true, pct: "8%", sub: "Terdaftar dalam sistem", icon: Users, col: "bg-blue-50 text-blue-600" },
                  { title: "Total Scan QR", value: "15,892", up: true, pct: "28%", sub: "Scan produk dilakukan", icon: ScanLine, col: "bg-purple-50 text-purple-600" },
                  { title: "Produk Terverifikasi", value: "1,102", up: true, pct: "15%", sub: "Produk terverifikasi", icon: ShieldCheck, col: "bg-emerald-50 text-emerald-600" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex flex-col justify-between">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${stat.col} dark:bg-opacity-20`}>
                        <stat.icon size={24} />
                      </div>
                      <div className="text-right">
                        <h3 className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">{stat.title}</h3>
                        <span className={`flex items-center justify-end gap-1 text-xs font-bold ${stat.up ? 'text-emerald-500' : 'text-rose-500'}`}>
                          {stat.up ? <TrendingUp size={14} /> : <TrendingUp size={14} className="rotate-180" />}
                          {stat.pct}
                        </span>
                      </div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold text-slate-800 dark:text-white leading-none">{stat.value}</div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-2 font-medium">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white">
                      Grafik Aktivitas <span className="text-slate-400 font-medium text-sm">(6 Bulan Terakhir)</span>
                    </h3>
                    <select className="text-sm font-semibold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
                      <option>6 Bulan</option>
                      <option>1 Tahun</option>
                    </select>
                  </div>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={activityData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={(val) => val >= 1000 ? `${val/1000}K` : val} />
                        <LineTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                        <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 600, color: '#475569', paddingTop: '10px' }} />
                        <Line type="monotone" name="Scan Produk" dataKey="scan" stroke="#10B981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        <Line type="monotone" name="Produk Terverifikasi" dataKey="terverifikasi" stroke="#3B82F6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} />
                        <Line type="monotone" name="Petani Terdaftar" dataKey="petani" stroke="#F59E0B" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6 flex flex-col items-center">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white w-full text-left mb-6">
                    Distribusi Kategori Produk
                  </h3>
                  <div className="h-[200px] w-full relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={donutData}
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={2}
                          dataKey="value"
                          stroke="none"
                        >
                          {donutData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <PieTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xs text-slate-500 font-semibold mb-0.5">Total</span>
                      <span className="text-xl font-bold text-slate-800 dark:text-white">1,248</span>
                    </div>
                  </div>
                  <div className="w-full mt-6 space-y-3">
                    {donutData.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="font-semibold text-slate-700 dark:text-slate-200">{item.name}</span>
                        </div>
                        <span className="font-bold text-slate-800 dark:text-white">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tables Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100 dark:border-slate-700/50 flex justify-between items-center">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white">Produk Terbaru</h3>
                    <button className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-100 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors">
                      Lihat Semua
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                      <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                        <tr>
                          <th className="px-6 py-4 rounded-tl-lg">Produk</th>
                          <th className="px-6 py-4">Kategori</th>
                          <th className="px-6 py-4">Batch / Kode</th>
                          <th className="px-6 py-4">Tanggal</th>
                          <th className="px-6 py-4 rounded-tr-lg">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                        {products.slice(0, 5).map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center shrink-0">
                                  <Box size={16} className="text-orange-600 dark:text-orange-400" />
                                </div>
                                <span className="font-semibold text-slate-800 dark:text-slate-200">{row.name}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.cat}</td>
                            <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.code}</td>
                            <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.date}</td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                                row.type === 'success' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                                row.type === 'warning' ? 'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400' :
                                'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400'
                              }`}>
                                {row.stat}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Activity List */}
                <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                  <div className="p-6 border-b border-slate-100 dark:border-slate-700/50 flex justify-between items-center">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white">Aktivitas Terbaru</h3>
                    <button className="text-xs font-bold text-emerald-600 border border-emerald-100 dark:border-emerald-500/20 px-3 py-1.5 rounded-lg hover:bg-emerald-50 text-emerald-600 dark:text-emerald-400 dark:hover:bg-emerald-500/10 transition-colors">
                      Lihat Semua
                    </button>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-700/50 flex-1 overflow-y-auto">
                    {[
                      { title: "Batch #1042 berhasil diverifikasi", sub: "Produk Tepung Sorgum Premium", time: "2 jam yang lalu", icon: Leaf, type: "success" },
                      { title: "Budi Santoso mendaftarkan 100kg Sorgum", sub: "Petani baru terdaftar", time: "5 jam yang lalu", icon: Users, type: "info" },
                      { title: "QR Code produk SGT-TP-041 di-scan", sub: "Lokasi: Bandung, Jawa Barat", time: "6 jam yang lalu", icon: QrCode, type: "neutral" },
                      { title: "Laporan scan produk anomali terdeteksi", sub: "Produk Biji Sorgum Unggul (Batch #1021)", time: "1 hari yang lalu", icon: AlertTriangle, type: "error" },
                      { title: "Laporan bulanan Mei 2024 telah dibuat", sub: "Total 1,248 produk dalam laporan", time: "1 hari yang lalu", icon: FileText, type: "warning" },
                    ].map((activity, i) => (
                      <div key={i} className="p-5 flex items-start gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-colors">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          activity.type === 'success' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' :
                          activity.type === 'info' ? 'bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400' :
                          activity.type === 'error' ? 'bg-rose-100 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400' :
                          activity.type === 'warning' ? 'bg-orange-100 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400' :
                          'bg-purple-100 text-purple-600 dark:bg-purple-500/20 dark:text-purple-400'
                        }`}>
                          <activity.icon size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">{activity.title}</div>
                          <div className="text-[11px] text-slate-500 mt-1 truncate">{activity.sub}</div>
                        </div>
                        <div className="text-[11px] font-medium text-slate-400 shrink-0 mt-0.5">{activity.time}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "produk" && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Manajemen Produk</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Kelola seluruh data produk sorgum yang tersedia dalam sistem.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 text-sm font-bold rounded-xl border border-emerald-200 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors">
                    <Download size={16} />
                    Export Excel
                  </button>
                  <button onClick={() => { 
                    const autoCode = "PRD-" + Math.floor(Math.random() * 100000).toString().padStart(5, "0");
                    setFormData({ code: autoCode }); 
                    setModalEntity("produk"); 
                    setModalType("add"); 
                  }} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm">
                    <Plus size={16} />
                    Tambah Produk
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {[
                  { 
                    title: "Total Produk", 
                    value: stats.total.toLocaleString("id-ID"), 
                    sub: "Produk terdaftar", 
                    icon: Box, 
                    col: "bg-emerald-50 text-emerald-600" 
                  },
                  { 
                    title: "Produk Aktif", 
                    value: stats.active.toLocaleString("id-ID"), 
                    // Formula from prompt: ((stats.active / stats.total) * 180).toFixed(1)}%
                    sub: `${stats.total > 0 ? ((stats.active / stats.total) * 100).toFixed(1) : "0"}% dari total`, 
                    icon: CheckCircle, 
                    col: "bg-emerald-50 text-emerald-600" 
                  },
                  { 
                    title: "Produk Nonaktif", 
                    value: stats.inactive.toLocaleString("id-ID"), 
                    // Formula from prompt: ((stats.inactive / stats.total) * 180).toFixed(1)}%
                    sub: `${stats.total > 0 ? ((stats.inactive / stats.total) * 100).toFixed(1) : "0"}% dari total`, 
                    icon: PauseCircle, 
                    col: "bg-amber-50 text-amber-600" 
                  },
                  { 
                    title: "Kategori Produk", 
                    value: stats.categories.toLocaleString("id-ID"), 
                    sub: "Kategori berbeda", 
                    icon: Tag, 
                    col: "bg-purple-50 text-purple-600" 
                  },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.col} dark:bg-opacity-10`}>
                      <stat.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">{stat.title}</h3>
                      <div className="text-2xl font-bold text-slate-800 dark:text-white leading-none">{stat.value}</div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Data Table Container */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm flex flex-col">
                {/* Header Actions */}
                <div className="p-4 lg:p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col gap-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Daftar Produk</h3>
                  <div className="relative w-full">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input 
                      type="text"
                      placeholder="Cari produk..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-700 dark:text-slate-200"
                    />
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Foto</th>
                        <th className="px-6 py-4">Nama Produk</th>
                        <th className="px-6 py-4">Kategori</th>
                        <th className="px-6 py-4">Kode Produk</th>
                        <th className="px-6 py-4">Berat</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Tanggal Dibuat</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {currentProducts.map((row, i) => (
                        <tr key={row.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{(page - 1) * itemsPerPage + i + 1}</td>
                          <td className="px-6 py-4">
                            {row.imageUrl ? (
                                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 overflow-hidden">
                                  <img src={row.imageUrl} alt={row.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                                </div>
                            ) : (
                                <div className="w-10 h-10 rounded-lg bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center shrink-0">
                                    <Box size={18} className="text-orange-600 dark:text-orange-400" />
                                </div>
                            )}
                          </td>
                          <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">{row.name}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.cat}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.code}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.berat || '1 kg'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                              row.type === 'success' || row.stat === 'Terverifikasi' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                              row.stat === 'Nonaktif' ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400' :
                              'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
                            }`}>
                              {row.stat}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.date}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => { setEditData(row); setModalEntity("produk"); setModalType("view"); }} className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 flex items-center justify-center hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors">
                                <Eye size={16} />
                              </button>
                              <button onClick={() => { setEditData(row); setFormData(row); setModalEntity("produk"); setModalType("edit"); }} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors">
                                <Edit size={16} />
                              </button>
                              <button onClick={async () => {
                                if (window.confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
                                  try {
                                    const token = localStorage.getItem("authToken");
                                    const res = await fetch(`/api/products/${row.id}`, {
                                      method: "DELETE",
                                      headers: {
                                          "Content-Type": "application/json",
                                          ...(token ? {"Authorization": `Bearer ${token}`} : {})
                                      }
                                    });
                                    if (res.ok) {
                                      showToast("Produk berhasil dihapus!", "success");
                                      await fetchProducts(searchQuery, filter1, filter2);
                                      await fetchStats();
                                    } else {
                                      const errData = await res.json().catch(() => ({}));
                                      showToast("Gagal menghapus produk: " + (errData.message || errData.error || res.statusText), "error");
                                    }
                                  } catch (err: any) {
                                    console.error(err);
                                    showToast("Gagal menghubungi server: " + err.message, "error");
                                  }
                                }
                              }} className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400 flex items-center justify-center hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Menampilkan {filteredProducts.length === 0 ? 0 : (page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredProducts.length)} dari {filteredProducts.length} produk
                  </span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button 
                      onClick={() => setPage(page - 1)} 
                      disabled={page === 1}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50" 
                    >
                      <ChevronDown size={16} className="rotate-90" />
                    </button>
                    {Array.from({ length: totalProductPages }, (_, i) => i + 1).map(p => (
                      <button 
                        key={p} 
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg border ${page === p ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'} flex items-center justify-center font-bold text-sm`}
                      >
                        {p}
                      </button>
                    ))}
                    <button 
                      onClick={() => setPage(page + 1)} 
                      disabled={page === totalProductPages || totalProductPages === 0}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="-rotate-90" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "scan" && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Scan & Trace Produk</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  Pindai QR Code produk sorgum untuk melihat informasi traceability dan riwayat pergerakan.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column - Scanner */}
                <div className="lg:col-span-1 border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 rounded-2xl shadow-sm p-6 lg:p-8 flex flex-col h-full">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Pindai QR Code Produk</h3>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4 mb-6">
                      <div className="w-16 h-16 rounded-2xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center mb-2">
                        <ScanLine size={32} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Klik untuk mengaktifkan kamera</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">atau drag & drop gambar QR Code</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm">
                        <Camera size={16} />
                        Aktifkan Kamera
                      </button>
                      <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-300 text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-700 transition-colors">
                        <UploadCloud size={16} />
                        Upload Gambar
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right Column - Stats & Chart */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Stats Card */}
                  <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6 lg:p-8">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white">Ringkasan Scan</h3>
                      <select className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-8" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '14px', backgroundPosition: 'right 8px center' }}>
                        <option>7 Hari Terakhir</option>
                        <option>30 Hari Terakhir</option>
                        <option>Bulan Ini</option>
                      </select>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {[
                        { title: "Total Scan", value: "1,248", trend: "18.2%", up: true, sub: "dari minggu lalu", icon: Box, col: "bg-emerald-50 text-emerald-600" },
                        { title: "Scan Berhasil", value: "1,186", trend: null, sub: "95.0% dari total scan", icon: Activity, col: "bg-blue-50 text-blue-600" },
                        { title: "Scan Gagal", value: "62", trend: null, sub: "5.0% dari total scan", icon: AlertOctagon, col: "bg-orange-50 text-orange-600" },
                        { title: "Produk Unik", value: "342", trend: null, sub: "Produk berbeda", icon: Tag, col: "bg-purple-50 text-purple-600" },
                      ].map((stat, i) => (
                        <div key={i}>
                          <div className="flex items-center gap-3 mb-3">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${stat.col} dark:bg-opacity-10`}>
                              <stat.icon size={20} />
                            </div>
                            <h4 className="text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">{stat.title}</h4>
                          </div>
                          <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1.5">{stat.value}</div>
                          <div className="flex items-center text-[11px] font-medium">
                            {stat.trend && (
                              <span className={`flex items-center mr-1 ${stat.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                                {stat.up ? <ArrowUpRight size={12} className="mr-0.5" /> : <ArrowDownRight size={12} className="mr-0.5" />}
                                {stat.trend}
                              </span>
                            )}
                            <span className="text-slate-400 dark:text-slate-500">{stat.sub}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Chart Card */}
                  <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6 lg:p-8">
                    <h3 className="text-base font-bold text-slate-800 dark:text-white mb-6">Grafik Scan <span className="text-slate-400 font-medium">(7 Hari Terakhir)</span></h3>
                    <div className="h-48 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={[
                          { name: '7 Mei', total: 110 },
                          { name: '8 Mei', total: 150 },
                          { name: '9 Mei', total: 200 },
                          { name: '10 Mei', total: 170 },
                          { name: '11 Mei', total: 220 },
                          { name: '12 Mei', total: 180 },
                          { name: '13 Mei', total: 240 },
                        ]}>
                          <defs>
                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                          <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                            dy={10}
                          />
                          <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                            dx={-10}
                          />
                          <LineTooltip 
                            contentStyle={{ 
                              backgroundColor: '#fff', 
                              borderRadius: '12px', 
                              border: '1px solid #e2e8f0', 
                              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                              fontWeight: 600,
                              fontSize: '12px'
                            }} 
                            itemStyle={{ color: '#10b981', fontWeight: 600 }}
                          />
                          <Area type="monotone" dataKey="total" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm flex flex-col">
                <div className="p-4 lg:p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Riwayat Scan Terbaru</h3>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="relative w-full sm:w-auto">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari kode produk / nama produk..."
                        className="w-full sm:w-80 pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-700 dark:text-slate-200"
                      />
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <div className="relative flex-1 sm:flex-none">
                        <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <select 
                          value={filter2}
                          onChange={(e) => setFilter2(e.target.value)}
                          className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 10px center' }}
                        >
                          <option value="Semua">Semua Tanggal</option>
                          <option value="Hari Ini">Hari Ini</option>
                          <option value="Kemarin">Kemarin</option>
                          <option value="7 Hari Terakhir">7 Hari Terakhir</option>
                        </select>
                      </div>
                      <button className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        <Filter size={16} />
                        Filter
                      </button>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Kode Produk</th>
                        <th className="px-6 py-4">Nama Produk</th>
                        <th className="px-6 py-4">Dipindai Oleh</th>
                        <th className="px-6 py-4">Waktu Scan</th>
                        <th className="px-6 py-4">Lokasi</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {filteredScans.length === 0 ? (
                        <tr>
                          <td colSpan={8} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400 font-semibold text-sm">
                            Belum ada riwayat scan produk.
                          </td>
                        </tr>
                      ) : (
                        currentScans.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                            <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{(page - 1) * itemsPerPage + i + 1}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <QrCode size={16} className="text-emerald-500" />
                                <span className="font-semibold text-slate-800 dark:text-slate-200">{row.c}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.n}</td>
                            <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.by}</td>
                            <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.time}</td>
                            <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.loc}</td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold bg-${row.sCol}-100 text-${row.sCol}-700 dark:bg-${row.sCol}-500/10 dark:text-${row.sCol}-400`}>
                                {row.stat}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center justify-center">
                                <button onClick={() => { setEditData(row); setModalEntity("scan"); setModalType("view"); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors font-semibold text-xs">
                                  <FileText size={14} />
                                  Lihat Detail
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>

                {filteredScans.length > 0 && (
                  <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                      Menampilkan {(page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredScans.length)} dari {filteredScans.length} data
                    </span>
                    <div className="flex items-center gap-1 sm:gap-2">
                      {totalScanPages > 1 && (
                        <button 
                          onClick={() => setPage(page - 1)} 
                          disabled={page === 1}
                          className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50"
                        >
                          <ChevronDown size={16} className="rotate-90" />
                        </button>
                      )}
                      {totalScanPages > 1 ? (
                        Array.from({ length: totalScanPages }, (_, i) => i + 1).map(p => (
                          <button 
                            key={p} 
                            onClick={() => setPage(p)}
                            className={`w-8 h-8 rounded-lg border ${page === p ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'} flex items-center justify-center font-bold text-sm`}
                          >
                            {p}
                          </button>
                        ))
                      ) : (
                        <button 
                          className="w-8 h-8 rounded-lg border border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-sm"
                          disabled
                        >
                          1
                        </button>
                      )}
                      {totalScanPages > 1 && (
                        <button 
                          onClick={() => setPage(page + 1)} 
                          disabled={page === totalScanPages || totalScanPages === 0}
                          className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                        >
                          <ChevronDown size={16} className="-rotate-90" />
                        </button>
                      )}
                      <select 
                        value={itemsPerPage} 
                        onChange={(e) => { setItemsPerPage(Number(e.target.value)); setPage(1); }}
                        className="ml-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      >
                        <option value={5}>5 / halaman</option>
                        <option value={10}>10 / halaman</option>
                        <option value={25}>25 / halaman</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "petani" && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Manajemen Data Petani</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Kelola seluruh data petani sorgum yang terdaftar dalam sistem.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => { setFormData({}); setModalEntity("petani"); setModalType("add"); }} className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm">
                    <Plus size={16} />
                    Tambah Petani
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {[
                  { title: "Total Petani", value: "342", sub: "Petani terdaftar", icon: Users, col: "bg-emerald-50 text-emerald-600" },
                  { title: "Petani Aktif", value: "320", sub: "93.6% dari total", icon: UserCheck, col: "bg-blue-50 text-blue-600" },
                  { title: "Petani Nonaktif", value: "22", sub: "6.4% dari total", icon: UserX, col: "bg-amber-50 text-amber-600" },
                  { title: "Wilayah", value: "12", sub: "Kecamatan", icon: MapPin, col: "bg-purple-50 text-purple-600" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.col} dark:bg-opacity-10`}>
                      <stat.icon size={28} />
                    </div>
                    <div>
                      <h3 className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">{stat.title}</h3>
                      <div className="text-2xl font-bold text-slate-800 dark:text-white leading-none">{stat.value}</div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Data Table Container */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm flex flex-col">
                {/* Header Actions */}
                <div className="p-4 lg:p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Daftar Petani</h3>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="relative w-full sm:w-auto">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text"
                        placeholder="Cari petani..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-700 dark:text-slate-200"
                      />
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <select 
                        value={filter1}
                        onChange={(e) => setFilter1(e.target.value)}
                        className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 12px center' }}>
                        <option value="Semua">Semua Wilayah</option>
                        <option value="Kec. Jatisari">Kec. Jatisari</option>
                        <option value="Kec. Pamanukan">Kec. Pamanukan</option>
                        <option value="Kec. Compreng">Kec. Compreng</option>
                        <option value="Kec. Tirtamulya">Kec. Tirtamulya</option>
                        <option value="Kec. Ciasem">Kec. Ciasem</option>
                        <option value="Kec. Pusakanagara">Kec. Pusakanagara</option>
                        <option value="Kec. Binong">Kec. Binong</option>
                        <option value="Kec. Sukasari">Kec. Sukasari</option>
                      </select>
                      <select 
                        value={filter2}
                        onChange={(e) => setFilter2(e.target.value)}
                        className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 12px center' }}>
                        <option value="Semua">Semua Status</option>
                        <option value="Aktif">Aktif</option>
                        <option value="Nonaktif">Nonaktif</option>
                      </select>
                      <button className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        <Filter size={16} />
                        Filter
                      </button>
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Foto</th>
                        <th className="px-6 py-4">Nama Petani</th>
                        <th className="px-6 py-4">NIK</th>
                        <th className="px-6 py-4">No. Telepon</th>
                        <th className="px-6 py-4">Wilayah</th>
                        <th className="px-6 py-4">Luas Lahan</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Tanggal Bergabung</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {currentFarmers.map((row, i) => (
                        <tr key={row.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{(page - 1) * itemsPerPage + i + 1}</td>
                          <td className="px-6 py-4">
                            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden shrink-0">
                                <img src={`https://images.unsplash.com/photo-${1450000000000 + i}?auto=format&fit=crop&q=80&w=150`} alt={row.name} className="w-full h-full object-cover" />
                            </div>
                          </td>
                          <td className="px-6 py-4 font-semibold text-slate-800 dark:text-slate-200">{row.name}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.nik || '320101XXXXXXXX'}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.phone || '-'}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.loc || '-'}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.luas || '-'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                              row.stat === 'Aktif' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                              'bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400'
                            }`}>
                              {row.stat}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.date}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => { setEditData(row); setModalEntity("petani"); setModalType("view"); }} className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 flex items-center justify-center hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors">
                                <Eye size={16} />
                              </button>
                              <button onClick={() => { setEditData(row); setFormData(row); setModalEntity("petani"); setModalType("edit"); }} className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400 flex items-center justify-center hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors">
                                <Edit size={16} />
                              </button>
                              <button onClick={() => { setEditData(row); setModalEntity("petani"); setModalType("delete"); }} className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400 flex items-center justify-center hover:bg-rose-100 dark:hover:bg-rose-500/20 transition-colors">
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Menampilkan {filteredFarmers.length === 0 ? 0 : (page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredFarmers.length)} dari {filteredFarmers.length} petani
                  </span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button 
                      onClick={() => setPage(page - 1)} 
                      disabled={page === 1}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="rotate-90" />
                    </button>
                    {Array.from({ length: totalFarmerPages }, (_, i) => i + 1).map(p => (
                      <button 
                        key={p} 
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg border ${page === p ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'} flex items-center justify-center font-bold text-sm`}
                      >
                        {p}
                      </button>
                    ))}
                    <button 
                      onClick={() => setPage(page + 1)} 
                      disabled={page === totalFarmerPages || totalFarmerPages === 0}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="-rotate-90" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "generate_qr" && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Generate QR Code Produk</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  Buat QR Code untuk produk sorgum agar dapat dilacak oleh sistem.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {[
                  { title: "Total QR Dibuat", value: "15,892", trend: "18.2%", up: true, sub: "dari bulan lalu", icon: QrCode, col: "bg-emerald-50 text-emerald-600" },
                  { title: "QR Aktif", value: "15,120", trend: "16.7%", up: true, sub: "95.1% dari total", icon: Link2, col: "bg-blue-50 text-blue-600" },
                  { title: "QR Nonaktif", value: "772", trend: "3.4%", up: false, sub: "4.9% dari total", icon: AlertOctagon, col: "bg-orange-50 text-orange-600" },
                  { title: "Produk Terhubung", value: "1,248", trend: "12.6%", up: true, sub: "Produk", icon: Shield, col: "bg-purple-50 text-purple-600" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.col} dark:bg-opacity-10`}>
                      <stat.icon size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-slate-500 dark:text-slate-400 text-xs font-semibold">{stat.title}</h3>
                        <span className={`flex items-center text-[10px] font-bold ${stat.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                          {stat.up ? <ArrowUpRight size={10} className="mr-0.5" /> : <ArrowDownRight size={10} className="mr-0.5" />}
                          {stat.trend}
                        </span>
                      </div>
                      <div className="text-2xl font-bold text-slate-800 dark:text-white leading-none">{stat.value}</div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Area */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form Buat QR */}
                <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6 lg:p-8">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Buat QR Code Baru</h3>
                  
                  <div className="space-y-5">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                        Pilih Produk
                      </label>
                      <select 
                        value={qrInputProduct}
                        onChange={(e) => setQrInputProduct(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-10 text-sm font-medium" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 12px center' }}>
                        <option value="" disabled>Pilih produk sorgum</option>
                        {products.map(p => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                        Batch / Kode Produksi (Opsional)
                      </label>
                      <input 
                        type="text"
                        placeholder="Contoh: SGT-TP-042"
                        value={qrInputBatch}
                        onChange={(e) => setQrInputBatch(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                        Jumlah QR Code
                      </label>
                      <div className="flex items-center gap-2">
                        <button onClick={() => setQrInputAmount(Math.max(1, qrInputAmount - 10))} className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                          <Minus size={18} />
                        </button>
                        <input 
                          type="number"
                          value={qrInputAmount}
                          onChange={(e) => setQrInputAmount(Number(e.target.value))}
                          className="w-24 text-center px-2 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        />
                        <button onClick={() => setQrInputAmount(qrInputAmount + 10)} className="w-12 h-12 rounded-xl flex items-center justify-center bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                          <Plus size={18} />
                        </button>
                      </div>
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-2 pl-1">
                        Maksimal 10.000 QR per pembuatan
                      </p>
                    </div>

                    <div className="pt-2">
                      <button onClick={handleGenerateQR} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm">
                        <QrCode size={18} />
                        Generate QR Code
                      </button>
                    </div>
                  </div>
                </div>

                {/* Preview QR */}
                <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6 lg:p-8 flex flex-col">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Preview QR Code</h3>
                  
                  <div className="flex-1 flex flex-col md:flex-row gap-8 items-center md:items-start">
                    <div className="shrink-0 flex flex-col items-center">
                      <div className="w-40 h-40 p-2 bg-white border-2 border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm relative overflow-hidden flex flex-col justify-between">
                        <div className="flex justify-between">
                            <div className="w-8 h-8 bg-slate-800"></div><div className="w-4 h-4 bg-slate-800"></div><div className="w-8 h-8 bg-slate-800"></div>
                        </div>
                        <div className="flex justify-between items-center px-1 py-2">
                            <div className="w-4 h-4 bg-slate-800"></div>
                            <div className="w-10 h-10 p-1.5 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center">
                                <Box size={24} className="text-emerald-600" />
                            </div>
                            <div className="w-6 h-6 bg-slate-800"></div>
                        </div>
                        <div className="flex justify-between">
                            <div className="w-8 h-8 bg-slate-800"></div><div className="w-6 h-4 bg-slate-800"></div><div className="w-4 h-6 bg-slate-800"></div>
                        </div>
                      </div>
                      <button className="mt-4 flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 text-sm font-bold rounded-xl border border-slate-200 dark:border-slate-600 transition-colors w-full">
                        <Download size={16} />
                        Unduh Preview
                      </button>
                    </div>

                    <div className="flex-1 w-full space-y-4">
                      <div className="grid grid-cols-[1fr_2fr] gap-4 text-sm">
                        <div className="font-semibold text-slate-500 dark:text-slate-400">Produk</div>
                        <div className="font-bold text-emerald-600 dark:text-emerald-400">Tepung Sorgum Premium</div>
                      </div>
                      <div className="grid grid-cols-[1fr_2fr] gap-4 text-sm">
                        <div className="font-semibold text-slate-500 dark:text-slate-400">Batch / Kode Produksi</div>
                        <div className="font-medium text-slate-800 dark:text-slate-200">SGT-TP-042</div>
                      </div>
                      <div className="grid grid-cols-[1fr_2fr] gap-4 text-sm">
                        <div className="font-semibold text-slate-500 dark:text-slate-400">Jumlah QR</div>
                        <div className="font-medium text-slate-800 dark:text-slate-200">100</div>
                      </div>
                      <div className="grid grid-cols-[1fr_2fr] gap-4 text-sm">
                        <div className="font-semibold text-slate-500 dark:text-slate-400">Tanggal Dibuat</div>
                        <div className="font-medium text-slate-800 dark:text-slate-200">13 Mei 2024, 10:30 WIB</div>
                      </div>
                      <div className="grid grid-cols-[1fr_2fr] gap-4 text-sm">
                        <div className="font-semibold text-slate-500 dark:text-slate-400">Dibuat Oleh</div>
                        <div className="font-medium text-slate-800 dark:text-slate-200">Admin SorgumTrace</div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center justify-end gap-3 pt-6 border-t border-slate-100 dark:border-slate-700">
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 text-sm font-bold rounded-xl border border-emerald-200 dark:border-emerald-500/20 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 transition-colors">
                      <Printer size={16} />
                      Cetak QR
                    </button>
                    <button className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm">
                      <Download size={16} />
                      Unduh Semua
                    </button>
                  </div>
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm flex flex-col">
                <div className="p-4 lg:p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Riwayat Generate QR</h3>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="relative w-full sm:w-auto">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari produk atau batch..."
                        className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-700 dark:text-slate-200"
                      />
                    </div>
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <div className="relative flex-1 sm:flex-none">
                        <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <select 
                          value={filter2}
                          onChange={(e) => setFilter2(e.target.value)}
                          className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 10px center' }}
                        >
                          <option value="Semua">Semua Tanggal</option>
                          <option value="Hari Ini">Hari Ini</option>
                          <option value="Kemarin">Kemarin</option>
                          <option value="7 Hari Terakhir">7 Hari Terakhir</option>
                        </select>
                      </div>
                      <button className="px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center gap-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        <Filter size={16} />
                        Filter
                      </button>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Produk</th>
                        <th className="px-6 py-4">Batch / Kode Produksi</th>
                        <th className="px-6 py-4">Jumlah QR</th>
                        <th className="px-6 py-4">Tanggal Dibuat</th>
                        <th className="px-6 py-4">Dibuat Oleh</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {currentQrs.map((row, i) => (
                        <tr key={row.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{(page - 1) * itemsPerPage + i + 1}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center shrink-0`}>
                                <Box size={14} className={`text-orange-600 dark:text-orange-400`} />
                              </div>
                              <span className="font-semibold text-slate-800 dark:text-slate-200">{row.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.code}</td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.qty}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.time}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.by}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                              row.stat === 'Selesai' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' :
                              row.stat === 'Gagal' ? 'bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400' :
                              'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                            }`}>
                              {row.stat}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => { setEditData(row); setModalEntity("generate_qr"); setModalType("view"); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors font-semibold text-xs">
                                <Eye size={14} />
                                Lihat
                              </button>
                              <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors">
                                <Download size={14} />
                              </button>
                              <button onClick={() => { setEditData(row); setModalEntity("generate_qr"); setModalType("delete"); }} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Menampilkan {filteredQrs.length === 0 ? 0 : (page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredQrs.length)} dari {filteredQrs.length} data
                  </span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button 
                      onClick={() => setPage(page - 1)} 
                      disabled={page === 1}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="rotate-90" />
                    </button>
                    {Array.from({ length: Math.max(1, totalQrPages) }, (_, i) => i + 1).map(p => (
                      <button 
                        key={p} 
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg border ${page === p ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'} flex items-center justify-center font-bold text-sm`}
                      >
                        {p}
                      </button>
                    ))}
                    <button 
                      onClick={() => setPage(page + 1)} 
                      disabled={page === totalQrPages || totalQrPages === 0}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="-rotate-90" />
                    </button>
                    <select className="ml-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
                      <option>5 / halaman</option>
                      <option>10 / halaman</option>
                      <option>25 / halaman</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifikasi" && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Header */}
              <div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Manajemen Notifikasi</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  Kelola semua notifikasi sistem untuk pengguna.
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {[
                  { title: "Total Notifikasi", value: "48", sub: "Semua notifikasi", icon: Bell, col: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
                  { title: "Belum Dibaca", value: "5", sub: "Perlu perhatian", icon: BellRing, col: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" },
                  { title: "Sudah Dibaca", value: "43", sub: "Notifikasi dibaca", icon: Bell, col: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
                  { title: "Hari Ini", value: "12", sub: "Notifikasi terbaru", icon: CalendarDays, col: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.col}`}>
                      <stat.icon size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">{stat.title}</h3>
                      <div className="text-2xl font-bold text-slate-800 dark:text-white leading-none">{stat.value}</div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Data Table */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm flex flex-col">
                <div className="p-4 lg:p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Daftar Notifikasi</h3>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="relative w-full sm:w-auto">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari notifikasi..."
                        className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-700 dark:text-slate-200"
                      />
                    </div>
                    <select 
                      value={filter1}
                      onChange={(e) => setFilter1(e.target.value)}
                      className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-9" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 10px center' }}
                    >
                      <option value="Semua">Semua Status</option>
                      <option value="Belum Dibaca">Belum Dibaca</option>
                      <option value="Sudah Dibaca">Sudah Dibaca</option>
                    </select>
                    <select className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-9" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 10px center' }}>
                      <option>Semua Tipe</option>
                      <option>Produk</option>
                      <option>Keamanan</option>
                    </select>
                    <button className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <Filter size={16} />
                      Filter
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Pesan</th>
                        <th className="px-6 py-4">Tipe</th>
                        <th className="px-6 py-4">Untuk</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Tanggal</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {currentNotifs.map((row, i) => {
                        const iconMap: Record<string, any> = { 'system': AlertTriangle, 'user': Users, 'scan': QrCode, 'alert': Bell, 'Verifikasi': CheckCircle, 'Laporan': FileText, 'Keamanan': LogIn };
                        const tColMap: Record<string, string> = { 'system': 'orange', 'user': 'blue', 'scan': 'purple', 'alert': 'emerald', 'Verifikasi': 'emerald', 'Laporan':'blue', 'Keamanan':'rose' };
                        const sColMap: Record<string, string> = { 'true': 'rose', 'false': 'emerald' };
                        const Icon = iconMap[row.type] || Bell;
                        const tCol = tColMap[row.type] || 'slate';
                        const sCol = sColMap[String(row.unread)] || 'slate';
                        return (
                        <tr key={i} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{(page - 1) * itemsPerPage + i + 1}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-4">
                              <div className={`w-10 h-10 rounded-full bg-${tCol}-50 dark:bg-${tCol}-900/20 flex items-center justify-center shrink-0`}>
                                <Icon size={18} className={`text-${tCol}-600 dark:text-${tCol}-400`} />
                              </div>
                              <div className="flex flex-col">
                                <span className={`font-semibold ${row.unread ? 'text-slate-800 dark:text-slate-200' : 'text-slate-600 dark:text-slate-300'}`}>{row.title}</span>
                                <span className="text-[13px] text-slate-500 dark:text-slate-400 mt-0.5">{row.desc}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold bg-${tCol}-100 text-${tCol}-700 dark:bg-${tCol}-500/10 dark:text-${tCol}-400 capitalize`}>
                              {row.type}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">Admin</td>
                          <td className="px-6 py-4 flex items-center gap-2">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold bg-${sCol}-100 text-${sCol}-700 dark:bg-${sCol}-500/10 dark:text-${sCol}-400`}>
                              {row.unread ? "Belum Dibaca" : "Sudah Dibaca"}
                            </span>
                            {row.unread && <div className="w-2 h-2 rounded-full bg-rose-500"></div>}
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.time}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center">
                              <button onClick={() => { setEditData(row); setModalEntity("notifikasi"); setModalType("view"); }} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors">
                                <Eye size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )})}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Menampilkan {filteredNotifs.length === 0 ? 0 : (page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredNotifs.length)} dari {filteredNotifs.length} data
                  </span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button 
                      onClick={() => setPage(page - 1)} 
                      disabled={page === 1}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="rotate-90" />
                    </button>
                    {Array.from({ length: Math.max(1, totalNotifPages) }, (_, i) => i + 1).map(p => (
                      <button 
                        key={p} 
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg border ${page === p ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'} flex items-center justify-center font-bold text-sm`}
                      >
                        {p}
                      </button>
                    ))}
                    <button 
                      onClick={() => setPage(page + 1)} 
                      disabled={page === totalNotifPages || totalNotifPages === 0}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="-rotate-90" />
                    </button>
                    <select 
                      value={itemsPerPage} 
                      onChange={(e) => { setItemsPerPage(Number(e.target.value)); setPage(1); }}
                      className="ml-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value={5}>5 / halaman</option>
                      <option value={10}>10 / halaman</option>
                      <option value={25}>25 / halaman</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "kelola_user" && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Manajemen Pengguna</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Kelola seluruh akun pengguna yang dapat mengakses sistem SorgumTrace.
                  </p>
                </div>
                <button onClick={() => { setFormData({}); setModalEntity("kelola_user"); setModalType("add"); }} className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm">
                  <Plus size={16} />
                  Tambah User
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {[
                  { title: "Total User", value: "56", sub: "Semua pengguna", icon: Users, col: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
                  { title: "Admin", value: "8", sub: "Akun administrator", icon: ShieldCheck, col: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" },
                  { title: "User", value: "48", sub: "Akun pengguna", icon: User, col: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
                  { title: "Nonaktif", value: "3", sub: "Akun dinonaktifkan", icon: Lock, col: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-5">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 ${stat.col}`}>
                      <stat.icon size={28} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-slate-500 dark:text-slate-400 text-xs font-semibold mb-1">{stat.title}</h3>
                      <div className="text-2xl font-bold text-slate-800 dark:text-white leading-none">{stat.value}</div>
                      <div className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Data Table */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm flex flex-col">
                <div className="p-4 lg:p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Daftar User</h3>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="relative w-full sm:w-auto">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text"
                        placeholder="Cari nama, email, atau role..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-700 dark:text-slate-200"
                      />
                    </div>
                    <select 
                      value={filter1}
                      onChange={(e) => setFilter1(e.target.value)}
                      className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-9" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 10px center' }}>
                      <option value="Semua">Semua Role</option>
                      <option value="Administrator">Administrator</option>
                      <option value="User">User</option>
                      <option value="Petani">Petani</option>
                    </select>
                    <select 
                      value={filter2}
                      onChange={(e) => setFilter2(e.target.value)}
                      className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-9" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 10px center' }}>
                      <option value="Semua">Semua Status</option>
                      <option value="Aktif">Aktif</option>
                      <option value="Nonaktif">Nonaktif</option>
                    </select>
                    <button className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <Filter size={16} />
                      Filter
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Foto</th>
                        <th className="px-6 py-4">Nama</th>
                        <th className="px-6 py-4">Email</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">No. Telepon</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Bergabung Sejak</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {currentUsers.map((row, i) => (
                        <tr key={row.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{(page - 1) * itemsPerPage + i + 1}</td>
                          <td className="px-6 py-4">
                            <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center overflow-hidden shrink-0 border border-slate-200 dark:border-slate-600">
                               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${row.name.replace(' ', '')}`} alt={row.name} className="w-8 h-8 object-cover" />
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-800 dark:text-slate-200">{row.name}</span>
                              {row.name === "Admin SorgumTrace" && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-400">Anda</span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.email}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                              row.role === 'Administrator' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400'
                            }`}>
                              {row.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.phone || '-'}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                              row.stat === 'Aktif' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-orange-100 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400'
                            }`}>
                              {row.stat}
                            </span>
                          </td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.time}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => { setEditData(row); setModalEntity("kelola_user"); setModalType("view"); }} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors bg-white dark:bg-slate-800">
                                <Eye size={14} />
                              </button>
                              <button onClick={() => { setEditData(row); setFormData(row); setModalEntity("kelola_user"); setModalType("edit"); }} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors bg-white dark:bg-slate-800">
                                <Edit2 size={14} />
                              </button>
                              <button onClick={() => { setEditData(row); setModalEntity("kelola_user"); setModalType("delete"); }} className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors bg-white dark:bg-slate-800">
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Menampilkan {filteredUsers.length === 0 ? 0 : (page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredUsers.length)} dari {filteredUsers.length} user
                  </span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button 
                      onClick={() => setPage(page - 1)} 
                      disabled={page === 1}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="rotate-90" />
                    </button>
                    {Array.from({ length: Math.max(1, totalUserPages) }, (_, i) => i + 1).map(p => (
                      <button 
                        key={p} 
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg border ${page === p ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'} flex items-center justify-center font-bold text-sm`}
                      >
                        {p}
                      </button>
                    ))}
                    <button 
                      onClick={() => setPage(page + 1)} 
                      disabled={page === totalUserPages || totalUserPages === 0}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="-rotate-90" />
                    </button>
                    <select 
                      value={itemsPerPage} 
                      onChange={(e) => { setItemsPerPage(Number(e.target.value)); setPage(1); }}
                      className="ml-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value={5}>5 / halaman</option>
                      <option value={10}>10 / halaman</option>
                      <option value={25}>25 / halaman</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "laporan" && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Laporan & Analitik</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                    Pantau seluruh aktivitas sistem SorgumTrace melalui laporan dan analitik data.
                  </p>
                </div>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm">
                  <Download size={16} />
                  Export Laporan
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
                {[
                  { title: "Total Produk", value: "342", sub: "Produk terdaftar", icon: Box, col: "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" },
                  { title: "Total Scan", value: "1,248", sub: "Scan berhasil", icon: ScanLine, col: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400" },
                  { title: "Total Petani", value: "342", sub: "Petani terdaftar", icon: User, col: "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400" },
                  { title: "Total QR Dibuat", value: "15,892", sub: "QR Code", icon: QrCode, col: "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400" },
                  { title: "Laporan Bulan Ini", value: "12", sub: "Laporan dibuat", icon: TrendingUp, col: "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${stat.col}`}>
                      <stat.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-slate-500 dark:text-slate-400 text-[11px] font-semibold mb-1">{stat.title}</h3>
                      <div className="text-xl font-bold text-slate-800 dark:text-white leading-none">{stat.value}</div>
                      <div className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 font-medium">{stat.sub}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart Activity */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6 lg:p-8">
                  <h3 className="text-base font-bold text-slate-800 dark:text-white mb-6">Ringkasan Aktivitas <span className="text-slate-400 font-medium">(6 Bulan Terakhir)</span></h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width={100} height="100%">
                      <LineChart data={[
                        { name: 'Des 2023', scan: 400, qr: 200, product: 50 },
                        { name: 'Jan 2024', scan: 500, qr: 250, product: 80 },
                        { name: 'Feb 2024', scan: 600, qr: 300, product: 100 },
                        { name: 'Mar 2024', scan: 800, qr: 400, product: 120 },
                        { name: 'Apr 2024', scan: 650, qr: 350, product: 150 },
                        { name: 'Mei 2024', scan: 900, qr: 500, product: 180 },
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis 
                          dataKey="name" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                          dy={10}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
                          dx={-10}
                        />
                        <LineTooltip 
                          contentStyle={{ 
                            backgroundColor: '#fff', 
                            borderRadius: '12px', 
                            border: '1px solid #e2e8f0', 
                            boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                            fontWeight: 600,
                            fontSize: '12px'
                          }} 
                        />
                        <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', fontWeight: 500, paddingTop: '20px' }} />
                        <Line type="monotone" name="Scan Produk" dataKey="scan" stroke="#10b981" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        <Line type="monotone" name="QR Dibuat" dataKey="qr" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                        <Line type="monotone" name="Produk Ditambahkan" dataKey="product" stroke="#f59e0b" strokeWidth={2} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Filter Form */}
                <div className="lg:col-span-1 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-6 lg:p-8">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Filter Laporan</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                        Jenis Laporan
                      </label>
                      <select 
                        value={filter1}
                        onChange={(e) => setFilter1(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-10 text-sm font-medium" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 12px center' }}
                      >
                        <option value="Semua">Semua Laporan</option>
                        <option value="Laporan Produk">Laporan Produk</option>
                        <option value="Laporan Scan">Laporan Scan</option>
                        <option value="Laporan Petani">Laporan Petani</option>
                        <option value="Laporan QR Code">Laporan QR Code</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                        Periode
                      </label>
                      <div className="relative">
                        <CalendarDays className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input 
                          type="text"
                          defaultValue="01/12/2023 - 31/05/2024"
                          className="w-full pl-4 pr-10 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Pencarian
                        </label>
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Ketik kata kunci..."
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Diurutkan Oleh
                        </label>
                        <select className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 appearance-none bg-no-repeat bg-right pr-10 text-sm font-medium" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '16px', backgroundPosition: 'right 12px center' }}>
                          <option>Terbaru</option>
                          <option>Terlama</option>
                        </select>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3.5 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-sm">
                        <Filter size={18} />
                        Terapkan Filter
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Table */}
              <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm flex flex-col">
                <div className="p-4 lg:p-6 border-b border-slate-100 dark:border-slate-700/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">Daftar Laporan</h3>
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="relative w-full sm:w-auto">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari laporan..."
                        className="w-full sm:w-64 pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-700 dark:text-slate-200"
                      />
                    </div>
                    <button className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center gap-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                      <Filter size={16} />
                      Filter
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm whitespace-nowrap">
                    <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 font-semibold text-xs uppercase tracking-wider">
                      <tr>
                        <th className="px-6 py-4">No</th>
                        <th className="px-6 py-4">Jenis Laporan</th>
                        <th className="px-6 py-4">Deskripsi</th>
                        <th className="px-6 py-4">Periode</th>
                        <th className="px-6 py-4">Dibuat Oleh</th>
                        <th className="px-6 py-4">Tanggal Dibuat</th>
                        <th className="px-6 py-4 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-700/50">
                      {currentReports.map((row, i) => {
                        const iconMap: Record<string, any> = { 'FileText': FileText, 'Users': Users, 'QrCode': QrCode, 'Activity': Activity, 'ShieldCheck': ShieldCheck };
                        const Icon = iconMap[row.iconType] || FileText;
                        return (
                        <tr key={i} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{(page - 1) * itemsPerPage + i + 1}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className={`w-8 h-8 rounded-lg bg-${row.tCol}-50 dark:bg-${row.tCol}-900/20 flex items-center justify-center shrink-0`}>
                                <Icon size={15} className={`text-${row.tCol}-600 dark:text-${row.tCol}-400`} />
                              </div>
                              <span className="font-semibold text-slate-800 dark:text-slate-200">{row.type}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{row.desc}</td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.period}</td>
                          <td className="px-6 py-4 font-medium text-slate-600 dark:text-slate-300">{row.by}</td>
                          <td className="px-6 py-4 font-medium text-slate-500 dark:text-slate-400">{row.time}</td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                              <button onClick={() => { setEditData(row); setModalEntity("laporan"); setModalType("view"); }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors font-semibold text-xs">
                                <Eye size={14} />
                                Lihat
                              </button>
                              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors font-semibold text-xs">
                                <Download size={14} />
                                Download
                              </button>
                            </div>
                          </td>
                        </tr>
                      )})}
                    </tbody>
                  </table>
                </div>

                <div className="p-4 lg:p-6 border-t border-slate-100 dark:border-slate-700/50 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                    Menampilkan {filteredReports.length === 0 ? 0 : (page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, filteredReports.length)} dari {filteredReports.length} data
                  </span>
                  <div className="flex items-center gap-1 sm:gap-2">
                    <button 
                      onClick={() => setPage(page - 1)} 
                      disabled={page === 1}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="rotate-90" />
                    </button>
                    {Array.from({ length: Math.max(1, totalReportPages) }, (_, i) => i + 1).map(p => (
                      <button 
                        key={p} 
                        onClick={() => setPage(p)}
                        className={`w-8 h-8 rounded-lg border ${page === p ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'} flex items-center justify-center font-bold text-sm`}
                      >
                        {p}
                      </button>
                    ))}
                    <button 
                      onClick={() => setPage(page + 1)} 
                      disabled={page === totalReportPages || totalReportPages === 0}
                      className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      <ChevronDown size={16} className="-rotate-90" />
                    </button>
                    <select 
                      value={itemsPerPage} 
                      onChange={(e) => { setItemsPerPage(Number(e.target.value)); setPage(1); }}
                      className="ml-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value={5}>5 / halaman</option>
                      <option value={10}>10 / halaman</option>
                      <option value={25}>25 / halaman</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "pengaturan" && (
            <div className="max-w-7xl mx-auto">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Pengaturan Akun</h2>
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">
                  <span>Dashboard</span>
                  <span>/</span>
                  <span className="text-slate-700 dark:text-slate-300">Pengaturan Akun</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Info Profile Card */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 lg:p-8">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Informasi Profil</h3>
                    <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                      <div className="relative shrink-0 mx-auto md:mx-0">
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-4 border-slate-50 dark:border-slate-800 bg-slate-100 dark:bg-slate-700">
                          <img src={localProfile?.image || userProfile.image} alt={localProfile?.name || userProfile.name} className="w-full h-full object-cover" />
                        </div>
                        <button className="absolute bottom-0 right-0 w-8 h-8 sm:w-9 sm:h-9 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center border-2 border-white dark:border-slate-800 transition-colors shadow-sm">
                          <Camera size={16} />
                        </button>
                      </div>
                      
                      <div className="flex-1 text-center md:text-left">
                        <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-2">{localProfile?.name || userProfile.name}</h4>
                        <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400 text-xs font-bold rounded-full mb-4">
                          {localProfile?.role || userProfile.role || "Administrator"}
                        </span>
                        <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-md mx-auto md:mx-0 mb-6 md:mb-0">
                          Bertanggung jawab penuh atas pengelolaan sistem dan data supply chain sorgum dalam platform SorgumTrace.
                        </p>
                      </div>

                      <div className="w-full md:w-auto space-y-4 shrink-0">
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-slate-400 dark:text-slate-500 shrink-0">
                            <Mail size={16} />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Email</div>
                            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">{localProfile?.email || userProfile.email}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-slate-400 dark:text-slate-500 shrink-0">
                            <Calendar size={16} />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Bergabung sejak</div>
                            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">{formatJoinDate(localProfile?.createdAt)}</div>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-slate-700/50 flex items-center justify-center text-slate-400 dark:text-slate-500 shrink-0">
                            <MapPin size={16} />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Lokasi</div>
                            <div className="text-sm font-medium text-slate-800 dark:text-slate-200">{localProfile?.location || "Jakarta, Indonesia"}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Form Update Profile */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 lg:p-8">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-6">Informasi Akun</h3>
                    
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Nama Lengkap
                        </label>
                        <input
                          type="text"
                          value={localProfile?.name || ""}
                          onChange={(e) => setLocalProfile({ ...localProfile, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors px-4 text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Email
                        </label>
                        <input
                          type="email"
                          value={localProfile?.email || ""}
                          disabled
                          className="w-full px-4 py-3 rounded-xl bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-400 focus:outline-none text-sm font-medium cursor-not-allowed"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Nomor Telepon
                        </label>
                        <input
                          type="tel"
                          value={localProfile?.phone || ""}
                          onChange={(e) => setLocalProfile({ ...localProfile, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors px-4 text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Lokasi
                        </label>
                        <input
                          type="text"
                          value={localProfile?.location || ""}
                          onChange={(e) => setLocalProfile({ ...localProfile, location: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors px-4 text-sm font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Bio
                        </label>
                        <textarea
                          rows={4}
                          value={localProfile?.bio || "Bertanggung jawab penuh atas pengelolaan sistem dan data supply chain sorgum dalam platform SorgumTrace."}
                          onChange={(e) => setLocalProfile({ ...localProfile, bio: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors px-4 text-sm font-medium resize-none"
                        ></textarea>
                      </div>
                      <div className="pt-2">
                        <button onClick={handleSaveProfile} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
                          <Save size={16} />
                          Simpan Perubahan
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Password Card */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 flex items-center justify-center">
                        <LockKeyhole size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white">Keamanan Akun</h3>
                    </div>
                    
                    <div className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Password Saat Ini
                        </label>
                        <div className="relative">
                          <input
                            type={showOldPassword ? "text" : "password"}
                            placeholder="Masukkan password saat ini"
                            value={passwordForm.oldPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, oldPassword: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors text-sm font-medium pr-10"
                          />
                          <button onClick={() => setShowOldPassword(!showOldPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            {showOldPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Password Baru
                        </label>
                        <div className="relative">
                          <input
                            type={showNewPassword ? "text" : "password"}
                            placeholder="Masukkan password baru"
                            value={passwordForm.newPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors text-sm font-medium pr-10"
                          />
                          <button onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 pl-1">
                          Konfirmasi Password Baru
                        </label>
                        <div className="relative">
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Konfirmasi password baru"
                            value={passwordForm.confirmPassword}
                            onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-colors text-sm font-medium pr-10"
                          />
                          <button onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        </div>
                      </div>
                      <div className="pt-2">
                        <button onClick={handleUpdatePassword} className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 dark:text-emerald-400 px-6 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors border border-emerald-200 dark:border-emerald-500/20">
                          <Lock size={16} />
                          Ubah Password
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Recent Activity Card */}
                  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500">
                        <History size={20} />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 dark:text-white">Aktivitas Akun Terbaru</h3>
                    </div>
                    
                    <div className="space-y-6">
                      {activities.length === 0 ? (
                        <div className="text-center py-6 text-slate-500 dark:text-slate-400 text-sm font-medium">
                          Belum ada riwayat aktivitas.
                        </div>
                      ) : (
                        activities.map((log) => {
                          let title = log.activity;
                          let status = "Info";
                          let colorClasses = "bg-slate-50 text-slate-600 dark:bg-slate-500/10 dark:text-slate-400";
                          let Icon = History;
                          
                          if (log.activity === "Login Berhasil") {
                            title = "Login ke sistem";
                            status = "Berhasil";
                            colorClasses = "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400";
                            Icon = CheckCircle2;
                          } else if (log.activity === "Memperbarui Profil") {
                            title = "Mengubah pengaturan akun";
                            status = "Update";
                            colorClasses = "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400";
                            Icon = Settings;
                          } else if (log.activity === "Mengubah Kata Sandi") {
                            title = "Ubah password";
                            status = "Keamanan";
                            colorClasses = "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400";
                            Icon = LockKeyhole;
                          }

                          const formattedTime = new Date(log.created_at).toLocaleString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          }) + " WIB";

                          return (
                            <div key={log.id} className="flex gap-4">
                              <div className={`mt-0.5 shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${colorClasses}`}>
                                <Icon size={14} />
                              </div>
                              <div className="flex-1">
                                <div className="flex justify-between items-start">
                                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">{title}</h4>
                                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${colorClasses}`}>
                                    {status}
                                  </span>
                                </div>
                                <p className="text-xs font-medium text-slate-500 mt-0.5">{formattedTime}</p>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>

                    <button className="w-full mt-6 text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 text-sm font-bold flex items-center justify-center gap-2 transition-colors py-2">
                      Lihat Semua Aktivitas
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab !== "dashboard" && activeTab !== "pengaturan" && activeTab !== "produk" && activeTab !== "petani" && activeTab !== "scan" && activeTab !== "generate_qr" && activeTab !== "notifikasi" && activeTab !== "kelola_user" && activeTab !== "laporan" && (
            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-sm p-12 text-center max-w-2xl mx-auto mt-8">
              <div className="w-16 h-16 bg-slate-50 dark:bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-5 text-slate-400 border border-slate-100 dark:border-slate-600">
                <Settings size={24} />
              </div>
              <h2 className="text-xl font-bold text-slate-800 dark:text-white mb-3 capitalize">Halaman {activeTab.replace('_', ' ')}</h2>
              <p className="text-slate-500 text-sm leading-relaxed">
                Fitur ini sedang dalam tahap pengembangan. Silakan kembali lagi nanti untuk melihat pembaruan terbaru dari sistem admin SorgumTrace.
              </p>
            </div>
          )}
        </main>
      </div>

      {/* Global CRUD Modal */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between p-4 md:p-6 border-b border-slate-100 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-800 dark:text-white capitalize">
                {modalType === "view" ? "Detail" : modalType === "delete" ? "Hapus" : modalType} {modalEntity?.replace('_', ' ')}
              </h2>
              <button 
                onClick={() => setModalType(null)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                aria-label="Close modal"
              >
                <X size={24} />
              </button>
            </div>
            
            <div className="p-4 md:p-6 overflow-y-auto flex-1">
              {modalType === "delete" ? (
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center mb-4">
                    <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Konfirmasi Hapus</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">
                    Apakah Anda yakin ingin menghapus data <strong>{editData?.name}</strong>? Tindakan ini tidak dapat dibatalkan.
                  </p>
                  <div className="flex gap-3 justify-center">
                    <button 
                      onClick={() => setModalType(null)}
                      disabled={isSaving}
                      className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
                    >
                      Batal
                    </button>
                    <button 
                      onClick={handleSaveData}
                      disabled={isSaving}
                      className="px-6 py-2.5 rounded-xl bg-rose-600 text-white font-semibold hover:bg-rose-700 transition-colors shadow-sm disabled:opacity-50"
                    >
                      {isSaving ? "Menghapus..." : "Ya, Hapus"}
                    </button>
                  </div>
                </div>
              ) : modalType === "view" ? (
                <div className="space-y-4">
                  {Object.entries(editData || {}).filter(([key]) => key !== 'id' && key !== 'type' && key !== 'sCol' && key !== 'dCol' && key !== 'tCol').map(([key, value]) => (
                    <div key={key} className="grid grid-cols-[1fr_2fr] gap-4 border-b border-slate-100 dark:border-slate-700/50 pb-3">
                      <span className="text-sm font-semibold text-slate-500 capitalize">{key}</span>
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">{String(value)}</span>
                    </div>
                  ))}
                  <div className="mt-6 flex justify-end">
                     <button onClick={() => setModalType(null)} className="px-6 py-2.5 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">Tutup</button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    {modalEntity === "produk" && (
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Foto Produk</label>
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              try {
                                const compressedDataUrl = await compressImage(file);
                                setFormData({...formData, imageUrl: compressedDataUrl});
                              } catch (e) {
                                console.error("Compression error", e);
                              }
                            }
                          }}
                          className="w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 flex px-4 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-900 pt-1 pb-1"
                        />
                        {formData.imageUrl && (
                           <div className="mt-2 text-sm text-emerald-600 font-medium">✓ Foto telah dipilih</div>
                        )}
                      </div>
                    )}
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Nama {modalEntity?.replace('_', ' ')}</label>
                      <input 
                        type="text" 
                        value={formData.name || ''} 
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" 
                        placeholder="..." 
                      />
                    </div>
                    {modalEntity === "produk" && (
                      <>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Kategori</label>
                          <select value={formData.cat || ''} onChange={(e) => setFormData({...formData, cat: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 appearance-none bg-no-repeat bg-right pr-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364748B'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '20px', backgroundPosition: 'right 12px center' }}>
                            <option value="">Pilih Kategori</option>
                            <option value="Tepung">Tepung</option>
                            <option value="Biji">Biji</option>
                            <option value="Snack">Snack</option>
                            <option value="Sereal">Sereal</option>
                            <option value="Minuman">Minuman</option>
                            <option value="Beras">Beras</option>
                            <option value="Bumbu">Bumbu</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Keterangan (Deskripsi)</label>
                          <textarea value={formData.description || ''} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" rows={3}></textarea>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Kode Produk</label>
                            <input type="text" value={formData.code || ''} readOnly className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 focus:outline-none text-slate-500 cursor-not-allowed" />
                          </div>
                          <div>
                            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Berat</label>
                            <input type="text" value={formData.w || ''} placeholder="Contoh: 1 kg" onChange={(e) => setFormData({...formData, w: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
                          <select value={formData.stat || 'Terverifikasi'} onChange={(e) => setFormData({...formData, stat: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500">
                            <option value="Terverifikasi">Terverifikasi</option>
                            <option value="Menunggu">Menunggu</option>
                            <option value="Nonaktif">Nonaktif</option>
                          </select>
                        </div>
                      </>
                    )}
                    {modalEntity === "petani" && (
                      <>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Lokasi</label>
                          <input type="text" value={formData.loc || ''} onChange={(e) => setFormData({...formData, loc: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Luas Lahan</label>
                          <input type="text" value={formData.area || ''} onChange={(e) => setFormData({...formData, area: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
                          <select value={formData.stat || 'Aktif'} onChange={(e) => setFormData({...formData, stat: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500">
                            <option value="Aktif">Aktif</option>
                            <option value="Nonaktif">Nonaktif</option>
                          </select>
                        </div>
                      </>
                    )}
                    {modalEntity === "kelola_user" && (
                      <>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Email</label>
                          <input type="email" value={formData.email || ''} onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Role</label>
                          <select value={formData.role || 'User'} onChange={(e) => setFormData({...formData, role: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500">
                            <option value="User">User</option>
                            <option value="Administrator">Administrator</option>
                            <option value="Petani">Petani</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
                          <select value={formData.stat || 'Aktif'} onChange={(e) => setFormData({...formData, stat: e.target.value})} className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500">
                            <option value="Aktif">Aktif</option>
                            <option value="Nonaktif">Nonaktif</option>
                          </select>
                        </div>
                      </>
                    )}
                  </div>
                  <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-700">
                     <button onClick={() => setModalType(null)} disabled={isSaving} className="px-6 py-2.5 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50">Batal</button>
                     <button onClick={handleSaveData} disabled={isSaving} className="px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors shadow-sm disabled:opacity-50">
                       {isSaving ? "Menyimpan..." : "Simpan"}
                     </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
