import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./routes/ProtectedRoute";
import Navbar from "./components/Navbar";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import ExploreCourses from "./pages/ExploreCourses";
import MyCourses from "./pages/MyCourses";
import CourseDetail from "./pages/CourseDetail";
import StudentCalendar from "./pages/StudentCalendar";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherCourses from "./pages/TeacherCourses";
import CreateCourse from "./pages/CreateCourse";
import ManageEnrollments from "./pages/ManageEnrollments";
import TeacherCalendar from "./pages/TeacherCalendar";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rutas del Alumno */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="ALUMNO">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/explore"
          element={
            <ProtectedRoute role="ALUMNO">
              <ExploreCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute role="ALUMNO">
              <MyCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/course/:id"
          element={
            <ProtectedRoute role="ALUMNO">
              <CourseDetail />
            </ProtectedRoute>
          }
        />
        <Route
          path="/calendar"
          element={
            <ProtectedRoute role="ALUMNO">
              <StudentCalendar />
            </ProtectedRoute>
          }
        />

        {/* Rutas del Docente */}
        <Route
          path="/teacher/dashboard"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/courses"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherCourses />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/create-course"
          element={
            <ProtectedRoute role="DOCENTE">
              <CreateCourse />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher/enrollments"
          element={
            <ProtectedRoute role="DOCENTE">
              <ManageEnrollments />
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

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
