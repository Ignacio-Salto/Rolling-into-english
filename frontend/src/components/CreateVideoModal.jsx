import { useState } from "react";
import API from "../api/api";

export default function CreateVideoModal({ courseId, close, refresh }) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const createVideo = async () => {
    try {
      await API.post(`/videos/${courseId}`, {
        title,
        url,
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
        <h2 className="text-xl font-bold mb-4">Crear video</h2>

        <input
          className="border p-2 mb-3 w-full"
          placeholder="Título del video"
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="border p-2 mb-3 w-full"
          placeholder="URL del video"
          onChange={(e) => setUrl(e.target.value)}
        />

        <div className="flex gap-3">
          <button
            onClick={createVideo}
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
