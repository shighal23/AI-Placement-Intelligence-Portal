import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Home from "./pages/Home/Home";

import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import Dashboard from "./pages/Dashboard/Dashboard";
import Profile from "./pages/Profile/Profile";

import ResumeAnalyzer from "./pages/ResumeAnalyzer/ResumeAnalyzer";
import LiveJobs from "./pages/LiveJobs/LiveJobs";
import Interview from "./pages/Interview/Interview";
import InterviewResult from "./pages/InterviewResult/InterviewResult";
import CareerCoach from "./pages/CareerCoach/CareerCoach";
import Analytics from "./pages/Analytics/Analytics";
import Roadmap from "./pages/Roadmap/Roadmap";
import Projects from "./pages/Projects/Projects";
import Tips from "./pages/Tips/Tips";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/profile" element={<Profile />} />

        <Route
          path="/resume-analyzer"
          element={<ResumeAnalyzer />}
        />

        <Route path="/jobs" element={<LiveJobs />} />

        <Route
          path="/interview"
          element={<Interview />}
        />

        <Route
          path="/interview-result"
          element={<InterviewResult />}
        />

        <Route
          path="/career-coach"
          element={<CareerCoach />}
        />

        <Route
          path="/analytics"
          element={<Analytics />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

        <Route
          path="/roadmap"
          element={<Roadmap />}
        />

        <Route
          path="/projects"
          element={<Projects />}
        />

        <Route
          path="/tips"
          element={<Tips />}
        />      
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;