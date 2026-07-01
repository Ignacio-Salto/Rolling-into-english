import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Menu, X, LogOut } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isStudent = user.role === "ALUMNO";
  const isTeacher = user.role === "DOCENTE";

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => navigate("/courses")}
          >
            <div className="text-2xl font-bold">🌍</div>
            <span className="hidden sm:inline text-xl font-bold">
              Rolling into English
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            {isStudent && (
              <>
                <button
                  onClick={() => navigate("/courses")}
                  className="hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Mis cursos
                </button>
                <button
                  onClick={() => navigate("/explore")}
                  className="hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Explorar
                </button>
                <button
                  onClick={() => navigate("/calendar")}
                  className="hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Calendario
                </button>
              </>
            )}

            {isTeacher && (
              <>
                <button
                  onClick={() => navigate("/teacher")}
                  className="hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Panel
                </button>
                <button
                  onClick={() => navigate("/teacher/enrollments")}
                  className="hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Inscripciones
                </button>
                <button
                  onClick={() => navigate("/teacher/dashboard")}
                  className="hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => navigate("/teacher/calendar")}
                  className="hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Calendario
                </button>
              </>
            )}

            <div className="flex items-center space-x-4 border-l border-blue-400 pl-6">
              <span className="text-sm">{user.email}</span>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition"
              >
                <LogOut size={18} />
                <span>Salir</span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {isStudent && (
              <>
                <button
                  onClick={() => {
                    navigate("/courses");
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Mis cursos
                </button>
                <button
                  onClick={() => {
                    navigate("/explore");
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Explorar
                </button>
                <button
                  onClick={() => {
                    navigate("/calendar");
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Calendario
                </button>
              </>
            )}

            {isTeacher && (
              <>
                <button
                  onClick={() => {
                    navigate("/teacher");
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Panel
                </button>
                <button
                  onClick={() => {
                    navigate("/teacher/dashboard");
                    setMobileMenuOpen(false);
                  }}
                  className="block w-full text-left hover:bg-blue-700 px-3 py-2 rounded-lg transition"
                >
                  Dashboard
                </button>
              </>
            )}

            <button
              onClick={() => {
                handleLogout();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg transition"
            >
              Salir
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
