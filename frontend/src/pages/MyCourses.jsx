import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axiosInstance.get("/enrollments/my-courses");
      setCourses(response.data);
    } catch (err) {
      setError("Error al cargar tus cursos");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center p-8">Cargando cursos...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Mis Cursos</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {courses.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <p className="text-gray-600 mb-4">Aún no tienes cursos comprados</p>
            <Link
              to="/explore"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded"
            >
              Explorar Cursos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {courses.map((enrollment) => (
              <div
                key={enrollment.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden"
              >
                <div className="bg-gradient-to-r from-green-600 to-green-800 h-40"></div>
                <div className="p-6">
                  <h2 className="text-xl font-bold mb-2">
                    {enrollment.course.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-2">
                    Progreso: {enrollment.progressPercentage}%
                  </p>
                  <div className="w-full bg-gray-300 rounded-full h-2 mb-4">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: `${enrollment.progressPercentage}%` }}
                    ></div>
                  </div>
                  <Link
                    to={`/course/${enrollment.courseId}`}
                    className="block text-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                  >
                    Continuar
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
