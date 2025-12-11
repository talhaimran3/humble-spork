import { useState, useEffect } from "react";
import API from "../../api.js";
import "../../styles/Category.css";
const Category = () => {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(null);
  useEffect(() => {
    setLoading(true);

    fetchCategories();
    setLoading(false);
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

  const createCategory = async () => {
    try {
      console.log("creating a cateory ..");
      const res = await API.post("/category/create", form);
      setCategories([...categories, res.data]);
      console.log("category created : ", res.data);

      setForm({ name: "", description: "" });
    } catch (error) {
      console.log("Error creating category", error);
    }
  };

  const updateCategory = async () => {
    try {
      console.log("updating category ...");
      const res = await API.put(`/category/update/${editingId}`, form);
      setCategories(
        categories.map((cat) => (cat._id === editingId ? res.data : cat))
      );
      console.log("category updated ...", res.data);
      setEditingId(null);
      setForm({ name: "", description: "" });
    } catch (error) {
      console.log("Error updating category", error);
    }
  };

  const deleteCategory = async (id) => {
    try {
      console.log("deleting category....");
      await API.delete(`/category/delete/${id}`);
      setCategories(categories.filter((cat) => cat._id !== id));
    } catch (error) {
      console.log("Error deleting category", error);
    }
  };

  const startEdit = (category) => {
    setEditingId(category._id);
    setForm({ name: category.name, description: category.description });
  };
  const endEdit = () => {
    setEditingId(null);
    setForm({ name: "", description: "" });
  };
  return (
    <div className="container">
      <div className="header">
        <h1>Category Management</h1>
      </div>

      {/* Form */}
      <div className="form-section">
        <h2>{editingId ? "Edit Category" : "Add Category"}</h2>
        <div className="form">
          <input
            className="input"
            placeholder="Category Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className="input"
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <div className="buttons">
            <button
              className="btn primary"
              onClick={editingId ? updateCategory : createCategory}
            >
              {editingId ? "Update" : "Create"}
            </button>
            {editingId && (
              <button className="btn secondary" onClick={endEdit}>
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading categories...</div>
      ) : (
        <div className="list-section">
          <h2>Categories ({categories.length})</h2>
          <div className="grid">
            {categories.map((category) => (
              <div key={category._id} className="card">
                <div className="content">
                  <h3>{category.name}</h3>
                  <p>{category.description}</p>
                </div>
                <div className="actions">
                  <button
                    className="btn edit"
                    onClick={() => startEdit(category)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn delete"
                    onClick={() => deleteCategory(category._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Category;
