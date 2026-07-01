import { useState, useEffect } from "react";
import { CheckCircle, XCircle, AlertCircle } from "lucide-react";
import API from "../api/api";
import LoadingSpinner from "./LoadingSpinner";

export default function ActivityForm({ videoId, onSubmitSuccess }) {
  const [activity, setActivity] = useState(null);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchActivity();
  }, [videoId]);

  const fetchActivity = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/activities/video/${videoId}`);
      setActivity(res.data);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || "Error al cargar la actividad");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerChange = (questionId, selectedOption) => {
    setAnswers({
      ...answers,
      [questionId]: selectedOption,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validar que todas las preguntas tengan respuesta
    if (Object.keys(answers).length !== activity.questions.length) {
      alert("Por favor responde todas las preguntas");
      return;
    }

    try {
      setSubmitting(true);

      const submissionData = {
        activityId: activity.id,
        answers: activity.questions.map((q) => ({
          questionId: q.id,
          selectedOption: answers[q.id],
        })),
      };

      const res = await API.post("/activity-submissions", submissionData);

      setResult(res.data);
      if (onSubmitSuccess) {
        onSubmitSuccess(res.data);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error al enviar la respuesta");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  if (error) {
    return (
      <div className="card border-2 border-yellow-500 bg-yellow-50">
        <div className="flex items-center space-x-3">
          <AlertCircle className="text-yellow-600" size={24} />
          <div>
            <h3 className="font-bold text-yellow-900">No hay actividad</h3>
            <p className="text-yellow-800 text-sm">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!activity) return null;

  // Mostrar resultado después de enviar
  if (result) {
    const passed = result.passed;

    return (
      <div
        className={`card border-2 ${passed ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}`}
      >
        <div className="flex items-start space-x-4">
          {passed ? (
            <CheckCircle className="text-green-600 flex-shrink-0" size={32} />
          ) : (
            <XCircle className="text-red-600 flex-shrink-0" size={32} />
          )}
          <div className="flex-1">
            <h3
              className={`font-bold text-lg ${passed ? "text-green-900" : "text-red-900"}`}
            >
              {passed ? "¡Felicidades!" : "No aprobaste"}
            </h3>
            <p className={`${passed ? "text-green-800" : "text-red-800"}`}>
              {result.feedback}
            </p>
            <div className="mt-3 text-sm font-bold">
              Puntuación:{" "}
              <span className={passed ? "text-green-700" : "text-red-700"}>
                {result.score}%
              </span>
            </div>
            {!passed && (
              <button
                onClick={() => {
                  setResult(null);
                  setAnswers({});
                }}
                className="btn-primary mt-4"
              >
                Intentar de nuevo
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2 className="text-2xl font-bold mb-6">Actividad</h2>

      <div className="space-y-6">
        {activity.questions.map((question, index) => (
          <div key={question.id} className="pb-6 border-b last:border-b-0">
            <h3 className="font-bold text-lg mb-4">
              {index + 1}. {question.question}
            </h3>

            <div className="space-y-3">
              {question.options.map((option, optionIndex) => (
                <label
                  key={optionIndex}
                  className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-blue-50 cursor-pointer transition"
                >
                  <input
                    type="radio"
                    name={`question-${question.id}`}
                    value={optionIndex}
                    checked={answers[question.id] == optionIndex}
                    onChange={(e) =>
                      handleAnswerChange(question.id, parseInt(e.target.value))
                    }
                    className="w-4 h-4 text-blue-600"
                  />
                  <span className="text-gray-800">{option}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Puntaje mínimo */}
      <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-900">
          <span className="font-bold">Puntaje mínimo requerido:</span>{" "}
          {activity.minScore}%
        </p>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full mt-6 disabled:opacity-50"
      >
        {submitting ? "Enviando..." : "Enviar respuestas"}
      </button>
    </form>
  );
}
