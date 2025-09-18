// Similar structure for Signup.js with sign up fields.
// Signup.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
const Signup = () => {
  const [role, setRole] = useState("parent");
  const navigate = useNavigate();
  const handleSignup = (e) => {
    e.preventDefault();
    // Mock signup: route by role
    navigate(`/${role}-dashboard`);
  };
  return (
    <form onSubmit={handleSignup} className="p-8 rounded-xl bg-white shadow-md flex flex-col w-full md:w-80 mx-auto mt-16 gap-4">
      <h2 className="font-bold text-xl">Sign Up</h2>
      <label>
        Select Role:
        <select value={role} onChange={e => setRole(e.target.value)} className="mt-2 block w-full border rounded p-2">
          <option value="admin">Admin</option>
          <option value="teacher">Teacher</option>
          <option value="parent">Parent</option>        </select>
      </label>
      <input type="text" placeholder="Username" className="border rounded p-2" required />
      <input type="email" placeholder="Email" className="border rounded p-2" required />
      <input type="password" placeholder="Password" className="border rounded p-2" required />
      <button className="bg-green-500 text-white rounded py-2 font-semibold">Sign Up</button>
    </form>
  );
};