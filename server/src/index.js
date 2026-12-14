/* KALLE Virtual Store — API server
   Developed by Syed Muhammad Tayyab */
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import { ensureAdmin, ensureCatalogue } from './seed/seed.js';
import { errorHandler, notFound } from './middleware/error.js';
import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import orderRoutes, { FREE_SHIPPING_FROM, SHIPPING_FEE } from './routes/orders.js';
import adminRoutes from './routes/admin.js';
import newsletterRoutes from './routes/newsletter.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 5000;
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = 'dev-only-secret-run-npm-install-to-generate-env';
  console.warn('[api] JWT_SECRET missing — using a development fallback. Set it in server/.env');
}

const app = express();
app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' }, contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL?.split(',') || true }));
app.use(compression());
app.use(express.json({ limit: '200kb' }));
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'));

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads'), { maxAge: '7d' }));

app.get('/api/health', (_req, res) =>
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'connected' : 'connecting', time: new Date().toISOString() })
);
app.get('/api/config', (_req, res) => res.json({ freeShippingFrom: FREE_SHIPPING_FROM, shippingFee: SHIPPING_FEE, currency: 'USD' }));

// Until MongoDB is ready, API calls get a clear 503 instead of hanging.
app.use('/api', (req, res, next) =>
  mongoose.connection.readyState === 1 ? next() : res.status(503).json({ message: 'Database is starting, try again in a moment' })
);
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/newsletter', newsletterRoutes);
app.use('/api', notFound);

// Production: serve the built React app (npm run build, then npm start).
const dist = path.join(__dirname, '..', '..', 'client', 'dist');
if (fs.existsSync(dist)) {
  app.use(express.static(dist));
  app.get('*', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
}

app.use(errorHandler);

app.listen(PORT, () => console.log(`[api] KALLE API listening on http://localhost:${PORT}`));

connectDB(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/kalle_store')
  .then(async () => {
    await ensureCatalogue();
    await ensureAdmin();
  })
  .catch((err) => console.error('[api]', err.message));
