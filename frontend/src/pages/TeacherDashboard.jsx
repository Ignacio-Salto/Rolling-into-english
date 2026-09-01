import { useEffect, useState } from "react";
import API from "../api/api";
import StatCard from "../components/StatCard";

export default function TeacherDashboard() {
  const [stats, setStats] = useState({
    courses: 0,
    students: 0,
    bookings: 0,
    videos: 0,
  });

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Obtener solo los cursos del docente actual
      const coursesRes = await API.get("/courses/teacher/my-courses");

      let totalVideos = 0;
      let totalStudents = 0;

      for (const course of coursesRes.data) {
        // Obtener videos del curso
        const videosRes = await API.get(`/videos/course/${course.id}`);
        totalVideos += videosRes.data.length;

        // Obtener inscripciones aprobadas del curso
        const enrollmentsRes = await API.get(
          `/enrollments?courseId=${course.id}`,
        );
        totalStudents += enrollmentsRes.data.filter(
          (e) => e.status === "APPROVED",
        ).length;
      }

      // Obtener bookings del docente
      const bookingsRes = await API.get("/bookings/teacher/my-bookings");

      setStats({
        courses: coursesRes.data.length,
        students: totalStudents,
        bookings: bookingsRes.data.length,
        videos: totalVideos,
      });

      setCourses(coursesRes.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-10">Dashboard</h1>
      <p className="text-gray-600 mb-8">
        Analítica de tus cursos y estudiantes
      </p>

      {/* STATS */}

      <div className="grid grid-cols-4 gap-6 mb-12">
        <StatCard
          title="Cursos creados"
          value={stats.courses}
          color="bg-blue-600"
        />

        <StatCard
          title="Alumnos inscritos"
          value={stats.students}
          color="bg-yellow-500"
        />

        <StatCard
          title="Clases reservadas"
          value={stats.bookings}
          color="bg-purple-600"
        />

        <StatCard
          title="Videos totales"
          value={stats.videos}
          color="bg-green-600"
        />
      </div>

      {/* CURSOS */}

      <div>
        <h2 className="text-xl font-bold mb-4">Detalles por curso</h2>

        {courses.length === 0 ? (
          <p className="text-gray-500">No tienes cursos creados aún</p>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white p-6 rounded-xl shadow">
                <h3 className="text-lg font-bold mb-2">{course.title}</h3>

                <p className="text-gray-600">{course.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
