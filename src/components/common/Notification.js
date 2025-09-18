// src/Notification.js
import React, { useState } from "react";

export default function Notification() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="flex flex-col items-center justify-center h-64">
      {visible && (
        <div className="bg-yellow-200 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded w-96 mb-4 animate-bounce shadow">
          <p>“Your child has reached school safely.”</p>
          <p>“Your child has left school.”</p>
          <button
            className="mt-2 bg-yellow-500 hover:bg-yellow-600 text-white py-1 px-3 rounded"
            onClick={() => setVisible(false)}
          >
            Dismiss
          </button>
        </div>
      )}
      {!visible && (
        <button
          className="bg-yellow-500 text-white px-4 py-2 rounded"
          onClick={() => setVisible(true)}
        >
          Show Notification
        </button>
      )}
    </div>
  );
}
