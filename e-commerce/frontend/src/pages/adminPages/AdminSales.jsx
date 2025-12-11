//e-commerce/frontend/src/adminPages/AdminSales.jsx
import React, { useEffect } from "react";
import API from "../api";
import { Link } from "react-router-dom";

const AdminSales = () => {
  useEffect(() => {
    const fetchProducts = async () => {
      const res = await API.get("/home");
    };
  }, []);

  return (
    <div>
      <h1>admin sales</h1>
    </div>
  );
};
