import API from "./api";

export const coursesAPI = {
  // Obtener todos los cursos
  getAllCourses: () => API.get("/courses"),

  // Obtener cursos del docente actual
  getTeacherCourses: () => API.get("/courses/teacher/my-courses"),

  // Obtener cursos con estadísticas
  getCoursesWithStats: () => API.get("/courses/stats/all"),

  // Obtener un curso por ID
  getCourseById: (id) => API.get(`/courses/${id}`),

  // Crear nuevo curso
  createCourse: (data) => API.post("/courses", data),

  // Actualizar curso
  updateCourse: (id, data) => API.put(`/courses/${id}`, data),

  // Eliminar curso
  deleteCourse: (id) => API.delete(`/courses/${id}`),

  // Obtener videos de un curso
  getVideosByCourse: (courseId) => API.get(`/videos/course/${courseId}`),

  // Crear video
  createVideo: (courseId, data) => API.post(`/videos/${courseId}`, data),

  // Eliminar video
  deleteVideo: (videoId) => API.delete(`/videos/${videoId}`),
};
