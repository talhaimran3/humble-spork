// backend/routes/dashboard.js
import express from "express";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Product from "../models/Product.js";

export const DashboardStats = async (req, res) => {
  try {
    const now = new Date();

    /* -------------------------------------------------------
     * DATE RANGES FOR COMPARSION
     * ----------------------------------------------------- */
    const todayStart = new Date(now.setHours(0, 0, 0, 0));

    const yesterdayStart = new Date(todayStart);
    yesterdayStart.setDate(yesterdayStart.getDate() - 1);

    const yesterdayEnd = new Date(todayStart);

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const fourteenDaysAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);

    const startOfThisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const endOfLastMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      0,
      23,
      59,
      59,
      999
    );

    /* -------------------------------------------------------
     * MAIN AGGREGATION (ONLY ONE QUERY TO DB)
     * ----------------------------------------------------- */
    const stats = await Order.aggregate([
      {
        $facet: {
          /* -------------------------------------------------
           * TOTAL ORDERS (ALL-TIME)
           * ------------------------------------------------*/
          totalOrders: [{ $count: "count" }],

          /* -------------------------------------------------
           * PENDING ORDERS
           * (Matches orders where status = "pending")
           * ------------------------------------------------*/
          pendingOrders: [
            { $match: { status: "pending" } },
            { $count: "count" },
          ],

          /* -------------------------------------------------
           * TOTAL REVENUE (paid orders only)
           * Sums totalAmount of all paid orders
           * ------------------------------------------------*/
          totalRevenue: [
            { $match: { paymentStatus: "paid" } },
            {
              $group: {
                _id: null,
                amount: { $sum: "$totalAmount" },
              },
            },
          ],

          /* -------------------------------------------------
           * TODAY'S SALES
           * (paid orders created today)
           * ------------------------------------------------*/
          todaySales: [
            {
              $match: {
                paymentStatus: "paid",
                createdAt: { $gte: todayStart },
              },
            },
            {
              $group: {
                _id: null,
                amount: { $sum: "$totalAmount" },
              },
            },
          ],

          /* -------------------------------------------------
           * YESTERDAY'S SALES
           * (paid orders between yesterdayStart → yesterdayEnd)
           * ------------------------------------------------*/
          yesterdaySales: [
            {
              $match: {
                paymentStatus: "paid",
                createdAt: {
                  $gte: yesterdayStart,
                  $lt: yesterdayEnd,
                },
              },
            },
            {
              $group: {
                _id: null,
                amount: { $sum: "$totalAmount" },
              },
            },
          ],

          /* -------------------------------------------------
           * ORDERS IN PREVIOUS WEEK
           * (used to calculate % change for weekly orders)
           * ------------------------------------------------*/
          prevWeekOrders: [
            {
              $match: {
                createdAt: {
                  $gte: fourteenDaysAgo,
                  $lt: sevenDaysAgo,
                },
              },
            },
            { $count: "count" },
          ],

          /* -------------------------------------------------
           * CHART DATA — SALES LAST 7 DAYS
           * Groups orders by day
           * ------------------------------------------------*/
          salesLast7Days: [
            {
              $match: {
                paymentStatus: "paid",
                createdAt: { $gte: sevenDaysAgo },
              },
            },
            {
              $group: {
                _id: {
                  $dateToString: {
                    format: "%Y-%m-%d",
                    date: "$createdAt",
                  },
                },
                sales: { $sum: "$totalAmount" },
                orders: { $sum: 1 },
              },
            },
            { $sort: { _id: 1 } },
          ],

          /* -------------------------------------------------
           * TOP 5 PRODUCTS (Best sellers)
           * Unwinds items array → groups by productId
           * ------------------------------------------------*/
          topProducts: [
            { $unwind: "$items" },
            {
              $group: {
                _id: "$items.product",
                totalSold: { $sum: "$items.quantity" },
                revenue: {
                  $sum: {
                    $multiply: ["$items.price", "$items.quantity"],
                  },
                },
              },
            },
            { $sort: { totalSold: -1 } },
            { $limit: 5 },
            {
              $lookup: {
                from: "products",
                localField: "_id",
                foreignField: "_id",
                as: "product",
              },
            },
            { $unwind: "$product" },
            {
              $project: {
                name: "$product.name",
                image: { $arrayElemAt: ["$product.images", 0] },
                totalSold: 1,
                revenue: 1,
              },
            },
          ],
        },
      },
    ]);

    const data = stats[0];

    /* -------------------------------------------------------
     * EXTRA DB CALLS FOR USERS & PRODUCTS
     * ----------------------------------------------------- */
    const [totalUsers, totalProducts, lastMonthUsers] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      User.countDocuments({
        createdAt: { $gte: startOfLastMonth, $lt: endOfLastMonth },
      }),
    ]);

    /* -------------------------------------------------------
     * % CHANGE FUNCTION
     * ----------------------------------------------------- */
    const calcChange = (current, previous) => {
      if (!previous || previous === 0) return null;
      return ((current - previous) / previous) * 100;
    };

    const revenueChange = calcChange(
      data.todaySales[0]?.amount || 0,
      data.yesterdaySales[0]?.amount || 0
    );

    const ordersChange = calcChange(
      data.totalOrders[0]?.count || 0,
      data.prevWeekOrders[0]?.count || 0
    );

    const usersChange = calcChange(totalUsers, lastMonthUsers);

    /* -------------------------------------------------------
     * FORMAT CHART DATA
     * ----------------------------------------------------- */
    const chartData = data.salesLast7Days.map((d) => ({
      date: new Date(d._id).toLocaleDateString("en-US", {
        weekday: "short",
      }),
      sales: Number(d.sales.toFixed(2)),
      orders: d.orders,
    }));

    /* -------------------------------------------------------
     * SEND RESPONSE
     * ----------------------------------------------------- */
    res.json({
      totalUsers,
      totalProducts,
      totalOrders: data.totalOrders[0]?.count || 0,
      pendingOrders: data.pendingOrders[0]?.count || 0,
      totalRevenue: Number((data.totalRevenue[0]?.amount || 0).toFixed(2)),
      todaySales: Number((data.todaySales[0]?.amount || 0).toFixed(2)),

      changeUsers: usersChange !== null ? Number(usersChange.toFixed(1)) : null,
      changeOrders:
        ordersChange !== null ? Number(ordersChange.toFixed(1)) : null,
      changeRevenue:
        revenueChange !== null ? Number(revenueChange.toFixed(1)) : null,

      salesChart: chartData,
      topProducts: data.topProducts,
    });
  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

export const recentOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const totalCount = await Order.countDocuments(); // Total orders for pagination
    console.log("total COunt : ", totalCount);
    const recentOrders = await Order.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select({
        orderId: 1,
        user: 1,
        totalAmount: 1,
        status: 1,
        createdAt: 1,
        paymentMethod: 1,
        items: 1,
        _id: 1,
      })
      .populate("user", "name email") // populate user info
      .populate({
        path: "items.product", // path to nested product reference
        select: "name price image", // fields you want from Product
      })
      .lean();
    const totalPages = Math.ceil(totalCount / limit);
    console.log("totalPages : ", totalPages);

    res.status(200).json({
      success: true,
      totalCount,
      page,
      totalPages: totalPages,
      data: recentOrders,
    });
  } catch (error) {
    console.error("Error fetching recent orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch recent orders",
      error: error.message,
    });
  }
};
export const OrderStats =async(req,res)=>{
  try {
      const order = await Order.aggregate([
            




      ])
  } catch (error) {
    
  }




}