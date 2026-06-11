import { useState } from "react";
import API from "../api/api";
import VideoTab from "./VideoTab";

export default function CreateCourseWizard({ close, refresh }) {
  const [course, setCourse] = useState({
    title: "",
    description: "",
    price: "",
    minVideosForMeeting: "",
  });

  const [videos, setVideos] = useState([]);

  const addVideo = () => {
    setVideos([
      ...videos,
      {
        title: "",
        url: "",
        activity: {
          type: "multiple",
          minScore: 60,
          questions: [],
        },
      },
    ]);
  };

  const updateVideo = (index, updatedVideo) => {
    const newVideos = [...videos];
    newVideos[index] = updatedVideo;
    setVideos(newVideos);
  };

  const createCourse = async () => {
    try {
      const res = await API.post("/courses", {
        ...course,
        price: Number(course.price),
        minVideosForMeeting: Number(course.minVideosForMeeting),
      });

      const courseId = res.data.id;

      for (const video of videos) {
        const videoRes = await API.post(`/videos/${courseId}`, {
          title: video.title,
          url: video.url,
        });

        const videoId = videoRes.data.id;

        const formattedQuestions = video.activity.questions.map((q) => ({
          question: q.question,
          options: q.options,
          correctAnswer: q.options[q.correctIndex],
        }));

        await API.post("/activities", {
          videoId,
          minScore: video.activity.minScore,
          type: video.activity.type,
          questions: formattedQuestions,
        });
      }

      alert("Curso creado correctamente 🚀");
      refresh();
      close();
    } catch (err) {
      console.error(err);
      alert("Error creando curso");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl w-[900px] max-h-[90vh] overflow-y-auto">
        <h2 className="text-2xl font-bold mb-6">Crear curso completo</h2>

        {/* CURSO */}
        <input
          className="border p-2 w-full mb-3"
          placeholder="Título"
          onChange={(e) => setCourse({ ...course, title: e.target.value })}
        />

        <textarea
          className="border p-2 w-full mb-3"
          placeholder="Descripción"
          onChange={(e) =>
            setCourse({
              ...course,
              description: e.target.value,
            })
          }
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Precio"
          onChange={(e) => setCourse({ ...course, price: e.target.value })}
        />

        <input
          className="border p-2 w-full mb-6"
          placeholder="Videos antes del meeting"
          onChange={(e) =>
            setCourse({
              ...course,
              minVideosForMeeting: e.target.value,
            })
          }
        />

        {/* VIDEOS */}
        <button
          onClick={addVideo}
          className="bg-blue-600 text-white px-4 py-2 rounded mb-6"
        >
          + Agregar video
        </button>

        {videos.map((video, index) => (
          <VideoTab
            key={index}
            video={video}
            updateVideo={(updated) => updateVideo(index, updated)}
          />
        ))}

        <button
          onClick={createCourse}
          className="bg-green-600 text-white px-6 py-3 rounded mt-4"
        >
          Crear curso completo
        </button>
      </div>
    </div>
  );
}
