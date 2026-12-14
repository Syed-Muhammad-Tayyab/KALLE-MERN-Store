import { Router } from 'express';
import mongoose from 'mongoose';
import Order, { ORDER_STATUSES } from '../models/Order.js';
import Product from '../models/Product.js';
import { optionalAuth, requireAuth, requireAdmin } from '../middleware/auth.js';
import { ah, HttpError } from '../middleware/error.js';

const r = Router();
export const FREE_SHIPPING_FROM = 300;
export const SHIPPING_FEE = 15;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/orders — prices, sizes and stock are always re-checked on the server.
r.post('/', optionalAuth, ah(async (req, res) => {
  const { items, shipping = {}, email, paymentMethod = 'cod', note } = req.body || {};
  if (!Array.isArray(items) || !items.length) throw new HttpError(400, 'Your bag is empty');
  if (items.length > 30) throw new HttpError(400, 'Too many lines in one order');
  const contact = (req.user?.email || email || '').toLowerCase();
  if (!EMAIL.test(contact)) throw new HttpError(400, 'Enter a valid email');
  for (const f of ['name', 'phone', 'line1', 'city']) {
    if (!String(shipping[f] || '').trim()) throw new HttpError(400, `Shipping ${f === 'line1' ? 'address' : f} is required`);
  }

  const ids = [...new Set(items.map((i) => i.productId))];
  if (!ids.every((id) => mongoose.isValidObjectId(id))) throw new HttpError(400, 'Invalid product in bag');
  const products = await Product.find({ _id: { $in: ids }, active: true });
  const byId = new Map(products.map((p) => [String(p._id), p]));

  const need = new Map();
  const lines = items.map((it) => {
    const p = byId.get(String(it.productId));
    if (!p) throw new HttpError(400, 'A product in your bag is no longer available');
    const qty = Math.max(1, Math.min(9, parseInt(it.qty, 10) || 1));
    if (!p.sizes.includes(it.size) || p.soldOutSizes.includes(it.size)) throw new HttpError(400, `${p.name}: size ${it.size} is not available`);
    const color = p.colors[Number(it.colorIndex) || 0] || p.colors[0];
    need.set(String(p._id), (need.get(String(p._id)) || 0) + qty);
    return { product: p._id, sku: p.sku, name: p.name, image: p.image, color: color?.name, filter: color?.filter, size: it.size, qty, price: p.price };
  });
  for (const [id, qty] of need) {
    const p = byId.get(id);
    if (p.stock < qty) throw new HttpError(400, `${p.name}: only ${p.stock} left in stock`);
  }

  // Reserve stock atomically per product; roll back if any line fails.
  const done = [];
  for (const [id, qty] of need) {
    const ok = await Product.updateOne({ _id: id, stock: { $gte: qty } }, { $inc: { stock: -qty, sold: qty } });
    if (!ok.modifiedCount) {
      for (const [did, dq] of done) await Product.updateOne({ _id: did }, { $inc: { stock: dq, sold: -dq } });
      throw new HttpError(409, 'Stock changed while you were checking out — please try again');
    }
    done.push([id, qty]);
  }

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const order = await Order.create({
    user: req.user?._id || null,
    email: contact,
    items: lines,
    shipping,
    paymentMethod: paymentMethod === 'bank' ? 'bank' : 'cod',
    note,
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    history: [{ status: 'pending' }],
  });
  res.status(201).json({ order });
}));

r.get('/mine', requireAuth, ah(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 }).lean();
  res.json({ orders });
}));

// GET /api/orders/track?number=KL-XXXX&email=a@b.c — guest order lookup
r.get('/track', optionalAuth, ah(async (req, res) => {
  const { number, email } = req.query;
  const order = await Order.findOne({ orderNumber: String(number || '').toUpperCase() }).lean();
  const owner = order && (req.user?.role === 'admin' || String(order.user) === String(req.user?._id) || order.email === String(email || '').toLowerCase());
  if (!order || !owner) throw new HttpError(404, 'No order found with that number and email');
  res.json({ order });
}));

// ---------- admin ----------
r.get('/', requireAuth, requireAdmin, ah(async (req, res) => {
  const filter = {};
  if (req.query.status && ORDER_STATUSES.includes(req.query.status)) filter.status = req.query.status;
  if (req.query.q) {
    const rx = new RegExp(String(req.query.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [{ orderNumber: rx }, { email: rx }, { 'shipping.name': rx }];
  }
  const orders = await Order.find(filter).sort({ createdAt: -1 }).limit(300).lean();
  res.json({ orders, statuses: ORDER_STATUSES });
}));

r.patch('/:id/status', requireAuth, requireAdmin, ah(async (req, res) => {
  const { status } = req.body || {};
  if (!ORDER_STATUSES.includes(status)) throw new HttpError(400, 'Unknown status');
  const order = await Order.findById(req.params.id);
  if (!order) throw new HttpError(404, 'Order not found');
  if (order.status === status) return res.json({ order });
  // Return stock when an order is cancelled (and take it again if un-cancelled).
  if (status === 'cancelled' || order.status === 'cancelled') {
    const sign = status === 'cancelled' ? 1 : -1;
    for (const it of order.items) await Product.updateOne({ _id: it.product }, { $inc: { stock: sign * it.qty, sold: -sign * it.qty } });
  }
  order.status = status;
  order.history.push({ status });
  await order.save();
  res.json({ order });
}));

export default r;
