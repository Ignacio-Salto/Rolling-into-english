import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import CoursePlayer from "./pages/CoursePlayer";
import TeacherPanel from "./pages/TeacherPanel";

import ExploreCourses from "./pages/ExploreCourses";
import PendingEnrollments from "./pages/PendingEnrollments";
import BookMeeting from "./pages/BookMeeting";

import ProtectedRoute from "./routes/ProtectedRoute";
import Navbar from "./components/Navbar";

import TeacherCourse from "./pages/TeacherCourse";
import TeacherVideo from "./pages/TeacherVideo";
import TeacherDashboard from "./pages/TeacherDashboard";
import TeacherStudents from "./pages/TeacherStudents";
import TeacherCalendar from "./pages/TeacherCalendar";

import StudentCalendar from "./pages/StudentCalendar";
import MyClasses from "./pages/MyClasses";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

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
          path="/book-meeting"
          element={
            <ProtectedRoute>
              <BookMeeting />
            </ProtectedRoute>
          }
        />

        <Route
          path="/teacher"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherPanel />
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
          path="/teacher/dashboard"
          element={
            <ProtectedRoute role="DOCENTE">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/meeting"
          element={
            <ProtectedRoute>
              <BookMeeting />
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

        <Route
          path="/calendar"
          element={
            <ProtectedRoute>
              <StudentCalendar />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-classes"
          element={
            <ProtectedRoute>
              <MyClasses />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
