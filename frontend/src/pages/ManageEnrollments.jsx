import { useState, useEffect } from "react";
import axiosInstance from "../api/axiosInstance";

export default function ManageEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchEnrollments();
  }, []);

  const fetchEnrollments = async () => {
    try {
      const response = await axiosInstance.get("/teacher/pending-enrollments");
      setEnrollments(response.data);
    } catch (err) {
      setError("Error al cargar las inscripciones");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (enrollmentId) => {
    try {
      await axiosInstance.patch(`/enrollments/${enrollmentId}/approve`);
      fetchEnrollments();
    } catch (err) {
      alert("Error al aprobar la inscripción");
    }
  };

  const handleReject = async (enrollmentId) => {
    try {
      await axiosInstance.patch(`/enrollments/${enrollmentId}/reject`);
      fetchEnrollments();
    } catch (err) {
      alert("Error al rechazar la inscripción");
    }
  };

  if (loading)
    return <div className="text-center p-8">Cargando inscripciones...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Inscripciones Pendientes</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {enrollments.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-lg text-center">
            <p className="text-gray-600">No hay inscripciones pendientes</p>
          </div>
        ) : (
          <div className="space-y-4">
            {enrollments.map((enrollment) => (
              <div
                key={enrollment.id}
                className="bg-white p-6 rounded-lg shadow-lg flex justify-between items-center"
              >
                <div>
                  <h3 className="text-xl font-bold">
                    {enrollment.student.firstName} {enrollment.student.lastName}
                  </h3>
                  <p className="text-gray-600">{enrollment.course.title}</p>
                  <p className="text-sm text-gray-500">
                    {enrollment.student.email}
                  </p>
                </div>
                <div className="flex gap-4">
                  <button
                    onClick={() => handleApprove(enrollment.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
                  >
                    Aprobar
                  </button>
                  <button
                    onClick={() => handleReject(enrollment.id)}
                    className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded"
                  >
                    Rechazar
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
