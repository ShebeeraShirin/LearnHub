import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

function CourseDetail() {
  const { courseId } = useParams(); // Example: "1", "2", "3"
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const courseRef = doc(db, "Learnhub", courseId);
        const courseSnap = await getDoc(courseRef);

        if (courseSnap.exists()) {
          setCourse(courseSnap.data());
        } else {
          setCourse(null);
        }
      } catch (error) {
        console.error("Error fetching course:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  if (loading) {
    return <h2 className="text-center text-blue-600 mt-10">Loading course...</h2>;
  }

  if (!course) {
    return <h2 className="text-center text-red-600 mt-10">Course not found!</h2>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">{course.coursename}</h1>
        <p className="text-gray-700 mb-4">{course.description}</p>
        <p className="text-gray-500 mb-2">Duration: {course.duration}</p>
        <p className="text-gray-500 mb-4">Instructor: {course.instructor}</p>

        {Array.isArray(course.syllabus) ? (
  <ul className="list-disc list-inside text-gray-700">
    {course.syllabus.map((topic, index) => (
      <li key={index}>{topic}</li>
    ))}
  </ul>
) : (
  <p className="text-gray-700">Syllabus:{course.syllabus}</p>
)}
      </div>
    </div>
  );
}

export default CourseDetail;