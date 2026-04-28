import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Info, Loader, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ImageUploader from '../components/ImageUploader';
import RecognitionResults from '../components/RecognitionResults';
import { recognizeLandmark } from '../data/landmarks';
import { Landmark } from '../types';
import useGeolocation from '../hooks/useGeolocation';

const UploadPage: React.FC = () => {
  const navigate = useNavigate();
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [recognizedLandmark, setRecognizedLandmark] = useState<Landmark | null>(null);
  const { location: userLocation } = useGeolocation();

  const handleImageSelected = async (file: File) => {
    setSelectedImage(file);
    setIsAnalyzing(true);
    setRecognizedLandmark(null);
    
    try {
      // Simulate API call to recognize landmark
      const result = await recognizeLandmark(file);
      setRecognizedLandmark(result);
    } catch (error) {
      console.error('Error recognizing landmark:', error);
      setRecognizedLandmark(null);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTryAgain = () => {
    setSelectedImage(null);
    setRecognizedLandmark(null);
    setIsAnalyzing(false);
  };
  
  const handleNotRecognized = () => {
    navigate('/recognition-error');
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Identify Any Indian Landmark
          </h1>
          <p className="text-xl text-gray-600">
            Upload a photo of any landmark in India, and our AI will tell you everything about it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Upload Your Photo</h2>
            <ImageUploader onImageSelected={handleImageSelected} />
            
            {!selectedImage && (
              <div className="mt-6 bg-blue-50 rounded-lg p-4 flex">
                <div className="text-blue-500 mr-3 flex-shrink-0">
                  <Info size={20} />
                </div>
                <div className="text-sm text-blue-700">
                  <p className="font-medium mb-1">Tips for best results:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Upload a clear photo of the landmark</li>
                    <li>Make sure the landmark is the main subject</li>
                    <li>Avoid heavy filters or edits</li>
                    <li>Day-time photos work best for recognition</li>
                  </ul>
                </div>
              </div>
            )}
            
            {!selectedImage && (
              <div className="mt-4 border border-gray-200 rounded-lg p-4">
                <h3 className="text-sm font-medium text-gray-800 mb-2 flex items-center">
                  <Brain size={16} className="text-purple-500 mr-1" />
                  <span>Advanced Recognition Technology</span>
                </h3>
                <div className="flex flex-wrap gap-2 mb-2">
                  <span className="bg-purple-100 text-purple-800 text-xs px-2 py-0.5 rounded-full flex items-center">
                    <Zap size={10} className="mr-1" />
                    BLIP Deep Learning
                  </span>
                  <span className="bg-orange-100 text-orange-800 text-xs px-2 py-0.5 rounded-full">Fuzzy Logic Matching</span>
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">Feature Recognition</span>
                </div>
                <p className="text-xs text-gray-600">
                  Our AI combines multiple advanced technologies to accurately identify Indian landmarks with high precision.
                </p>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Recognition Results</h2>
            
            {!selectedImage && !isAnalyzing ? (
              <div className="bg-gray-50 rounded-lg p-6 h-64 flex flex-col items-center justify-center text-center">
                <p className="text-gray-500">
                  Upload a landmark photo to see the results here.
                </p>
              </div>
            ) : (
              <RecognitionResults
                isAnalyzing={isAnalyzing}
                landmarkResult={recognizedLandmark}
                onTryAgain={handleTryAgain}
                onNotRecognized={handleNotRecognized}
              />
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UploadPage;
