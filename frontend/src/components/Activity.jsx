import { useEffect, useState } from "react";
import API from "../api/api";
import { getUserFromToken } from "../api/auth";

export default function Activity({ videoId, onPassed }) {
  const user = getUserFromToken();

  const [activity, setActivity] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    fetchActivity();
  }, [videoId]);

  const fetchActivity = async () => {
    try {
      const res = await API.get(`/activities/video/${videoId}`);
      setActivity(res.data);
      setAnswers({});
      setResult(null);
      setFeedback(null);
    } catch {
      setActivity(null);
    }
  };

  const handleAnswer = (qId, value) => {
    setAnswers({ ...answers, [qId]: value });
  };

  const submit = async () => {
    try {
      const res = await API.post("/activities/submit", {
        videoId,
        userId: user.userId,
        answers: Object.entries(answers).map(([qId, answer]) => ({
          questionId: Number(qId),
          answer,
        })),
      });

      setResult(res.data);

      // 🔥 feedback visual
      setFeedback(res.data.details || []);

      if (res.data.passed) {
        onPassed();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const retry = () => {
    setAnswers({});
    setResult(null);
    setFeedback(null);
  };

  if (!activity) return null;

  return (
    <div className="mt-6">
      <h3 className="text-xl font-bold mb-4">Actividad</h3>

      {activity.questions.map((q) => {
        const fb = feedback?.find((f) => f.questionId === q.id);

        return (
          <div key={q.id} className="mb-6">
            <p className="font-semibold">{q.question}</p>

            {/* MULTIPLE */}
            {activity.type === "multiple" &&
              q.options.map((opt, i) => {
                const isSelected = answers[q.id] === opt;
                const isCorrect = fb?.correctAnswer === opt;
                const isWrong = isSelected && fb && !isCorrect;

                return (
                  <button
                    key={i}
                    disabled={!!result}
                    onClick={() => handleAnswer(q.id, opt)}
                    className={`block border p-2 mt-1 rounded w-full text-left
                      ${isSelected ? "bg-blue-100" : ""}
                      ${isCorrect ? "bg-green-200" : ""}
                      ${isWrong ? "bg-red-200" : ""}
                    `}
                  >
                    {opt}
                  </button>
                );
              })}

            {/* BOOLEAN */}
            {activity.type === "boolean" &&
              ["true", "false"].map((val) => {
                const isSelected = answers[q.id] === val;
                const isCorrect = fb?.correctAnswer === val;

                return (
                  <button
                    key={val}
                    disabled={!!result}
                    onClick={() => handleAnswer(q.id, val)}
                    className={`mr-2 mt-2 px-3 py-1 border rounded
                      ${isSelected ? "bg-blue-100" : ""}
                      ${isCorrect ? "bg-green-200" : ""}
                    `}
                  >
                    {val === "true" ? "Verdadero" : "Falso"}
                  </button>
                );
              })}

            {/* COMPLETE */}
            {activity.type === "complete" && (
              <input
                disabled={!!result}
                className="border p-2 mt-2"
                value={answers[q.id] || ""}
                onChange={(e) => handleAnswer(q.id, e.target.value)}
              />
            )}

            {/* FEEDBACK */}
            {fb && (
              <p className="text-sm mt-1">
                {fb.correct
                  ? "✅ Correcto"
                  : `❌ Incorrecto. Respuesta: ${fb.correctAnswer}`}
              </p>
            )}
          </div>
        );
      })}

      {!result && (
        <button
          onClick={submit}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Enviar
        </button>
      )}

      {result && (
        <div className="mt-4">
          <p className="font-bold">Score: {result.score}%</p>

          {result.passed ? (
            <p className="text-green-600">✅ Aprobado</p>
          ) : (
            <>
              <p className="text-red-600">❌ No alcanzaste la nota mínima</p>

              <button
                onClick={retry}
                className="mt-2 bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Reintentar
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
