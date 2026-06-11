import { useEffect, useState } from "react";
import API from "../api/api";
import { getUserFromToken } from "../api/auth";
import moment from "moment";

export default function MyClasses() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    fetchMyClasses();
  }, []);

  const fetchMyClasses = async () => {
    try {
      const res = await API.get("/meetings/bookings");

      const user = getUserFromToken();
      const myUserId = user?.userId;

      // 🔥 FILTRAR SOLO MIS CLASES
      const myClasses = res.data.filter(
        (b) => Number(b.user.id) === Number(myUserId),
      );

      // 🔥 ORDENAR POR FECHA
      myClasses.sort((a, b) => {
        const dateA = new Date(`${a.slot.date}T${a.slot.time}`);
        const dateB = new Date(`${b.slot.date}T${b.slot.time}`);
        return dateA - dateB;
      });

      setClasses(myClasses);
    } catch (error) {
      console.error(error);
    }
  };

  const cancelBooking = async (id) => {
    const confirmCancel = confirm("¿Cancelar esta clase?");

    if (!confirmCancel) return;

    try {
      await API.delete(`/meetings/booking/${id}`);
      fetchMyClasses();
    } catch (error) {
      console.error(error);
      alert("Error al cancelar");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-10">Mis clases</h1>

      {classes.length === 0 ? (
        <p className="text-gray-600">No tenés clases reservadas</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {classes.map((c) => (
            <div key={c.id} className="bg-white p-6 rounded-xl shadow">
              <h2 className="text-xl font-bold mb-4">Clase</h2>

              <p>
                <strong>Fecha:</strong>{" "}
                {moment(c.slot.date).format("YYYY-MM-DD")}
              </p>

              <p>
                <strong>Hora:</strong> {c.slot.time}
              </p>

              <button
                onClick={() => cancelBooking(c.id)}
                className="mt-4 bg-red-600 text-white px-4 py-2 rounded"
              >
                Cancelar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
