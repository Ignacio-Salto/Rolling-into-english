import { useNavigate } from "react-router-dom";
import { Play, Users } from "lucide-react";

export default function CourseCard({ course, showProgress = false, onEnroll }) {
  const navigate = useNavigate();

  return (
    <div className="card group cursor-pointer overflow-hidden">
      {/* Course Image */}
      <div className="h-40 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
        {course.imageUrl ? (
          <img
            src={course.imageUrl}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
        ) : (
          <div className="text-4xl">📚</div>
        )}
      </div>

      {/* Course Info */}
      <h3 className="text-lg font-bold mb-2 line-clamp-2">{course.title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {course.description}
      </p>

      {/* Teacher */}
      {course.teacher && (
        <div className="text-sm text-gray-500 mb-3 flex items-center space-x-1">
          <span>👨‍🏫</span>
          <span>{course.teacher.name}</span>
        </div>
      )}

      {/* Price */}
      <div className="text-xl font-bold text-blue-600 mb-4">
        ${course.price.toFixed(2)}
      </div>

      {/* Progress Bar */}
      {showProgress && course.progress !== undefined && (
        <div className="mb-4">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Progreso</span>
            <span>{Math.round(course.progress)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full transition-all"
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-2">
        {showProgress ? (
          <button
            onClick={() => navigate(`/course/${course.id}`)}
            className="btn-primary flex-1 flex items-center justify-center space-x-2"
          >
            <Play size={18} />
            <span>Continuar</span>
          </button>
        ) : (
          <>
            <button
              onClick={() => navigate(`/course/${course.id}`)}
              className="btn-secondary flex-1 flex items-center justify-center space-x-2"
            >
              <Play size={18} />
              <span>Ver</span>
            </button>
            {onEnroll && (
              <button onClick={onEnroll} className="btn-primary flex-1">
                Inscribirse
              </button>
            )}
          </>
        )}
      </div>

      {/* Students Count */}
      {course.enrollments && (
        <div className="text-xs text-gray-500 mt-3 flex items-center space-x-1">
          <Users size={14} />
          <span>{course.enrollments.length} estudiantes</span>
        </div>
      )}
    </div>
  );
}
