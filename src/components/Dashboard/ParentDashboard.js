import React from "react";

const logs = [
  { date: "2025-09-16", entry: "8:01 AM", exit: "2:31 PM", status: "Present" },
  { date: "2025-09-15", entry: "8:03 AM", exit: "2:27 PM", status: "Present" },
];

const ParentDashboard = () => (
  <div className="p-5 max-w-2xl mx-auto">
    <h2 className="text-2xl font-bold mb-5">Child Attendance Logs</h2>
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th>Date</th>
          <th>Status</th>
          <th>Entry</th>
          <th>Exit</th>
        </tr>
      </thead>
      <tbody>
        {logs.map((log, idx) => (
          <tr key={idx}>
            <td>{log.date}</td>
            <td className={log.status === "Present" ? "text-green-700" : "text-red-700"}>{log.status}</td>
            <td>{log.entry}</td>
            <td>{log.exit}</td>
          </tr>
        ))}
      </tbody>
    </table>
    <div className="mt-6 bg-blue-50 p-4 rounded text-blue-900">
      <span>Notifications: </span>
      <div>“Your child has reached school safely.” (entry)</div>
      <div>“Your child has left school.” (exit)</div>
    </div>
  </div>
);
export default ParentDashboard;
