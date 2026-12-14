import { Router } from 'express';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import Subscriber from '../models/Subscriber.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';
import { ah, HttpError } from '../middleware/error.js';

const r = Router();
r.use(requireAuth, requireAdmin);

r.get('/stats', ah(async (_req, res) => {
  const since = new Date(Date.now() - 13 * 864e5);
  since.setHours(0, 0, 0, 0);
  const [revenueAgg, orders, pending, products, users, subscribers, lowStock, recent, daily, byCategory] = await Promise.all([
    Order.aggregate([{ $match: { status: { $ne: 'cancelled' } } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
    Order.countDocuments(),
    Order.countDocuments({ status: 'pending' }),
    Product.countDocuments(),
    User.countDocuments(),
    Subscriber.countDocuments(),
    Product.find({ stock: { $lte: 5 } }).select('sku name stock').sort({ stock: 1 }).limit(8).lean(),
    Order.find().sort({ createdAt: -1 }).limit(6).lean(),
    Order.aggregate([
      { $match: { createdAt: { $gte: since }, status: { $ne: 'cancelled' } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, revenue: { $sum: '$total' }, orders: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]),
    Product.aggregate([{ $group: { _id: '$category', count: { $sum: 1 }, sold: { $sum: '$sold' } } }]),
  ]);
  const days = [];
  for (let i = 0; i < 14; i++) {
    const d = new Date(since.getTime() + i * 864e5).toISOString().slice(0, 10);
    const hit = daily.find((x) => x._id === d);
    days.push({ day: d, revenue: hit?.revenue || 0, orders: hit?.orders || 0 });
  }
  res.json({ revenue: revenueAgg[0]?.total || 0, orders, pending, products, users, subscribers, lowStock, recent, days, byCategory });
}));

r.get('/users', ah(async (_req, res) => {
  const users = await User.find().sort({ createdAt: -1 }).lean();
  const counts = await Order.aggregate([{ $match: { user: { $ne: null } } }, { $group: { _id: '$user', n: { $sum: 1 }, spent: { $sum: '$total' } } }]);
  const map = new Map(counts.map((c) => [String(c._id), c]));
  res.json({ users: users.map((u) => ({ ...u, orders: map.get(String(u._id))?.n || 0, spent: map.get(String(u._id))?.spent || 0 })) });
}));

r.patch('/users/:id/role', ah(async (req, res) => {
  const { role } = req.body || {};
  if (!['customer', 'admin'].includes(role)) throw new HttpError(400, 'Unknown role');
  if (String(req.user._id) === req.params.id) throw new HttpError(400, 'You cannot change your own role');
  const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true });
  if (!user) throw new HttpError(404, 'User not found');
  res.json({ user: user.toSafe() });
}));

r.delete('/users/:id', ah(async (req, res) => {
  if (String(req.user._id) === req.params.id) throw new HttpError(400, 'You cannot delete yourself');
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
}));

r.get('/subscribers', ah(async (_req, res) => {
  res.json({ subscribers: await Subscriber.find().sort({ createdAt: -1 }).lean() });
}));

r.delete('/subscribers/:id', ah(async (req, res) => {
  await Subscriber.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
}));

export default r;
