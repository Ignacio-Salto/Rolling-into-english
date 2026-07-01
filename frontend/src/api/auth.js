import { jwtDecode } from "jwt-decode";
import API from "./api";

export function getUserFromToken() {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const decoded = jwtDecode(token);
    return {
      userId: decoded.sub,
      email: decoded.email,
      role: decoded.role,
      name: decoded.name,
    };
  } catch (error) {
    console.error("Token inválido");
    return null;
  }
}

export const authAPI = {
  login: (email, password) => API.post("/auth/login", { email, password }),

  register: (name, email, password) =>
    API.post("/auth/register", { name, email, password }),
};
