//e-commerce/backend/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./database/db.js";
import productRoutes from "./routes/productRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from './routes/authRoutes.js'
import categoryRoutes from './routes/categoryRoutes.js'

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: "https://humble-spork-r49wq4g96xgfxrq5-5173.app.github.dev",
  })
);
app.use(express.json());

connectDB();

// Test route
app.get("/test", (req, res) => {
  res.json({ message: "Premium Workspace API is running! 🚀" });
});
app.use('/auth' , authRoutes)
app.use("/admin", adminRoutes);
app.use('/category' , categoryRoutes)
app.use("/home/products", productRoutes);
app.use("/user", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🎯 Server running on port ${PORT}`);
});
