import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./routes/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import ExploreCourses from "./pages/ExploreCourses";
import CoursePlayer from "./pages/CoursePlayer";
import StudentCalendar from "./pages/StudentCalendar";
import BookMeeting from "./pages/BookMeeting";

// Teacher Pages
import TeacherPanel from "./pages/TeacherPanel";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherCourse from "./pages/TeacherCourse";
import TeacherVideo from "./pages/TeacherVideo";
import PendingEnrollments from "./pages/PendingEnrollments";
import TeacherStudents from "./pages/TeacherStudents";
import TeacherCalendar from "./pages/TeacherCalendar";
import TeacherNewCourse from "./pages/TeacherNewCourse";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route
          path="/courses"
          element={
            <ProtectedRoute>
              <Courses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/explore"
          element={
            <ProtectedRoute>
              <ExploreCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course/:id"
          element={
            <ProtectedRoute>
              <CoursePlayer />
            </ProtectedRoute>
          }
        />
        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <StudentCalendar />
            </ProtectedRoute>
          }
        />
        <Route
          path="/book-meeting"
          element={
            <ProtectedRoute>
              <BookMeeting />
            </ProtectedRoute>
          }
        />

        {/* Teacher Routes */}
        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherPanel />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/new-course"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherNewCourse />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/course/:id"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherCourse />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/video/:id"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherVideo />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/enrollments"
          element={
            <ProtectedRoute role="DOCENTE">
              <PendingEnrollments />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/course/:id/students"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherStudents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/calendar"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherCalendar />
            </ProtectedRoute>
          }
        />

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
