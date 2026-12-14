import Product from '../models/Product.js';
import User from '../models/User.js';
import { products } from './data.js';

export async function ensureAdmin() {
  if (await User.exists({ role: 'admin' })) return;
  const email = (process.env.ADMIN_EMAIL || 'admin@kalle.store').toLowerCase();
  const password = process.env.ADMIN_PASSWORD || 'Admin@12345';
  const existing = await User.findOne({ email });
  if (existing) {
    existing.role = 'admin';
    await existing.save();
  } else {
    await User.create({ name: process.env.ADMIN_NAME || 'Store Admin', email, password, role: 'admin' });
  }
  console.log(`[seed] Admin ready → ${email} / ${password}`);
}

export async function ensureCatalogue({ reset = false } = {}) {
  if (reset) await Product.deleteMany({});
  if (await Product.estimatedDocumentCount()) return false;
  await Product.insertMany(products);
  console.log(`[seed] Inserted ${products.length} products`);
  return true;
}
