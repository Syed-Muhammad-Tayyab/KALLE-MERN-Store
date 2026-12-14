import { Router } from 'express';
import Subscriber from '../models/Subscriber.js';
import { ah, HttpError } from '../middleware/error.js';

const r = Router();

r.post('/', ah(async (req, res) => {
  const { email, interest } = req.body || {};
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '')) throw new HttpError(400, 'Enter a valid email');
  await Subscriber.updateOne({ email: email.toLowerCase() }, { $set: { interest: interest || 'all' } }, { upsert: true });
  res.status(201).json({ message: "You're on the list — we'll ping you when the drop lands." });
}));

export default r;
