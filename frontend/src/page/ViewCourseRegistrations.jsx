import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ViewCourseRegistrations() {
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8081/api/applications')
      .then(res => setRegistrations(res.data))
      .catch(err => console.error('Error fetching registrations:', err));
  }, []);

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
        Registered Courses
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 shadow-md rounded">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Course</th>
              <th className="p-3 text-left">Message</th>
            </tr>
          </thead>
          <tbody>
            {registrations.length > 0 ? (
              registrations.map((app, idx) => (
                <tr key={idx} className="border-b">
                  <td className="p-3">{app.name}</td>
                  <td className="p-3">{app.email}</td>
                  <td className="p-3">{app.phone}</td>
                  <td className="p-3">{app.course}</td>
                  <td className="p-3">{app.message}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="p-4 text-center text-gray-500">No registrations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ViewCourseRegistrations;
