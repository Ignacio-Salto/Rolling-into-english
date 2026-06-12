import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";

export default function TeacherCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axiosInstance.get("/teacher/courses");
      setCourses(response.data);
    } catch (err) {
      setError("Error al cargar los cursos");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center p-8">Cargando cursos...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Mis Cursos</h1>
          <Link
            to="/teacher/create-course"
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
          >
            + Nuevo Curso
          </Link>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 h-40"></div>
              <div className="p-6">
                <h2 className="text-xl font-bold mb-2">{course.title}</h2>
                <p className="text-gray-600 text-sm mb-2">
                  Videos: {course.videosCount}
                </p>
                <p className="text-gray-600 text-sm mb-4">
                  Estudiantes: {course.enrollmentsCount}
                </p>
                <div className="flex gap-2">
                  <Link
                    to={`/teacher/course/${course.id}`}
                    className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                  >
                    Editar
                  </Link>
                  <Link
                    to={`/teacher/course/${course.id}/students`}
                    className="flex-1 text-center bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded"
                  >
                    Estudiantes
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
