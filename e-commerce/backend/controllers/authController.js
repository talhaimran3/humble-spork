///workspaces/codespaces-blank/e-commerce/backend/controllers/authController.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { generateRefreshToken, generateToken } from "./tokenController.js";

export const Register = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    console.log("received input ", email, name, password);

    const existingUser = await User.findOne({ email });
    console.log("checking the existing user....", existingUser);
    if (existingUser) return res.status(400).json({ message: "User exists" });

    console.log("no existing user found ..... creating a new user......");
    const user = await User.create({
      email: email,
      name: name,
      password: password,
    });
    console.log("new input ....", user);
    res.json({
      token: generateToken(user._id, user.role),
      user,
    });
  } catch (error) {
    console.log("error creating user", error);
    res.status(500).json({ message: "Server error during registration" });
  }
};

export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("loggin in ....", email);

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    console.log("user : ", user);
    res.json({
      token: generateToken(user._id, user.role), // Use _id instead of id
      refreshToken: generateRefreshToken(user._id), // Use _id instead of id
      user,
    });
  } catch (error) {
    console.log("error logging in user", error);
    res.status(500).json({ message: "Server error during login" });
  }
};
