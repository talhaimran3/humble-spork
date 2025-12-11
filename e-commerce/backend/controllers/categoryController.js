//e-commerce/backend/controllers/categoryController.js
import Category from "../models/Category.js";

export const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find();

    res.json({ category: categories });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const category = await Category.create({ name, description });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: "Error creating category" });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: "Error updating category" });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    await Category.findByIdAndDelete(id);
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting category" });
  }
};
export const ProductsByCategory = async (req, res) => {
  try {
    const categories = await Category.find();
console.log('categories Id : ' ,categories)
    const result = await Category.aggregate([
      {
        $lookup: {
          from: "products", // look in the products box
          localField: "_id", // look for product which has sticker(id) of any cateogry on the product
          foreignField: "category", // find the products which have category sticker which is related by _id of each category so like for Headphones  it will look for products which have headphones stickers (stickers are for my understanding you can say _id) so every Headphone product will have the same category id which is headphone as they are in the same category
          as: "products", // putt all the result in products
        },
      },
      {
        $project: {
          name: 1, // suppose the name is headphones
          productCount: { $size: "$products" }, // the productCount : [headphones1 ,headphones2 ,headphones3] but if we use $size it will just count how many products are in the product count
        },
      },
    ]);

    res.json({
      cateogryID: categories,
      category: result,
    });
  } catch (error) {
    res.status(500).json({ message: "Error getting sales category" });
  }
};
