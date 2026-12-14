// `npm run seed` — resets the product catalogue to the original KALLE collection.
// The database must be running (start `npm run dev` in another terminal first).
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import { ensureAdmin, ensureCatalogue } from './seed.js';

try {
  await connectDB(process.env.MONGO_URI, { attempts: 5, delay: 1500 });
  await ensureCatalogue({ reset: true });
  await ensureAdmin();
  console.log('[seed] Done.');
} catch (err) {
  console.error('[seed]', err.message, '\n[seed] Is `npm run dev` running?');
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
