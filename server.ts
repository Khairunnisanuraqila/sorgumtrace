import express from "express";
import dotenv from "dotenv";
dotenv.config();
import path from "path";
import { createServer as createViteServer } from "vite";
import { requireAuth, requireAdmin, AuthRequest } from "./src/middleware/auth.ts";
import { getOrCreateUser } from "./src/db/users.ts";
import { db } from "./src/db/index.ts";
import authRouter from "./src/routes/auth.ts";
import scanRouter from "./src/routes/scan.ts";
import notificationRouter from "./src/routes/notification.ts";
import productRouter from "./src/routes/product.ts";
import { users, products, product_journey } from "./src/db/schema.ts";
import { eq, and } from "drizzle-orm";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' }));
  app.use('/api/auth', authRouter);
  app.use('/api/scans', scanRouter);
  app.use('/api/notifications', notificationRouter);
  app.use('/api', productRouter);
  app.use(express.urlencoded({ limit: '50mb', extended: true }));

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // ========== AUTH ROUTES ==========
  app.post("/api/auth/demo-admin", async (req: any, res: any) => {
    try {
      const authHeader = req.headers.authorization;
      if (authHeader !== "Bearer admin-demo-token") {
         return res.status(401).json({ error: "Unauthorized" });
      }
      let user = await getOrCreateUser("admin-uid-12345", "admin@sorgumtrace.com", "Admin SorgumTrace");
      // ensuring role is Admin
      await db.update(users).set({ role: "Admin" }).where(eq(users.uid, "admin-uid-12345"));
      const updated = await db.select().from(users).where(eq(users.uid, "admin-uid-12345"));
      res.json(updated[0]);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/auth/sync", requireAuth, async (req: AuthRequest, res: any) => {
    try {
      const { email, uid, name } = req.user!;
      const user = await getOrCreateUser(uid, email || "", name);
      res.json(user);
    } catch (error: any) {
      console.error("Auth sync error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // ========== USER PROFILE ROUTES ==========
  app.get("/api/profile", requireAuth, async (req: AuthRequest, res: any) => {
    try {
      const { uid } = req.user!;
      const userRecord = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
      if (!userRecord || userRecord.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }
      res.json(userRecord[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/profile", requireAuth, async (req: AuthRequest, res: any) => {
    try {
      const { uid } = req.user!;
      const { name, phone, address } = req.body;
      const updated = await db.update(users)
        .set({ name, phone, address })
        .where(eq(users.uid, uid))
        .returning();
      res.json(updated[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });


  // ========== ADMIN: USERS ROUTES ==========
  app.get("/api/users", requireAuth, requireAdmin, async (req: AuthRequest, res: any) => {
    try {
      const allUsers = await db.select().from(users);
      res.json(allUsers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/users", requireAuth, requireAdmin, async (req: AuthRequest, res: any) => {
    try {
      const { uid, email, name, role, phone, address } = req.body;
      const inserted = await db.insert(users).values({ uid, email, name, role, phone, address }).returning();
      res.status(201).json(inserted[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/users/:id", requireAuth, requireAdmin, async (req: AuthRequest, res: any) => {
    try {
      const id = parseInt(req.params.id);
      const { name, role, phone, address } = req.body;
      const updated = await db.update(users)
        .set({ name, role, phone, address })
        .where(eq(users.id, id))
        .returning();
      res.json(updated[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/users/:id", requireAuth, requireAdmin, async (req: AuthRequest, res: any) => {
    try {
      const id = parseInt(req.params.id);
      await db.delete(users).where(eq(users.id, id));
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });


  // ========== PRODUCT JOURNEY ROUTES ==========
  app.get("/api/products/:id/journey", async (req, res) => {
    try {
      const pid = parseInt(req.params.id);
      const journey = await db.select().from(product_journey).where(eq(product_journey.productId, pid));
      res.json(journey);
    } catch (error: any) {
      console.error("Journey error:", error);
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/products/:id/journey", requireAuth, async (req: AuthRequest, res: any) => {
    try {
      const pid = parseInt(req.params.id);
      const { stage, description, date } = req.body;
      let parsedDate = date ? new Date(date) : undefined;
      
      const inserted = await db.insert(product_journey)
        .values({
          productId: pid,
          stage,
          description,
          date: parsedDate
        })
        .returning();
      res.status(201).json(inserted[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.put("/api/products/:id/journey/:journeyId", requireAuth, async (req: AuthRequest, res: any) => {
    try {
      const jid = parseInt(req.params.journeyId);
      const { stage, description, date } = req.body;
      let parsedDate = date ? new Date(date) : undefined;
      
      const updated = await db.update(product_journey)
        .set({
          stage,
          description,
          date: parsedDate
        })
        .where(eq(product_journey.id, jid))
        .returning();
      res.json(updated[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.delete("/api/products/:id/journey/:journeyId", requireAuth, requireAdmin, async (req: AuthRequest, res: any) => {
    try {
      const jid = parseInt(req.params.journeyId);
      await db.delete(product_journey).where(eq(product_journey.id, jid));
      res.status(204).send();
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
