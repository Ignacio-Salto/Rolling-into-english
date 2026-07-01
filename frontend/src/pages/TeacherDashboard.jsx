import { useEffect, useState } from "react";
import { coursesAPI } from "../api/courses";
import LoadingSpinner from "../components/LoadingSpinner";
import { BarChart3, TrendingUp, Users, Clock } from "lucide-react";

export default function TeacherDashboard() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    activeStudents: 0,
    completionRate: 0,
    hoursOfContent: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const res = await coursesAPI.getCoursesWithStats();
      setCourses(res.data);

      // Calcular métricas
      let activeStudents = 0;
      let totalEnrollments = 0;
      let completedEnrollments = 0;
      let totalHours = 0;

      res.data.forEach((course) => {
        const enrollments = course.enrollments || [];
        activeStudents += enrollments.filter(
          (e) => e.status === "APPROVED",
        ).length;
        totalEnrollments += enrollments.length;
        completedEnrollments += enrollments.filter(
          (e) => e.progress === 100,
        ).length;
        totalHours += (course.videos?.length || 0) * 0.5; // Estimación
      });

      setMetrics({
        activeStudents,
        completionRate:
          totalEnrollments > 0
            ? Math.round((completedEnrollments / totalEnrollments) * 100)
            : 0,
        hoursOfContent: Math.round(totalHours),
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
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-purple-100">
            Analítica de tus cursos y estudiantes
          </p>
        </div>
      </div>

      {/* Metrics */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Estudiantes activos</p>
                <p className="text-3xl font-bold text-gray-900">
                  {metrics.activeStudents}
                </p>
              </div>
              <Users className="text-green-600" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Tasa de finalización</p>
                <p className="text-3xl font-bold text-gray-900">
                  {metrics.completionRate}%
                </p>
              </div>
              <TrendingUp className="text-blue-600" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Horas de contenido</p>
                <p className="text-3xl font-bold text-gray-900">
                  {metrics.hoursOfContent}
                </p>
              </div>
              <Clock className="text-orange-600" size={40} />
            </div>
          </div>

          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total cursos</p>
                <p className="text-3xl font-bold text-gray-900">
                  {courses.length}
                </p>
              </div>
              <BarChart3 className="text-purple-600" size={40} />
            </div>
          </div>
        </div>

        {/* Course Details */}
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Detalles por curso
        </h2>

        <div className="space-y-4">
          {courses.map((course) => (
            <div key={course.id} className="card">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                <div>
                  <h3 className="font-bold text-gray-900">{course.title}</h3>
                  <p className="text-sm text-gray-600">
                    {course.videos?.length || 0} videos
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-gray-600 text-sm">Estudiantes</p>
                  <p className="text-2xl font-bold">
                    {course.enrollments?.length || 0}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-gray-600 text-sm">Aprobados</p>
                  <p className="text-2xl font-bold text-green-600">
                    {course.enrollments?.filter((e) => e.status === "APPROVED")
                      .length || 0}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-gray-600 text-sm">Pendientes</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {course.enrollments?.filter((e) => e.status === "PENDING")
                      .length || 0}
                  </p>
                </div>

                <div className="text-center">
                  <p className="text-gray-600 text-sm">Completaron</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {course.enrollments?.filter((e) => e.progress === 100)
                      .length || 0}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
