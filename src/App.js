import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Auth/Login";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import ParentDashboard from "./components/Dashboard/ParentDashboard";
import StudentPanel from "./components/StudentPanel";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route → Student Dashboard */}
        <Route path="/" element={<StudentPanel />} />

        <Route path="/login" element={<Login />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/student-dashboard" element={<StudentPanel />} />
        <Route path="/parent-dashboard" element={<ParentDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
