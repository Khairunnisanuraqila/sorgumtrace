import { Request, Response, NextFunction } from 'express';
import { adminAuth } from '../lib/firebase-admin.ts';
import { DecodedIdToken } from 'firebase-admin/auth';
import { db } from '../db/index.ts';
import { users } from '../db/schema.ts';
import { eq } from 'drizzle-orm';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Unauthorized: Missing token' });
    return;
  }

  const token = authHeader.split('Bearer ')[1];
  
  // Demo Admin Bypass
  if (token === "admin-demo-token") {
    req.user = { uid: "admin-uid-12345", email: "admin@sorgumtrace.com", role: "Admin" } as any;
    return next();
  }

  // Custom Base64 JSON token for MySQL auth flow
  try {
    const decoded = JSON.parse(Buffer.from(token, 'base64').toString('utf-8'));
    if (decoded && (decoded.id || decoded.uid)) {
      req.user = { 
        uid: String(decoded.uid || decoded.id), 
        email: decoded.email, 
        role: decoded.role || "User"
      } as any;
      return next();
    }
  } catch (e) {
    // Not a custom token, continue to Firebase Verification
  }

  try {
    const decodedToken = await adminAuth.verifyIdToken(token);
    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    res.status(401).json({ error: 'Unauthorized: Invalid token' });
    return;
  }
};

export const requireAdmin = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  if (!req.user) {
    res.status(401).json({ error: 'Unauthorized: Missing user' });
    return;
  }

  try {
    const userRecord = await db.select().from(users).where(eq(users.uid, req.user.uid)).limit(1);
    if (!userRecord || userRecord.length === 0 || userRecord[0].role !== 'Admin') {
      res.status(403).json({ error: 'Forbidden: Requires Admin role' });
      return;
    }
    next();
  } catch (error) {
    console.error('Error checking admin role:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
