import React from "react";
import { motion } from "framer-motion";

function About() {
  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* Banner Section */}
      <div className=" text-green-600 py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">About MiniUdemy</h1>
        <p className="text-lg md:text-xl">Empowering learners around the world 🌍</p>
      </div>

      {/* Main Content Section */}
      <section className="max-w-6xl mx-auto py-16 px-4 grid md:grid-cols-2 gap-10 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl font-bold text-green-700 mb-4">Who We Are</h2>
          <p className="text-gray-700 mb-4">
            MiniUdemy is an online learning platform dedicated to helping you master new skills,
            gain knowledge, and reach your full potential. Our mission is to make quality education
            accessible and affordable for everyone.
          </p>
          <p className="text-gray-700">
            Whether you’re looking to boost your career, explore your passion, or start something
            new — MiniUdemy is here for you with expert instructors and thousands of high-quality courses.
          </p>
        </motion.div>

        {/* Image */}
        <motion.img
          src="https://img.freepik.com/free-photo/young-asia-financial-student-ladies-watching-lesson-online-studying-with-laptop-tablet-living-room-from-home-night_7861-3429.jpg?uid=R180655198&ga=GA1.1.1167154405.1748797301&semt=ais_hybrid&w=740"
          alt="About illustration"
          className="w-full rounded-xl shadow-lg"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        />
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-100 py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-700 mb-6">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div>
              <h3 className="text-xl font-semibold mb-2">🎓 Expert Instructors</h3>
              <p>Learn from the best in the field, with years of experience and passion for teaching.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">💡 Practical Skills</h3>
              <p>Hands-on learning that helps you apply what you’ve learned in real-life projects.</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">🌐 Flexible Learning</h3>
              <p>Learn anytime, anywhere, at your own pace — no deadlines or pressure.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
     
    </div>
  );
}

export default About;
