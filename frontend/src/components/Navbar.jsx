import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <div className="bg-gray-900 text-white flex justify-between items-center px-8 py-4">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/courses")}
      >
        Academia Inglés
      </h1>

      <div className="flex gap-4">
        {user.role === "ALUMNO" && (
          <>
            <button
              onClick={() => navigate("/courses")}
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700"
            >
              Mis cursos
            </button>

            <button
              onClick={() => navigate("/explore")}
              className="bg-green-600 px-4 py-2 rounded hover:bg-green-700"
            >
              Explorar cursos
            </button>

            <button
              onClick={() => navigate("/calendar")}
              className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700"
            >
              Calendario
            </button>

            <button
              onClick={() => navigate("/my-classes")}
              className="bg-indigo-600 px-4 py-2 rounded"
            >
              Mis clases
            </button>
          </>
        )}

        {user.role === "DOCENTE" && (
          <>
            <button
              onClick={() => navigate("/teacher")}
              className="bg-indigo-600 px-4 py-2 rounded hover:bg-indigo-700"
            >
              Panel docente
            </button>

            <button
              onClick={() => navigate("/teacher/enrollments")}
              className="bg-yellow-600 px-4 py-2 rounded hover:bg-yellow-700"
            >
              Inscripciones
            </button>

            <button
              onClick={() => navigate("/teacher/dashboard")}
              className="bg-gray-700 px-4 py-2 rounded hover:bg-gray-800"
            >
              Dashboard
            </button>

            <button
              onClick={() => navigate("/teacher/calendar")}
              className="bg-indigo-500 px-4 py-2 rounded hover:bg-indigo-600"
            >
              Calendario
            </button>
          </>
        )}

        <button
          onClick={logout}
          className="bg-red-500 px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  );
}
