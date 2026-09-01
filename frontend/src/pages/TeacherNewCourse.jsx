import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { coursesAPI } from "../api/courses";
import { ChevronLeft } from "lucide-react";

export default function TeacherNewCourse() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    minVideosForMeeting: "",
  });
  const [error, setError] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.price
    ) {
      setError("Por favor completa todos los campos");
      return;
    }

    try {
      setLoading(true);
      await coursesAPI.createCourse({
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        minVideosForMeeting: Number(formData.minVideosForMeeting) || 0,
      });

      alert("Curso creado exitosamente");
      navigate("/teacher");
    } catch (err) {
      setError(err.response?.data?.message || "Error al crear el curso");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-2xl mx-auto px-4 py-6 flex items-center space-x-4">
          <button
            onClick={() => navigate("/teacher")}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700"
          >
            <ChevronLeft size={20} />
            <span>Volver</span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900">
            Crear nuevo curso
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Título del curso
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="Ej: Inglés Intermedio"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Descripción
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe el contenido y objetivos del curso..."
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Precio (ARS)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.01"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Videos antes de permitir meetings (opcional)
              </label>
              <input
                type="number"
                name="minVideosForMeeting"
                value={formData.minVideosForMeeting}
                onChange={handleInputChange}
                placeholder="0"
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1"
              >
                {loading ? "Creando..." : "Crear curso"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/teacher")}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
