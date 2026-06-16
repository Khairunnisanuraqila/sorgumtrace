import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Creates a MySQL connection pool using environment variables.
 * Expected variables in .env:
 *   MYSQL_HOST, MYSQL_USER, MYSQL_PASSWORD, MYSQL_DATABASE
 */
export const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

/**
 * Helper to get a connection from the pool.
 * Use `await pool.getConnection()` and release when done.
 */
export const getConnection = async () => {
  const connection = await pool.getConnection();
  // The connection from mysql2/promise already supports async/await queries.
  return connection;
};

// Optional: test connection on startup (catch errors but don't crash server)
(async () => {
  try {
    const conn = await getConnection();
    await conn.query('SELECT 1');
    console.log('✅ MySQL connection established');
    
    // Auto migration: ensure profile columns exist in users table
    const columnsToAdd = [
      { name: 'nama_lengkap', type: 'VARCHAR(100)' },
      { name: 'tanggal_lahir', type: 'DATE' },
      { name: 'jenis_kelamin', type: 'VARCHAR(20)' },
      { name: 'nomor_telepon', type: 'VARCHAR(20)' },
      { name: 'lokasi', type: 'VARCHAR(255)' },
      { name: 'foto_profil', type: 'LONGTEXT' },
    ];
    for (const col of columnsToAdd) {
      try {
        await conn.query(`ALTER TABLE users ADD COLUMN ${col.name} ${col.type} NULL`);
        console.log(`✅ Column ${col.name} added successfully or already exists`);
      } catch (colErr: any) {
        if (colErr.errno === 1060 || colErr.code === 'ER_DUP_FIELDNAME') {
          // Column already exists, ignore
        } else {
          console.error(`❌ Failed to add column ${col.name}:`, colErr);
        }
      }
    }
    
    // Auto migration: ensure activity_logs table exists
    try {
      await conn.query(`
        CREATE TABLE IF NOT EXISTS activity_logs (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          activity VARCHAR(255) NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;
      `);
      console.log('✅ Table activity_logs verified/created successfully');
    } catch (tblErr) {
      console.error('❌ Failed to verify/create activity_logs table:', tblErr);
    }

    // Auto migration: ensure notifications table exists
    try {
      await conn.query(`
        CREATE TABLE IF NOT EXISTS notifications (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          title VARCHAR(255) NOT NULL,
          message TEXT NOT NULL,
          is_read BOOLEAN DEFAULT false,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        ) ENGINE=InnoDB;
      `);
      console.log('✅ Table notifications verified/created successfully');
    } catch (tblErr) {
      console.error('❌ Failed to verify/create notifications table:', tblErr);
    }
    
    // Auto migration: ensure products table exists in MySQL
    try {
      await conn.query(`
        CREATE TABLE IF NOT EXISTS products (
          id INT AUTO_INCREMENT PRIMARY KEY,
          nama_produk VARCHAR(255) NOT NULL,
          kategori ENUM('Tepung', 'Biji', 'Snack', 'Sereal', 'Minuman', 'Beras', 'Bumbu') NOT NULL,
          kode_produk VARCHAR(50) UNIQUE NOT NULL,
          berat VARCHAR(50) DEFAULT '1 kg',
          status ENUM('Terverifikasi', 'Aktif', 'Nonaktif', 'Menunggu') NOT NULL DEFAULT 'Menunggu',
          tanggal_dibuat TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          deskripsi TEXT,
          petani VARCHAR(100),
          lokasi VARCHAR(100),
          foto_produk LONGTEXT
        ) ENGINE=InnoDB;
      `);
      console.log('✅ Table products verified/created successfully');

      // Alter column type if it already exists as VARCHAR
      try {
        await conn.query('ALTER TABLE products MODIFY COLUMN foto_produk LONGTEXT NULL');
        console.log('✅ Column products.foto_produk altered/verified as LONGTEXT');
      } catch (alterErr) {
        console.error('⚠️ Failed to alter column products.foto_produk to LONGTEXT:', alterErr);
      }

      // Seed initial products if table is empty
      const [rows] = await conn.query('SELECT COUNT(*) as count FROM products');
      if ((rows as any)[0].count === 0) {
        console.log('🌱 Seeding initial products...');
        const initialProducts = [
          {
            nama_produk: "Tepung Sorgum Premium",
            kategori: "Tepung",
            kode_produk: "SGT-TP-042-001",
            berat: "500 gram",
            status: "Terverifikasi",
            deskripsi: "Tepung sorgum berkualitas tinggi, cocok untuk berbagai olahan makanan sehat.",
            petani: "Bapak Yohanes D.",
            lokasi: "Kab. Sumba Barat, NTT",
            foto_produk: "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?auto=format&fit=crop&q=80&w=200"
          },
          {
            nama_produk: "Biji Sorgum Lokal",
            kategori: "Biji",
            kode_produk: "SGT-BJ-021-002",
            berat: "1 Kg",
            status: "Terverifikasi",
            deskripsi: "Biji sorgum pilihan, kaya nutrisi dan cocok untuk kebutuhan pangan keluarga.",
            petani: "Maria Helena",
            lokasi: "Kab. Timor Tengah Selatan, NTT",
            foto_produk: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=200"
          },
          {
            nama_produk: "Cookies Sorgum",
            kategori: "Snack",
            kode_produk: "SGT-SN-015-003",
            berat: "250 gram",
            status: "Terverifikasi",
            deskripsi: "Cookies sehat berbahan dasar tepung sorgum, tanpa pengawet dan pewarna.",
            petani: "Kelompok Tani Sorgum Sejahtera",
            lokasi: "Kab. Kupang, NTT",
            foto_produk: "https://images.unsplash.com/photo-1558961309-db0f177437c6?auto=format&fit=crop&q=80&w=200"
          },
          {
            nama_produk: "Susu Sorgum",
            kategori: "Minuman",
            kode_produk: "SGT-SN-014-004",
            berat: "250 ml",
            status: "Terverifikasi",
            deskripsi: "Minuman susu sorgum alami, tinggi serat dan baik untuk pencernaan.",
            petani: "UMKM Sorgum Mandiri",
            lokasi: "Kab. Manggarai Barat, NTT",
            foto_produk: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&q=80&w=200"
          },
          {
            nama_produk: "Pakan Ternak Sorgum",
            kategori: "Biji",
            kode_produk: "SGT-SN-014-005",
            berat: "2 Kg",
            status: "Terverifikasi",
            deskripsi: "Pakan ternak berbahan dasar sorgum fermentasi, bergizi dan berkualitas.",
            petani: "Kelompok Tani Maju Bersama",
            lokasi: "Kab. Sumba Timur, NTT",
            foto_produk: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=200"
          }
        ];

        for (const p of initialProducts) {
          await conn.query(
            `INSERT INTO products (nama_produk, kategori, kode_produk, berat, status, deskripsi, petani, lokasi, foto_produk) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [p.nama_produk, p.kategori, p.kode_produk, p.berat, p.status, p.deskripsi, p.petani, p.lokasi, p.foto_produk]
          );
        }
        console.log('🌱 Seeding initial products completed.');
      }
    } catch (tblErr) {
      console.error('❌ Failed to verify/create/seed products table:', tblErr);
    }
    
    conn.release();
  } catch (err) {
    console.error('❌ MySQL connection/migration error:', err);
  }
})();

/**
 * Helper to insert a user activity log into MySQL
 */
export const logUserActivity = async (userId: number, activity: string) => {
  try {
    const conn = await pool.getConnection();
    try {
      await conn.query(
        'INSERT INTO activity_logs (user_id, activity) VALUES (?, ?)',
        [userId, activity]
      );
      console.log(`[Activity Log] User ${userId}: ${activity}`);
    } finally {
      conn.release();
    }
  } catch (err) {
    console.error('Error logging user activity:', err);
  }
};

/**
 * Helper to insert a user notification into MySQL
 */
export const createNotification = async (userId: number, title: string, message: string) => {
  try {
    const conn = await pool.getConnection();
    try {
      await conn.query(
        'INSERT INTO notifications (user_id, title, message) VALUES (?, ?, ?)',
        [userId, title, message]
      );
      console.log(`[Notification] User ${userId}: ${title} - ${message}`);
    } finally {
      conn.release();
    }
  } catch (err) {
    console.error('Error creating notification:', err);
  }
};
