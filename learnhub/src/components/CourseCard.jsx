import React from "react";
import { Link } from "react-router-dom";

function CourseCard({ title, description, duration, courseId }) {
  return (
    <div className="max-w-sm mx-auto mt-10 bg-white border rounded-lg shadow-lg p-6 text-center">
      <h2 className="text-2xl font-semibold text-blue-700 mb-3">{title}</h2>
      <p className="text-gray-700 mb-4">{description}</p>
      <p className="text-sm text-gray-500 mb-4">Duration: {duration}</p>

      <div className="flex flex-col gap-3">
        {/* Admission button */}
        <Link
          to={`/admission/${courseId}`}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-center"
        >
          Admission
        </Link>

        {/* View details link */}
        <Link
          to={`/courses/${courseId}`}
          className="text-blue-600 underline hover:text-blue-800"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CourseCard;
