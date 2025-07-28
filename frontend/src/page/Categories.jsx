import React from "react";
import { FaLaptopCode, FaPaintBrush, FaLanguage, FaBusinessTime, FaDatabase, FaMobileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Web Development",
    icon: <FaLaptopCode className="text-green-600 text-3xl" />,
    description: "Learn to build websites using HTML, CSS, JavaScript and more.",
  },
  {
    name: "Graphic Design",
    icon: <FaPaintBrush className="text-pink-500 text-3xl" />,
    description: "Master design tools like Photoshop, Illustrator, and Figma.",
  },
  {
    name: "Languages",
    icon: <FaLanguage className="text-blue-500 text-3xl" />,
    description: "Learn English, Arabic, Somali, and other global languages.",
  },
  {
    name: "Business & Marketing",
    icon: <FaBusinessTime className="text-yellow-500 text-3xl" />,
    description: "Boost your business skills with marketing, sales, and management.",
  },
  {
    name: "Database & Backend",
    icon: <FaDatabase className="text-purple-500 text-3xl" />,
    description: "Build and manage databases with MySQL, MongoDB, and more.",
  },
  {
    name: "Mobile App Dev",
    icon: <FaMobileAlt className="text-sky-500 text-3xl" />,
    description: "Create mobile apps using Flutter, React Native, and Java.",
  },
];

function Categories() {
  return (
    <div className="min-h-screen bg-white py-16 px-6">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-bold text-green-700 mb-2">Explore Categories</h1>
        <p className="text-gray-600">Choose your path and start learning today.</p>
      </div>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, index) => (
          <motion.div
            key={index}
            className="bg-gray-50 hover:bg-green-50 border border-gray-200 rounded-2xl p-6 shadow-md hover:shadow-xl transition"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-green-100 p-3 rounded-xl">{category.icon}</div>
              <h2 className="text-xl font-semibold text-green-800">{category.name}</h2>
            </div>
            <p className="text-gray-700 text-sm">{category.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
