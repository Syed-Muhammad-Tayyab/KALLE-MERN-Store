import mongoose from 'mongoose';

const colorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    hex: { type: String, default: '#3a3f45' },
    // CSS filter applied to the product render to show this colourway
    filter: { type: String, default: 'none' },
    metallic: { type: Boolean, default: false },
  },
  { _id: false }
);

const featureSchema = new mongoose.Schema(
  { value: { type: String, trim: true }, label: { type: String, trim: true } },
  { _id: false }
);

export const CATEGORIES = ['clothing', 'caps', 'bags', 'shoes'];

const productSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true, uppercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, enum: CATEGORIES, required: true, index: true },
    collectionLabel: { type: String, default: 'Outerwear', trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true, min: 0 },
    image: { type: String, required: true },
    colors: { type: [colorSchema], default: [{ name: 'Default', hex: '#3a3f45', filter: 'none' }] },
    sizes: { type: [String], default: ['XS', 'S', 'M', 'L', 'XL'] },
    soldOutSizes: { type: [String], default: [] },
    features: { type: [featureSchema], default: [] },
    stock: { type: Number, default: 50, min: 0 },
    sold: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productSchema.index({ name: 'text', collectionLabel: 'text', description: 'text', sku: 'text' });

export default mongoose.model('Product', productSchema);
