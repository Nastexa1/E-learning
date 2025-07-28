import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import About from './About';
import Courses from './Courses';
import Categories from './Categories';
import Instructors from './Instructors';
import Pricing from './Pricing';
import Contactpage from './Contactpage';
import Footer from '../components/Footer';

function HomePage() {
  return <>
    <section className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-green-100 to-white px-4">
      <motion.div
        className="flex flex-col md:flex-row items-center justify-between gap-12 max-w-6xl w-full"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Left: Text */}
        <div className="text-center md:text-left max-w-xl">
          <h1 className="text-6xl md:text-5xl font-extrabold text-green-700 mb-4">
            WelcomE to MiniUdemY
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-6">
            Discover top-rated online courses & boost your skills with expert instructors.
          </p>

          <Link
            to="/courses"
            className="inline-block px-8 py-3 bg-green-600 text-white text-lg rounded-full shadow-lg hover:bg-green-700 transition duration-300"
          >
            🚀 Browse Courses
          </Link>

          <p className="mt-6 text-sm text-gray-500 italic">
            Your learning journey starts here ✨
          </p>
        </div>

        {/* Right: Image */}
        <img
          src="https://img.freepik.com/free-vector/flat-background-with-different-learning-elements_23-2147596298.jpg?uid=R180655198&ga=GA1.1.1167154405.1748797301&semt=ais_hybrid&w=740"
          alt="Online Learning"
          className="w-full max-w-md rounded-xl shadow-lg"
        />
      </motion.div>
    
    </section>
      <About/>
      <Courses/>
      <Categories/>
      <Instructors/>
      <Pricing/>
      <Contactpage/>
      <Footer/>
  </>
}

export default HomePage;
