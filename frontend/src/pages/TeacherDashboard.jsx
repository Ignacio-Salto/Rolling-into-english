import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axiosInstance from "../api/axiosInstance";

export default function TeacherDashboard() {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axiosInstance.get("/teacher/stats");
      setStats(response.data);
    } catch (err) {
      console.error("Error al cargar estadísticas");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Panel del Docente</h1>

        <div className="grid grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-gray-600 text-sm font-bold mb-2">CURSOS</h3>
            <p className="text-3xl font-bold text-blue-600">
              {stats?.coursesCount || 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-gray-600 text-sm font-bold mb-2">
              ESTUDIANTES
            </h3>
            <p className="text-3xl font-bold text-green-600">
              {stats?.studentsCount || 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-gray-600 text-sm font-bold mb-2">INGRESOS</h3>
            <p className="text-3xl font-bold text-purple-600">
              ${stats?.totalRevenue || 0}
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-gray-600 text-sm font-bold mb-2">PENDIENTES</h3>
            <p className="text-3xl font-bold text-red-600">
              {stats?.pendingEnrollments || 0}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Mis Cursos</h2>
            <Link
              to="/teacher/courses"
              className="block text-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
            >
              Gestionar Cursos
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">
              Inscripciones Pendientes
            </h2>
            <Link
              to="/teacher/enrollments"
              className="block text-center bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded"
            >
              Ver Inscripciones
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Calendario de Clases</h2>
            <Link
              to="/teacher/calendar"
              className="block text-center bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded"
            >
              Gestionar Calendario
            </Link>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-4">Nuevo Curso</h2>
            <Link
              to="/teacher/create-course"
              className="block text-center bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
            >
              Crear Curso
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
