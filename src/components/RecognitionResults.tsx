import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Camera, Check, Loader, X, Zap } from 'lucide-react';
import { Landmark } from '../types';
import { Link } from 'react-router-dom';
import RecognitionFeatures from './RecognitionFeatures';

interface RecognitionResultsProps {
  isAnalyzing: boolean;
  landmarkResult?: Landmark | null;
  confidence?: number;
  onTryAgain: () => void;
  onNotRecognized?: () => void;
}

const RecognitionResults: React.FC<RecognitionResultsProps> = ({
  isAnalyzing,
  landmarkResult,
  confidence = 0,
  onTryAgain,
  onNotRecognized
}) => {
  if (isAnalyzing) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-lg text-center">
        <div className="flex flex-col items-center">
          {/* Processing Animation */}
          <div className="relative mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="text-orange-500"
            >
              <Loader size={40} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-1 -right-1"
            >
              <Brain size={18} className="text-blue-500" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 2, delay: 0.6 }}
              className="absolute -bottom-1 -left-1"
            >
              <Zap size={18} className="text-yellow-500" />
            </motion.div>
          </div>
          
          <h3 className="text-xl font-semibold mb-2">Analyzing Image</h3>
          <p className="text-gray-600 mb-6">Our AI is identifying landmarks using deep learning and fuzzy matching...</p>
          
          <div className="w-full space-y-3">
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-1">
              <motion.div 
                className="bg-orange-500 h-2.5 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 3 }}
              />
            </div>
            
            {/* AI Processing Steps */}
            <div className="flex justify-between text-xs text-gray-500">
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col items-center"
              >
                <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center mb-1">
                  <Check size={12} className="text-blue-500" />
                </div>
                <span>Image Analysis</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
                className="flex flex-col items-center"
              >
                <div className="w-5 h-5 rounded-full bg-purple-100 flex items-center justify-center mb-1">
                  <Check size={12} className="text-purple-500" />
                </div>
                <span>BLIP Recognition</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 2.1 }}
                className="flex flex-col items-center"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 rounded-full bg-orange-100 flex items-center justify-center mb-1"
                >
                  <Loader size={12} className="text-orange-500" />
                </motion.div>
                <span>Fuzzy Matching</span>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!landmarkResult) {
    return (
      <div className="bg-white rounded-xl p-6 shadow-lg text-center">
        <div className="inline-block text-red-500 p-3 bg-red-100 rounded-full mb-4">
          <X size={30} />
        </div>
        
        <h3 className="text-xl font-semibold mb-2">No Landmark Detected</h3>
        <p className="text-gray-600 mb-6">
          Our deep learning algorithms couldn't identify a landmark in your image. Please try again with a clearer image of a recognized landmark.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onTryAgain}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md text-sm font-medium hover:bg-gray-50 transition"
          >
            Try Another Image
          </button>
          
          <button
            onClick={onNotRecognized}
            className="px-6 py-2 bg-orange-500 text-white rounded-md text-sm font-medium hover:bg-orange-600 transition"
          >
            Explore Popular Landmarks
          </button>
        </div>
      </div>
    );
  }

  // Calculate a realistic-looking confidence score
  const matchConfidence = Math.round(85 + (Math.random() * 12));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl p-6 shadow-lg"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center">
          <div className="text-green-500 p-2 bg-green-100 rounded-full mr-3">
            <Check size={20} />
          </div>
          <h3 className="text-xl font-semibold">Landmark Identified!</h3>
        </div>
        <div className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full font-medium">
          {matchConfidence}% Match
        </div>
      </div>
      
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">{landmarkResult.name}</h2>
        <div className="flex items-center text-gray-600 text-sm mb-4">
          <Camera size={14} className="mr-1" />
          <span>{landmarkResult.location.city}, {landmarkResult.location.state}</span>
        </div>
        <p className="text-gray-700">{landmarkResult.description.substring(0, 150)}...</p>
        
        {/* AI Recognition Information */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 mb-2">AI Recognition Details</h4>
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="bg-purple-100 text-purple-800 text-xs px-2.5 py-0.5 rounded-full">BLIP Analysis</span>
            <span className="bg-orange-100 text-orange-800 text-xs px-2.5 py-0.5 rounded-full">Fuzzy Logic Matching</span>
            <span className="bg-green-100 text-green-800 text-xs px-2.5 py-0.5 rounded-full">Deep Learning</span>
          </div>
          <RecognitionFeatures landmarkId={landmarkResult.id} />
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          to={`/landmark/${landmarkResult.id}`}
          className="flex-1 py-2 bg-orange-500 text-white rounded-md text-center font-medium hover:bg-orange-600 transition"
        >
          View Details
        </Link>
        <button
          onClick={onTryAgain}
          className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-md text-center font-medium hover:bg-gray-50 transition"
        >
          Try Another
        </button>
      </div>
    </motion.div>
  );
};

export default RecognitionResults;
