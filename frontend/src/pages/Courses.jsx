import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { enrollmentsAPI } from "../api/enrollments";
import CourseCard from "../components/CourseCard";
import LoadingSpinner from "../components/LoadingSpinner";
import { AlertCircle } from "lucide-react";

export default function Courses() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      setLoading(true);
      const res = await enrollmentsAPI.getMyEnrollments();
      setCourses(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al cargar los cursos");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mis cursos</h1>
          <p className="text-blue-100">
            Continúa tu aprendizaje donde lo dejaste
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
            <AlertCircle className="text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-red-900">Error</p>
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {courses.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              No tienes cursos todavía
            </h2>
            <p className="text-gray-600 mb-6 max-w-md mx-auto">
              Explora nuestros cursos y comienza a aprender inglés hoy mismo.
            </p>
            <button
              onClick={() => navigate("/explore")}
              className="btn-primary"
            >
              Explorar cursos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} showProgress={true} />
            ))}
          </div>
        )}

        {courses.length > 0 && (
          <div className="mt-12 text-center">
            <button
              onClick={() => navigate("/explore")}
              className="btn-secondary"
            >
              Ver más cursos
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
