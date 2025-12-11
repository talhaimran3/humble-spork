//e-commerce/backend/models/Product.js
import mongoose from "mongoose";
import Category from "./Category.js";

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  price: { type: Number, required: true },
  images: [{ type: String }], // URLs or cloud storage links
    rating: { type: Number, default: 0 },

  stock: { type: Number, default: 0 },
  featured: { type: Boolean, default: false },
  reviews: {type : Number},
  onSale: { type: Boolean, default: false },
  salePrice: { type: Number },
  discountPercentage: { type: Number },

  createdAt: { type: Date, default: Date.now },
});
export default mongoose.model("Product", ProductSchema);
