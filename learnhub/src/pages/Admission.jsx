import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, addDoc, collection } from "firebase/firestore";

function Admission() {
  const navigate =useNavigate();
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);

  // User inputs
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      const ref = doc(db, "Learnhub", courseId);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setCourse(snap.data());
      }
    };
    fetchCourse();
  }, [courseId]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addDoc(collection(db, "Admissions"), {
      name,
      email,
      phone,
      courseId,
      courseName: course.coursename,
      duration: course.duration,
      batch: course.batch,                
      StartDate: course.StartDate,        
      submittedAt: new Date(),
    });
    navigate("/admission-success")

    alert("Admission Completed Successfully!");
  };

  if (!course) return <h2>Loading...</h2>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded mt-6">
      <h1 className="text-2xl font-bold mb-4 text-blue-700">Admission Form</h1>

      {/* Auto course details */}
      <p><strong>Course:</strong> {course.coursename}</p>
      <p><strong>Duration:</strong> {course.duration}</p>
      <p><strong>Batch:</strong> {course.batch}</p>
      <p><strong>Class Starting Date:</strong> {course.StartDate}</p>

      <form onSubmit={handleSubmit} className="mt-5">

        <input
          type="text"
          placeholder="Full Name"
          className="border w-full p-2 mb-3 rounded"
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          className="border w-full p-2 mb-3 rounded"
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Phone Number"
          className="border w-full p-2 mb-4 rounded"
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button className="bg-green-600 w-full text-white py-2 rounded text-lg hover:bg-green-700">
          Submit Admission
        </button>
      </form>
    </div>
  );
}

export default Admission;