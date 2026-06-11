export default function ActivityBuilder({ activity, setActivity }) {
  const updateField = (field, value) => {
    setActivity({ ...activity, [field]: value });
  };

  const addQuestion = () => {
    setActivity({
      ...activity,
      questions: [
        ...activity.questions,
        {
          question: "",
          options: ["", "", "", ""],
          correctIndex: 0,
        },
      ],
    });
  };

  const updateQuestion = (index, value) => {
    const newQs = [...activity.questions];
    newQs[index].question = value;
    setActivity({ ...activity, questions: newQs });
  };

  const updateOption = (qIndex, optIndex, value) => {
    const newQs = [...activity.questions];
    newQs[qIndex].options[optIndex] = value;
    setActivity({ ...activity, questions: newQs });
  };

  const setCorrect = (qIndex, optIndex) => {
    const newQs = [...activity.questions];
    newQs[qIndex].correctIndex = optIndex;
    setActivity({ ...activity, questions: newQs });
  };

  return (
    <div className="border p-4 rounded mt-4">
      <h4 className="font-bold mb-3">Actividad</h4>

      <select
        className="border p-2 mb-3"
        value={activity.type}
        onChange={(e) => updateField("type", e.target.value)}
      >
        <option value="multiple">Multiple choice</option>
        <option value="boolean">Verdadero/Falso</option>
        <option value="complete">Completar</option>
      </select>

      <input
        className="border p-2 mb-4"
        placeholder="Nota mínima (%)"
        value={activity.minScore}
        onChange={(e) => updateField("minScore", e.target.value)}
      />

      <button
        onClick={addQuestion}
        className="bg-blue-600 text-white px-3 py-1 rounded mb-3"
      >
        + Pregunta
      </button>

      {activity.questions.map((q, qIndex) => (
        <div key={qIndex} className="mb-4">
          <input
            className="border p-2 w-full mb-2"
            placeholder="Pregunta"
            value={q.question}
            onChange={(e) => updateQuestion(qIndex, e.target.value)}
          />

          {q.options.map((opt, optIndex) => (
            <div key={optIndex} className="flex gap-2 mb-1">
              <input
                type="radio"
                checked={q.correctIndex === optIndex}
                onChange={() => setCorrect(qIndex, optIndex)}
              />

              <input
                className="border p-2 flex-1"
                placeholder={`Opción ${optIndex + 1}`}
                value={opt}
                onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
