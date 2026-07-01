import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { coursesAPI } from "../api/courses";
import LoadingSpinner from "../components/LoadingSpinner";
import { Plus, Users, BookOpen, TrendingUp } from "lucide-react";

export default function TeacherPanel() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalVideos: 0,
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await coursesAPI.getCoursesWithStats();
      setCourses(res.data);

      // Calcular estadísticas
      const totalStudents = res.data.reduce(
        (sum, course) => sum + (course.enrollments?.length || 0),
        0,
      );
      const totalVideos = res.data.reduce(
        (sum, course) => sum + (course.videos?.length || 0),
        0,
      );

      setStats({
        totalCourses: res.data.length,
        totalStudents,
        totalVideos,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Panel del docente</h1>
          <p className="text-indigo-100">Gestiona tus cursos y estudiantes</p>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total de cursos</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.totalCourses}
                </p>
              </div>
              <BookOpen className="text-indigo-600" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total de estudiantes</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.totalStudents}
                </p>
              </div>
              <Users className="text-green-600" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total de videos</p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.totalVideos}
                </p>
              </div>
              <TrendingUp className="text-blue-600" size={40} />
            </div>
          </div>
        </div>

        {/* Courses Section */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Mis cursos</h2>
          <button
            onClick={() => navigate("/teacher/new-course")}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Nuevo curso</span>
          </button>
        </div>

        {courses.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No tienes cursos aún
            </h3>
            <p className="text-gray-600 mb-6">
              Crea tu primer curso y comienza a enseñar
            </p>
            <button
              onClick={() => navigate("/teacher/new-course")}
              className="btn-primary"
            >
              Crear curso
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">
                      {course.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {course.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-indigo-50 p-3 rounded">
                    <p className="text-xs text-indigo-600 font-semibold">
                      ESTUDIANTES
                    </p>
                    <p className="text-2xl font-bold text-indigo-900">
                      {course.enrollments?.length || 0}
                    </p>
                  </div>
                  <div className="bg-blue-50 p-3 rounded">
                    <p className="text-xs text-blue-600 font-semibold">
                      VIDEOS
                    </p>
                    <p className="text-2xl font-bold text-blue-900">
                      {course.videos?.length || 0}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => navigate(`/teacher/course/${course.id}`)}
                    className="btn-secondary flex-1"
                  >
                    Gestionar
                  </button>
                  <button
                    onClick={() =>
                      navigate(`/teacher/course/${course.id}/students`)
                    }
                    className="btn-secondary flex-1"
                  >
                    Estudiantes
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
