// frontend/src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "https://humble-spork-r49wq4g96xgfxrq5-5000.app.github.dev",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
