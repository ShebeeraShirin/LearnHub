import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-gradient-to-b from-blue-50 to-white min-h-screen flex flex-col items-center justify-center text-center px-6">
      {/* Hero Section */}
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-blue-700">
        Welcome to LearnHub 🎓
      </h1>
      <p className="text-gray-600 max-w-2xl mb-8 text-lg">
        LearnHub is your online learning platform. Explore high-quality courses
        on React, Firebase, Tailwind CSS, and more. Learn at your own pace and
        build real projects!
      </p>

      {/* Buttons */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* <Link
          to="/courses"
          className="bg-blue-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-700 transition"
        >
          Browse Courses
        </Link>  */}
        <Link
          to="/signup"
          className="border border-blue-600 text-blue-600 px-6 py-3 rounded-md font-semibold hover:bg-blue-600 hover:text-white transition"
        >
          Get Started
        </Link>
      </div>

      {/* Footer text */}
      <footer className="mt-12 text-gray-400 text-sm">
        © {new Date().getFullYear()} LearnHub. All rights reserved.
      </footer>
    </div>
  );
}

export default Home;