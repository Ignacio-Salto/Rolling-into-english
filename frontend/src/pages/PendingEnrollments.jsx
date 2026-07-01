import { useEffect, useState } from "react";
import { enrollmentsAPI } from "../api/enrollments";
import { coursesAPI } from "../api/courses";
import LoadingSpinner from "../components/LoadingSpinner";
import { Check, X } from "lucide-react";

export default function PendingEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const coursesRes = await coursesAPI.getCoursesWithStats();
      setCourses(coursesRes.data);

      // Obtener todas las inscripciones pendientes
      let allPending = [];
      for (const course of coursesRes.data) {
        try {
          const res = await enrollmentsAPI.getPendingEnrollments(course.id);
          allPending = allPending.concat(
            res.data.map((e) => ({ ...e, courseId: course.id })),
          );
        } catch (error) {
          console.error(error);
        }
      }
      setEnrollments(allPending);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (enrollmentId) => {
    try {
      setActionLoading(enrollmentId);
      await enrollmentsAPI.approveEnrollment(enrollmentId);
      setEnrollments(enrollments.filter((e) => e.id !== enrollmentId));
      alert("Inscripción aprobada");
    } catch (error) {
      alert("Error al aprobar la inscripción");
      console.error(error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (enrollmentId) => {
    // Aquí se podría añadir funcionalidad para rechazar
    // Por ahora solo se elimina de la lista
    setEnrollments(enrollments.filter((e) => e.id !== enrollmentId));
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 to-yellow-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Inscripciones pendientes</h1>
          <p className="text-yellow-100">
            {enrollments.length} estudiante
            {enrollments.length !== 1 ? "s" : ""} esperando aprobación
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {enrollments.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Sin inscripciones pendientes
            </h2>
            <p className="text-gray-600">
              Todos los estudiantes han sido aprobados
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {enrollments.map((enrollment) => (
              <div
                key={enrollment.id}
                className="card flex justify-between items-center"
              >
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">
                    {enrollment.student?.name}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {enrollment.student?.email}
                  </p>
                  <p className="text-gray-500 text-sm mt-2">
                    Solicita acceso a:{" "}
                    <strong>
                      {courses.find((c) => c.id === enrollment.courseId)?.title}
                    </strong>
                  </p>
                </div>

                <div className="flex gap-2 ml-4">
                  <button
                    onClick={() => handleApprove(enrollment.id)}
                    disabled={actionLoading === enrollment.id}
                    className="btn-success flex items-center space-x-2 disabled:opacity-50"
                  >
                    <Check size={18} />
                    <span>Aprobar</span>
                  </button>
                  <button
                    onClick={() => handleReject(enrollment.id)}
                    className="btn-danger flex items-center space-x-2"
                  >
                    <X size={18} />
                    <span>Rechazar</span>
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
