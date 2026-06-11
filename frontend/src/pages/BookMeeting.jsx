import { useEffect, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import API from "../api/api";
import { getUserFromToken } from "../api/auth";

import "react-big-calendar/lib/css/react-big-calendar.css";

const localizer = momentLocalizer(moment);

export default function BookMeeting() {
  const [events, setEvents] = useState([]);
  const user = getUserFromToken();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const slotsRes = await API.get("/meetings/slots");
      const bookingsRes = await API.get("/meetings/bookings");

      const slotEvents = slotsRes.data.map((slot) => {
        const date = new Date(`${slot.date}T${slot.time}`);

        return {
          title: "Disponible",
          start: date,
          end: new Date(date.getTime() + 60 * 60 * 1000),
          type: "available",
          slot,
        };
      });

      const bookingEvents = bookingsRes.data.map((booking) => {
        const date = new Date(`${booking.slot.date}T${booking.slot.time}`);

        const isMine = booking.user.id === user.userId;

        return {
          title: isMine ? "Mi clase" : "Reservado",
          start: date,
          end: new Date(date.getTime() + 60 * 60 * 1000),
          type: isMine ? "my-booking" : "reserved",
          slot: booking.slot,
          booking,
        };
      });

      setEvents([...slotEvents, ...bookingEvents]);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSelect = async (event) => {
    try {
      if (event.type === "available") {
        if (!confirm("¿Reservar esta clase?")) return;

        await API.post("/meetings/book", {
          slotId: event.slot.id,
        });

        fetchEvents();
      }

      if (event.type === "my-booking") {
        if (!confirm("¿Cancelar tu clase?")) return;

        await API.delete(`/meetings/booking/${event.booking.id}`);

        fetchEvents();
      }
    } catch (error) {
      console.error(error);
      alert("Error al realizar la acción");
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
          onSelectEvent={handleSelect}
          eventPropGetter={(event) => {
            if (event.type === "available") {
              return { style: { backgroundColor: "#16a34a" } };
            }

            if (event.type === "reserved") {
              return { style: { backgroundColor: "#9ca3af" } };
            }

            if (event.type === "my-booking") {
              return { style: { backgroundColor: "#2563eb" } };
            }
          }}
        />
      </div>
    </div>
  );
}
