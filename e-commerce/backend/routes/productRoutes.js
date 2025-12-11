// backend/routes/productRoutes.js
import express from "express";
import {
  getAllProducts,
  getSingleProduct,
  getNewArrivals,
  getSaleProducts,
  featuredProducts,
  popularProducts,
  addNewProduct,
  updateProduct,
} from "../controllers/productController.js";

const router = express.Router();

// Fixed: Correct endpoints and handlers
router.get("/all", getAllProducts); // Used by Headphones, Accessories, /
router.get("/allproducts", getAllProducts); // Legacy — keep both for now
router.get("/onsale", getSaleProducts);
router.post("/products/create", addNewProduct);

router.get("/popular", popularProducts);
router.get("/featuredproducts", featuredProducts);
router.get("/newarrivals", getNewArrivals); // Fixed: was pointing to featuredProducts
router.get("/:id", getSingleProduct);
router.put("/update/:id", updateProduct);


export default router;
