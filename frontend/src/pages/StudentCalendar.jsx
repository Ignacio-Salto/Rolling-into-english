import { useEffect, useState } from "react";
import { Calendar, Clock, User } from "lucide-react";
import { bookingsAPI } from "../api/bookings";
import LoadingSpinner from "../components/LoadingSpinner";

export default function StudentCalendar() {
  const [schedules, setSchedules] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [schedulesRes, bookingsRes] = await Promise.all([
        bookingsAPI.getAvailableSchedules(null),
        bookingsAPI.getMyBookings(),
      ]);
      setSchedules(schedulesRes.data || []);
      setBookings(bookingsRes.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (scheduleId) => {
    if (!selectedDate) {
      alert("Por favor selecciona una fecha");
      return;
    }

    try {
      await bookingsAPI.createBooking(scheduleId, selectedDate);
      alert("¡Clase reservada correctamente!");
      setSelectedDate("");
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || "Error al reservar la clase");
      console.error(error);
    }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!confirm("¿Deseas cancelar esta reserva?")) return;

    try {
      await bookingsAPI.cancelBooking(bookingId);
      alert("Reserva cancelada");
      fetchData();
    } catch (error) {
      alert("Error al cancelar la reserva");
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
      <div className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mis clases</h1>
          <p className="text-purple-100">
            Reserva y gestiona tus clases con profesores
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Available Schedules */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Horarios disponibles</h2>

            {schedules.length === 0 ? (
              <div className="card text-center py-8">
                <Calendar size={40} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600">No hay horarios disponibles</p>
              </div>
            ) : (
              <div className="space-y-4">
                {schedules.map((schedule) => (
                  <div key={schedule.id} className="card">
                    <div className="mb-4">
                      <h3 className="font-bold text-gray-900 flex items-center space-x-2">
                        <User size={18} />
                        <span>{schedule.teacher?.name}</span>
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {schedule.teacher?.email}
                      </p>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg mb-4">
                      <p className="text-sm font-semibold text-gray-900">
                        {daysMap[schedule.dayOfWeek]}
                      </p>
                      <p className="text-sm text-gray-600">
                        {schedule.startTime} - {schedule.endTime}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <input
                        type="datetime-local"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="input"
                      />
                      <button
                        onClick={() => handleBooking(schedule.id)}
                        className="btn-primary w-full"
                      >
                        Reservar clase
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* My Bookings */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Mis reservas</h2>

            {bookings.length === 0 ? (
              <div className="card text-center py-8">
                <Clock size={40} className="mx-auto text-gray-400 mb-2" />
                <p className="text-gray-600">No tienes reservas aún</p>
              </div>
            ) : (
              <div className="space-y-3">
                {bookings.map((booking) => (
                  <div key={booking.id} className="card">
                    <div className="mb-3">
                      <h3 className="font-bold text-gray-900">
                        {booking.schedule?.teacher?.name}
                      </h3>
                      <p className="text-gray-600 text-sm">
                        {booking.schedule?.teacher?.email}
                      </p>
                    </div>

                    <div className="bg-blue-50 p-3 rounded-lg mb-3">
                      <p className="text-sm font-semibold text-blue-900">
                        {new Date(booking.bookingTime).toLocaleDateString(
                          "es-ES",
                          {
                            weekday: "long",
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </p>
                      <p className="text-sm text-blue-800">
                        {new Date(booking.bookingTime).toLocaleTimeString(
                          "es-ES",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </p>
                    </div>

                    <button
                      onClick={() => handleCancelBooking(booking.id)}
                      className="btn-danger w-full"
                    >
                      Cancelar reserva
                    </button>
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
