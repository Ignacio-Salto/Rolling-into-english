import API from "./api";

export const enrollmentsAPI = {
  // Student enrollments
  getMyEnrollments: () => API.get("/enrollments/my-courses"),

  // Get pending enrollments for course (teacher)
  getPendingEnrollments: (courseId) =>
    API.get(`/enrollments/pending/${courseId}`),

  // Create enrollment (student)
  enrollCourse: (courseId) => API.post("/enrollments", { courseId }),

  // Approve enrollment (teacher)
  approveEnrollment: (enrollmentId) =>
    API.put(`/enrollments/${enrollmentId}/approve`),

  // Cancel enrollment (student)
  cancelEnrollment: (enrollmentId) =>
    API.delete(`/enrollments/${enrollmentId}`),

  // Get enrollment details
  getEnrollmentById: (id) => API.get(`/enrollments/${id}`),
};
