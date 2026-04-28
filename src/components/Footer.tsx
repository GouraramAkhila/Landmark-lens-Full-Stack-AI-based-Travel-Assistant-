import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, MapPin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M2 12a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5c0-2.76-2.5-5-5.5-5-.5 0-1 0-1.5.1L10 3l-1 1.9C8.5 5 8 5 7.5 5 4.5 5 2 7.24 2 10" />
                  <circle cx="13.5" cy="13.5" r=".5" />
                  <circle cx="16.5" cy="11.5" r=".5" />
                  <circle cx="10.5" cy="11.5" r=".5" />
                </svg>
              </div>
              <span className="text-xl font-bold">Landmark Lens</span>
            </div>
            <p className="text-gray-300">
              Discover India's cultural heritage through our AI-powered landmark recognition platform.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/upload" className="text-gray-300 hover:text-white transition-colors">Upload</Link>
              </li>
              <li>
                <Link to="/explore" className="text-gray-300 hover:text-white transition-colors">Explore</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Popular Landmarks</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/landmark/taj-mahal" className="text-gray-300 hover:text-white transition-colors">Taj Mahal</Link>
              </li>
              <li>
                <Link to="/landmark/golden-temple" className="text-gray-300 hover:text-white transition-colors">Golden Temple</Link>
              </li>
              <li>
                <Link to="/landmark/india-gate" className="text-gray-300 hover:text-white transition-colors">India Gate</Link>
              </li>
              <li>
                <Link to="/landmark/gateway-of-india" className="text-gray-300 hover:text-white transition-colors">Gateway of India</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin size={18} className="mr-2 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">123 Heritage Lane, New Delhi, India - 110001</span>
              </div>
              <div className="flex items-center">
                <Mail size={18} className="mr-2 flex-shrink-0" />
                <a href="mailto:info@landmarklens.com" className="text-gray-300 hover:text-white transition-colors">
                  info@landmarklens.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Landmark Lens. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
