import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import { getUserFromToken } from "../api/auth";
import ProgressBar from "../components/ProgressBar";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const user = getUserFromToken();

      const res = await API.get(`/enrollments/user/${user.userId}`);

      const coursesWithProgress = await Promise.all(
        res.data.map(async (course) => {
          const progressRes = await API.get(
            `/progress/course/${course.id}/user/${user.userId}`,
          );

          return {
            ...course,
            progress: progressRes.data.progress,
          };
        }),
      );

      setCourses(coursesWithProgress);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">Mis cursos</h1>

      <div className="grid grid-cols-3 gap-6">
        {courses.map((course) => (
          <div key={course.id} className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-bold mb-2">{course.title}</h2>

            <p className="text-gray-600 mb-4">{course.description}</p>

            <ProgressBar progress={course.progress} />

            <p className="text-sm mt-2 mb-4">{course.progress}% completado</p>

            <button
              onClick={() => navigate(`/course/${course.id}`)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Continuar curso
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
