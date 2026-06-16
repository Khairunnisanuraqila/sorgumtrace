import express from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth.ts';
import { getConnection } from '../db/mysql.ts';
import { getMySQLUserId } from './auth.ts';

const router = express.Router();

// GET /api/notifications
router.get('/', requireAuth, async (req: AuthRequest, res) => {
  try {
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const [rows] = await conn.query(
        'SELECT id, user_id, title, message, is_read, created_at FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 10',
        [userId]
      );
      res.json(rows);
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Fetch notifications error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

// POST /api/notifications/mark-as-read
router.post('/mark-as-read', requireAuth, async (req: AuthRequest, res) => {
  try {
    const conn = await getConnection();
    try {
      const userId = await getMySQLUserId(req, conn);
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      await conn.query(
        'UPDATE notifications SET is_read = true WHERE user_id = ?',
        [userId]
      );
      res.json({ message: 'Notifications marked as read' });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Mark notifications read error:', err);
    res.status(500).json({ message: err.message || 'Internal server error' });
  }
});

export default router;
