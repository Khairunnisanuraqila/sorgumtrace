export const initialProducts = [
  { id: "1", name: "Tepung Sorgum Premium", cat: "Tepung", code: "SGT-TP-042", date: "12 Mei 2024", stat: "Terverifikasi", type: "success" },
  { id: "2", name: "Biji Sorgum Unggul", cat: "Biji", code: "SGT-BJ-021", date: "11 Mei 2024", stat: "Terverifikasi", type: "success" },
  { id: "3", name: "Snack Sorgum Original", cat: "Snack", code: "SGT-SN-015", date: "10 Mei 2024", stat: "Menunggu", type: "warning" },
  { id: "4", name: "Tepung Sorgum Organik", cat: "Tepung", code: "SGT-TP-041", date: "9 Mei 2024", stat: "Terverifikasi", type: "success" },
  { id: "5", name: "Stick Sorgum Keju", cat: "Snack", code: "SGT-SN-014", date: "8 Mei 2024", stat: "Nonaktif", type: "error" },
  { id: "6", name: "Cookies Sorgum Choco", cat: "Snack", code: "SGT-SN-016", date: "7 Mei 2024", stat: "Terverifikasi", type: "success" },
  { id: "7", name: "Biji Sorgum Merah", cat: "Biji", code: "SGT-BJ-022", date: "6 Mei 2024", stat: "Terverifikasi", type: "success" },
  { id: "8", name: "Susu Sorgum Vanilla", cat: "Minuman", code: "SGT-MN-001", date: "5 Mei 2024", stat: "Menunggu", type: "warning" },
  { id: "9", name: "Susu Sorgum Cokelat", cat: "Minuman", code: "SGT-MN-002", date: "4 Mei 2024", stat: "Nonaktif", type: "error" },
  { id: "10", name: "Sorgum Flakes", cat: "Cereal", code: "SGT-CR-001", date: "3 Mei 2024", stat: "Terverifikasi", type: "success" },
  { id: "11", name: "Sorgum Rice", cat: "Beras", code: "SGT-BR-001", date: "2 Mei 2024", stat: "Terverifikasi", type: "success" },
  { id: "12", name: "Kecap Sorgum", cat: "Bumbu", code: "SGT-BB-001", date: "1 Mei 2024", stat: "Terverifikasi", type: "success" }
];

export const initialFarmers = [
  { id: "1", name: "Budi Santoso", code: "PTN-001", cat: "Sorgum Putih", loc: "Bandung, Jawa Barat", area: "2 Hektar", stat: "Aktif", type: "success" },
  { id: "2", name: "Siti Aminah", code: "PTN-002", cat: "Sorgum Merah", loc: "Garut, Jawa Barat", area: "1.5 Hektar", stat: "Aktif", type: "success" },
  { id: "3", name: "Agus Supriyanto", code: "PTN-003", cat: "Sorgum Putih", loc: "Semarang, Jawa Tengah", area: "3 Hektar", stat: "Nonaktif", type: "error" },
  { id: "4", name: "Dewi Lestari", code: "PTN-004", cat: "Sorgum Manis", loc: "Malang, Jawa Timur", area: "2.5 Hektar", stat: "Aktif", type: "success" },
  { id: "5", name: "Hendra Wijaya", code: "PTN-005", cat: "Sorgum Merah", loc: "Yogyakarta", area: "1 Hektar", stat: "Aktif", type: "success" },
  { id: "6", name: "Ahmad Fauzi", code: "PTN-006", cat: "Sorgum Putih", loc: "Tasikmalaya", area: "4 Hektar", stat: "Nonaktif", type: "error" },
  { id: "7", name: "Rina Mayasari", code: "PTN-007", cat: "Sorgum Manis", loc: "Sukabumi", area: "1.2 Hektar", stat: "Aktif", type: "success" },
  { id: "8", name: "Joko Anwar", code: "PTN-008", cat: "Sorgum Merah", loc: "Boyolali", area: "3.5 Hektar", stat: "Aktif", type: "success" },
  { id: "9", name: "Sri Mulyani", code: "PTN-009", cat: "Sorgum Putih", loc: "Kendal", area: "2.8 Hektar", stat: "Aktif", type: "success" },
  { id: "10", name: "Bambang Pamungkas", code: "PTN-010", cat: "Sorgum Manis", loc: "Ngawi", area: "5 Hektar", stat: "Menunggu", type: "warning" },
  { id: "11", name: "Wati Kuncoro", code: "PTN-011", cat: "Sorgum Merah", loc: "Bantul", area: "1.5 Hektar", stat: "Aktif", type: "success" },
  { id: "12", name: "Tono Subagyo", code: "PTN-012", cat: "Sorgum Putih", loc: "Magelang", area: "2 Hektar", stat: "Nonaktif", type: "error" },
];

export const initialUsers = [
  { id: "1", name: "Admin SorgumTrace", email: "admin@sorgumtrace.com", role: "Administrator", phone: "+62 812-3456-7890", stat: "Aktif", time: "12 Mei 2024" },
  { id: "2", name: "Budi Santoso", email: "budi.santoso@email.com", role: "User", phone: "+62 812-8765-4321", stat: "Aktif", time: "13 Mei 2024" },
  { id: "3", name: "Siti Aminah", email: "siti.aminah@email.com", role: "User", phone: "+62 813-2345-6781", stat: "Aktif", time: "13 Mei 2024" },
  { id: "4", name: "Ahmad Fauzi", email: "ahmad.fauzi@email.com", role: "User", phone: "+62 811-2233-4455", stat: "Aktif", time: "14 Mei 2024" },
  { id: "5", name: "Rina Mayasari", email: "rina.mayasari@email.com", role: "User", phone: "+62 813-6677-8899", stat: "Aktif", time: "15 Mei 2024" },
  { id: "6", name: "Dedi Kurniawan", email: "dedi.kurniawan@email.com", role: "User", phone: "+62 812-9988-7766", stat: "Nonaktif", time: "15 Mei 2024" },
  { id: "7", name: "Hendrik Setiawan", email: "hendrik.setiawan@email.com", role: "User", phone: "+62 812-1111-2222", stat: "Aktif", time: "16 Mei 2024" },
  { id: "8", name: "Maya Lestari", email: "maya.lestari@email.com", role: "User", phone: "+62 821-3333-4444", stat: "Aktif", time: "16 Mei 2024" },
  { id: "9", name: "Rizky Firmansyah", email: "rizky.firman@email.com", role: "User", phone: "+62 852-1234-5678", stat: "Menunggu", time: "17 Mei 2024" },
  { id: "10", name: "Putri Rahayu", email: "putri.rhy@email.com", role: "User", phone: "+62 856-9876-5432", stat: "Aktif", time: "17 Mei 2024" },
  { id: "11", name: "Dani Gunawan", email: "dani.gnw@email.com", role: "User", phone: "+62 813-5544-3322", stat: "Nonaktif", time: "18 Mei 2024" },
  { id: "12", name: "Linda Kusuma", email: "linda.ksm@email.com", role: "User", phone: "+62 811-2222-3333", stat: "Aktif", time: "18 Mei 2024" },
];

export const initialQRs = [
  { id: "1", name: "Tepung Sorgum Premium", code: "SGT-TP-042", qty: "100", time: "13 Mei 2024, 10:30 WIB", by: "Admin SorgumTrace", stat: "Selesai" },
  { id: "2", name: "Biji Sorgum Unggul", code: "SGT-BJ-021", qty: "200", time: "13 Mei 2024, 09:15 WIB", by: "Admin SorgumTrace", stat: "Selesai" },
  { id: "3", name: "Snack Sorgum Original", code: "SGT-SN-015", qty: "150", time: "12 Mei 2024, 16:45 WIB", by: "Admin SorgumTrace", stat: "Selesai" },
  { id: "4", name: "Tepung Sorgum Organik", code: "SGT-TP-041", qty: "100", time: "12 Mei 2024, 14:20 WIB", by: "Admin SorgumTrace", stat: "Selesai" },
  { id: "5", name: "Stick Sorgum Keju", code: "SGT-SN-014", qty: "250", time: "11 Mei 2024, 11:05 WIB", by: "Admin SorgumTrace", stat: "Diproses" },
  { id: "6", name: "Cookies Sorgum Choco", code: "SGT-SN-016", qty: "50", time: "10 Mei 2024, 09:30 WIB", by: "Budi Santoso", stat: "Gagal" },
  { id: "7", name: "Biji Sorgum Merah", code: "SGT-BJ-022", qty: "300", time: "9 Mei 2024, 14:45 WIB", by: "Siti Aminah", stat: "Selesai" },
  { id: "8", name: "Susu Sorgum Vanilla", code: "SGT-MN-001", qty: "120", time: "8 Mei 2024, 10:15 WIB", by: "Admin SorgumTrace", stat: "Diproses" },
  { id: "9", name: "Susu Sorgum Cokelat", code: "SGT-MN-002", qty: "120", time: "7 Mei 2024, 13:20 WIB", by: "Admin SorgumTrace", stat: "Selesai" },
  { id: "10", name: "Sorgum Flakes", code: "SGT-CR-001", qty: "80", time: "6 Mei 2024, 11:10 WIB", by: "Budi Santoso", stat: "Selesai" },
  { id: "11", name: "Sorgum Rice", code: "SGT-BR-001", qty: "500", time: "5 Mei 2024, 15:30 WIB", by: "Admin SorgumTrace", stat: "Selesai" },
  { id: "12", name: "Kecap Sorgum", code: "SGT-BB-001", qty: "200", time: "4 Mei 2024, 09:00 WIB", by: "Siti Aminah", stat: "Diproses" },
];

export const getLocalData = (key: string, initialData: any) => {
  const data = localStorage.getItem(key);
  if (data) {
    return JSON.parse(data);
  }
  localStorage.setItem(key, JSON.stringify(initialData));
  return initialData;
};

export const saveLocalData = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};
