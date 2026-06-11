import { useEffect, useState } from "react";
import API from "../api/api";
import { getUserFromToken } from "../api/auth";

export default function ExploreCourses() {
  const [courses, setCourses] = useState([]);
  const user = getUserFromToken();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const res = await API.get("/courses");
      setCourses(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const requestEnrollment = async (courseId) => {
    try {
      await API.post("/enrollments", {
        userId: user.userId, // 🔥 FIX
        courseId,
      });

      alert("Solicitud enviada. Espera aprobación del docente.");
    } catch (error) {
      console.error(error);
      alert("Error al solicitar inscripción");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">Cursos disponibles</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white p-6 rounded shadow">
            <h2 className="text-xl font-bold mb-2">{course.title}</h2>

            <p className="text-gray-600 mb-4">{course.description}</p>

            <button
              onClick={() => requestEnrollment(course.id)}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Solicitar inscripción
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
