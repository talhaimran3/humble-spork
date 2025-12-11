// backend/controllers/adminController.js
import Category from "../models/Category.js";
import Product from "../models/Product.js";

export const getAllProductsAdmin = async (req, res) => {
  try {
    const { limit = 10, sort = "-createdAt", page = 1 } = req.query;
    
    // Convert to numbers
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const products = await Product.find({})
      .populate("category")
      .limit(limitNum)
      .sort(sort)
      .skip(skip);

    const totalProducts = await Product.countDocuments();
    const totalPages = Math.ceil(totalProducts / limitNum); 

    res.json({
      products,
      totalPages,  
      currentPage: pageNum, 
      totalProducts,
    });
  } catch (error) {
    console.error("Error getting products:", error);
    res.status(500).json({ message: "Error getting products" });
  }
};
export const putProductOnSale = async (req, res) => {
  try {
    const { productId } = req.params;
    const { discountPercentage } = req.body;
    console.log("discountpercentage : ", discountPercentage);

    // Fixed validation logic
    if (
      !discountPercentage ||
      discountPercentage <= 0 ||
      discountPercentage >= 100
    ) {
      return res.status(400).json({
        message: "Discount percentage should be between 1 and 99",
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found!" });
    }

    console.log("product price:", product.price, "type:", typeof product.price);

    // Convert price to number and fix calculation
    const originalPrice = Number(product.price);
    const salePrice = originalPrice * (1 - discountPercentage / 100); // Fixed: multiplication
    console.log("salePrice : ", salePrice);
    product.onSale = true;
    product.discountPercentage = discountPercentage;
    product.salePrice = Math.round(salePrice * 100) / 100;

    await product.save();

    res.json({
      success: true,
      message: `Product put on sale with ${discountPercentage}% discount`,
      product: {
        _id: product._id,
        name: product.name,
        originalPrice: originalPrice,
        salePrice: product.salePrice,
        discountPercentage: product.discountPercentage,
      },
    });
  } catch (error) {
    console.error("Error putting product on sale:", error);
    res.status(500).json({ message: "Error putting product on sale", error });
  }
};

export const removeProductFromSale = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found!" });
    }

    product.onSale = false;
    product.discountPercentage = null;
    product.salePrice = null;

    await product.save();

    res.json({
      success: true,
      message: "Product removed from sale successfully",
      product: {
        _id: product._id,
        name: product.name,
        price: product.price,
        onSale: false,
      },
    });
  } catch (error) {
    console.error("Error removing product from sale:", error);
    res
      .status(500)
      .json({ message: "Error removing product from sale", error });
  }
};
