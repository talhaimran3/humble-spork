//e-commerce/backend/routes/categoryRoutes.js
import express from "express";
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  ProductsByCategory,
  
} from "../controllers/categoryController.js";
const router = express.Router();

router.get("/all", getAllCategories);
router.get('/salesbycategory' , ProductsByCategory)
router.post("/create", createCategory);
// router.get("/singlecategory/:id", getSingleCategory);
router.put("/update/:id", updateCategory);
router.delete("/delete/:id", deleteCategory);

export default router;
