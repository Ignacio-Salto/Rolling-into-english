import axios from "axios";

// Validar que la URL de API esté configurada
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

if (!import.meta.env.VITE_API_URL) {
  console.warn("⚠️ VITE_API_URL no configurada. Usando fallback:", API_URL);
}

const API = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default API;
