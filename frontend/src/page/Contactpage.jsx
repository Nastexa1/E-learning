import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

function Contactpage() {
  return (
    <div className="min-h-screen bg-white py-16 px-4">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-green-600">Contact Us</h1>
        <p className="text-gray-600 mt-2">We’d love to hear from you! 💬</p>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-4">
            <Mail className="text-green-600" />
            <p className="text-gray-700">hello@miniudemy.com</p>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="text-green-600" />
            <p className="text-gray-700">+252 61 234 5678</p>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="text-green-600" />
            <p className="text-gray-700">Mogadishu, Somalia</p>
          </div>

          {/* Embedded Map (placeholder) */}
          <div className="mt-6">
            <iframe
              title="Google Map"
              src="https://maps.google.com/maps?q=mogadishu&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-64 rounded-lg shadow"
              loading="lazy"
            />
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-6 bg-gray-100 p-6 rounded-lg shadow"
        >
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Your full name"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Message</label>
            <textarea
              rows="5"
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Write your message here..."
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded transition"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </div>
  );
}

export default Contactpage;
