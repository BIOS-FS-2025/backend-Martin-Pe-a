import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProduct extends Document {
  name: string;
  price: number;
  material: string;
  stock: number;
  description?: string;
  sku: string;
}

const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    material: { type: String, required: true, trim: true },
    stock: { type: Number, required: true, min: 0 },
    description: { type: String, trim: true },
    sku: { type: String, required: true, unique: true, uppercase: true, trim: true }
  },
  { timestamps: true }
);

const Product: Model<IProduct> = mongoose.model<IProduct>("Product", productSchema);
export default Product;
