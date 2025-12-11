// backend/controllers/productController.js
import Product from "../models/Product.js";
import Category from "../models/Category.js"; // Needed if filtering by category name

// GET all products with filters, pagination, sorting
export const getAllProducts = async (req, res) => {
  try {
    const {
      category,
      search,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};

    // --- CATEGORY ---
    if (category) {
      const categoryDoc = await Category.findOne({
        name: { $regex: category, $options: "i" },
      });
      if (!categoryDoc)
        return res.status(404).json({ message: "Category not found" });
      filter.category = categoryDoc._id;
    }

    // --- SEARCH ---
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    // --- PRICE ---
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // --- PAGINATION ---
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const skip = (pageNum - 1) * limitNum;

    // --- SORT ---
    const sortOption = {};
    switch (sort) {
      case "price-low":
        sortOption.price = 1; // Ascending
        break;
      case "price-high":
        sortOption.price = -1; // Descending
        break;
      case "newest":
        sortOption.createdAt = -1; // Newest first
        break;
      case "rating":
        sortOption.rating = -1; // Highest rated first
        break;
      default:
        sortOption.createdAt = -1; // Default to newest
    }

    // --- QUERY ---
    const totalProducts = await Product.countDocuments(filter);
    const totalPages = Math.ceil(totalProducts / limitNum);

    const products = await Product.find(filter)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum)
      .populate("category", "name"); // optional, if you want category name in response

    res.json({
      products,
      totalProducts,
      page: pageNum,
      totalPages,
    });
  } catch (err) {
    console.error("Error in getAllProducts:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get newest products (limit 12)
export const getNewArrivals = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .limit(12);

    res.json({ success: true, products });
  } catch (error) {
    console.error("Error fetching new arrivals:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get sale products
export const getSaleProducts = async (req, res) => {
  try {
    const products = await Product.find({ onSale: true })
      .populate("category", "name")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get featured products (limit optional)
export const featuredProducts = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const products = await Product.find({ featured: true })
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));

    res.json({ success: true, products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Get single product by ID
export const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id).populate("category", "name");
    if (!product)
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });

    res.json({ success: true, product });
  } catch (error) {
    console.error("Error fetching single product:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const popularProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const sort = req.query.sortBy || "rating";
    const direction = req.query.direction === "asc" ? 1 : -1;
    const sortObj = { [sort]: direction };

    console.log("page : ", page, "limit : ", limit);
    const getPopularProducts = await Product.find()
      .populate("category", "name")
      .sort(sortObj)
      .limit(limit)
      .skip(skip);
    const totalCount = await Product.countDocuments();

    res.json({
      success: true,
      products: getPopularProducts,
      totalProducts: totalCount,
      totalPages: Math.ceil(totalCount / limit),
      currentPage: page,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
export const addNewProduct = async (req, res) => {
  try {
    const { name, price, category, description, stock, featured } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        success: false,
        message: "Name and price are required",
      });
    }

    const categoryDoc = await Category.findOne({
      name: { $regex: `^${category}$`, $options: "i" },
    });

    if (!categoryDoc) {
      return res.status(400).json({
        success: false,
        message: "Category not found",
      });
    }

    const product = new Product({
      name,
      price: Number(price),
      description: description || "",
      category: categoryDoc._id,
      stock: Number(stock) || 0,
      featured: featured === true || featured === "true",
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    // If category name is sent, convert to ID
    if (updates.category && typeof updates.category === "string") {
      const cat = await Category.findOne({
        name: { $regex: updates.category, $options: "i" },
      });
      if (cat) updates.category = cat._id;
    }

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
    }).populate("category", "name");

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.json({ success: true, product });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Fixed: Actual delete function
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }
    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
