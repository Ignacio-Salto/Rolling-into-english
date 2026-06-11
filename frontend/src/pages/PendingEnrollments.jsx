import { useEffect, useState } from "react";
import API from "../api/api";

export default function PendingEnrollments() {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    fetchPending();
  }, []);

  const fetchPending = async () => {
    try {
      const res = await API.get("/enrollments/pending");
      setEnrollments(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const approveEnrollment = async (id) => {
    try {
      await API.patch(`/enrollments/enable/${id}`);

      alert("Inscripción aprobada");

      fetchPending();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Inscripciones pendientes</h1>

      {enrollments.map((e) => (
        <div
          key={e.id}
          className="bg-white p-4 rounded shadow mb-3 flex justify-between"
        >
          <div>
            <p>
              <b>Alumno:</b> {e.user.name}
            </p>
            <p>
              <b>Curso:</b> {e.course.title}
            </p>
          </div>

          <button
            onClick={() => approveEnrollment(e.id)}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Aprobar
          </button>
        </div>
      ))}
    </div>
  );
}
