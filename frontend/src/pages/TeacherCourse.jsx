import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/api";
import CreateVideoModal from "../components/CreateVideoModal";

export default function TeacherCourse() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [videos, setVideos] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      const res = await API.get(`/videos/course/${id}/0`);
      setVideos(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteVideo = async (videoId) => {
    try {
      await API.delete(`/videos/${videoId}`);
      fetchVideos();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      {/* HEADER */}

      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Gestión de videos</h1>

        <button
          onClick={() => navigate(`/teacher/course/${id}/students`)}
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Ver alumnos
        </button>
      </div>

      {/* VIDEOS */}

      <div className="grid grid-cols-3 gap-6">
        {videos.map((video) => (
          <div key={video.id} className="bg-white p-6 rounded-xl shadow">
            <h2 className="text-xl font-bold mb-4">{video.title}</h2>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => navigate(`/teacher/video/${video.id}`)}
                className="bg-purple-600 text-white px-4 py-2 rounded"
              >
                Gestionar actividad
              </button>

              <button
                onClick={() => deleteVideo(video.id)}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Eliminar video
              </button>
            </div>
          </div>
        ))}

        {/* BOTON CREAR VIDEO */}

        <div
          onClick={() => setShowModal(true)}
          className="bg-white border-2 border-dashed border-gray-300 flex items-center justify-center rounded-xl cursor-pointer hover:bg-gray-50"
        >
          <span className="text-4xl text-gray-400">+</span>
        </div>
      </div>

      {showModal && (
        <CreateVideoModal
          courseId={id}
          close={() => setShowModal(false)}
          refresh={fetchVideos}
        />
      )}
    </div>
  );
}
