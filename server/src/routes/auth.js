import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import User from '../models/User.js';
import { requireAuth, signToken } from '../middleware/auth.js';
import { ah, HttpError } from '../middleware/error.js';

const r = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 40, standardHeaders: true, legacyHeaders: false });
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

r.post('/register', limiter, ah(async (req, res) => {
  const { name, email, password } = req.body || {};
  if (!name?.trim()) throw new HttpError(400, 'Name is required');
  if (!EMAIL.test(email || '')) throw new HttpError(400, 'Enter a valid email');
  if (!password || password.length < 8) throw new HttpError(400, 'Password must be at least 8 characters');
  if (await User.exists({ email: email.toLowerCase() })) throw new HttpError(409, 'An account with this email already exists');
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: signToken(user), user: user.toSafe() });
}));

r.post('/login', limiter, ah(async (req, res) => {
  const { email, password } = req.body || {};
  const user = await User.findOne({ email: (email || '').toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password || ''))) throw new HttpError(401, 'Wrong email or password');
  res.json({ token: signToken(user), user: user.toSafe() });
}));

r.get('/me', requireAuth, (req, res) => res.json({ user: req.user.toSafe() }));

r.put('/me', requireAuth, ah(async (req, res) => {
  const { name, phone, address } = req.body || {};
  if (name !== undefined) req.user.name = name;
  if (phone !== undefined) req.user.phone = phone;
  if (address) req.user.address = address;
  await req.user.save();
  res.json({ user: req.user.toSafe() });
}));

r.put('/password', requireAuth, ah(async (req, res) => {
  const { current, next } = req.body || {};
  const user = await User.findById(req.user._id).select('+password');
  if (!(await user.matchPassword(current || ''))) throw new HttpError(400, 'Current password is wrong');
  if (!next || next.length < 8) throw new HttpError(400, 'New password must be at least 8 characters');
  user.password = next;
  await user.save();
  res.json({ message: 'Password updated' });
}));

export default r;
