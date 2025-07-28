import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaPhp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const courses = [
  {
    title: "HTML Basics",
    description: "Learn the structure of web pages using HTML.",
    icon: <FaHtml5 className="text-orange-500 text-3xl" />,
  },
  {
    title: "CSS Fundamentals",
    description: "Style your websites beautifully with CSS.",
    icon: <FaCss3Alt className="text-blue-500 text-3xl" />,
  },
  {
    title: "JavaScript Essentials",
    description: "Add interactivity and logic with JavaScript.",
    icon: <FaJs className="text-yellow-500 text-3xl" />,
  },
  {
    title: "React.js",
    description: "Build modern UIs using components.",
    icon: <FaReact className="text-sky-500 text-3xl" />,
  },
  {
    title: "Node.js",
    description: "Develop backend apps with Node.js.",
    icon: <FaNodeJs className="text-green-600 text-3xl" />,
  },
  {
    title: "PHP Programming",
    description: "Create dynamic websites using PHP.",
    icon: <FaPhp className="text-purple-500 text-3xl" />,
  },
];

function Courses() {
  const handleApply = (courseTitle) => {
    alert(`You applied for the course: ${courseTitle}`);
    // Halkan waxaad ku dari kartaa logic backend ama routing
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 py-16 px-6">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-green-700 mb-2">Our Courses</h1>
        <p className="text-gray-600">Master web development with these essential technologies</p>
      </div>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, index) => (
          <motion.div
            key={index}
            className="bg-white border border-gray-200 shadow-md rounded-2xl p-6 hover:shadow-xl transition-shadow flex flex-col justify-between"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-green-100 p-3 rounded-xl">{course.icon}</div>
                <h2 className="text-xl font-semibold text-green-700">{course.title}</h2>
              </div>
              <p className="text-gray-700 text-sm">{course.description}</p>
            </div>
            
            {/* <Link to="/login">
                <button
              onClick={() => handleApply(course.title)}
              className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-semibold
                         hover:bg-green-700 transition-colors"
            >
              Apply Course
            </button>
            </Link> */}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
