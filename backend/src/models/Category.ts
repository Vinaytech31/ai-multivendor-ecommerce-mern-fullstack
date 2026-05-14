import mongoose, { Schema, Document } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  slug: string;
  icon: string;
  image: string;
  description?: string;
  subcategories: Array<{
    name: string;
    slug: string;
    count?: number;
    badge?: string;
  }>;
}

const categorySchema = new Schema<ICategory>(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    icon: String,
    image: String,
    description: String,
    subcategories: [
      {
        name: String,
        slug: String,
        count: { type: Number, default: 0 },
        badge: String,
      }
    ],
  },
  { timestamps: true }
);

export default mongoose.model<ICategory>('Category', categorySchema);
