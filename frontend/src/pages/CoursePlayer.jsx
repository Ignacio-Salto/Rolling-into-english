import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { coursesAPI } from "../api/courses";
import VideoPlayer from "../components/VideoPlayer";
import ActivityForm from "../components/ActivityForm";
import LoadingSpinner from "../components/LoadingSpinner";
import { ChevronLeft, AlertCircle } from "lucide-react";

export default function CoursePlayer() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [videos, setVideos] = useState([]);
  const [selectedVideoId, setSelectedVideoId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  useEffect(() => {
    if (course) {
      fetchVideos();
    }
  }, [course]);

  const fetchCourse = async () => {
    try {
      setLoading(true);
      const res = await coursesAPI.getCourseById(id);
      setCourse(res.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error al cargar el curso");
    } finally {
      setLoading(false);
    }
  };

  const fetchVideos = async () => {
    try {
      const res = await coursesAPI.getVideosByCourse(id);
      setVideos(res.data);
      if (res.data.length > 0) {
        setSelectedVideoId(res.data[0].id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="card max-w-md w-full">
          <div className="flex items-start space-x-3">
            <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-bold text-red-900">Error</h3>
              <p className="text-red-700 text-sm">{error}</p>
              <button
                onClick={() => navigate("/courses")}
                className="btn-primary mt-4 w-full"
              >
                Volver a cursos
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!course) return null;

  const selectedVideo = videos.find((v) => v.id === selectedVideoId);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center space-x-4">
          <button
            onClick={() => navigate("/courses")}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
          >
            <ChevronLeft size={20} />
            <span>Volver</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{course.title}</h1>
            <p className="text-gray-600">{videos.length} videos</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Video Player */}
        <div className="lg:col-span-2">
          {selectedVideo ? (
            <>
              <VideoPlayer
                videoUrl={selectedVideo.videoUrl}
                title={selectedVideo.title}
              />
              <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">
                  {selectedVideo.title}
                </h2>
                <p className="text-gray-700 mb-6">
                  {selectedVideo.description}
                </p>
                <ActivityForm
                  videoId={selectedVideo.id}
                  onSubmitSuccess={() => alert("¡Actividad completada!")}
                />
              </div>
            </>
          ) : (
            <div className="card text-center py-12">
              <p className="text-gray-600">No hay videos disponibles</p>
            </div>
          )}
        </div>

        {/* Sidebar - Videos List */}
        <div className="card">
          <h3 className="text-xl font-bold mb-4">Videos del curso</h3>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => setSelectedVideoId(video.id)}
                className={`w-full text-left p-3 rounded-lg transition ${
                  selectedVideoId === video.id
                    ? "bg-blue-100 border-2 border-blue-600"
                    : "bg-gray-100 hover:bg-gray-200 border-2 border-transparent"
                }`}
              >
                <p className="font-semibold text-sm line-clamp-2">
                  {video.title}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  {Math.floor(Math.random() * 30 + 5)} minutos
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
