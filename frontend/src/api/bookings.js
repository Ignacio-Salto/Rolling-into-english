import API from "./api";

export const bookingsAPI = {
  // Get student's bookings
  getMyBookings: () => API.get("/bookings/my-bookings"),

  // Get teacher's bookings
  getTeacherBookings: () => API.get("/bookings/teacher/my-bookings"),

  // Create booking (student)
  createBooking: (scheduleId, bookingTime) =>
    API.post("/bookings", { scheduleId, bookingTime }),

  // Cancel booking (student)
  cancelBooking: (bookingId) => API.delete(`/bookings/${bookingId}`),

  // Get booking details
  getBookingById: (id) => API.get(`/bookings/${id}`),

  // Teacher schedules
  getTeacherSchedules: () => API.get("/schedules/teacher/my-schedules"),

  // Available schedules
  getAvailableSchedules: (teacherId) =>
    API.get(`/schedules/teacher/${teacherId}/available`),

  // Create schedule (teacher)
  createSchedule: (data) => API.post("/schedules", data),

  // Delete schedule (teacher)
  deleteSchedule: (id) => API.delete(`/schedules/${id}`),
};
