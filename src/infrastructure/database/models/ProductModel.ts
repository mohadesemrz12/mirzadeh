import mongoose, { Types } from "mongoose";

export interface productDocument extends mongoose.Document {
  name: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  categories: string[];
  brand?: string;
  images?: string[];
  price?: number;
  discount?: Record<string, number>;
  stock?: number;
  sku?: string;
  weight?: number;
  dimensions?: {
    width?: number;
    height?: number;
    depth?: number;
  };
  attributes?: Record<string, string>;
  tags?: string[];
  rating?: {
    avg: number;
    count: number;
  };
  reviews?: string[];
  isFeatured?: boolean;
  isPublished?: boolean;
  meta?: Record<string, string>;
  createdAt?: Date;
  updatedAt?: Date;
}

const productSchema = new mongoose.Schema<productDocument>(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    shortDescription: { type: String },
    categories: [{ type: mongoose.Schema.Types.ObjectId, ref: "Categories" }],
    brand: { type: mongoose.Schema.Types.ObjectId , ref:"Brand" },
    images: [{ type: String }],
    price: { type: Number },
    discount: {
      enum: ["percentage", "fixed"],
      value: { type: Number },
    },
    stock: { type: Number },
    sku: { type: String },
    weight: { type: Number },
    dimensions: {
      width: { type: Number },
      height: { type: Number },
      depth: { type: Number },
    },
    attributes: { type: mongoose.Schema.Types.Mixed },
    tags: [{ type: String }],
    rating: {
      avg: { type: Number },
      count: { type: Number },
    },
    reviews: [{ type: mongoose.Schema.Types.ObjectId, ref: "Reviews" }],
    isFeatured: { type: Boolean },
    isPublished: { type: Boolean },
    meta: {
      title: { type: String },
      description: { type: String },
      keywords: [{ type: String }],
    },
  },
  { timestamps: true }
);
export const ProductModel = mongoose.model("product", productSchema);
