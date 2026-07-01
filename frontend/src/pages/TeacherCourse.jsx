import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { coursesAPI } from "../api/courses";
import LoadingSpinner from "../components/LoadingSpinner";
import { Plus, Edit2, Trash2, ChevronLeft } from "lucide-react";

export default function TeacherCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const courseRes = await coursesAPI.getCourseById(id);
      setCourse(courseRes.data);

      const videosRes = await coursesAPI.getVideosByCourse(id);
      setVideos(videosRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!confirm("¿Estás seguro de que deseas eliminar este video?")) return;

    try {
      await coursesAPI.deleteVideo(videoId);
      setVideos(videos.filter((v) => v.id !== videoId));
      alert("Video eliminado");
    } catch (error) {
      alert("Error al eliminar el video");
      console.error(error);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!course) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/teacher")}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
            >
              <ChevronLeft size={20} />
              <span>Volver</span>
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                {course.title}
              </h1>
              <p className="text-gray-600">{videos.length} videos</p>
            </div>
          </div>

          <button
            onClick={() => navigate(`/teacher/course/${id}/new-video`)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Agregar video</span>
          </button>
        </div>
      </div>

      {/* Course Info */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="card mb-8">
          <h2 className="text-xl font-bold mb-4">Información del curso</h2>
          <div className="space-y-3">
            <div>
              <p className="text-gray-600 text-sm">Descripción</p>
              <p className="text-gray-900">{course.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-600 text-sm">Nivel</p>
                <p className="text-gray-900 font-semibold">{course.level}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Precio</p>
                <p className="text-gray-900 font-semibold">
                  ${course.price.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Videos List */}
        <h2 className="text-2xl font-bold mb-6">Videos</h2>

        {videos.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-6xl mb-4">🎬</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              No hay videos aún
            </h3>
            <p className="text-gray-600 mb-6">
              Agrega tu primer video al curso
            </p>
            <button
              onClick={() => navigate(`/teacher/course/${id}/new-video`)}
              className="btn-primary"
            >
              Agregar video
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {videos.map((video) => (
              <div key={video.id} className="card">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900">
                      {video.title}
                    </h3>
                    <p className="text-gray-600 text-sm mt-1">
                      {video.description}
                    </p>
                    <div className="mt-3 flex items-center space-x-4 text-sm text-gray-500">
                      <span>
                        URL:{" "}
                        <code className="bg-gray-100 px-2 py-1 rounded">
                          {video.videoUrl.substring(0, 30)}
                          ...
                        </code>
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => navigate(`/teacher/video/${video.id}`)}
                      className="btn-secondary"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDeleteVideo(video.id)}
                      className="btn-danger"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
