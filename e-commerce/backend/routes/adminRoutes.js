// backend/routes/adminRoutes.js
import express from "express";
import {
  getAllProductsAdmin,
  putProductOnSale,
  removeProductFromSale,
} from "../controllers/adminController.js";
import { getAllUsers } from "../controllers/userController.js";
import {
  deleteProduct,
  popularProducts,
  updateProduct,
} from "../controllers/productController.js";
import { DashboardStats, recentOrders } from "../controllers/orderController.js";

const router = express.Router();

router.get("/products", getAllProductsAdmin);
router.get("/allusers", getAllUsers);
router.get("/dashboard/stats", DashboardStats);
router.get("/dashboard/recentorders", recentOrders);
router.get('/dashboard/popular' , popularProducts)
router.put("/products/:productId/sale", putProductOnSale);
router.delete("/products/:productId/sale", removeProductFromSale);
router.put("/product/update/:id", updateProduct);
router.delete("/product/delete/:id", deleteProduct); // Fixed: now deletes

export default router;
