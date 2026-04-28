import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, Calendar, Camera, Check, Clock, Cloud, Languages, MapPin, Sun, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { getLandmarkById } from '../data/landmarks';

const NotesPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const landmark = getLandmarkById(id || '');
  
  // Additional visitor information
  const visitorInfo = {
    localLanguage: landmark?.location.state === "Tamil Nadu" ? "Tamil" : 
                   landmark?.location.state === "Kerala" ? "Malayalam" : 
                   landmark?.location.state === "Karnataka" ? "Kannada" : 
                   landmark?.location.state === "Punjab" ? "Punjabi" : 
                   landmark?.location.state === "West Bengal" ? "Bengali" : 
                   landmark?.location.state === "Maharashtra" ? "Marathi" : "Hindi",
    commonPhrases: ["Namaste (Hello)", "Dhanyavaad (Thank you)", "Kitna hai? (How much is it?)"],
    dressCode: landmark?.name.includes("Temple") || landmark?.name.includes("Mosque") || landmark?.name.includes("Golden") ? 
              "Modest clothing covering shoulders and knees is required" : 
              "Comfortable casual clothing recommended",
    bestMonths: landmark?.location.state.includes("Rajasthan") ? "October to March" : 
               landmark?.location.state.includes("Kerala") || landmark?.location.state.includes("Goa") ? "November to February" : 
               "October to March (avoid summer months)",
    photographyRules: landmark?.name.includes("Temple") ? "Photography allowed in outer areas only" : 
                     "Photography allowed, but flash photography may be restricted in some areas",
    festivalSeasons: landmark?.location.state === "Rajasthan" ? "Desert Festival (Feb), Gangaur Festival (Mar-Apr)" : 
                    landmark?.location.state === "Punjab" ? "Baisakhi (Apr), Lohri (Jan)" : 
                    landmark?.location.state === "West Bengal" ? "Durga Puja (Oct)" : 
                    "Diwali (Oct/Nov), Holi (Mar)"
  };
  
  if (!landmark) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Landmark not found</h2>
          <Link to="/explore" className="text-orange-500 hover:underline">
            Back to Explore
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link to={`/landmark/${id}`} className="flex items-center text-orange-500 hover:underline mb-2">
            <ArrowLeft size={16} className="mr-1" />
            Back to Overview
          </Link>
          <h1 className="text-3xl font-bold mb-2">{landmark.name} - Visitor Notes</h1>
          <div className="flex items-center text-gray-600 mb-4">
            <MapPin size={18} className="mr-1" />
            <span>{landmark.location.city}, {landmark.location.state}</span>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          {/* Opening & Closing Hours */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-blue-500 p-4 text-white">
              <h2 className="text-xl font-semibold flex items-center">
                <Clock size={20} className="mr-2" />
                Opening & Closing Hours
              </h2>
            </div>
            <div className="p-6">
              <div className="flex flex-col md:flex-row md:justify-between">
                <div className="mb-4 md:mb-0">
                  <h3 className="font-medium mb-2">Regular Hours:</h3>
                  <p className="text-gray-700">{landmark.openingHours.days}</p>
                  <p className="text-gray-700 font-medium">{landmark.openingHours.hours}</p>
                </div>
                <div>
                  <h3 className="font-medium mb-2">Special Notes:</h3>
                  <p className="text-gray-700">Last entry 30 minutes before closing</p>
                  <p className="text-gray-700">May close early during special events</p>
                </div>
              </div>
              <div className="mt-4 bg-blue-50 p-3 rounded-lg text-sm flex items-start">
                <AlertTriangle size={16} className="text-blue-600 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-blue-800">Hours may vary during holidays and festivals. Consider checking before your visit.</p>
              </div>
            </div>
          </div>
          
          {/* Best Time to Visit */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-green-500 p-4 text-white">
              <h2 className="text-xl font-semibold flex items-center">
                <Calendar size={20} className="mr-2" />
                Best Time to Visit
              </h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3">Best Months:</h3>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-gray-700">{visitorInfo.bestMonths}</p>
                    <div className="flex items-center mt-2 text-sm text-green-800">
                      <ThumbsUp size={14} className="mr-1" />
                      <span>Pleasant weather, ideal for sightseeing</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-3">Avoid:</h3>
                  <div className="bg-red-50 p-3 rounded-lg">
                    <p className="text-gray-700">June to August</p>
                    <div className="flex items-center mt-2 text-sm text-red-800">
                      <ThumbsDown size={14} className="mr-1" />
                      <span>Extreme heat or monsoon season</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <h3 className="font-medium mb-3">Best Time of Day:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-yellow-50 p-3 rounded-lg text-center">
                    <div className="flex justify-center mb-1">
                      <Sun size={20} className="text-yellow-600" />
                    </div>
                    <h4 className="font-medium">Morning</h4>
                    <p className="text-sm text-gray-600">Less crowded, better for photography</p>
                  </div>
                  <div className="bg-orange-50 p-3 rounded-lg text-center">
                    <div className="flex justify-center mb-1">
                      <Sun size={20} className="text-orange-600" />
                    </div>
                    <h4 className="font-medium">Evening</h4>
                    <p className="text-sm text-gray-600">Golden hour light, pleasant temperature</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg text-center">
                    <div className="flex justify-center mb-1">
                      <Cloud size={20} className="text-purple-600" />
                    </div>
                    <h4 className="font-medium">Festivals</h4>
                    <p className="text-sm text-gray-600">{visitorInfo.festivalSeasons}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Do's & Don'ts */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-amber-500 p-4 text-white">
              <h2 className="text-xl font-semibold">📌 Do's & Don'ts</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3 flex items-center text-green-600">
                    <Check size={18} className="mr-2" />
                    Do's
                  </h3>
                  <ul className="space-y-2">
                    {landmark.guidelines
                      .filter(g => !g.includes("not") && !g.includes("avoid") && !g.includes("prohibited"))
                      .map((guideline, index) => (
                        <li key={index} className="flex items-start">
                          <span className="inline-block h-2 w-2 bg-green-500 rounded-full mt-1.5 mr-2"></span>
                          <span className="text-gray-700">{guideline}</span>
                        </li>
                      ))}
                    <li className="flex items-start">
                      <span className="inline-block h-2 w-2 bg-green-500 rounded-full mt-1.5 mr-2"></span>
                      <span className="text-gray-700">Respect local customs and traditions</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-2 w-2 bg-green-500 rounded-full mt-1.5 mr-2"></span>
                      <span className="text-gray-700">Carry a water bottle and stay hydrated</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium mb-3 flex items-center text-red-600">
                    <X size={18} className="mr-2" />
                    Don'ts
                  </h3>
                  <ul className="space-y-2">
                    {landmark.guidelines
                      .filter(g => g.includes("not") || g.includes("avoid") || g.includes("prohibited"))
                      .map((guideline, index) => (
                        <li key={index} className="flex items-start">
                          <span className="inline-block h-2 w-2 bg-red-500 rounded-full mt-1.5 mr-2"></span>
                          <span className="text-gray-700">{guideline}</span>
                        </li>
                      ))}
                    <li className="flex items-start">
                      <span className="inline-block h-2 w-2 bg-red-500 rounded-full mt-1.5 mr-2"></span>
                      <span className="text-gray-700">Touch or climb on protected structures</span>
                    </li>
                    <li className="flex items-start">
                      <span className="inline-block h-2 w-2 bg-red-500 rounded-full mt-1.5 mr-2"></span>
                      <span className="text-gray-700">Litter or damage the site in any way</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          {/* Local Tips */}
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-purple-500 p-4 text-white">
              <h2 className="text-xl font-semibold">🧣 Local Tips</h2>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3 flex items-center">
                    <Languages size={18} className="text-purple-600 mr-2" />
                    Language
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">
                      Local language: <span className="font-medium">{visitorInfo.localLanguage}</span>
                    </p>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-600 font-medium">Useful phrases:</p>
                      {visitorInfo.commonPhrases.map((phrase, index) => (
                        <p key={index} className="text-sm text-gray-600">{phrase}</p>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-3 flex items-center">
                    <Camera size={18} className="text-purple-600 mr-2" />
                    Photography
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-gray-700 mb-2">{visitorInfo.photographyRules}</p>
                    <p className="text-sm text-gray-600">Sunrise and sunset offer the best lighting for photography at this location.</p>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <h3 className="font-medium mb-3">Dress Code</h3>
                  <div className="bg-amber-50 p-4 rounded-lg">
                    <p className="text-gray-700">{visitorInfo.dressCode}</p>
                    <div className="mt-2 text-sm text-amber-800 flex items-start">
                      <AlertTriangle size={14} className="mr-2 flex-shrink-0 mt-0.5" />
                      <p>Religious sites require more conservative attire. Bring a scarf or shawl to cover your head when necessary.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotesPage;
