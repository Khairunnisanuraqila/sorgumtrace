import express from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth.ts';
import { getConnection, createNotification } from '../db/mysql.ts';
import { getMySQLUserId } from './auth.ts';

const router = express.Router();

// GET /api/scans/history - returns last 5 scans for the logged‑in user
router.get('/history', requireAuth, async (req: AuthRequest, res) => {
  try {
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const [rows] = await conn.query(
        'SELECT id, user_id, product_name, status, scanned_at FROM scan_history WHERE user_id = ? ORDER BY scanned_at DESC LIMIT 5',
        [userId]
      );
      res.json(rows);
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Scan history error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

// POST /api/scans/add - records a new scan
router.post('/add', requireAuth, async (req: AuthRequest, res) => {
  try {
    const { product_name, status } = req.body;
    if (!product_name || !status) {
      return res.status(400).json({ message: 'product_name and status are required' });
    }
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const [result] = await conn.query(
        'INSERT INTO scan_history (user_id, product_name, status) VALUES (?, ?, ?)',
        [userId, product_name, status]
      );
      const insertedId = (result as any).insertId;
      
      // Create scan notification
      await createNotification(userId, 'Scan Berhasil', `Produk '${product_name}' berhasil diverifikasi.`);

      const [newRows] = await conn.query(
        'SELECT id, user_id, product_name, status, scanned_at FROM scan_history WHERE id = ?',
        [insertedId]
      );
      res.status(201).json(newRows[0]);
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Add scan error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

export default router;
