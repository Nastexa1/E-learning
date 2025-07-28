import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaBook, FaUserGraduate, FaEnvelope, FaCog } from "react-icons/fa";
import { Link } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
        <h2 className="text-2xl font-bold text-green-700 mb-8">MiniUdemy Admin</h2>
        <nav className="space-y-4">
          <Link to="/dashboard" className="block text-gray-700 hover:text-green-600">
            Dashboard
          </Link>
          <Link to="/CourseRegister" className="block text-gray-700 hover:text-green-600">
            Course Registration
          </Link>
          <Link to="/view" className="block text-gray-700 hover:text-green-600">
            View Registration
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Top Navbar */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-gray-800">Dashboard</h1>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
              window.location.reload(); // Refresh to update header
            }}
            className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaBook className="text-green-600 text-3xl mb-2" />
            <h3 className="text-lg font-bold text-gray-700"> Courses</h3>
            <p className="text-sm text-gray-500">Available to students</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaUserGraduate className="text-blue-600 text-3xl mb-2" />
            <h3 className="text-lg font-bold text-gray-700">Students</h3>
            <p className="text-sm text-gray-500">Registered users</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaEnvelope className="text-yellow-500 text-3xl mb-2" />
            <h3 className="text-lg font-bold text-gray-700">Messages</h3>
            <p className="text-sm text-gray-500">New inquiries</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
            <FaCog className="text-purple-600 text-3xl mb-2" />
            <h3 className="text-lg font-bold text-gray-700">Settings</h3>
            <p className="text-sm text-gray-500">Customize system</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;
