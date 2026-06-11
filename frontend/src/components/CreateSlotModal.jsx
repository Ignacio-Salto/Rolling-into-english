import { useState } from "react";
import API from "../api/api";

export default function CreateSlotModal({ date, close, refresh }) {
  const [time, setTime] = useState("18:00");

  const createSlot = async () => {
    try {
      await API.post("/meetings/slot", {
        date,
        time,
        zoomLink: "",
      });

      refresh();
      close();
    } catch (error) {
      alert(error.response?.data?.message || "No se pudo crear el horario");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded-xl shadow w-80">
        <h2 className="text-xl font-bold mb-4">Crear horario</h2>

        <p className="mb-2">
          <strong>Fecha:</strong> {date}
        </p>

        <input
          type="time"
          className="border p-2 w-full mb-4"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={close}
            className="bg-gray-400 text-white px-4 py-2 rounded"
          >
            Cancelar
          </button>

          <button
            onClick={createSlot}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Crear
          </button>
        </div>
      </div>
    </div>
  );
}
