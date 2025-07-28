import React from "react";

function Footer() {
  return (
    <footer className="bg-green-700 text-white pt-12 pb-6">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8">

        {/* Logo and About */}
        <div>
          <h2 className="text-2xl font-bold mb-3">MiniUdemy</h2>
          <p className="text-gray-100 text-sm mb-4">
            Empowering learners around the world with accessible and affordable education.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 text-lg">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-gray-200"><i className="fab fa-facebook-f"></i></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-gray-200"><i className="fab fa-twitter"></i></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-gray-200"><i className="fab fa-linkedin-in"></i></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-gray-200"><i className="fab fa-instagram"></i></a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-100">
            <li><a href="/about" className="hover:underline">About Us</a></li>
            <li><a href="/courses" className="hover:underline">Courses</a></li>
            <li><a href="/pricing" className="hover:underline">Pricing</a></li>
            <li><a href="/contact" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Categories</h3>
          <ul className="space-y-2 text-sm text-gray-100">
            <li><a href="/courses/html-css" className="hover:underline">HTML & CSS</a></li>
            <li><a href="/courses/javascript" className="hover:underline">JavaScript</a></li>
            <li><a href="/courses/react" className="hover:underline">React</a></li>
            <li><a href="/courses/nodejs" className="hover:underline">Node.js</a></li>
            <li><a href="/courses/php" className="hover:underline">PHP</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-100">
            <li><i className="fas fa-envelope mr-2"></i> info@miniudemy.com</li>
            <li><i className="fas fa-phone mr-2"></i> +1 234 567 890</li>
            <li><i className="fas fa-map-marker-alt mr-2"></i> Mogadishu, Somalia</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-gray-100 mt-10 border-t border-green-600 pt-4">
        © {new Date().getFullYear()} MiniUdemy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
