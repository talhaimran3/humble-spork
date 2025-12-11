// e-commerce/backend/scripts/seedOrders.js
import mongoose from "mongoose";
import Order from "./models/Order.js";
import User from "./models/User.js";
import Product from "./models/Product.js";
import dotenv from "dotenv";
dotenv.config();

const statuses = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
const paymentStatuses = ["pending", "paid", "failed", "refunded"];

const seedOrders = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB");

    await Order.deleteMany({});
    console.log("Cleared old orders");

    const users = await User.find().select("_id");
    const products = await Product.find().select("_id name price images");

    if (users.length === 0 || products.length === 0) {
      throw new Error("Run seedProducts.js first! Need users & products.");
    }

    const orders = [];
    const now = new Date();
    const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    // Generate 120 realistic orders
    for (let i = 0; i < 120; i++) {
      const user = users[Math.floor(Math.random() * users.length)];
      const itemCount = Math.floor(Math.random() * 4) + 1; // 1–4 items per order
      const orderItems = [];
      let totalAmount = 0;

      for (let j = 0; j < itemCount; j++) {
        const product = products[Math.floor(Math.random() * products.length)];
        const quantity = Math.floor(Math.random() * 3) + 1; // 1–3 units
        const price = product.price || 99;

        orderItems.push({
          product: product._id,
          name: product.name,
          price: price,
          quantity: quantity,
          image: product.images?.[0] || "https://via.placeholder.com/150",
        });
        totalAmount += price * quantity;
      }

      // Random date in last 30 days
      const createdAt = new Date(
        oneMonthAgo.getTime() + Math.random() * (now.getTime() - oneMonthAgo.getTime())
      );

      // Older orders → more likely delivered
      const daysAgo = (now - createdAt) / (1000 * 60 * 60 * 24);
      let status = "delivered";
      if (daysAgo < 3) status = statuses[Math.floor(Math.random() * 3)]; // pending/confirmed/shipped
      else if (daysAgo < 10) status = statuses[Math.floor(Math.random() * 4)];
      
      const paymentStatus = status === "cancelled" ? "refunded" : 
                            Math.random() > 0.9 ? "failed" : "paid";

      orders.push({
        user: user._id,
        items: orderItems,
        totalAmount: Number(totalAmount.toFixed(2)),
        status,
        paymentStatus,
        paymentMethod: Math.random() > 0.5 ? "Credit Card" : "PayPal",
        shippingAddress: {
          street: `${Math.floor(Math.random() * 999)} Main St`,
          city: ["New York", "Los Angeles", "Chicago", "Houston", "Miami"][Math.floor(Math.random() * 5)],
          state: "CA",
          zipCode: "90210",
          country: "USA"
        },
        createdAt,
      });
    }

    await Order.insertMany(orders);
    console.log(`120 REALISTIC ORDERS SEEDED!`);
    console.log("Sample statuses: pending, shipped, delivered, cancelled");
    console.log("Payment: paid, failed, refunded");

    // Final stats
    const stats = await Order.aggregate([
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: { $cond: [{ $eq: ["$paymentStatus", "paid"] }, "$totalAmount", 0] } },
          totalOrders: { $sum: 1 },
          pending: { $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] } },
        }
      }
    ]);

    console.log("Dashboard will now show:");
    console.log(`Total Revenue: $${stats[0]?.totalRevenue.toLocaleString() || 0}`);
    console.log(`Total Orders: ${stats[0]?.totalOrders || 0}`);
    console.log(`Pending Orders: ${stats[0]?.pending || 0}`);

  } catch (error) {
    console.error("Order seeding failed:", error.message);
  } finally {
    await mongoose.connection.close();
    console.log("Done!");
  }
};

seedOrders();