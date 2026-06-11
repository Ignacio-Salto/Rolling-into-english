import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";
import CreateCourseWizard from "../components/CreateCourseWizard";

export default function TeacherPanel() {
  const [courses, setCourses] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const navigate = useNavigate();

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

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-10">Panel Docente</h1>

      <div className="grid grid-cols-4 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-xl font-bold mb-2">{course.title}</h2>

            <p className="text-gray-600 mb-4">{course.description}</p>

            <button
              onClick={() => navigate(`/teacher/course/${course.id}`)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Gestionar
            </button>
          </div>
        ))}

        {/* BOTON CREAR CURSO */}

        <div
          onClick={() => setShowModal(true)}
          className="bg-white border-2 border-dashed border-gray-300 flex items-center justify-center rounded-xl cursor-pointer hover:bg-gray-50"
        >
          <span className="text-4xl text-gray-400">+</span>
        </div>
      </div>

      {showModal && (
        <CreateCourseWizard
          close={() => setShowModal(false)}
          refresh={fetchCourses}
        />
      )}
    </div>
  );
}
