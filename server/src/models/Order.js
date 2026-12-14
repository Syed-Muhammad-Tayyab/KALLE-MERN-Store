import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    sku: String,
    name: String,
    image: String,
    color: String,
    filter: String,
    size: String,
    qty: { type: Number, min: 1, max: 9 },
    price: Number,
  },
  { _id: false }
);

export const ORDER_STATUSES = ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'];

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, unique: true, index: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    email: { type: String, required: true, lowercase: true, trim: true },
    items: { type: [itemSchema], validate: (v) => v.length > 0 },
    shipping: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      line1: { type: String, required: true },
      city: { type: String, required: true },
      postalCode: String,
      country: { type: String, default: 'Pakistan' },
    },
    paymentMethod: { type: String, enum: ['cod', 'bank'], default: 'cod' },
    note: { type: String, maxlength: 500 },
    subtotal: Number,
    shippingFee: Number,
    total: Number,
    status: { type: String, enum: ORDER_STATUSES, default: 'pending', index: true },
    history: [{ status: String, at: { type: Date, default: Date.now } }],
  },
  { timestamps: true }
);

orderSchema.pre('validate', function number(next) {
  if (!this.orderNumber) {
    const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
    this.orderNumber = `KL-${Date.now().toString(36).toUpperCase().slice(-5)}${rand}`;
  }
  next();
});

export default mongoose.model('Order', orderSchema);
