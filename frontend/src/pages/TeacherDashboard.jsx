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
      const coursesRes = await API.get("/courses");

      let totalVideos = 0;
      let totalStudents = 0;

      for (const course of coursesRes.data) {
        const videosRes = await API.get(`/videos/course/${course.id}/0`);
        totalVideos += videosRes.data.length;

        const studentsRes = await API.get(`/courses/${course.id}/students`);
        totalStudents += studentsRes.data.length;
      }

      const bookingsRes = await API.get("/meetings/bookings");

      setStats({
        courses: coursesRes.data.length,
        students: totalStudents,
        bookings: bookingsRes.data.length,
        videos: totalVideos,
      });

      setCourses(coursesRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-10">Dashboard Docente</h1>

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
        <h2 className="text-xl font-bold mb-4">Tus cursos</h2>

        <div className="grid grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-lg font-bold mb-2">{course.title}</h3>

              <p className="text-gray-600">{course.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
