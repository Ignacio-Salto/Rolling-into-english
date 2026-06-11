import { jwtDecode } from "jwt-decode";

export function getUserFromToken() {
  const token = localStorage.getItem("token");

  if (!token) return null;

  try {
    const decoded = jwtDecode(token);

    return {
      userId: decoded.sub, // 🔥 IMPORTANTE
      email: decoded.email,
      role: decoded.role,
    };
  } catch (error) {
    console.error("Token inválido");
    return null;
  }
}
