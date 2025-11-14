import React, { useState } from "react";
import { db, auth } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

function CourseEntroll() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [batch, setBatch] = useState("");

  const handleEntroll = async (e) => {
    e.preventDefault();

    try {
      const user = auth.currentUser;

      if (!user) {
        alert("Please login first!");
        return;
      }

      // save to Firestore
      await addDoc(collection(db, "enrollments"), {
        uid: user.uid,
        name,
        course,
        batch,
        createdAt: new Date(),
      });

      alert("✅ Course enrollment successful!");
      setName("");
      setCourse("");
      setBatch("");
    } catch (error) {
      alert("❌ Error: " + error.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleEntroll}
        className="bg-white p-8 rounded shadow-md w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Course Admission
        </h2>

        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-3 border p-2 rounded"
          required
        />

        <select
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          className="w-full mb-3 border p-2 rounded"
          required
        >
          <option value="">Select Course</option>
          <option value="React Basics">React Basics</option>
          <option value="Node.js">Node.js</option>
          <option value="Firebase Essentials">Firebase Essentials</option>
          <option value="Node.js">Tailwind CSS</option>
          <option value="Javascript Mastery">Javascript Mastery</option>
          <option value="Html Css Fundamentals">Html Css Fundamentals</option>
          <option value="React + Firebase Project">React + Firebase Project</option>
          <option value="Git & GitHub">Git & GitHub</option>
        </select>

        <input
          type="text"
          placeholder="Batch (e.g., Morning / Evening)"
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
          className="w-full mb-4 border p-2 rounded"
          required
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default CourseEntroll;