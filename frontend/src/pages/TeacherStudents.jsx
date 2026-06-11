import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

export default function TeacherStudents() {
  const { id } = useParams();

  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await API.get(`/courses/${id}/students`);

      const studentsData = res.data;

      const studentsWithProgress = await Promise.all(
        studentsData.map(async (student) => {
          const progressRes = await API.get(
            `/progress/course/${id}/user/${student.id}`,
          );

          return {
            ...student,
            progress: progressRes.data.progress || 0,
          };
        }),
      );

      setStudents(studentsWithProgress);
    } catch (error) {
      console.error(error);
    }
  };

  const ProgressBar = ({ value }) => {
    return (
      <div className="w-40 bg-gray-200 rounded h-4">
        <div
          className="bg-green-500 h-4 rounded"
          style={{ width: `${value}%` }}
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8">Alumnos del curso</h1>

      <div className="bg-white rounded-xl shadow">
        <table className="w-full">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3 text-left">Alumno</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Progreso</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id} className="border-t">
                <td className="p-3">{student.name}</td>

                <td className="p-3">{student.email}</td>

                <td className="p-3 flex items-center gap-3">
                  <ProgressBar value={student.progress} />

                  <span>{student.progress}%</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
