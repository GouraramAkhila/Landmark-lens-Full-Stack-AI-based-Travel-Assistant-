import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Camera, Clock, ExternalLink, MapPin } from 'lucide-react';
import { getLandmarkById } from '../data/landmarks';

const NearbyPlacesPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const landmark = getLandmarkById(id || '');
  
  // Enhanced nearby places data
  const nearbyPlaces = landmark?.nearbyAttractions || [];
  
  // Additional places data with more details
  const additionalPlaces = [
    {
      name: "Local Heritage Museum",
      type: "Museum",
      description: "Explore the rich cultural heritage of the region through artifacts, photographs, and interactive exhibits.",
      distance: "3.5 km",
      timeNeeded: "2-3 hours",
      entryFee: "₹100 for adults, ₹50 for children",
      imageUrl: "https://images.unsplash.com/photo-1563551937096-3de832e0cabc?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Handicraft Market",
      type: "Shopping",
      description: "Browse through traditional handicrafts, textiles, and souvenirs made by local artisans.",
      distance: "2.2 km",
      timeNeeded: "1-2 hours",
      entryFee: "Free",
      imageUrl: "https://images.unsplash.com/photo-1555401328-65fbc376038f?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Riverside Promenade",
      type: "Leisure",
      description: "Take a relaxing walk along the scenic riverside path with beautiful views and food stalls.",
      distance: "1.8 km",
      timeNeeded: "1 hour",
      entryFee: "Free",
      imageUrl: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1000&auto=format&fit=crop"
    }
  ];
  
  // Combine both arrays and ensure we have images
  const allPlaces = [
    ...nearbyPlaces.map((place, index) => ({
      ...place,
      description: `A popular ${place.type.toLowerCase()} near ${landmark?.name}.`,
      timeNeeded: ["1-2 hours", "2-3 hours", "30-45 minutes", "1 hour"][index % 4],
      entryFee: index % 2 === 0 ? "₹100 per person" : "Free entry",
      imageUrl: `https://images.unsplash.com/photo-${1550000000000 + index * 10000}?q=80&w=1000&auto=format&fit=crop`
    })),
    ...additionalPlaces
  ];
  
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
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <Link to={`/landmark/${id}`} className="flex items-center text-orange-500 hover:underline mb-2">
            <ArrowLeft size={16} className="mr-1" />
            Back to Overview
          </Link>
          <h1 className="text-3xl font-bold mb-2">{landmark.name} - Nearby Places</h1>
          <div className="flex items-center text-gray-600 mb-4">
            <MapPin size={18} className="mr-1" />
            <span>{landmark.location.city}, {landmark.location.state}</span>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-xl font-semibold mb-4">📸 Popular Tourist Places Around {landmark.name}</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allPlaces.map((place, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={place.imageUrl || `https://images.unsplash.com/photo-${1580000000000 + index * 10000}?q=80&w=1000&auto=format&fit=crop`} 
                    alt={place.name} 
                    className="w-full h-full object-cover transition-transform hover:scale-105 duration-500"
                    onError={(e) => {
                      // Fallback image if the dynamic URL fails
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1500835556837-99ac94a94552?q=80&w=1000&auto=format&fit=crop";
                    }}
                  />
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold">{place.name}</h3>
                      <p className="text-xs text-gray-500">{place.type}</p>
                    </div>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded-full">
                      {place.distance}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-3">
                    {place.description}
                  </p>
                  
                  <div className="flex justify-between items-center text-xs text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Clock size={12} className="mr-1" />
                      <span>{place.timeNeeded}</span>
                    </div>
                    <div>{place.entryFee}</div>
                  </div>
                  
                  <div className="flex justify-between">
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name + ' ' + landmark.location.city)}`}
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-blue-500 text-white text-sm px-3 py-1 rounded flex items-center hover:bg-blue-600 transition flex-1 justify-center mr-2"
                    >
                      View on Maps
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                    <a 
                      href={`https://www.tripadvisor.in/Search?q=${encodeURIComponent(place.name + ' ' + landmark.location.city)}`}
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="bg-green-500 text-white text-sm px-3 py-1 rounded flex items-center hover:bg-green-600 transition flex-1 justify-center"
                    >
                      Reviews
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 bg-blue-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Camera size={20} className="text-blue-500 mr-2" />
              Plan Your Day Trip
            </h2>
            <p className="text-gray-700 mb-4">
              These attractions can be visited in a single day from {landmark.name}. Consider hiring a local guide or joining a tour for the best experience.
            </p>
            <div className="flex gap-4">
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${landmark.location.coordinates.lat},${landmark.location.coordinates.lng}`}
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-600 transition"
              >
                Get Directions
                <ExternalLink size={16} className="ml-2" />
              </a>
              <a 
                href="https://www.tripadvisor.in/Attractions" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center hover:bg-green-600 transition"
              >
                Find Tours
                <ExternalLink size={16} className="ml-2" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NearbyPlacesPage;
