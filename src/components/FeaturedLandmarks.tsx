import React from 'react';
import { motion } from 'framer-motion';
import { Info, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { landmarks } from '../data/landmarks';

const FeaturedLandmarks: React.FC = () => {
  // We'll display just 4 landmarks for the featured section
  const featuredLandmarks = landmarks.slice(0, 4);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Popular Indian Landmarks</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore some of India's most iconic landmarks and monuments, each with its own unique history and cultural significance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredLandmarks.map((landmark, index) => (
            <motion.div
              key={landmark.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={landmark.imageUrl}
                  alt={landmark.name}
                  className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="text-white text-xl font-bold">{landmark.name}</h3>
                  <div className="flex items-center text-white/80 text-sm mt-1">
                    <MapPin size={14} className="mr-1" />
                    <span>{landmark.location.city}, {landmark.location.state}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {landmark.description}
                </p>
                <Link
                  to={`/landmark/${landmark.id}`}
                  className="inline-flex items-center text-orange-500 hover:text-orange-600 font-medium text-sm"
                >
                  <Info size={16} className="mr-1" />
                  View Details
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/explore"
            className="px-6 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition inline-block"
          >
            Explore All Landmarks
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedLandmarks;
