// src/NotFound.js
import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] card">
      <h2 className="text-5xl font-bold text-primary mb-3">404</h2>
      <p className="text-lg mb-3">Page Not Found</p>
      <Link to="/" className="button-main">Go Home</Link>
    </div>
  );
}
