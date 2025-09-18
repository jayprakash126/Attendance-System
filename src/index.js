// src/index.js
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import Navbar from "./components/common/Navbar";
import Notification from "./components/common/Notification";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentDashboard from "./components/StudentPanel";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/notification" element={<Notification />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);
