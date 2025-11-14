import React from "react";
import { Link } from "react-router-dom";

function AdmissionSuccess() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-100">
      <h1 className="text-3xl font-bold text-green-700 mb-4">
        🎉 Admission Successful!
      </h1>

      <p className="text-lg mb-6">Your admission was submitted successfully.</p>

      <Link to="/" className="px-4 py-2 bg-blue-600 text-white rounded">
        Go to Home
      </Link>
    </div>
  );
}

export default AdmissionSuccess;