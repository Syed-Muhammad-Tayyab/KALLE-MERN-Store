import { Router } from 'express';
import multer from 'multer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Product, { CATEGORIES } from '../models/Product.js';
import { optionalAuth, requireAuth, requireAdmin } from '../middleware/auth.js';
import { ah, HttpError } from '../middleware/error.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(__dirname, '..', '..', 'uploads', 'products');

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadDir,
    filename: (_req, file, cb) => cb(null, `upload-${Date.now()}${path.extname(file.originalname).toLowerCase()}`),
  }),
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (_req, file, cb) =>
    /image\/(jpeg|png|webp|svg\+xml)/.test(file.mimetype) ? cb(null, true) : cb(new HttpError(400, 'Images only (jpg, png, webp, svg)')),
});

const r = Router();
const escapeRx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/products?category=clothing&q=parka&all=1 (all=1 includes hidden items, admins only)
r.get('/', optionalAuth, ah(async (req, res) => {
  const { category, q, sort } = req.query;
  const filter = {};
  if (!(req.query.all && req.user?.role === 'admin')) filter.active = true;
  if (category && category !== 'all') {
    if (!CATEGORIES.includes(category)) throw new HttpError(400, 'Unknown category');
    filter.category = category;
  }
  if (q?.trim()) {
    const rx = new RegExp(escapeRx(q.trim()), 'i');
    filter.$or = [{ name: rx }, { sku: rx }, { collectionLabel: rx }, { category: rx }, { 'colors.name': rx }];
  }
  const order = { price: { price: 1 }, '-price': { price: -1 }, new: { createdAt: -1 } }[sort] || { category: 1, sortOrder: 1, createdAt: 1 };
  const products = await Product.find(filter).sort(order).lean();
  res.json({ products, categories: CATEGORIES });
}));

r.get('/:idOrSku', ah(async (req, res) => {
  const v = req.params.idOrSku;
  const product = /^[a-f0-9]{24}$/i.test(v) ? await Product.findById(v) : await Product.findOne({ sku: v.toUpperCase() });
  if (!product) throw new HttpError(404, 'Product not found');
  res.json({ product });
}));

// ---------- admin ----------
r.post('/upload', requireAuth, requireAdmin, upload.single('image'), (req, res) => {
  if (!req.file) throw new HttpError(400, 'No image received');
  res.status(201).json({ url: `/uploads/products/${req.file.filename}` });
});

const pick = (b) => {
  const out = {};
  for (const k of ['sku', 'name', 'category', 'collectionLabel', 'description', 'price', 'image', 'colors', 'sizes', 'soldOutSizes', 'features', 'stock', 'active', 'sortOrder']) {
    if (b[k] !== undefined) out[k] = b[k];
  }
  return out;
};

r.post('/', requireAuth, requireAdmin, ah(async (req, res) => {
  const product = await Product.create(pick(req.body || {}));
  res.status(201).json({ product });
}));

r.put('/:id', requireAuth, requireAdmin, ah(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, pick(req.body || {}), { new: true, runValidators: true });
  if (!product) throw new HttpError(404, 'Product not found');
  res.json({ product });
}));

r.delete('/:id', requireAuth, requireAdmin, ah(async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) throw new HttpError(404, 'Product not found');
  res.json({ message: 'Deleted' });
}));

export default r;
