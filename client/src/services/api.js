import axios from "axios";
import { toast } from "react-toastify";

const rawBaseUrl =
  process.env.REACT_APP_API_URL || "http://localhost:5000/api";
const normalizedBaseUrl = rawBaseUrl.replace(/\/+$/, "");

const API = axios.create({
  baseURL: normalizedBaseUrl,
});

// Automatically attach JWT token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle token expiration globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("isDemo");

      toast.error("Session expired. Please login again.");

      if (window.location.pathname !== "/admin-login") {
        window.location.href = "/admin-login";
      }
    }

    return Promise.reject(error);
  }
);

export default API;
