import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import LanguageSwitcher from './LanguageSwitcher';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to search results
      window.location.href = `/search?query=${encodeURIComponent(searchQuery)}`;
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Upload', path: '/upload' },
    { name: 'Explore', path: '/explore' },
  ];

  // Get landmark ID from URL if present
  const { pathname } = location;
  const landmarkIdMatch = pathname.match(/\/landmark\/([^\/]+)/);
  const landmarkId = landmarkIdMatch ? landmarkIdMatch[1] : null;

  // Dynamic landmark detail links, only shown when viewing a landmark
  const landmarkDetailLinks = landmarkId ? [
    { name: 'Overview', path: `/landmark/${landmarkId}` },
    { name: 'Travel Info', path: `/travel-info/${landmarkId}` },
    { name: 'Accommodation', path: `/accommodation/${landmarkId}` },
    { name: 'Restaurants', path: `/restaurants/${landmarkId}` },
    { name: 'Nearby Places', path: `/nearby-places/${landmarkId}` },
    { name: 'Notes', path: `/notes/${landmarkId}` },
  ] : [];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center mr-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                  <path d="M2 12a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5c0-2.76-2.5-5-5.5-5-.5 0-1 0-1.5.1L10 3l-1 1.9C8.5 5 8 5 7.5 5 4.5 5 2 7.24 2 10" />
                  <circle cx="13.5" cy="13.5" r=".5" />
                  <circle cx="16.5" cy="11.5" r=".5" />
                  <circle cx="10.5" cy="11.5" r=".5" />
                </svg>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-orange-500 to-orange-600 text-transparent bg-clip-text">Landmark Lens</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <form onSubmit={handleSearch} className="relative mr-4">
              <input
                type="text"
                placeholder="Search landmarks..."
                className="py-1.5 pl-3 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                <Search size={18} />
              </button>
            </form>

            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-3 py-2 rounded-md ${
                  location.pathname === link.path
                    ? 'font-medium text-orange-600'
                    : 'text-gray-700 hover:text-orange-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Landmark detail navigation links - only shown when on a landmark page */}
            {landmarkId && (
              <div className="ml-6 border-l border-gray-300 pl-6 flex space-x-4">
                {landmarkDetailLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-2 rounded-md text-sm ${
                      location.pathname === link.path
                        ? 'font-medium text-orange-600'
                        : 'text-gray-700 hover:text-orange-500'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            )}
            
            <LanguageSwitcher />
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-700 hover:text-orange-500 focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-2"
          >
            <form onSubmit={handleSearch} className="relative mb-4 mt-3">
              <input
                type="text"
                placeholder="Search landmarks..."
                className="w-full py-2 pl-3 pr-10 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                <Search size={18} />
              </button>
            </form>

            <div className="flex flex-col space-y-2 pb-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md ${
                    location.pathname === link.path
                      ? 'font-medium text-orange-600 bg-orange-50'
                      : 'text-gray-700 hover:text-orange-500'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              
              {/* Mobile landmark detail navigation */}
              {landmarkId && (
                <>
                  <div className="border-t border-gray-200 my-2 pt-2">
                    <p className="px-3 py-1 text-xs font-medium text-gray-500 uppercase">
                      Landmark Details
                    </p>
                  </div>
                  {landmarkDetailLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`px-3 py-2 rounded-md ${
                        location.pathname === link.path
                          ? 'font-medium text-orange-600 bg-orange-50'
                          : 'text-gray-700 hover:text-orange-500'
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </>
              )}
              
              <div className="py-2 px-3">
                <LanguageSwitcher />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
