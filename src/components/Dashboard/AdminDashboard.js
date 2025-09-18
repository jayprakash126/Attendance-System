import React, { useState } from "react";
import RealTimeClock from "../Common/RealTimeClock";

const dummyStudents = [
  { id: "1", name: "Anu", status: "present", entry: "8:00 AM", exit: "2:30 PM" },
  { id: "2", name: "Vikas", status: "absent", entry: "", exit: "" },
];

const AdminDashboard = () => {
  const [search, setSearch] = useState("");
  const filtered = dummyStudents.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Attendance Dashboard</h2>
        <RealTimeClock />
      </div>
      <input
        type="search"
        value={search}
        className="border p-2 rounded mt-4"
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search student..."
      />
      <table className="w-full mt-4 border">
        <thead>
          <tr className="bg-gray-100">
            <th>Name</th>
            <th>Status</th>
            <th>Entry</th>
            <th>Exit</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map(st => (
            <tr key={st.id}>
              <td>{st.name}</td>
              <td className={st.status === "present" ? "text-green-600" : "text-red-600"}>{st.status}</td>
              <td>{st.entry}</td>
              <td>{st.exit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default AdminDashboard;
