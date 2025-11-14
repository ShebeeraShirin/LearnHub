import React from "react";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Contact Us</h1>
      <p className="text-gray-700 max-w-md text-center">
        If you have any questions or need help, please reach out at
        <span className="text-blue-600 font-semibold"> support@example.com</span>.
      </p>
    </div>
  );
}
