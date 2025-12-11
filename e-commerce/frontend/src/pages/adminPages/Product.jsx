import { useEffect, useState } from "react";
import API from "../../api";
import { Link, useNavigate } from "react-router-dom";
import "../../styles/adminPages/Product.css";

const AdminProductPage = () => {
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
  });
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts(currentPage);
    fetchCategories();
  }, []);
  const fetchCategories = async () => {
    try {
      console.log("fetching all categories...");
      const res = await API.get("/category/all");
      console.log("categories fetched ...", res.data);
      setCategories(res.data);
    } catch (error) {
      console.log("Error fetching categories", error);
    }
  };
  const fetchProducts = async (page) => {
    try {
      setLoading(true);
      const res = await API.get(`/admin/home/products?page=${page}&limit=10`);
      setProducts(res.data.products || []);
      setTotalPages(res.data.totalPages);
      setCurrentPage(res.data.currentPage);
    } catch (error) {
      console.log("Error fetching products", error);
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (product) => {
    setEditingId(product._id);
    setForm({
      name: product.name,
      category: product.category?._id || "",
      price: product.price,
      stock: product.stock,
    });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ name: "", category: "", price: "", stock: "" });
  };

  const editProduct = async () => {
    try {
      const res = await API.put(`/admin/product/update/${editingId}`, form);
      setProducts(
        products.map((product) =>
          product._id === editingId ? res.data : product
        )
      );
      setForm({ name: "", category: "", price: "", stock: "" });
      // cancelEdit();
      navigate("/adminproducts");
    } catch (error) {
      console.log("Error updating product", error);
    }
  };

  const deleteProduct = async (productId) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;

    try {
      await API.delete(`/admin/product/delete/${productId}`);
      setProducts(products.filter((product) => product._id !== productId));
    } catch (error) {
      console.log("Error deleting product", error);
    }
  };

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  return (
    <div className="admin-products">
      <div className="header">
        <h1>Workspace Products</h1>
        <Link to="/addproduct" className="btn-primary">
          Add New Product
        </Link>
      </div>

      {/* Edit Form */}
      {editingId && (
        <div className="edit-form">
          <h2>Edit Product</h2>
          <div className="form-grid">
            <input
              type="text"
              placeholder="Product Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat._id} value={cat._id}>
                  {" "}
                  {cat.name}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Price"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <input
              type="number"
              placeholder="Stock"
              value={form.stock}
              onChange={(e) => setForm({ ...form, stock: e.target.value })}
            />
          </div>
          <div className="form-actions">
            <button onClick={editProduct} className="btn-primary">
              Update
            </button>
            <button onClick={cancelEdit} className="btn-secondary">
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="products-grid">
        {products.map((product) => (
          <div key={product._id} className="product-card">
            {product.images && product.images.length > 0 ? (
              <img
                src={product.images[0]}
                alt={product.name}
                className="product-image"
              />
            ) : (
              <div className="product-image">Product Image</div>
            )}
            <div className="product-info">
              <Link to={`/${product.name}/${product._id}`}>
                <h3 className="home-product-name">
                  {product.name || "Unnamed Product"}
                </h3>
              </Link>
              <p className="price">${product.price || "0"}</p>
              <p>{product.category?.name || "No Category"}</p>
              <p>Stock: {product.stock || "0"}</p>
            </div>
            <div className="actions">
              <button className="btn-edit" onClick={() => startEdit(product)}>
                Edit
              </button>
              <button
                className="btn-delete"
                onClick={() => deleteProduct(product._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => fetchProducts(currentPage - 1)}
        >
          Previous
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          disabled={currentPage === totalPages}
          onClick={() => fetchProducts(currentPage + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminProductPage;
