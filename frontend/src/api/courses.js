import API from "./api";

export const coursesAPI = {
  // Get all active courses
  getAllCourses: () => API.get("/courses"),

  // Get course by ID
  getCourseById: (id) => API.get(`/courses/${id}`),

  // Get teacher's courses
  getTeacherCourses: (teacherId) => API.get(`/courses/teacher/${teacherId}`),

  // Get courses with student count
  getCoursesWithStats: () => API.get("/courses/stats/all"),

  // Create course (teacher)
  createCourse: (data) => API.post("/courses", data),

  // Update course (teacher)
  updateCourse: (id, data) => API.put(`/courses/${id}`, data),

  // Delete course (teacher)
  deleteCourse: (id) => API.delete(`/courses/${id}`),

  // Get videos by course
  getVideosByCourse: (courseId) => API.get(`/videos/course/${courseId}`),

  // Get video by ID
  getVideoById: (videoId) => API.get(`/videos/${videoId}`),

  // Create video (teacher)
  createVideo: (courseId, data) => API.post(`/videos/${courseId}`, data),

  // Update video (teacher)
  updateVideo: (videoId, data) => API.put(`/videos/${videoId}`, data),

  // Delete video (teacher)
  deleteVideo: (videoId) => API.delete(`/videos/${videoId}`),
};
