import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { landmarks } from '../data/landmarks';
import { ArrowLeft, ArrowRight, CalendarClock, Car, Clock, DollarSign, ExternalLink, Hotel, MapPin, Phone, Plane, Star, TrainFront, Upload, Utensils } from 'lucide-react';
import useGeolocation from '../hooks/useGeolocation';

const RecognitionErrorPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedLandmark, setSelectedLandmark] = useState(landmarks[0]);
  const { location: userLocation } = useGeolocation();
  
  // Simulated distances based on user location
  const getSimulatedDistance = () => {
    if (!userLocation) return "Calculating...";
    // Simple distance simulation - would be actual calculation in production
    const distances = ["234 km", "543 km", "112 km", "789 km", "321 km"];
    return distances[Math.floor(Math.random() * distances.length)];
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto"
      >
        {/* Header */}
        <div className="mb-8">
          <button 
            onClick={() => navigate('/upload')} 
            className="flex items-center text-gray-600 hover:text-orange-500 mb-4"
          >
            <ArrowLeft size={16} className="mr-1" />
            Back to Upload
          </button>
          
          <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-md mb-8">
            <h2 className="text-lg font-semibold text-orange-800 mb-2">Image Recognition Inconclusive</h2>
            <p className="text-orange-700">
              We couldn't confidently identify the landmark in your image. This might be due to image quality, 
              lighting conditions, or the landmark may not be in our database yet.
            </p>
            <p className="text-orange-700 mt-2">
              Here are some popular Indian landmarks you might be interested in exploring instead:
            </p>
          </div>
        </div>

        {/* Landmark Selection - Cards instead of photos */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {landmarks.map(landmark => (
            <motion.div
              key={landmark.id}
              whileHover={{ y: -5 }}
              className={`cursor-pointer rounded-lg overflow-hidden border ${
                selectedLandmark.id === landmark.id 
                  ? 'border-orange-500 bg-orange-50' 
                  : 'border-gray-200 bg-white'
              } transition-all shadow-sm hover:shadow-md`}
              onClick={() => setSelectedLandmark(landmark)}
            >
              <div className="p-3">
                <h3 className={`font-medium ${selectedLandmark.id === landmark.id ? 'text-orange-700' : 'text-gray-800'}`}>
                  {landmark.name}
                </h3>
                <div className="flex items-center text-sm mt-1 text-gray-500">
                  <MapPin size={12} className="mr-1" />
                  <span>{landmark.location.city}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Header Card */}
          <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 text-white">
            <h1 className="text-3xl font-bold mb-2">{selectedLandmark.name}</h1>
            <div className="flex items-center text-white/90">
              <MapPin size={16} className="mr-1" />
              <span>{selectedLandmark.location.city}, {selectedLandmark.location.state}</span>
            </div>
            <p className="mt-3 text-white/90 max-w-3xl">
              {selectedLandmark.description}
            </p>
          </div>

          <div className="p-6">
            {/* Overview Section */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Overview</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <CalendarClock className="text-gray-500 mr-2" size={18} />
                    <h3 className="font-medium">Year Built</h3>
                  </div>
                  <p className="text-gray-700">{selectedLandmark.yearBuilt}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <DollarSign className="text-gray-500 mr-2" size={18} />
                    <h3 className="font-medium">Entry Fee</h3>
                  </div>
                  <p className="text-gray-700">{selectedLandmark.estimatedCost}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <Clock className="text-gray-500 mr-2" size={18} />
                    <h3 className="font-medium">Opening Hours</h3>
                  </div>
                  <p className="text-gray-700">{selectedLandmark.openingHours.days}</p>
                  <p className="text-gray-700">{selectedLandmark.openingHours.hours}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center mb-2">
                    <MapPin className="text-gray-500 mr-2" size={18} />
                    <h3 className="font-medium">Coordinates</h3>
                  </div>
                  <p className="text-gray-700">
                    {selectedLandmark.location.coordinates.lat.toFixed(4)}, {selectedLandmark.location.coordinates.lng.toFixed(4)}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${selectedLandmark.location.coordinates.lat},${selectedLandmark.location.coordinates.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 flex items-center text-sm mt-1 hover:underline"
                  >
                    Open in Google Maps
                    <ExternalLink size={12} className="ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Travel Information */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Plane size={20} className="text-orange-500 mr-2" />
                Travel Information
              </h2>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-blue-800 flex items-center">
                  <MapPin size={16} className="mr-2" />
                  {userLocation ? `Your are approximately ${getSimulatedDistance()} away from ${selectedLandmark.name}` : 
                  'Enable location services to see your distance from this landmark'}
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <TrainFront size={18} className="text-gray-700 mr-2" />
                    <h3 className="font-medium">By Train</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{selectedLandmark.transportOptions.rail}</p>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href="https://www.irctc.co.in/nget/train-search" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-blue-600 transition"
                    >
                      Book via IRCTC
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                    <a 
                      href={`https://www.makemytrip.com/railways/trains-to-${selectedLandmark.location.city.toLowerCase()}-${selectedLandmark.location.state.toLowerCase().replace(/\s+/g, '-')}.html`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-700 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-blue-800 transition"
                    >
                      MakeMyTrip
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <Plane size={18} className="text-gray-700 mr-2" />
                    <h3 className="font-medium">By Air</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{selectedLandmark.transportOptions.air}</p>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href={`https://www.makemytrip.com/flights/airlines-to-${selectedLandmark.location.city.toLowerCase()}-${selectedLandmark.location.state.toLowerCase().replace(/\s+/g, '-')}.html`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-700 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-blue-800 transition"
                    >
                      MakeMyTrip
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                    <a 
                      href="https://www.goindigo.in" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-indigo-600 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-indigo-700 transition"
                    >
                      IndiGo
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                    <a 
                      href="https://www.airasia.co.in" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-600 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-red-700 transition"
                    >
                      AirAsia
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
                
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <Car size={18} className="text-gray-700 mr-2" />
                    <h3 className="font-medium">By Road</h3>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{selectedLandmark.transportOptions.road}</p>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href="https://m.uber.com/looking" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-black text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-gray-800 transition"
                    >
                      Uber
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                    <a 
                      href="https://www.olacabs.com" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-green-700 transition"
                    >
                      Ola
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                    <a 
                      href="https://www.redbus.in" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-600 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-red-700 transition"
                    >
                      RedBus
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Accommodation */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Hotel size={20} className="text-orange-500 mr-2" />
                Accommodation
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <motion.div
                  whileHover={{ y: -4 }}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium">The Heritage Hotel</h3>
                    <div className="flex items-center text-amber-500">
                      <Star size={14} className="fill-current" />
                      <Star size={14} className="fill-current" />
                      <Star size={14} className="fill-current" />
                      <Star size={14} className="fill-current" />
                      <Star size={14} className="fill-current text-gray-300" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Luxury hotel with traditional decor, 1.2 km from {selectedLandmark.name}</p>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-gray-800">₹5,999/night</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href={`https://www.makemytrip.com/hotels/hotel-listing/?locusId=CITY_${selectedLandmark.location.city.toUpperCase()}&locusType=city&checkin=2025-07-15&checkout=2025-07-17&roomStayQualifier=2e0e&reference=hotel&type=city`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-700 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-blue-800 transition"
                    >
                      MakeMyTrip
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                    <a 
                      href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(selectedLandmark.name + ' ' + selectedLandmark.location.city)}`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-500 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-blue-600 transition"
                    >
                      Booking.com
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                    <a 
                      href="https://www.agoda.com" 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-purple-600 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-purple-700 transition"
                    >
                      Agoda
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                  </div>
                </motion.div>
                
                <motion.div
                  whileHover={{ y: -4 }}
                  className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-medium">Traveller's Inn</h3>
                    <div className="flex items-center text-amber-500">
                      <Star size={14} className="fill-current" />
                      <Star size={14} className="fill-current" />
                      <Star size={14} className="fill-current" />
                      <Star size={14} className="text-gray-300" />
                      <Star size={14} className="text-gray-300" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Budget-friendly accommodation, 1.8 km from {selectedLandmark.name}</p>
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-gray-800">₹2,499/night</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a 
                      href={`https://www.oyorooms.com/search?location=${selectedLandmark.location.city}`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-600 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-red-700 transition"
                    >
                      OYO
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                    <a 
                      href={`https://www.goibibo.com/hotels/hotels-in-${selectedLandmark.location.city.toLowerCase()}-ct/`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-yellow-500 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-yellow-600 transition"
                    >
                      Goibibo
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                    <a 
                      href={`https://www.trivago.in/en-IN/lm/hotels-${selectedLandmark.location.city.toLowerCase()}-india`} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-400 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-blue-500 transition"
                    >
                      Trivago
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                  </div>
                </motion.div>
                
                <div className="sm:col-span-2">
                  <a 
                    href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(selectedLandmark.name)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 text-sm flex items-center justify-center hover:underline"
                  >
                    View all accommodation options near {selectedLandmark.name}
                    <ExternalLink size={12} className="ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Restaurants */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center">
                <Utensils size={20} className="text-orange-500 mr-2" />
                Restaurants
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedLandmark.restaurants.map((restaurant, index) => (
                  <motion.div 
                    key={index} 
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-all"
                    whileHover={{ y: -3 }}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className="font-medium">{restaurant.name}</h3>
                      <div className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full">
                        {restaurant.rating}/5
                      </div>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 mt-1 mb-3">
                      <span>{restaurant.cuisine}</span>
                      <span>{restaurant.distance}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <a 
                        href={`https://www.zomato.com/search?q=${encodeURIComponent(restaurant.name + ' ' + selectedLandmark.location.city)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-red-500 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-red-600 transition"
                      >
                        Order on Zomato
                        <ExternalLink size={10} className="ml-1" />
                      </a>
                      <a 
                        href={`https://www.swiggy.com/search?query=${encodeURIComponent(restaurant.name)}`} 
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-orange-500 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-orange-600 transition"
                      >
                        Order on Swiggy
                        <ExternalLink size={10} className="ml-1" />
                      </a>
                      <a 
                        href={`tel:+91-${Math.floor(Math.random() * 9000000000) + 1000000000}`}
                        className="bg-blue-500 text-white text-xs px-2 py-1 rounded flex items-center justify-center hover:bg-blue-600 transition"
                      >
                        <Phone size={10} className="mr-1" />
                        Call
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Nearby Places */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Nearby Attractions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedLandmark.nearbyAttractions.map((attraction, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-medium">{attraction.name}</h3>
                      <span className="bg-purple-50 text-purple-700 text-xs px-2 py-0.5 rounded-full">
                        {attraction.type}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600 mb-3">
                      <span>{attraction.distance} from {selectedLandmark.name}</span>
                    </div>
                    <a 
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(attraction.name + ' ' + selectedLandmark.location.city)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 flex items-center text-sm hover:underline"
                    >
                      View on Google Maps
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {/* Visitor Guidelines */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Visitor Guidelines</h2>
              <div className="bg-amber-50 rounded-lg p-4">
                <div className="mb-3">
                  <h3 className="font-medium mb-2">Important things to know</h3>
                  <ul className="space-y-2">
                    {selectedLandmark.guidelines.map((guideline, index) => (
                      <li key={index} className="flex items-start">
                        <span className="inline-block h-2 w-2 bg-amber-500 rounded-full mt-1.5 mr-2"></span>
                        <span className="text-gray-700 text-sm">{guideline}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Best time to visit</h3>
                  <p className="text-gray-700 text-sm">
                    October to March is generally the best time to visit when the weather is pleasant.
                    Avoid summer months (April-June) due to extreme heat, unless you prefer fewer crowds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Try Again CTA */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate('/upload')}
            className="px-6 py-3 bg-orange-500 text-white rounded-md inline-flex items-center font-medium hover:bg-orange-600 transition"
          >
            <Upload size={18} className="mr-2" />
            Try Another Image
          </button>
          
          <p className="text-gray-600 mt-2 text-sm">
            Our AI is constantly learning! Try uploading a clearer image or from a different angle.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default RecognitionErrorPage;
