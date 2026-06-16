import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, updateProfile } from 'firebase/auth';
import pg from 'pg';
import * as dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

const firebaseConfig = JSON.parse(fs.readFileSync('./firebase-applet-config.json', 'utf-8'));

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function seed() {
  let uid;
  try {
    // Try to sign in to see if it exists
    const userCredential = await signInWithEmailAndPassword(auth, 'admin@sorgumtrace.com', 'admin123');
    uid = userCredential.user.uid;
    console.log('Admin user signed in.', uid);
  } catch (error: any) {
    if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential' || error.code === 'auth/invalid-login-credentials') {
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, 'admin@sorgumtrace.com', 'admin123');
        uid = userCredential.user.uid;
        await updateProfile(userCredential.user, { displayName: 'Admin SorgumTrace' });
        console.log('Admin user created in Firebase.', uid);
      } catch (createError: any) {
        console.error("Firebase create error", createError);
        process.exit(1);
      }
    } else {
        console.error("Firebase error", error);
        process.exit(1);
    }
  }

  const pool = new pg.Pool({
    host: process.env.SQL_HOST,
    user: process.env.SQL_ADMIN_USER,
    password: process.env.SQL_ADMIN_PASSWORD,
    database: process.env.SQL_DB_NAME,
  });

  try {
    const query = `
      INSERT INTO users (uid, email, name, role)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (uid) DO UPDATE
      SET role = 'Admin', name = 'Admin SorgumTrace', email = 'admin@sorgumtrace.com';
    `;
    
    await pool.query(query, [uid, 'admin@sorgumtrace.com', 'Admin SorgumTrace', 'Admin']);
    console.log('Admin user seeded in Cloud SQL.');
  } catch (e) {
    console.error('SQL error', e);
  } finally {
    await pool.end();
    process.exit(0);
  }
}

seed();
