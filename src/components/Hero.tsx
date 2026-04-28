import React from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-orange-50 to-white">
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center md:text-left"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Discover India's{' '}
              <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
                Cultural Heritage
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Upload any landmark photo and instantly get its history, travel info, and nearby attractions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link
                to="/upload"
                className="px-6 py-3 bg-orange-500 text-white rounded-lg font-medium hover:bg-orange-600 transition flex items-center justify-center"
              >
                <Camera className="mr-2" size={20} />
                Upload a Photo
              </Link>
              <Link
                to="/explore"
                className="px-6 py-3 bg-white text-gray-700 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition flex items-center justify-center"
              >
                <MapPin className="mr-2" size={20} />
                Explore Landmarks
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative h-80 md:h-96">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
                className="absolute -top-4 -left-4 md:top-0 md:left-0 w-32 h-48 md:w-48 md:h-64 rounded-lg shadow-lg overflow-hidden z-10"
              >
                <img
                  src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=500&auto=format&fit=crop"
                  alt="Golden Temple"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="absolute top-12 right-0 w-48 h-48 md:w-64 md:h-72 rounded-lg shadow-lg overflow-hidden z-20"
              >
                <img
                  src="https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=500&auto=format&fit=crop"
                  alt="Taj Mahal"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute bottom-0 left-12 md:left-20 w-40 h-40 md:w-56 md:h-56 rounded-lg shadow-lg overflow-hidden"
              >
                <img
                  src="https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=500&auto=format&fit=crop"
                  alt="India Gate"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-orange-200 rounded-full opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-orange-200 rounded-full opacity-20"></div>
      <div className="absolute top-40 right-20 w-10 h-10 bg-orange-300 rounded-full opacity-20"></div>
    </div>
  );
};

export default Hero;
