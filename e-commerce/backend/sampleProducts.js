// e-commerce/backend/scripts/seedProducts.js
import mongoose from "mongoose";
import Product from "./models/Product.js";
import Category from "./models/Category.js";
import dotenv from "dotenv";
dotenv.config();

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log("Cleared old products & categories");

    // === CREATE CATEGORIES ===
    const categories = await Category.insertMany([
      { name: "Smartphones", description: "Latest smartphones and mobile devices" },
      { name: "Smartwatch", description: "Smartwatches and fitness trackers" },
      { name: "Cameras", description: "DSLR, mirrorless, and compact cameras" },
      { name: "Computers & Laptops", description: "Laptops, desktops, and accessories" },
      { name: "Video Games", description: "Consoles, games, and gaming gear" },
      { name: "Headphones", description: "Over-ear, in-ear, and wireless headphones" },
    ]);

    const categoryMap = {};
    categories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    console.log("Categories created");

    // === INSERT 60 PRODUCTS (10 per category) ===
    await Product.insertMany([
      // ==================== SMARTPHONES (10) ====================
      ...[
        { name: "iPhone 15 Pro Max", price: 1199, salePrice: 1099, discountPercentage: 8, onSale: true, rating: 4.9, reviews: 342, stock: 45, featured: true },
        { name: "Samsung Galaxy S24 Ultra", price: 1299, rating: 4.8, reviews: 289, stock: 38 },
        { name: "Google Pixel 8 Pro", price: 999, salePrice: 899, discountPercentage: 10, onSale: true, rating: 4.9, reviews: 512, stock: 52 },
        { name: "OnePlus 12", price: 899, rating: 4.7, reviews: 198, stock: 41 },
        { name: "Xiaomi 14 Pro", price: 799, rating: 4.6, reviews: 167, stock: 29 },
        { name: "Sony Xperia 1 VI", price: 1399, rating: 4.5, reviews: 89, stock: 15 },
        { name: "Nothing Phone (2)", price: 699, rating: 4.8, reviews: 423, stock: 67 },
        { name: "Motorola Edge 50 Pro", price: 549, rating: 4.4, reviews: 134, stock: 58 },
        { name: "Realme GT 6", price: 479, salePrice: 429, discountPercentage: 10, onSale: true, rating: 4.5, reviews: 256, stock: 72 },
        { name: "Asus Zenfone 11 Ultra", price: 1099, rating: 4.6, reviews: 178, stock: 31 }
      ].map(p => ({
        ...p,
        description: `${p.name} - Premium flagship smartphone with cutting-edge features.`,
        category: categoryMap["Smartphones"],
        images: [
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},smartphone`,
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},mobile`
        ]
      })),

      // ==================== SMARTWATCH (10) ====================
      ...[
        { name: "Apple Watch Ultra 2", price: 799, rating: 4.9, reviews: 567, stock: 28, featured: true },
        { name: "Samsung Galaxy Watch 6", price: 349, salePrice: 299, discountPercentage: 14, onSale: true, rating: 4.6, reviews: 412, stock: 55 },
        { name: "Garmin Fenix 8", price: 999, rating: 4.8, reviews: 234, stock: 19 },
        { name: "Fitbit Sense 2", price: 299, rating: 4.4, reviews: 678, stock: 82 },
        { name: "Google Pixel Watch 2", price: 349, rating: 4.5, reviews: 389, stock: 44 },
        { name: "Amazfit GTR 5", price: 199, rating: 4.7, reviews: 912, stock: 120 },
        { name: "Huawei Watch GT 5", price: 279, rating: 4.5, reviews: 445, stock: 67 },
        { name: "TicWatch Pro 5", price: 349, rating: 4.3, reviews: 298, stock: 51 },
        { name: "Withings ScanWatch 2", price: 349, rating: 4.6, reviews: 156, stock: 33 },
        { name: "Coros Apex 2 Pro", price: 449, rating: 4.7, reviews: 189, stock: 29 }
      ].map(p => ({
        ...p,
        description: `${p.name} - Advanced health tracking and smart features.`,
        category: categoryMap["Smartwatch"],
        images: [
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},smartwatch`,
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},wearable`
        ]
      })),

      // ==================== CAMERAS (10) ====================
      ...[
        { name: "Sony A7 IV", price: 2499, rating: 4.9, reviews: 678, stock: 18, featured: true },
        { name: "Canon R5 Mark II", price: 3899, rating: 4.8, reviews: 445, stock: 12 },
        { name: "Nikon Z8", price: 3999, rating: 4.7, reviews: 312, stock: 15 },
        { name: "Fujifilm X-T5", price: 1699, rating: 4.9, reviews: 567, stock: 22 },
        { name: "Panasonic Lumix S5 II", price: 1999, rating: 4.6, reviews: 289, stock: 25 },
        { name: "Leica Q3", price: 5995, rating: 5.0, reviews: 89, stock: 8 },
        { name: "Olympus OM-1", price: 2199, rating: 4.5, reviews: 234, stock: 19 },
        { name: "GoPro HERO 13 Black", price: 399, salePrice: 349, discountPercentage: 12, onSale: true, rating: 4.7, reviews: 823, stock: 110 },
        { name: "DJI Osmo Pocket 3", price: 549, rating: 4.8, reviews: 567, stock: 78 },
        { name: "Insta360 X4", price: 499, rating: 4.6, reviews: 445, stock: 65 }
      ].map(p => ({
        ...p,
        description: `${p.name} - Professional-grade imaging and video recording.`,
        category: categoryMap["Cameras"],
        images: [
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},camera`,
          `https://source.unsplash.com/random/800x800/?dslr,mirrorless`
        ]
      })),

      // ==================== COMPUTERS & LAPTOPS (10) ====================
      ...[
        { name: "MacBook Pro 16 M3 Max", price: 3499, rating: 5.0, reviews: 892, stock: 15, featured: true },
        { name: "Dell XPS 16", price: 2499, rating: 4.8, reviews: 678, stock: 22 },
        { name: "Lenovo Legion Pro 7i", price: 2299, rating: 4.7, reviews: 512, stock: 30 },
        { name: "Asus ROG Strix Scar 18", price: 3899, rating: 4.9, reviews: 445, stock: 18 },
        { name: "HP Spectre x360 16", price: 1899, rating: 4.6, reviews: 389, stock: 28 },
        { name: "Microsoft Surface Laptop 7", price: 2399, rating: 4.7, reviews: 567, stock: 25 },
        { name: "Acer Predator Helios 18", price: 2799, rating: 4.5, reviews: 334, stock: 20 },
        { name: "Razer Blade 16", price: 3599, rating: 4.8, reviews: 412, stock: 16 },
        { name: "Framework Laptop 16", price: 1699, rating: 4.9, reviews: 289, stock: 35 },
        { name: "LG Gram 17", price: 1799, rating: 4.6, reviews: 378, stock: 40 }
      ].map(p => ({
        ...p,
        description: `${p.name} - High-performance computing for work and gaming.`,
        category: categoryMap["Computers & Laptops"],
        images: [
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},laptop`,
          `https://source.unsplash.com/random/800x800/?macbook,gaming-laptop`
        ]
      })),

      // ==================== VIDEO GAMES (10) ====================
      ...[
        { name: "PlayStation 5 Pro", price: 699, rating: 4.9, reviews: 1234, stock: 8, featured: true },
        { name: "Xbox Series X 2TB", price: 599, rating: 4.8, reviews: 987, stock: 12 },
        { name: "Nintendo Switch 2", price: 399, rating: 4.7, reviews: 2109, stock: 5 },
        { name: "Steam Deck OLED 1TB", price: 649, rating: 4.8, reviews: 1567, stock: 25 },
        { name: "Analogue Pocket", price: 249, rating: 5.0, reviews: 890, stock: 15 },
        { name: "PS5 DualSense Edge", price: 199, rating: 4.6, reviews: 678, stock: 88 },
        { name: "Xbox Elite Series 3", price: 179, rating: 4.7, reviews: 567, stock: 92 },
        { name: "Meta Quest 3 512GB", price: 649, rating: 4.8, reviews: 1345, stock: 45 },
        { name: "Nintendo Switch Joy-Con Pair", price: 79, rating: 4.5, reviews: 2341, stock: 150 },
        { name: "Razer Wolverine V3 Pro", price: 199, rating: 4.6, reviews: 445, stock: 67 }
      ].map(p => ({
        ...p,
        description: `${p.name} - Next-gen gaming consoles and accessories.`,
        category: categoryMap["Video Games"],
        images: [
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},gaming`,
          `https://source.unsplash.com/random/800x800/?ps5,xbox,switch`
        ]
      })),

      // ==================== HEADPHONES (10) ====================
      ...[
        { name: "Sony WH-1000XM6", price: 449, rating: 5.0, reviews: 2341, stock: 55, featured: true },
        { name: "Apple AirPods Max", price: 549, rating: 4.6, reviews: 1890, stock: 33 },
        { name: "Bose QuietComfort Ultra", price: 429, salePrice: 379, discountPercentage: 12, onSale: true, rating: 4.8, reviews: 1567, stock: 78 },
        { name: "Sennheiser Momentum 4", price: 379, rating: 4.7, reviews: 1234, stock: 62 },
        { name: "Beyerdynamic DT 1990 Pro", price: 599, rating: 4.9, reviews: 890, stock: 29 },
        { name: "Audio-Technica ATH-M50x", price: 169, rating: 4.8, reviews: 5678, stock: 145 },
        { name: "Focal Bathys", price: 799, rating: 4.9, reviews: 445, stock: 18 },
        { name: "Shure AONIC 50 Gen 2", price: 349, rating: 4.6, reviews: 678, stock: 51 },
        { name: "Anker Soundcore Life Q45", price: 129, salePrice: 99, discountPercentage: 23, onSale: true, rating: 4.5, reviews: 3456, stock: 201 },
        { name: "Jabra Elite 10", price: 249, rating: 4.4, reviews: 987, stock: 89 }
      ].map(p => ({
        ...p,
        description: `${p.name} - Premium sound with active noise cancellation.`,
        category: categoryMap["Headphones"],
        images: [
          `https://source.unsplash.com/random/800x800/?${encodeURIComponent(p.name.replace(/\s+/g, '-'))},headphones`,
          `https://source.unsplash.com/random/800x800/?wireless-headphones,over-ear`
        ]
      })),
    ]);

    console.log("60 PRODUCTS SUCCESSFULLY SEEDED! (10 per category)");
    console.log("Categories:", Object.keys(categoryMap).join(", "));

  } catch (error) {
    console.error("Seeding failed:", error);
  } finally {
    await mongoose.connection.close();
    console.log("Database connection closed");
  }
};

seedProducts();