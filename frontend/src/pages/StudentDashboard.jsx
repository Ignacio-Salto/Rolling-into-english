import { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function StudentDashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          Bienvenido, {user?.firstName}!
        </h1>

        <div className="grid grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
              Mis Cursos
            </h2>
            <p className="text-gray-600 mb-4">
              Accede a los cursos que has comprado
            </p>
            <Link
              to="/courses"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
            >
              Ver Cursos
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-green-600 mb-4">Explorar</h2>
            <p className="text-gray-600 mb-4">
              Descubre nuevos cursos disponibles
            </p>
            <Link
              to="/explore"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg"
            >
              Explorar Cursos
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-purple-600 mb-4">
              Calendario
            </h2>
            <p className="text-gray-600 mb-4">Reserva clases con el profesor</p>
            <Link
              to="/calendar"
              className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg"
            >
              Ver Calendario
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Mis Clases Reservadas</h2>
          <p className="text-gray-600">
            Aquí aparecerán tus clases reservadas próximamente
          </p>
        </div>
      </div>
    </div>
  );
}
