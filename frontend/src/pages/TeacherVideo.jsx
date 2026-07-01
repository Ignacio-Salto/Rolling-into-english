import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { coursesAPI } from "../api/courses";
import LoadingSpinner from "../components/LoadingSpinner";
import { ChevronLeft, Save } from "lucide-react";

export default function TeacherVideo() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    videoUrl: "",
  });

  useEffect(() => {
    fetchVideo();
  }, [id]);

  const fetchVideo = async () => {
    try {
      setLoading(true);
      const res = await coursesAPI.getVideoById(id);
      setVideo(res.data);
      setFormData({
        title: res.data.title,
        description: res.data.description,
        videoUrl: res.data.videoUrl,
      });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      await coursesAPI.updateVideo(id, formData);
      alert("Video actualizado correctamente");
      navigate(-1);
    } catch (error) {
      alert("Error al guardar el video");
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (!video) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-6 flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
          >
            <ChevronLeft size={20} />
            <span>Volver</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900">Editar video</h1>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="card">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Título del video
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: e.target.value,
                  })
                }
                className="input"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Descripción
              </label>
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    description: e.target.value,
                  })
                }
                rows="4"
                className="input"
              />
            </div>

            {/* Video URL */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                URL del video
              </label>
              <input
                type="url"
                value={formData.videoUrl}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    videoUrl: e.target.value,
                  })
                }
                placeholder="https://ejemplo.com/video.mp4"
                className="input"
              />
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={saving}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50"
            >
              <Save size={20} />
              <span>{saving ? "Guardando..." : "Guardar cambios"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
