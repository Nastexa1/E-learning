import React, { useState, useEffect } from 'react';
import axios from 'axios';

function AdminAddCourse() {
  const [course, setCourse] = useState({ title: '', description: '' });
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState('');

  const fetchCourses = async () => {
    const res = await axios.get('http://localhost:8081/api/applications');
    setCourses(res.data);
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setCourse({ ...course, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8081/api/applications', course);
      setMessage('✅ Course added successfully!');
      setCourse({ title: '', description: '' });
      fetchCourses();
    } catch (err) {
      setMessage('❌ Failed to add course.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-xl mx-auto bg-white p-6 rounded shadow">
        <h2 className="text-2xl font-bold mb-4 text-green-700">Add New Course</h2>

        {message && <p className="mb-4 text-sm text-center">{message}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="title"
            placeholder="Course Title"
            value={course.title}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          />
          <textarea
            name="description"
            placeholder="Course Description"
            value={course.description}
            onChange={handleChange}
            rows="4"
            className="w-full border px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-green-600 text-white w-full py-2 rounded hover:bg-green-700 transition"
          >
            Add Course
          </button>
        </form>
      </div>

      <div className="max-w-2xl mx-auto mt-10">
        <h3 className="text-xl font-bold mb-3">Available Courses</h3>
        <ul className="space-y-2">
          {courses.map((c) => (
            <li key={c.id} className="p-4 border rounded bg-white shadow">
              <h4 className="text-lg font-semibold">{c.title}</h4>
              <p className="text-sm text-gray-600">{c.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default AdminAddCourse;
