import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import API from "../api/api";

import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

export default function TeacherCalendar() {
  const [events, setEvents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const slotsRes = await API.get("/meetings/slots");
      const bookingsRes = await API.get("/meetings/bookings");

      // 🔵 RESERVAS
      const bookingEvents = bookingsRes.data.map((booking) => {
        const date = new Date(`${booking.slot.date}T${booking.slot.time}`);

        return {
          title: `Clase con ${booking.user.name}`,
          start: date,
          end: new Date(date.getTime() + 60 * 60 * 1000),
          type: "booking",
          booking,
        };
      });

      // 🔥 IDs reservados
      const bookedSlotIds = bookingsRes.data.map((b) => Number(b.slot.id));

      // 🟢 DISPONIBLES REALES
      const slotEvents = slotsRes.data
        .filter((slot) => !bookedSlotIds.includes(Number(slot.id)))
        .map((slot) => {
          const date = new Date(`${slot.date}T${slot.time}`);

          return {
            title: "Disponible",
            start: date,
            end: new Date(date.getTime() + 60 * 60 * 1000),
            type: "slot",
            slot,
          };
        });

      setEvents([...slotEvents, ...bookingEvents]);
    } catch (error) {
      console.error(error);
    }
  };

  // 🟢 CREAR SLOT CON HORA
  const handleSelectSlot = async ({ start }) => {
    const hour = prompt("Ingresar hora (HH:mm)", "18:00");
    if (!hour) return;

    const date = moment(start).format("YYYY-MM-DD");

    try {
      await API.post("/meetings/slot", {
        date,
        time: hour,
      });

      fetchEvents();
    } catch (error) {
      alert(error.response?.data?.message || "Error al crear horario");
    }
  };

  // 🔍 CLICK EN EVENTO
  const handleSelectEvent = (event) => {
    setSelected(event);
  };

  // ❌ ELIMINAR SLOT
  const deleteSlot = async (id) => {
    try {
      await API.delete(`/meetings/slot/${id}`);
      fetchEvents();
      setSelected(null);
    } catch (error) {
      alert("No se puede eliminar");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-10">Calendario docente</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <Calendar
          localizer={localizer}
          events={events}
          selectable
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
          popup
          onSelectEvent={handleSelectEvent}
          onSelectSlot={handleSelectSlot}
          eventPropGetter={(event) => {
            // 🔵 RESERVADO
            if (event.type === "booking") {
              return { style: { backgroundColor: "#2563eb" } };
            }

            // 🟢 DISPONIBLE
            return { style: { backgroundColor: "#16a34a" } };
          }}
        />
      </div>

      {/* PANEL DETALLE */}
      {selected && (
        <div className="bg-white p-6 rounded-xl shadow w-96 mt-6">
          <h2 className="text-xl font-bold mb-4">Detalle</h2>

          {/* RESERVA */}
          {selected.type === "booking" && (
            <>
              <p>
                <strong>Alumno:</strong> {selected.booking.user.name}
              </p>

              <p>
                <strong>Email:</strong> {selected.booking.user.email}
              </p>

              <p>
                <strong>Fecha:</strong> {selected.booking.slot.date}
              </p>

              <p>
                <strong>Hora:</strong> {selected.booking.slot.time}
              </p>
            </>
          )}

          {/* DISPONIBLE */}
          {selected.type === "slot" && (
            <>
              <p>
                <strong>Disponible</strong>
              </p>

              <p>
                <strong>Fecha:</strong> {selected.slot.date}
              </p>

              <p>
                <strong>Hora:</strong> {selected.slot.time}
              </p>

              <button
                onClick={() => deleteSlot(selected.slot.id)}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
              >
                Eliminar horario
              </button>
            </>
          )}

          <button
            onClick={() => setSelected(null)}
            className="mt-4 bg-gray-500 text-white px-4 py-2 rounded"
          >
            Cerrar
          </button>
        </div>
      )}
    </div>
  );
}
