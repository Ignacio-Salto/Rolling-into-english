import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Plus } from "lucide-react";
import { bookingsAPI } from "../api/bookings";
import LoadingSpinner from "../components/LoadingSpinner";

export default function TeacherCalendar() {
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    dayOfWeek: "MONDAY",
    startTime: "09:00",
    endTime: "10:00",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [schedulesRes, bookingsRes] = await Promise.all([
        bookingsAPI.getTeacherSchedules(),
        bookingsAPI.getTeacherBookings(),
      ]);
      setSchedules(schedulesRes.data);
      setBookings(bookingsRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateSchedule = async (e) => {
    e.preventDefault();
    try {
      await bookingsAPI.createSchedule(formData);
      alert("Horario creado correctamente");
      setFormData({
        dayOfWeek: "MONDAY",
        startTime: "09:00",
        endTime: "10:00",
      });
      setShowForm(false);
      fetchData();
    } catch (error) {
      alert("Error al crear el horario");
      console.error(error);
    }
  };

  const handleDeleteSchedule = async (scheduleId) => {
    if (!confirm("¿Eliminar este horario?")) return;
    try {
      await bookingsAPI.deleteSchedule(scheduleId);
      alert("Horario eliminado");
      fetchData();
    } catch (error) {
      alert("Error al eliminar el horario");
      console.error(error);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  const daysMap = {
    MONDAY: "Lunes",
    TUESDAY: "Martes",
    WEDNESDAY: "Miércoles",
    THURSDAY: "Jueves",
    FRIDAY: "Viernes",
    SATURDAY: "Sábado",
    SUNDAY: "Domingo",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold mb-2">Calendario de clases</h1>
            <p className="text-indigo-100">Gestiona tus horarios disponibles</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>Nuevo horario</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Form */}
        {showForm && (
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-4">Crear nuevo horario</h2>
            <form onSubmit={handleCreateSchedule} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Día
                  </label>
                  <select
                    value={formData.dayOfWeek}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        dayOfWeek: e.target.value,
                      })
                    }
                    className="input"
                  >
                    {Object.entries(daysMap).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hora de inicio
                  </label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        startTime: e.target.value,
                      })
                    }
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Hora de fin
                  </label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        endTime: e.target.value,
                      })
                    }
                    className="input"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button type="submit" className="btn-primary">
                  Crear horario
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="btn-secondary"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Schedules */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold mb-6">
              Mis horarios disponibles
            </h2>

            {schedules.length === 0 ? (
              <div className="card text-center py-8">
                <Calendar size={40} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600">No tienes horarios disponibles</p>
              </div>
            ) : (
              <div className="space-y-3">
                {schedules.map((schedule) => (
                  <div
                    key={schedule.id}
                    className="card flex justify-between items-center"
                  >
                    <div>
                      <h3 className="font-bold text-gray-900">
                        {daysMap[schedule.dayOfWeek]}
                      </h3>
                      <div className="flex items-center space-x-2 text-gray-600 text-sm mt-1">
                        <Clock size={16} />
                        <span>
                          {schedule.startTime} - {schedule.endTime}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteSchedule(schedule.id)}
                      className="btn-danger"
                    >
                      Eliminar
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bookings */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Clases reservadas</h2>

            {bookings.length === 0 ? (
              <div className="card text-center py-8">
                <MapPin size={40} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600">No tienes reservas aún</p>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((booking) => (
                  <div key={booking.id} className="card">
                    <h3 className="font-bold text-gray-900">
                      {booking.student?.name}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {booking.student?.email}
                    </p>
                    <div className="flex items-center space-x-2 text-gray-600 text-sm mt-2">
                      <Clock size={16} />
                      <span>
                        {new Date(booking.bookingTime).toLocaleString("es-ES")}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
