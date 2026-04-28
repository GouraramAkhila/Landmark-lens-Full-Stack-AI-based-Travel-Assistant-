import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { landmarks, searchLandmarks } from '../data/landmarks';
import LandmarkCard from '../components/LandmarkCard';

const ExplorePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredLandmarks, setFilteredLandmarks] = useState(landmarks);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setFilteredLandmarks(searchLandmarks(searchQuery));
    } else {
      setFilteredLandmarks(landmarks);
    }
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Explore Indian Landmarks
          </h1>
          <p className="text-xl text-gray-600 mb-6 max-w-3xl mx-auto">
            Discover the beauty and history of India's most iconic landmarks and plan your next adventure.
          </p>

          <form onSubmit={handleSearch} className="max-w-xl mx-auto relative">
            <input
              type="text"
              placeholder="Search landmarks by name or location..."
              className="w-full py-3 pl-5 pr-12 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button 
              type="submit" 
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-orange-500"
            >
              <Search size={20} />
            </button>
          </form>
        </div>

        {filteredLandmarks.length === 0 ? (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold mb-2">No landmarks found</h3>
            <p className="text-gray-600">
              No landmarks match your search criteria. Try a different search term.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLandmarks.map((landmark, index) => (
              <LandmarkCard key={landmark.id} landmark={landmark} index={index} />
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ExplorePage;
