import { useState } from "react";
import API from "../api/api";

export default function CreateCourseModal({ close, refresh }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [minVideosForMeeting, setMinVideosForMeeting] = useState("");

  const createCourse = async () => {
    try {
      await API.post("/courses", {
        title,
        description,
        price: Number(price),
        minVideosForMeeting: Number(minVideosForMeeting),
      });

      refresh();
      close();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-4">Crear curso</h2>

        <input
          className="border p-2 mb-3 w-full"
          placeholder="Título"
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="border p-2 mb-3 w-full"
          placeholder="Descripción"
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          className="border p-2 mb-3 w-full"
          placeholder="Precio"
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          className="border p-2 mb-3 w-full"
          placeholder="Videos antes de meeting"
          onChange={(e) => setMinVideosForMeeting(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={createCourse}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Crear
          </button>

          <button onClick={close} className="bg-gray-300 px-4 py-2 rounded">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
