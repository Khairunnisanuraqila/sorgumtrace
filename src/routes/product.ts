import express from 'express';
import { requireAuth, AuthRequest } from '../middleware/auth.ts';
import { getConnection } from '../db/mysql.ts';
import { getMySQLUserId } from './auth.ts';

const router = express.Router();

// Helper to map DB columns to frontend structure
const mapProductToFrontend = (p: any) => ({
  id: p.id,
  name: p.nama_produk,
  category: p.kategori,
  batchNumber: p.kode_produk,
  weight: p.berat,
  status: p.status,
  createdAt: p.tanggal_dibuat,
  description: p.deskripsi,
  farmer: p.petani,
  location: p.lokasi,
  imageUrl: p.foto_produk
});

// GET /api/products/stats
router.get('/products/stats', async (req, res) => {
  try {
    const conn = await getConnection();
    try {
      const [totalRows] = await conn.query('SELECT COUNT(*) AS total FROM products');
      const [activeRows] = await conn.query("SELECT COUNT(*) AS active FROM products WHERE status = 'Terverifikasi' OR status = 'Aktif'");
      const [inactiveRows] = await conn.query("SELECT COUNT(*) AS inactive FROM products WHERE status = 'Nonaktif'");
      const [categoriesRows] = await conn.query('SELECT COUNT(DISTINCT kategori) AS categories FROM products');

      const total = (totalRows as any[])[0]?.total || 0;
      const active = (activeRows as any[])[0]?.active || 0;
      const inactive = (inactiveRows as any[])[0]?.inactive || 0;
      const categories = (categoriesRows as any[])[0]?.categories || 0;

      res.json({
        total,
        active,
        inactive,
        categories
      });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Fetch product stats error:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// GET /api/products
router.get('/products', async (req, res) => {
  try {
    const { search, category, status } = req.query;
    const conn = await getConnection();
    try {
      let query = 'SELECT * FROM products WHERE 1=1';
      const params: any[] = [];

      if (search && typeof search === 'string' && search.trim() !== '') {
        query += ' AND (nama_produk LIKE ? OR kode_produk LIKE ? OR petani LIKE ? OR lokasi LIKE ?)';
        const searchPattern = `%${search}%`;
        params.push(searchPattern, searchPattern, searchPattern, searchPattern);
      }

      if (category && typeof category === 'string' && category !== 'Semua' && category !== 'Semua Produk' && category !== '') {
        // Handle variations (e.g. mapping UI values to DB enum if needed, but here categories are mapped exactly)
        query += ' AND kategori = ?';
        params.push(category);
      }

      if (status && typeof status === 'string' && status !== 'Semua' && status !== 'Semua Status' && status !== '') {
        query += ' AND status = ?';
        params.push(status);
      }

      query += ' ORDER BY id DESC';

      const [rows] = await conn.query(query, params);
      const mapped = (rows as any[]).map(mapProductToFrontend);
      res.json(mapped);
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Fetch products error:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// GET /api/products/:id
router.get('/products/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid product ID' });
    }
    const conn = await getConnection();
    try {
      const [rows] = await conn.query('SELECT * FROM products WHERE id = ?', [id]);
      const products = rows as any[];
      if (products.length === 0) {
        return res.status(404).json({ error: 'Product not found' });
      }
      res.json(mapProductToFrontend(products[0]));
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Fetch product detail error:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

// POST /api/products (Requires Auth)
router.post('/products', requireAuth, async (req: AuthRequest, res) => {
  try {
    const rawName = req.body.nama_produk || req.body.name || "";
    const rawCategory = req.body.kategori || req.body.category || "";
    const rawBatchNumber = req.body.kode_produk || req.body.batchNumber || "";
    const rawWeight = req.body.berat || req.body.weight || "1 kg";
    const rawStatus = req.body.status || "Menunggu";
    const rawDescription = req.body.deskripsi !== undefined ? req.body.deskripsi : (req.body.description !== undefined ? req.body.description : "");
    const rawFarmer = req.body.petani || req.body.farmer || "Petani Sorgum";
    const rawLocation = req.body.lokasi || req.body.location || "Nusa Tenggara Timur";
    const rawImageUrl = req.body.foto_produk !== undefined ? req.body.foto_produk : (req.body.imageUrl !== undefined ? req.body.imageUrl : "");

    // Validations
    if (!rawName.trim()) {
      return res.status(400).json({ 
        message: "Nama produk tidak boleh kosong.", 
        error: "Nama produk tidak boleh kosong." 
      });
    }
    if (!rawBatchNumber.trim()) {
      return res.status(400).json({ 
        message: "Kode produk/Batch number tidak boleh kosong.", 
        error: "Kode produk/Batch number tidak boleh kosong." 
      });
    }

    const validCategories = ['Tepung', 'Biji', 'Snack', 'Sereal', 'Minuman', 'Beras', 'Bumbu'];
    const finalCategory = validCategories.includes(rawCategory) ? rawCategory : 'Tepung';

    const validStatuses = ['Terverifikasi', 'Aktif', 'Nonaktif', 'Menunggu'];
    const finalStatus = validStatuses.includes(rawStatus) ? rawStatus : 'Menunggu';

    const conn = await getConnection();
    try {
      const [result] = await conn.query(
        `INSERT INTO products (nama_produk, kategori, kode_produk, berat, status, deskripsi, petani, lokasi, foto_produk) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          rawName,
          finalCategory,
          rawBatchNumber,
          rawWeight || '1 kg',
          finalStatus,
          rawDescription || null,
          rawFarmer || 'Petani Sorgum',
          rawLocation || 'Nusa Tenggara Timur',
          rawImageUrl || null
        ]
      );
      const insertedId = (result as any).insertId;
      const [newRows] = await conn.query('SELECT * FROM products WHERE id = ?', [insertedId]);
      res.status(201).json(mapProductToFrontend((newRows as any[])[0]));
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Create product error:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ 
        message: "Kode produk/Batch number sudah digunakan!", 
        error: "Kode produk/Batch number sudah digunakan!" 
      });
    }
    res.status(500).json({ 
      message: "Gagal menambahkan produk. Silakan periksa kembali data Anda.", 
      error: "Gagal menambahkan produk. Silakan periksa kembali data Anda." 
    });
  }
});

// PUT /api/products/:id (Requires Auth)
router.put('/products/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ 
        message: 'Invalid product ID',
        error: 'Invalid product ID' 
      });
    }

    const conn = await getConnection();
    try {
      // Fetch the existing product to handle fallbacks
      const [existingRows] = await conn.query('SELECT * FROM products WHERE id = ?', [id]);
      const existing = (existingRows as any[])[0];
      if (!existing) {
        return res.status(404).json({ 
          message: 'Product not found',
          error: 'Product not found' 
        });
      }

      const rawName = req.body.nama_produk || req.body.name || existing.nama_produk || "";
      const rawCategory = req.body.kategori || req.body.category || existing.kategori || "";
      const rawBatchNumber = req.body.kode_produk || req.body.batchNumber || existing.kode_produk || "";
      const rawWeight = req.body.berat || req.body.weight || existing.berat || "1 kg";
      const rawStatus = req.body.status || existing.status || "Menunggu";
      const rawDescription = req.body.deskripsi !== undefined ? req.body.deskripsi : (req.body.description !== undefined ? req.body.description : existing.deskripsi);
      const rawFarmer = req.body.petani || req.body.farmer || existing.petani || "Petani Sorgum";
      const rawLocation = req.body.lokasi || req.body.location || existing.lokasi || "Nusa Tenggara Timur";
      const rawImageUrl = req.body.foto_produk !== undefined ? req.body.foto_produk : (req.body.imageUrl !== undefined ? req.body.imageUrl : existing.foto_produk);

      // Validations
      if (!rawName.trim()) {
        return res.status(400).json({ 
          message: "Nama produk tidak boleh kosong.", 
          error: "Nama produk tidak boleh kosong." 
        });
      }
      if (!rawBatchNumber.trim()) {
        return res.status(400).json({ 
          message: "Kode produk/Batch number tidak boleh kosong.", 
          error: "Kode produk/Batch number tidak boleh kosong." 
        });
      }

      const validCategories = ['Tepung', 'Biji', 'Snack', 'Sereal', 'Minuman', 'Beras', 'Bumbu'];
      const finalCategory = validCategories.includes(rawCategory) ? rawCategory : 'Tepung';

      const validStatuses = ['Terverifikasi', 'Aktif', 'Nonaktif', 'Menunggu'];
      const finalStatus = validStatuses.includes(rawStatus) ? rawStatus : 'Menunggu';

      await conn.query(
        `UPDATE products SET 
          nama_produk = ?, 
          kategori = ?, 
          kode_produk = ?, 
          berat = ?, 
          status = ?, 
          deskripsi = ?, 
          petani = ?, 
          lokasi = ?, 
          foto_produk = ? 
         WHERE id = ?`,
        [
          rawName,
          finalCategory,
          rawBatchNumber,
          rawWeight,
          finalStatus,
          rawDescription || null,
          rawFarmer,
          rawLocation,
          rawImageUrl || null,
          id
        ]
      );

      res.status(200).json({ message: "Produk berhasil diperbarui!" });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Update product error:', err);
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ 
        message: "Kode produk/Batch number sudah digunakan!", 
        error: "Kode produk/Batch number sudah digunakan!" 
      });
    }
    res.status(500).json({ 
      message: "Gagal memperbarui produk. Silakan periksa kembali data Anda.", 
      error: "Gagal memperbarui produk. Silakan periksa kembali data Anda." 
    });
  }
});

// DELETE /api/products/:id (Requires Auth)
router.delete('/products/:id', requireAuth, async (req: AuthRequest, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ 
        message: 'Invalid product ID',
        error: 'Invalid product ID'
      });
    }

    const conn = await getConnection();
    try {
      const [result] = await conn.query('DELETE FROM products WHERE id = ?', [id]);
      if ((result as any).affectedRows === 0) {
        return res.status(404).json({ 
          message: 'Product not found',
          error: 'Product not found'
        });
      }
      res.status(200).json({ message: "Produk berhasil dihapus!" });
    } finally {
      conn.release();
    }
  } catch (err: any) {
    console.error('Delete product error:', err);
    res.status(500).json({ 
      message: 'Gagal menghapus produk. Silakan periksa kembali data Anda.',
      error: 'Gagal menghapus produk. Silakan periksa kembali data Anda.'
    });
  }
});

export default router;
