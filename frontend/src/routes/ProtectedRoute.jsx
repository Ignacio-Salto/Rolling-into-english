import { Navigate } from "react-router-dom";
import { getUserFromToken } from "../api/auth";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" />;
  }

  if (role) {
    const user = getUserFromToken();

    if (!user || user.role !== role) {
      return <Navigate to="/courses" />;
    }
  }

  return children;
}
