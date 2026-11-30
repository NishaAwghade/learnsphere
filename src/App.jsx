
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Assessments from "./pages/Assessments";
import Results from "./pages/Results";
import Profile from "./pages/Profile";

import CourseDetails from "./pages/CourseDetails";

import CourseLearning from "./pages/CourseLearning";

import "./styles/App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">

        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="main-content">

          {/* Navbar */}
          <Navbar />

          {/* Page Routing */}
          <main className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/assessments" element={<Assessments />} />
              <Route path="/results" element={<Results />} />
              <Route path="/profile" element={<Profile />} />

              <Route path="/courses/:id" element={<CourseDetails />} />

              <Route path="/courses/:id/learn" element={<CourseLearning />} />

            </Routes>
          </main>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;
