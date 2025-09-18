// src/Navbar.js
import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-primary text-white flex justify-between items-center px-4 py-3 shadow-md">
      <Link to="/" className="font-bold text-xl">Attendance System</Link>
      <div className="flex gap-4">
        <Link to="/student-dashboard" className="hover:underline">Student Dashboard</Link>
        <Link to="/notification" className="hover:underline">Notifications</Link>
      </div>
    </nav>
  );
}
