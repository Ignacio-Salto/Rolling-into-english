import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axiosInstance from "../api/axiosInstance";
import VideoPlayer from "../components/VideoPlayer";

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activityResult, setActivityResult] = useState(null);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const response = await axiosInstance.get(`/courses/${id}`);
      setCourse(response.data);
    } catch (err) {
      setError("Error al cargar el curso");
    } finally {
      setLoading(false);
    }
  };

  const handleActivityComplete = async (answers) => {
    try {
      const video = course.videos[currentVideo];
      const response = await axiosInstance.post(
        `/activities/${video.activityId}/submit`,
        {
          answers,
        },
      );
      setActivityResult(response.data);

      if (response.data.passed && currentVideo < course.videos.length - 1) {
        setTimeout(() => {
          setCurrentVideo(currentVideo + 1);
          setActivityResult(null);
        }, 2000);
      }
    } catch (err) {
      setError("Error al enviar la actividad");
    }
  };

  if (loading) return <div className="text-center p-8">Cargando curso...</div>;
  if (!course)
    return <div className="text-center p-8">Curso no encontrado</div>;

  const video = course.videos[currentVideo];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <Link to="/courses" className="text-blue-600 hover:text-blue-700 mb-4">
          ← Volver a mis cursos
        </Link>

        <h1 className="text-4xl font-bold mb-2">{course.title}</h1>
        <p className="text-gray-600 mb-8">{course.description}</p>

        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <VideoPlayer
              videoUrl={video.videoUrl}
              title={video.title}
              onActivityComplete={handleActivityComplete}
            />

            {activityResult && (
              <div
                className={`mt-4 p-4 rounded ${
                  activityResult.passed ? "bg-green-100" : "bg-red-100"
                }`}
              >
                <p
                  className={`font-bold ${activityResult.passed ? "text-green-700" : "text-red-700"}`}
                >
                  {activityResult.passed
                    ? "¡Correcto! Continuando..."
                    : "Intenta de nuevo"}
                </p>
              </div>
            )}
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-xl font-bold mb-4">Videos del Curso</h3>
            <div className="space-y-2">
              {course.videos.map((v, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCurrentVideo(index);
                    setActivityResult(null);
                  }}
                  className={`w-full text-left p-3 rounded ${
                    index === currentVideo
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {index + 1}. {v.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
