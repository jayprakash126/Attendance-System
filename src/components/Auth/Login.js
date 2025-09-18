// Login.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [role, setRole] = useState("admin");
  const navigate = useNavigate();
  const handleLogin = (e) => {
    e.preventDefault();
    // Mock login: route by role
    navigate(`/${role}-dashboard`);
  };
  return (
    <form onSubmit={handleLogin} className="p-8 rounded-xl bg-white shadow-md flex flex-col w-full md:w-80 mx-auto mt-16 gap-4">
      <h2 className="font-bold text-xl">Login</h2>
      <label>
        Select Role:
        <select value={role} onChange={e => setRole(e.target.value)} className="mt-2 block w-full border rounded p-2">
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="parent">Parent</option>
        </select>
      </label>
      <input type="text" placeholder="Username" className="border rounded p-2" required />
      <input type="password" placeholder="Password" className="border rounded p-2" required />
      <button className="bg-blue-500 text-white rounded py-2 font-semibold">Login</button>
    </form>
  );
};
export default Login;

