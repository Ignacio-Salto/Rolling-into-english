import { useState, useEffect } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import axiosInstance from "../api/axiosInstance";

const localizer = momentLocalizer(moment);

export default function StudentCalendar() {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    fetchAvailableSlots();
  }, []);

  const fetchAvailableSlots = async () => {
    try {
      const response = await axiosInstance.get("/meeting-slots/available");
      const events = response.data.map((slot) => ({
        id: slot.id,
        title: "Disponible - Haz clic para reservar",
        start: new Date(slot.startTime),
        end: new Date(slot.endTime),
        resourceId: slot.id,
      }));
      setSchedule(events);
    } catch (err) {
      setError("Error al cargar el calendario");
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSlot = async (event) => {
    if (!window.confirm("¿Deseas reservar esta clase?")) return;

    try {
      await axiosInstance.post(`/meeting-slots/${event.resourceId}/book`);
      setSelectedSlot(event);
      fetchAvailableSlots();
    } catch (err) {
      alert("Error al reservar la clase");
    }
  };

  if (loading)
    return <div className="text-center p-8">Cargando calendario...</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Calendario de Clases</h1>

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
            onSelectEvent={handleSelectSlot}
          />
        </div>

        {selectedSlot && (
          <div className="mt-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            ¡Clase reservada para{" "}
            {moment(selectedSlot.start).format("DD/MM/YYYY HH:mm")}!
          </div>
        )}
      </div>
    </div>
  );
}
