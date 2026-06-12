import { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import axiosInstance from "../api/axiosInstance";

const localizer = momentLocalizer(moment);

export default function TeacherCalendar() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    startTime: "",
    endTime: "",
  });

  useEffect(() => {
    fetchSchedule();
  }, []);

  const fetchSchedule = async () => {
    try {
      const response = await axiosInstance.get("/teacher/meeting-slots");
      const events = response.data.map((slot) => ({
        id: slot.id,
        title: slot.booked
          ? `Reservado - ${slot.student?.firstName}`
          : "Disponible",
        start: new Date(slot.startTime),
        end: new Date(slot.endTime),
        resourceId: slot.id,
        booked: slot.booked,
      }));
      setSchedule(events);
    } catch (err) {
      setError("Error al cargar el calendario");
    } finally {
      setLoading(false);
    }
  };

  const handleAddSlot = async (e) => {
    e.preventDefault();
    try {
      await axiosInstance.post("/teacher/meeting-slots", formData);
      setFormData({ startTime: "", endTime: "" });
      setShowForm(false);
      fetchSchedule();
    } catch (err) {
      alert("Error al agregar horario");
    }
  };

  const handleDeleteSlot = async (slotId) => {
    if (!window.confirm("¿Deseas eliminar este horario?")) return;

    try {
      await axiosInstance.delete(`/teacher/meeting-slots/${slotId}`);
      fetchSchedule();
    } catch (err) {
      alert("Error al eliminar el horario");
    }
  };

  if (loading)
    return <div className="text-center p-8">Cargando calendario...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Calendario de Clases</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded"
          >
            {showForm ? "Cancelar" : "+ Agregar Horario"}
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <form onSubmit={handleAddSlot} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Inicio
                </label>
                <input
                  type="datetime-local"
                  value={formData.startTime}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      startTime: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Fin
                </label>
                <input
                  type="datetime-local"
                  value={formData.endTime}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      endTime: e.target.value,
                    }))
                  }
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg"
              >
                Agregar Horario
              </button>
            </form>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <div
          className="bg-white rounded-lg shadow-lg p-6"
          style={{ height: "600px" }}
        >
          <Calendar
            localizer={localizer}
            events={schedule}
            startAccessor="start"
            endAccessor="end"
            style={{ height: "100%" }}
          />
        </div>
      </div>
    </div>
  );
}
