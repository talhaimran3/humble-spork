///workspaces/codespaces-blank/e-commerce/backend/middleware/authMiddleware.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const Protect = async (req, res, next) => {
  let token;
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("bearer")
  ) {
    token = req.headers.authorization.split("")[1];
    try {
      const decoded = jwt.verify(token, process.env.SECRET_KEY);

      req.user = await findById(decoded.id).select("-password");
      next();
    } catch (err) {
      res.status(401).json({ message: "Not authorized" });
    }
  } else {
    res.status(401).json({ message: "No token, not authorized" });
  }
};
export const adminOnly = (req, res, next) => {
  if (!req.user.role == "admin") return res.json("only admin can access ");
  next();
};
