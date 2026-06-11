import { useParams } from "react-router-dom";
import { useState } from "react";
import API from "../api/api";

export default function TeacherVideo() {
  const { id } = useParams();

  const [questions, setQuestions] = useState([]);
  const [type, setType] = useState("multiple");
  const [minScore, setMinScore] = useState(60);

  // -------------------------
  // AGREGAR PREGUNTA
  // -------------------------
  const addQuestion = () => {
    if (type === "multiple") {
      setQuestions([
        ...questions,
        {
          type: "multiple",
          question: "",
          options: ["", "", "", ""],
          correctIndex: 0,
        },
      ]);
    }

    if (type === "boolean") {
      setQuestions([
        ...questions,
        {
          type: "boolean",
          question: "",
          correctAnswer: true,
        },
      ]);
    }

    if (type === "fill") {
      setQuestions([
        ...questions,
        {
          type: "fill",
          question: "I ___ English",
          correctAnswer: "",
        },
      ]);
    }
  };

  // -------------------------
  // UPDATE GENERALES
  // -------------------------
  const updateQuestion = (index, value) => {
    const updated = [...questions];
    updated[index].question = value;
    setQuestions(updated);
  };

  // -------------------------
  // MULTIPLE CHOICE
  // -------------------------
  const updateOption = (qIndex, optIndex, value) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const setCorrectIndex = (qIndex, optIndex) => {
    const updated = [...questions];
    updated[qIndex].correctIndex = optIndex;
    setQuestions(updated);
  };

  // -------------------------
  // BOOLEAN
  // -------------------------
  const setBooleanAnswer = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = value;
    setQuestions(updated);
  };

  // -------------------------
  // FILL
  // -------------------------
  const setFillAnswer = (qIndex, value) => {
    const updated = [...questions];
    updated[qIndex].correctAnswer = value;
    setQuestions(updated);
  };

  // -------------------------
  // ELIMINAR
  // -------------------------
  const removeQuestion = (index) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  // -------------------------
  // GUARDAR ACTIVIDAD
  // -------------------------
  const saveActivity = async () => {
    try {
      const formattedQuestions = questions.map((q) => {
        if (q.type === "multiple") {
          return {
            question: q.question,
            options: q.options,
            correctAnswer: q.options[q.correctIndex],
            type: "multiple",
          };
        }

        if (q.type === "boolean") {
          return {
            question: q.question,
            options: ["Verdadero", "Falso"],
            correctAnswer: q.correctAnswer ? "Verdadero" : "Falso",
            type: "boolean",
          };
        }

        if (q.type === "fill") {
          return {
            question: q.question,
            options: [],
            correctAnswer: q.correctAnswer,
            type: "fill",
          };
        }
      });

      await API.post("/activities", {
        videoId: Number(id),
        questions: formattedQuestions,
        minScore,
      });

      alert("Actividad creada correctamente");

      setQuestions([]);
    } catch (error) {
      console.error(error);
      alert("Error al guardar actividad");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">Crear actividad del video</h1>

      {/* CONFIG GENERAL */}
      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <h2 className="font-bold mb-4">Configuración</h2>

        <div className="flex gap-4 items-center">
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="border p-2 rounded"
          >
            <option value="multiple">Multiple Choice</option>
            <option value="boolean">Verdadero / Falso</option>
            <option value="fill">Completar</option>
          </select>

          <input
            type="number"
            value={minScore}
            onChange={(e) => setMinScore(e.target.value)}
            className="border p-2 rounded w-32"
            placeholder="Nota mínima"
          />
        </div>
      </div>

      {/* BOTON AGREGAR */}
      <button
        onClick={addQuestion}
        className="bg-blue-600 text-white px-4 py-2 rounded mb-8"
      >
        + Agregar pregunta
      </button>

      {/* LISTA */}
      {questions.map((q, qIndex) => (
        <div key={qIndex} className="bg-white p-6 rounded-xl shadow mb-6">
          <div className="flex justify-between mb-4">
            <h2 className="font-bold">Pregunta {qIndex + 1}</h2>

            <button
              onClick={() => removeQuestion(qIndex)}
              className="text-red-600"
            >
              Eliminar
            </button>
          </div>

          <input
            className="border p-2 w-full mb-4"
            value={q.question}
            onChange={(e) => updateQuestion(qIndex, e.target.value)}
          />

          {/* MULTIPLE */}
          {q.type === "multiple" &&
            q.options.map((opt, i) => (
              <div key={i} className="flex gap-3 mb-2">
                <input
                  type="radio"
                  checked={q.correctIndex === i}
                  onChange={() => setCorrectIndex(qIndex, i)}
                />
                <input
                  className="border p-2 flex-1"
                  value={opt}
                  onChange={(e) => updateOption(qIndex, i, e.target.value)}
                />
              </div>
            ))}

          {/* BOOLEAN */}
          {q.type === "boolean" && (
            <div className="flex gap-4">
              <button
                onClick={() => setBooleanAnswer(qIndex, true)}
                className={`px-4 py-2 rounded ${
                  q.correctAnswer ? "bg-green-600 text-white" : "bg-gray-200"
                }`}
              >
                Verdadero
              </button>

              <button
                onClick={() => setBooleanAnswer(qIndex, false)}
                className={`px-4 py-2 rounded ${
                  !q.correctAnswer ? "bg-green-600 text-white" : "bg-gray-200"
                }`}
              >
                Falso
              </button>
            </div>
          )}

          {/* FILL */}
          {q.type === "fill" && (
            <input
              className="border p-2 w-full"
              placeholder="Respuesta correcta"
              value={q.correctAnswer}
              onChange={(e) => setFillAnswer(qIndex, e.target.value)}
            />
          )}
        </div>
      ))}

      {/* GUARDAR */}
      {questions.length > 0 && (
        <button
          onClick={saveActivity}
          className="bg-green-600 text-white px-6 py-3 rounded"
        >
          Guardar actividad
        </button>
      )}
    </div>
  );
}
