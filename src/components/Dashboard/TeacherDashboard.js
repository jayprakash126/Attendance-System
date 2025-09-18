// src/TeacherDashboard.js
import React, { useState } from "react";

const students = [
  { name: "Anu", status: "Present", entry: "08:01", exit: "14:30" },
  { name: "Vikas", status: "Absent", entry: "", exit: "" },
];

export default function TeacherDashboard() {
  const [filter, setFilter] = useState("");

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto mt-6 card">
      <h2 className="font-bold text-2xl mb-4">Student Dashboard</h2>
      <input
        type="text"
        placeholder="Search students..."
        className="border p-2 rounded mb-4 w-full"
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />
      <table className="min-w-full text-left">
        <thead>
          <tr className="bg-blue-100">
            <th>Name</th>
            <th>Status</th>
            <th>Entry</th>
            <th>Exit</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((s, idx) => (
            <tr key={idx}>
              <td>{s.name}</td>
              <td className={s.status === "Present" ? "text-green-600" : "text-red-500"}>{s.status}</td>
              <td>{s.entry || "-"}</td>
              <td>{s.exit || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        className="mt-4 button-main"
        onClick={() => alert("Export Attendance (dummy function)")}
      >
        Export Attendance
      </button>
    </div>
  );
}
