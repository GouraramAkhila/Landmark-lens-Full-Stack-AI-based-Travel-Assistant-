import React from 'react';
import { motion } from 'framer-motion';
import { getFeaturesByLandmarkId } from '../data/landmarks';

interface RecognitionFeaturesProps {
  landmarkId: string;
}

const RecognitionFeatures: React.FC<RecognitionFeaturesProps> = ({ landmarkId }) => {
  const features = getFeaturesByLandmarkId(landmarkId);
  
  // Only show the top 3 features with highest confidence
  const topFeatures = features
    .sort((a, b) => b.confidence - a.confidence)
    .slice(0, 4);
  
  if (topFeatures.length === 0) {
    return null;
  }

  return (
    <div className="space-y-2.5">
      <h4 className="font-medium text-sm text-gray-700">Deep Learning Feature Detection:</h4>
      {topFeatures.map((feature, index) => (
        <motion.div 
          key={index} 
          className="flex items-center"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <div className="w-full bg-gray-200 rounded-full h-2.5">
            <motion.div 
              className="bg-gradient-to-r from-orange-400 to-orange-500 h-2.5 rounded-full" 
              style={{ width: `${Math.min(feature.confidence, 100)}%` }}
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(feature.confidence, 100)}%` }}
              transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
            ></motion.div>
          </div>
          <div className="ml-2 flex justify-between items-center min-w-[6rem]">
            <span className="text-xs text-gray-600">
              {feature.feature}
            </span>
            <span className="text-xs font-medium text-gray-900 ml-1">
              {feature.confidence}%
            </span>
          </div>
        </motion.div>
      ))}
      <div className="text-xs text-gray-500 italic mt-1">
        Pattern recognition powered by deep learning and fuzzy logic algorithms
      </div>
    </div>
  );
};

export default RecognitionFeatures;
