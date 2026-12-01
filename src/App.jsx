import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Progress from "./pages/Progress";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Strictly two pages: Home (Practice) and Progress (History) */}
        <Route path="/" element={<Home />} />
        <Route path="/progress" element={<Progress />} />

        {/* Redirect any legacy routes to Home */}
        <Route path="/dashboard" element={<Navigate to="/" replace />} />
        <Route path="/technical" element={<Navigate to="/" replace />} />
        <Route path="/interview" element={<Navigate to="/" replace />} />
        <Route path="/feedback" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}