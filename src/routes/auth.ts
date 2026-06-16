import express from 'express';
import bcrypt from 'bcrypt';
import { getConnection, logUserActivity, createNotification } from '../db/mysql';
import { validateRegisterPayload } from '../utils/validation';
import { requireAuth, AuthRequest } from '../middleware/auth.ts';

const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    // Validate payload
    validateRegisterPayload({ username, email, password });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    const conn = await getConnection();
    try {
      const userRole = role || 'user';
      const [result] = await conn.query(
        `INSERT INTO users (username, email, password, role, created_at) VALUES (?, ?, ?, ?, NOW())`,
        [username, email, hashedPassword, userRole]
      );
      // @ts-ignore result structure from mysql2
      const insertId = (result as any).insertId;
      // Return created user (excluding password)
      res.status(201).json({ id: insertId, username, email, role: userRole });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Email sudah digunakan!' });
    }
    console.error('Registration error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

router.post('/login', async (req, res) => {
  try {
    console.log('Login request body:', req.body);
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan password diperlukan!' });
    }
    const conn = await getConnection();
    try {
      const [rows] = await conn.query('SELECT * FROM users WHERE email = ?', [email]);
      console.log('Query rows:', rows);
      // @ts-ignore rows is array of results
      const users = rows as any[];
      if (!users || users.length === 0) {
        return res.status(400).json({ message: 'Email tidak terdaftar!' });
      }
      const user = users[0];
      console.log('User found:', user);
      const passwordMatch = await bcrypt.compare(password, user.password);
      console.log('Password match:', passwordMatch);
      if (!passwordMatch) {
        return res.status(401).json({ message: 'Password salah!' });
      }
      const { password: _, ...safeUser } = user;
      const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email, role: user.role })).toString('base64');
      
      // Log activity
      await logUserActivity(user.id, "Login Berhasil");

      console.log('Login success, returning user with token:', safeUser);
      return res.status(200).json({ 
        token, 
        role: user.role, 
        user: { 
          id: user.id, 
          username: user.username, 
          email: user.email, 
          role: user.role, 
          foto_profil: user.foto_profil,
          nama_lengkap: user.nama_lengkap,
          tanggal_lahir: user.tanggal_lahir,
          jenis_kelamin: user.jenis_kelamin,
          nomor_telepon: user.nomor_telepon,
          lokasi: user.lokasi,
          created_at: user.created_at
        },
        ...safeUser 
      });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Login error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});
// Helper to resolve string UID (like Firebase/Demo admin) to integer MySQL id
export const getMySQLUserId = async (req: AuthRequest, conn: any): Promise<number | null> => {
  const uid = req.user?.uid;
  if (!uid) return null;
  
  if (!isNaN(Number(uid))) {
    return Number(uid);
  }
  
  const email = req.user?.email;
  if (email) {
    const [rows] = await conn.query('SELECT id FROM users WHERE email = ?', [email]);
    const users = rows as any[];
    if (users.length > 0) {
      return users[0].id;
    }
    
    // Auto-create demo/Firebase user in MySQL database
    const [insertResult] = await conn.query(
      `INSERT INTO users (username, email, password, role, created_at) 
       VALUES (?, ?, 'demo_bypass_hashed', ?, NOW())`,
      [req.user?.name || email.split('@')[0], email, req.user?.role || 'user']
    );
    return (insertResult as any).insertId;
  }
  
  return null;
};

// GET /api/auth/profile - Fetch current user profile
router.get('/profile', requireAuth, async (req: AuthRequest, res) => {
  try {
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const [rows] = await conn.query(
        'SELECT id, username, email, role, nama_lengkap, tanggal_lahir, jenis_kelamin, nomor_telepon, lokasi, foto_profil, created_at FROM users WHERE id = ?',
        [userId]
      );
      const userRows = rows as any[];
      if (!userRows || userRows.length === 0) {
        return res.status(404).json({ message: 'User tidak ditemukan!' });
      }
      return res.json(userRows[0]);
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Fetch profile error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

// POST/PUT /api/auth/profile/update - Update profile
const updateProfileHandler = async (req: AuthRequest, res: any) => {
  try {
    const { nama_lengkap, tanggal_lahir, jenis_kelamin, nomor_telepon, lokasi, foto_profil } = req.body;
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      let formattedDob = null;
      if (tanggal_lahir) {
        const dateObj = new Date(tanggal_lahir);
        if (!isNaN(dateObj.getTime())) {
          formattedDob = dateObj.toISOString().split('T')[0];
        }
      }

      await conn.query(
        `UPDATE users SET 
          nama_lengkap = ?, 
          tanggal_lahir = ?, 
          jenis_kelamin = ?, 
          nomor_telepon = ?, 
          lokasi = ?, 
          foto_profil = ? 
         WHERE id = ?`,
        [
          nama_lengkap || null, 
          formattedDob || null, 
          jenis_kelamin || null, 
          nomor_telepon || null, 
          lokasi || null, 
          foto_profil || null, 
          userId
        ]
      );

      const [updatedRows] = await conn.query('SELECT * FROM users WHERE id = ?', [userId]);
      const updatedUser = (updatedRows as any[])[0];
      const { password: _, ...safeUser } = updatedUser;
      
      // Log activity
      await logUserActivity(userId, "Memperbarui Profil");

      // Create notification
      await createNotification(userId, 'Profil Diperbarui', 'Profil Anda berhasil diperbarui.');

      const token = Buffer.from(JSON.stringify({ id: safeUser.id, email: safeUser.email, role: safeUser.role })).toString('base64');
      return res.status(200).json({ 
        message: "Profil berhasil diperbarui!", 
        ...safeUser, 
        token 
      });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
};

// POST /api/auth/profile/password - Change password
router.post('/profile/password', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).json({ message: 'Password saat ini dan password baru diperlukan!' });
    }
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      
      // Fetch current password from MySQL
      const [rows] = await conn.query('SELECT password FROM users WHERE id = ?', [userId]);
      const users = rows as any[];
      if (users.length === 0) {
        return res.status(404).json({ message: 'User tidak ditemukan!' });
      }
      
      const user = users[0];
      const passwordMatch = await bcrypt.compare(oldPassword, user.password);
      if (!passwordMatch) {
        return res.status(400).json({ message: 'Password saat ini salah!' });
      }
      
      // Hash new password
      const hashedPassword = await bcrypt.hash(newPassword, 12);
      await conn.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, userId]);
      
      // Log activity
      await logUserActivity(userId, 'Mengubah Kata Sandi');
      
      return res.json({ message: 'Password berhasil diubah!' });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Change password error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

// GET /api/auth/activity - Get last 5 activity logs for user
router.get('/activity', requireAuth, async (req: AuthRequest, res) => {
  try {
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      
      const [rows] = await conn.query(
        'SELECT id, activity, created_at FROM activity_logs WHERE user_id = ? ORDER BY created_at DESC LIMIT 5',
        [userId]
      );
      return res.json(rows);
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Fetch activity error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

router.post('/profile/update', requireAuth, updateProfileHandler);
router.put('/profile/update', requireAuth, updateProfileHandler);

export default router;
