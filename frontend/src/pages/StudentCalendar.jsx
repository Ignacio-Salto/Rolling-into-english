import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import API from "../api/api";
import { getUserFromToken } from "../api/auth";

import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

export default function StudentCalendar() {
  const [events, setEvents] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const slotsRes = await API.get("/meetings/slots");
      const bookingsRes = await API.get("/meetings/bookings");

      const user = getUserFromToken();
      const myUserId = user?.userId; // 👈 LO DEJAMOS COMO ESTABA (FUNCIONA)

      const bookedSlotIds = bookingsRes.data.map((b) => Number(b.slot?.id));

      // 🟣 RESERVAS
      const bookingEvents = bookingsRes.data.map((booking) => {
        const date = new Date(`${booking.slot.date}T${booking.slot.time}`);

        const isMine = Number(booking.user.id) === Number(myUserId);

        return {
          title: isMine
            ? `Tu clase - ${booking.slot.time}` // 🔥 mejora UX
            : `Reservado`,
          start: date,
          end: new Date(date.getTime() + 60 * 60 * 1000),
          type: "booking",
          isMine,
          booking,
        };
      });

      // 🟢 DISPONIBLES
      const slotEvents = slotsRes.data
        .filter((slot) => !bookedSlotIds.includes(Number(slot.id)))
        .map((slot) => {
          const date = new Date(`${slot.date}T${slot.time}`);

          return {
            title: `Disponible - ${slot.time}`, // 🔥 mejora UX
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

  const handleSelectEvent = (event) => {
    setSelected(event);
  };

  const bookSlot = async (slotId) => {
    try {
      await API.post("/meetings/book", { slotId });
      fetchEvents();
      setSelected(null);
    } catch (error) {
      console.error(error);
      alert("Error al reservar");
    }
  };

  const cancelBooking = async (bookingId) => {
    try {
      await API.delete(`/meetings/booking/${bookingId}`);
      fetchEvents();
      setSelected(null);
    } catch (error) {
      console.error(error);
      alert("Error al cancelar");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-10">Calendario de clases</h1>

      <div className="bg-white p-6 rounded-xl shadow">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 600 }}
          popup
          onSelectEvent={handleSelectEvent}
          eventPropGetter={(event) => {
            if (event.type === "booking" && event.isMine) {
              return { style: { backgroundColor: "#7c3aed" } }; // 🟣 TU CLASE
            }

            if (event.type === "booking") {
              return { style: { backgroundColor: "#6b7280" } }; // ⚫ RESERVADO
            }

            return { style: { backgroundColor: "#16a34a" } }; // 🟢 DISPONIBLE
          }}
        />
      </div>

      {selected && (
        <div className="bg-white p-6 rounded-xl shadow w-96 mt-6">
          <h2 className="text-xl font-bold mb-4">Detalle</h2>

          <p>
            <strong>Fecha:</strong>{" "}
            {moment(selected.start).format("YYYY-MM-DD")}
          </p>

          <p>
            <strong>Hora:</strong> {moment(selected.start).format("HH:mm")}
          </p>

          {/* DISPONIBLE */}
          {selected.type === "slot" && (
            <button
              onClick={() => bookSlot(selected.slot.id)}
              className="mt-4 bg-green-600 text-white px-4 py-2 rounded"
            >
              Reservar clase
            </button>
          )}

          {/* TU CLASE */}
          {selected.type === "booking" && selected.isMine && (
            <button
              onClick={() => cancelBooking(selected.booking.id)}
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
            >
              Cancelar reserva
            </button>
          )}

          {/* OTRO */}
          {selected.type === "booking" && !selected.isMine && (
            <p className="mt-4 text-gray-600">Este horario ya está reservado</p>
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
