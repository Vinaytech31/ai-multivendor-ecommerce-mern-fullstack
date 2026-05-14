import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  title: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  category: mongoose.Types.ObjectId;
  subcategory: string;
  image: string;
  images?: string[];
  stock: number;
  rating?: number;
  reviews?: number;
  badge?: string;
  isFlashDeal?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    description: String,
    price: { type: Number, required: true },
    originalPrice: Number,
    discount: Number,
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    subcategory: String,
    image: { type: String, required: true },
    images: [String],
    stock: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    reviews: { type: Number, default: 0 },
    badge: String,
    isFlashDeal: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.model<IProduct>('Product', productSchema);
