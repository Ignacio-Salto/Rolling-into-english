import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { coursesAPI } from "../api/courses";
import LoadingSpinner from "../components/LoadingSpinner";
import { ChevronLeft, TrendingUp } from "lucide-react";

export default function TeacherStudents() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const res = await coursesAPI.getCourseById(id);
      setCourse(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!course) return null;

  const students = course.enrollments || [];
  const approvedStudents = students.filter((e) => e.status === "APPROVED");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
          >
            <ChevronLeft size={20} />
            <span>Volver</span>
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Estudiantes</h1>
            <p className="text-gray-600">{course.title}</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card">
            <p className="text-gray-600 text-sm">Total inscrito</p>
            <p className="text-3xl font-bold text-gray-900">
              {students.length}
            </p>
          </div>

          <div className="card">
            <p className="text-gray-600 text-sm">Aprobados</p>
            <p className="text-3xl font-bold text-green-600">
              {approvedStudents.length}
            </p>
          </div>

          <div className="card">
            <p className="text-gray-600 text-sm">Completaron</p>
            <p className="text-3xl font-bold text-blue-600">
              {approvedStudents.filter((e) => e.progress === 100).length}
            </p>
          </div>
        </div>

        {/* Students Table */}
        <div className="card">
          <h2 className="text-xl font-bold mb-6">Lista de estudiantes</h2>

          {students.length === 0 ? (
            <p className="text-gray-600 text-center py-8">
              No hay estudiantes inscritos
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Nombre
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Email
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Estado
                    </th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">
                      Progreso
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((enrollment) => (
                    <tr
                      key={enrollment.id}
                      className="border-b hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">
                        <p className="font-semibold text-gray-900">
                          {enrollment.student?.name}
                        </p>
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        {enrollment.student?.email}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            enrollment.status === "APPROVED"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {enrollment.status === "APPROVED"
                            ? "Aprobado"
                            : "Pendiente"}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{
                                width: `${enrollment.progress || 0}%`,
                              }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-600">
                            {enrollment.progress || 0}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
