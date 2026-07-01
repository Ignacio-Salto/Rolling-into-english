import { useEffect, useState } from "react";
import { bookingsAPI } from "../api/bookings";
import LoadingSpinner from "../components/LoadingSpinner";
import { Clock, User, MapPin, Calendar } from "lucide-react";

export default function MyClasses() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const res = await bookingsAPI.getMyBookings();
      setBookings(res.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;

  const upcomingBookings = bookings.filter(
    (b) => new Date(b.bookingTime) > new Date(),
  );
  const pastBookings = bookings.filter(
    (b) => new Date(b.bookingTime) <= new Date(),
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Mis clases</h1>
          <p className="text-blue-100">Próximas clases y clases pasadas</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Upcoming Classes */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Próximas clases</h2>

          {upcomingBookings.length === 0 ? (
            <div className="card text-center py-12">
              <Calendar size={40} className="mx-auto text-gray-400 mb-2" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No tienes clases próximas
              </h3>
              <p className="text-gray-600">Reserva una clase para comenzar</p>
            </div>
          ) : (
            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="card">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-gray-600 text-sm">Profesor</p>
                      <p className="font-bold text-gray-900">
                        {booking.schedule?.teacher?.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Fecha</p>
                      <p className="font-bold text-gray-900 flex items-center space-x-1">
                        <Calendar size={16} />
                        <span>
                          {new Date(booking.bookingTime).toLocaleDateString(
                            "es-ES",
                          )}
                        </span>
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Hora</p>
                      <p className="font-bold text-gray-900 flex items-center space-x-1">
                        <Clock size={16} />
                        <span>
                          {new Date(booking.bookingTime).toLocaleTimeString(
                            "es-ES",
                            {
                              hour: "2-digit",
                              minute: "2-digit",
                            },
                          )}
                        </span>
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Estado</p>
                      <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                        Confirmada
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Classes */}
        {pastBookings.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Clases completadas</h2>
            <div className="space-y-4">
              {pastBookings.map((booking) => (
                <div key={booking.id} className="card opacity-60">
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-gray-600 text-sm">Profesor</p>
                      <p className="font-bold text-gray-900">
                        {booking.schedule?.teacher?.name}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Fecha</p>
                      <p className="font-bold text-gray-900">
                        {new Date(booking.bookingTime).toLocaleDateString(
                          "es-ES",
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Hora</p>
                      <p className="font-bold text-gray-900">
                        {new Date(booking.bookingTime).toLocaleTimeString(
                          "es-ES",
                          {
                            hour: "2-digit",
                            minute: "2-digit",
                          },
                        )}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Estado</p>
                      <span className="inline-block px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-semibold">
                        Completada
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
