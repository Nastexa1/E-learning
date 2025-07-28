import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaTwitter, FaLinkedin, FaFacebook } from "react-icons/fa";

const instructors = [
  {
    name: "Ayaan Yusuf",
    title: "Full Stack Developer",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    bio: "Ayaan has 8+ years of experience in web development and teaches JavaScript and Node.js.",
    courses: 12,
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com"
  },
  {
    name: "Mohamed Ali",
    title: "Graphic Designer",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    bio: "Mohamed specializes in UI/UX design and has taught over 15 design courses.",
    courses: 15,
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com"
  },
    {
    name: "Alia nuur Yusuf",
    title: "Full Stack Developer",
    image: "https://img.freepik.com/free-photo/smiley-teacher-holding-tablet_23-2148668619.jpg?uid=R180655198&ga=GA1.1.1167154405.1748797301&semt=ais_hybrid&w=740",
    bio: "Ayaan has 8+ years of experience in web development and teaches JavaScript and Node.js.",
    courses: 12,
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com"
  },
    {
    name: "Qasim ali Ali",
    title: "Mopile app",
    image: "https://img.freepik.com/premium-photo/confident-indian-teacher-standing-near-blackboard_392895-213432.jpg?uid=R180655198&ga=GA1.1.1167154405.1748797301&semt=ais_hybrid&w=740",
    bio: "Mohamed specializes in UI/UX design and has taught over 15 design courses.",
    courses: 15,
    twitter: "https://twitter.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com"
  },
  // ... other instructors
];

function Instructors() {
  const [search, setSearch] = useState("");

  const filteredInstructors = instructors.filter((inst) =>
    inst.name.toLowerCase().includes(search.toLowerCase()) ||
    inst.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100 py-16 px-6">
      <div className="text-center mb-14 max-w-xl mx-auto">
        <h1 className="text-5xl font-extrabold text-green-800 mb-4 drop-shadow-md">
          Macallimiinteena
        </h1>
        <p className="text-green-700 text-lg">
          Baro aqoonyahannada hagi doona horumarkaaga 🚀
        </p>

        <input
          type="text"
          placeholder="Raadi magaca ama xirfadda..."
          className="mt-8 px-5 py-3 border border-green-300 rounded-full w-full max-w-md mx-auto 
                     focus:outline-none focus:ring-4 focus:ring-green-300 transition"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="max-w-7xl mx-auto grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {filteredInstructors.length > 0 ? (
          filteredInstructors.map((inst, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl
                         flex flex-col items-center text-center transition-transform 
                         hover:-translate-y-2 cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <img
                src={inst.image}
                alt={inst.name}
                className="w-28 h-28 rounded-full object-cover mb-5 border-4 border-green-400 shadow-md"
              />
              <h3 className="text-2xl font-bold text-green-900">{inst.name}</h3>
              <p className="text-green-700 italic mb-3">{inst.title}</p>
              <p className="text-gray-600 text-sm mb-4">{inst.bio}</p>
              <p className="text-green-600 font-semibold mb-4">📚 {inst.courses} Courses</p>

              <div className="flex space-x-6 text-black text-2xl mb-6">
                <a href={inst.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <FaTwitter className="text-green-400 transition" />
                </a>
                <a href={inst.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin className="hover:text-blue-700 transition" />
                </a>
                <a href={inst.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FaFacebook className="text-blue-600 transition" />
                </a>
              </div>

              <button className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold
                                 hover:bg-green-700 transition shadow-md">
                View Profile
              </button>
            </motion.div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 mt-20 text-lg">
            Lama helin macallimiin la mid ah raadintaada.
          </p>
        )}
      </div>
    </div>
  );
}

export default Instructors;
