import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { bookingsAPI } from "../api/bookings";
import LoadingSpinner from "../components/LoadingSpinner";
import { Calendar, Clock, User, AlertCircle } from "lucide-react";

export default function BookMeeting() {
  const { user } = useContext(AuthContext);
  const [teachers, setTeachers] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    fetchTeachers();
  }, []);

  useEffect(() => {
    if (selectedTeacher) {
      fetchSchedules();
    }
  }, [selectedTeacher]);

  const fetchTeachers = async () => {
    try {
      setLoading(true);
      // Aquí iría un endpoint para obtener todos los profesores
      // Por ahora asumimos que viene de API
      const res = await bookingsAPI.getAvailableSchedules(null);
      const uniqueTeachers = [];
      const teacherIds = new Set();

      res.data.forEach((schedule) => {
        if (schedule.teacher && !teacherIds.has(schedule.teacher.id)) {
          uniqueTeachers.push(schedule.teacher);
          teacherIds.add(schedule.teacher.id);
        }
      });

      setTeachers(uniqueTeachers);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSchedules = async () => {
    try {
      const res = await bookingsAPI.getAvailableSchedules(selectedTeacher);
      setSchedules(res.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const handleBooking = async () => {
    if (!selectedSchedule || !selectedDate) {
      alert("Por favor selecciona un profesor, horario y fecha");
      return;
    }

    try {
      setBooking(true);
      await bookingsAPI.createBooking(selectedSchedule, selectedDate);
      alert("¡Clase reservada correctamente!");
      setSelectedTeacher(null);
      setSelectedSchedule(null);
      setSelectedDate("");
    } catch (error) {
      alert(error.response?.data?.message || "Error al reservar la clase");
      console.error(error);
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-pink-600 to-pink-800 text-white py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Reservar clase particular</h1>
          <p className="text-pink-100">Elige un profesor y reserva tu clase</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="card">
          <div className="space-y-8">
            {/* Step 1: Select Teacher */}
            <div>
              <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center">
                  1
                </span>
                <span>Selecciona un profesor</span>
              </h2>

              {teachers.length === 0 ? (
                <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-yellow-700">
                    No hay profesores disponibles
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {teachers.map((teacher) => (
                    <button
                      key={teacher.id}
                      onClick={() => setSelectedTeacher(teacher.id)}
                      className={`p-4 rounded-lg border-2 transition text-left ${
                        selectedTeacher === teacher.id
                          ? "border-pink-600 bg-pink-50"
                          : "border-gray-200 hover:border-pink-300"
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <User className="text-pink-600" size={24} />
                        <div>
                          <p className="font-bold text-gray-900">
                            {teacher.name}
                          </p>
                          <p className="text-sm text-gray-600">
                            {teacher.email}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Step 2: Select Schedule */}
            {selectedTeacher && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                  <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center">
                    2
                  </span>
                  <span>Selecciona horario disponible</span>
                </h2>

                {schedules.length === 0 ? (
                  <p className="text-gray-600">
                    Este profesor no tiene horarios disponibles
                  </p>
                ) : (
                  <div className="space-y-3">
                    {schedules.map((schedule) => (
                      <button
                        key={schedule.id}
                        onClick={() => setSelectedSchedule(schedule.id)}
                        className={`w-full p-4 rounded-lg border-2 transition text-left ${
                          selectedSchedule === schedule.id
                            ? "border-pink-600 bg-pink-50"
                            : "border-gray-200 hover:border-pink-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-gray-900">
                              {
                                [
                                  "Lunes",
                                  "Martes",
                                  "Miércoles",
                                  "Jueves",
                                  "Viernes",
                                  "Sábado",
                                  "Domingo",
                                ][
                                  Object.keys({
                                    MONDAY: 0,
                                    TUESDAY: 1,
                                    WEDNESDAY: 2,
                                    THURSDAY: 3,
                                    FRIDAY: 4,
                                    SATURDAY: 5,
                                    SUNDAY: 6,
                                  })[schedule.dayOfWeek]
                                ]
                              }
                            </p>
                            <p className="text-sm text-gray-600 flex items-center space-x-1">
                              <Clock size={14} />
                              <span>
                                {schedule.startTime} - {schedule.endTime}
                              </span>
                            </p>
                          </div>
                          <Calendar className="text-pink-600" size={20} />
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Select Date */}
            {selectedSchedule && (
              <div>
                <h2 className="text-xl font-bold mb-4 flex items-center space-x-2">
                  <span className="bg-pink-600 text-white rounded-full w-8 h-8 flex items-center justify-center">
                    3
                  </span>
                  <span>Selecciona fecha y hora</span>
                </h2>

                <input
                  type="datetime-local"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="input"
                />
              </div>
            )}

            {/* Booking Button */}
            <button
              onClick={handleBooking}
              disabled={
                !selectedTeacher ||
                !selectedSchedule ||
                !selectedDate ||
                booking
              }
              className="btn-primary w-full disabled:opacity-50"
            >
              {booking ? "Reservando..." : "Confirmar reserva"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
