import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

import MentorDashboard from "./pages/MentorDashboard";
import StudentDashboard from "./pages/StudentDashboard";

import Mentors from "./pages/Mentors";
import BookSession from "./pages/BookSession";
import SessionRoom from "./pages/SessionRoom";
import NotFound from "./pages/NotFound";


function App() {

  return (

      <div className="min-h-screen flex flex-col">

        <Navbar />

        <main className="flex-1">

          <Routes>

            <Route
                path="/"
                element={<Home />}
            />

            <Route
                path="/login"
                element={<Login />}
            />

            <Route
                path="/register"
                element={<Register />}
            />

            <Route element={<ProtectedRoute />}>

              <Route
                  path="/mentors"
                  element={<Mentors />}
              />

              <Route
                  path="/session/:id"
                  element={<SessionRoom />}
              />

            </Route>

            <Route element={<ProtectedRoute role="STUDENT" />}>

              <Route
                  path="/student/dashboard"
                  element={<StudentDashboard />}
              />

              <Route
                  path="/book/:mentorId"
                  element={<BookSession />}
              />

            </Route>


            <Route element={<ProtectedRoute role="MENTOR" />}>

              <Route
                  path="/mentor/dashboard"
                  element={<MentorDashboard />}
              />

            </Route>

            <Route
                path="*"
                element={<NotFound />}
            />

          </Routes>

        </main>

        <Footer />

      </div>
  );
}

export default App;