import { useEffect, useState } from "react";
import axios from "axios";

const StudentCourse = ({ courseId, userId }) => {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [activity, setActivity] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  //  Obtener videos del curso
  const fetchVideos = async () => {
    const res = await axios.get(
      `http://localhost:3000/videos/course/${courseId}/${userId}`,
    );
    setVideos(res.data);
  };

  //  Obtener actividad del video
  const fetchActivity = async (videoId) => {
    try {
      const res = await axios.get(
        `http://localhost:3000/activities/video/${videoId}`,
      );
      setActivity(res.data);
    } catch (err) {
      setActivity(null);
    }
  };

  //  Seleccionar video
  const handleSelectVideo = async (video) => {
    if (video.locked) return;

    setSelectedVideo(video);
    setAnswers({});
    setResult(null);

    await fetchActivity(video.id);
  };

  //  Manejar respuestas
  const handleAnswer = (questionId, value) => {
    setAnswers({
      ...answers,
      [questionId]: value,
    });
  };

  //  Enviar actividad
  const handleSubmit = async () => {
    const formattedAnswers = Object.keys(answers).map((qId) => ({
      questionId: Number(qId),
      answer: answers[qId],
    }));

    const res = await axios.post("http://localhost:3000/activities/submit", {
      activityId: activity.id,
      userId,
      answers: formattedAnswers,
    });

    setResult(res.data);

    //  recargar videos para desbloquear siguiente
    fetchVideos();
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {/* LISTA DE VIDEOS */}
      <div style={{ width: "30%" }}>
        <h3>Videos del curso</h3>

        {videos.map((video) => (
          <div
            key={video.id}
            onClick={() => handleSelectVideo(video)}
            style={{
              padding: "10px",
              marginBottom: "10px",
              cursor: video.locked ? "not-allowed" : "pointer",
              background: video.locked ? "#ccc" : "#e3f2fd",
            }}
          >
            {video.title}
            {video.locked && " 🔒"}
          </div>
        ))}
      </div>

      {/*  VIDEO + ACTIVIDAD */}
      <div style={{ width: "70%" }}>
        {selectedVideo ? (
          <>
            <h2>{selectedVideo.title}</h2>

            <iframe
              width="100%"
              height="400"
              src={selectedVideo.url}
              title="Video"
              allowFullScreen
            />

            {/* ACTIVIDAD */}
            {activity && (
              <div>
                <h3>Actividad</h3>
                <p>Nota mínima: {activity.minScore}%</p>

                {activity.questions.map((q) => (
                  <div key={q.id}>
                    <p>{q.question}</p>

                    {q.options.map((opt, index) => (
                      <label key={index}>
                        <input
                          type="radio"
                          name={`q-${q.id}`}
                          value={opt}
                          onChange={() => handleAnswer(q.id, opt)}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                ))}

                <button onClick={handleSubmit}>Enviar actividad</button>
              </div>
            )}

            {/* RESULTADO */}
            {result && (
              <div>
                <h3>Resultado</h3>
                <p>Nota: {result.score}%</p>
                <p>{result.passed ? "✅ Aprobado" : "❌ Desaprobado"}</p>

                <ul>
                  {result.results.map((r, i) => (
                    <li key={i}>
                      Pregunta {r.questionId}: {r.correct ? "✔️" : "❌"}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        ) : (
          <p>Selecciona un video</p>
        )}
      </div>
    </div>
  );
};

export default StudentCourse;
