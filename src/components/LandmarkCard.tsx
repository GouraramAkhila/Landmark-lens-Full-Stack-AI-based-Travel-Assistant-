import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Landmark } from '../types';

interface LandmarkCardProps {
  landmark: Landmark;
  index: number;
}

const LandmarkCard: React.FC<LandmarkCardProps> = ({ landmark, index }) => {
  return (
    <motion.div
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
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {landmark.description}
        </p>
        <Link
          to={`/landmark/${landmark.id}`}
          className="inline-flex items-center text-orange-500 hover:text-orange-600 font-medium text-sm"
        >
          View Details
          <ArrowRight size={16} className="ml-1" />
        </Link>
      </div>
    </motion.div>
  );
};

export default LandmarkCard;
