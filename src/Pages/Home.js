// src/Home.js
import React from "react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] card">
      <h1 className="text-3xl font-bold mb-2">Welcome!</h1>
      <p className="mb-4 text-lg">Attendance & Safety Monitoring System for School Children</p>
      <span className="text-sm">Please use the navigation bar to access dashboards and notifications.</span>
    </div>
  );
}
