import { Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getUserFromToken } from "../api/auth";

export default function ProtectedRoute({ children, role }) {
  const { loading } = useContext(AuthContext);
  const token = localStorage.getItem("token");

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" />;
  }

  if (role) {
    const user = getUserFromToken();
    if (!user || user.role !== role) {
      return <Navigate to="/courses" />;
    }
  }

  return children;
}
