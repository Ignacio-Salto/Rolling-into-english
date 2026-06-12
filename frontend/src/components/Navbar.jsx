import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold">
          Rolling Into English
        </Link>

        {user ? (
          <div className="flex gap-6 items-center">
            {user.role === "ALUMNO" && (
              <>
                <Link to="/dashboard" className="hover:text-blue-200">
                  Dashboard
                </Link>
                <Link to="/courses" className="hover:text-blue-200">
                  Mis Cursos
                </Link>
                <Link to="/explore" className="hover:text-blue-200">
                  Explorar
                </Link>
                <Link to="/calendar" className="hover:text-blue-200">
                  Calendario
                </Link>
              </>
            )}

            {user.role === "DOCENTE" && (
              <>
                <Link to="/teacher/dashboard" className="hover:text-blue-200">
                  Dashboard
                </Link>
                <Link to="/teacher/courses" className="hover:text-blue-200">
                  Mis Cursos
                </Link>
                <Link to="/teacher/enrollments" className="hover:text-blue-200">
                  Inscripciones
                </Link>
                <Link to="/teacher/calendar" className="hover:text-blue-200">
                  Calendario
                </Link>
              </>
            )}

            <button
              onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
            >
              Salir
            </button>
          </div>
        ) : null}
      </div>
    </nav>
  );
}
