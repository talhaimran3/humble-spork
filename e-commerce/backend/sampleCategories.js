// backend/seeds/seedCategories.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Category from "./models/Category.js";

dotenv.config();

const MONGO_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/ecommerce";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected for category seeding"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

const categories = [
  {
    name: "Smartwatch",
    description:
      "Explore the latest smartwatches with advanced health tracking, GPS, and elegant designs.",
    image:
      "https://cdn.thewirecutter.com/wp-content/media/2023/08/smartwatch-2048px-applewatchultra2-1.jpg",
  },
  {
    name: "Cameras",
    description:
      "Capture stunning photos and videos with the latest digital cameras and accessories.",
    image:
      "https://m.media-amazon.com/images/I/71+Phx4M6zL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    name: "ComputersandLaptops",
    description:
      "High-performance laptops and desktops for professionals, creators, and gamers.",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
  },
  {
    name: "Video Games",
    description:
      "Consoles, controllers, and accessories for an immersive gaming experience.",
    image:
      "https://cdn.thewirecutter.com/wp-content/media/2023/09/gpsrunningwatch-2048px-garminforerunner955-1.jpg",
  },
  {
    name: "Headphones",
    description:
      "Premium headphones and earbuds with superior sound and comfort.",
    image:
      "https://cdn.shopify.com/s/files/1/0551/5565/1734/products/hybrid_smartwatch_1_720x.jpg",
  },
];

const seedCategories = async () => {
  try {
    await Category.deleteMany({});
    const created = await Category.insertMany(categories);
    console.log(`✅ Seeded ${created.length} categories successfully!`);
  } catch (err) {
    console.error("❌ Error seeding categories:", err);
  } finally {
    mongoose.connection.close();
  }
};

seedCategories();
