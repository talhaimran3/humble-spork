// backend/controllers/userController.js
import Product from "../models/Product.js";
import Category from "../models/Category.js";
import User from "../models/User.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await User.countDocuments();
    console.log("total Users ...", users);

    res.json({ totalUsers: users });
  } catch (error) {
    console.log('error getting all the users ' , error)
  }
};
