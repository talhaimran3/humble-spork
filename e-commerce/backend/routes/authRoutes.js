///workspaces/codespaces-blank/e-commerce/backend/routes/authRoutes.js
import express from "express";
import { Login, Register } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", Register);
router.post("/login", Login);

export default router;
