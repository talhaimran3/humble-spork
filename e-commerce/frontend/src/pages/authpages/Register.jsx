//e-commerce/frontend/src/authpages/Register.jsx
import API from "../../api.js";
import { useState } from "react";
import { useNavigate } from "react-router-dom"; // Add navigation
import { useAuth } from "../../context/AuthContext.jsx";

const Register = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false); // Add loading state
  const [error, setError] = useState(""); // Add error state
  const [, dispatch] = useAuth();
  const navigate = useNavigate(); // For redirect after registration

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError(""); // Clear error when user types
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log("registering User ...", form);
      const res = await API.post("/auth/register", form);

      // Store token in localStorage
      localStorage.setItem("token", res.data.token);
      if (res.data.refreshToken) {
        localStorage.setItem("refreshToken", res.data.refreshToken);
      }

      dispatch({ type: "LOGIN", payload: res.data });
      console.log("registered successfully");

      // Redirect user after successful registration
      navigate("/"); // or navigate("/dashboard");
    } catch (error) {
      console.log("error registering in the frontend", error);

      // Better error handling
      const errorMessage =
        error.response?.data?.message ||
        error.message ||
        "Registration failed. Please try again.";

      setError(errorMessage);
      alert(errorMessage); // Keep alert or remove if using in-page error display
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>

        {/* Display error message */}
        {error && (
          <div style={{ color: "red", marginBottom: "10px" }}>{error}</div>
        )}

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
          disabled={loading} // Disable during loading
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          disabled={loading}
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          disabled={loading}
          minLength={6} // Add minimum password length
        />
        <button type="submit" disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default Register;
