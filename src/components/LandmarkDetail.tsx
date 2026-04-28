import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Calendar, Car, Clock, DollarSign, ExternalLink, Hotel, MapPin, Phone, Plane, Star, TrainFront, Utensils } from 'lucide-react';
import { Landmark } from '../types';
import LandmarkMap from './LandmarkMap';

interface LandmarkDetailProps {
  landmark: Landmark;
  userLocation?: {
    lat: number;
    lng: number;
  } | null;
}

const LandmarkDetail: React.FC<LandmarkDetailProps> = ({ landmark, userLocation }) => {
  const [activeTab, setActiveTab] = useState<'info' | 'booking'>('info');

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Hero Image */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={landmark.imageUrl}
          alt={landmark.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <h1 className="text-3xl font-bold mb-1">{landmark.name}</h1>
          <div className="flex items-center text-white/90">
            <MapPin size={16} className="mr-1" />
            <span>{landmark.location.city}, {landmark.location.state}</span>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="flex">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 px-6 font-medium text-sm ${
              activeTab === 'info'
                ? 'border-b-2 border-orange-500 text-orange-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            About & Information
          </button>
          <button
            onClick={() => setActiveTab('booking')}
            className={`py-3 px-6 font-medium text-sm ${
              activeTab === 'booking'
                ? 'border-b-2 border-orange-500 text-orange-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Book Services
          </button>
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'info' ? (
        <div className="p-6">
          {/* Description and History */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">About {landmark.name}</h2>
            <p className="text-gray-700 mb-4">{landmark.description}</p>
            <h3 className="text-lg font-medium mb-2">History</h3>
            <p className="text-gray-700">{landmark.history}</p>
          </div>

          {/* Opening Hours & Timing - Enhanced and Separated */}
          <div className="mb-8 bg-orange-50 p-5 rounded-lg">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Clock className="text-orange-500 mr-2" size={20} />
              Opening Hours & Best Time to Visit
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center mb-2">
                  <Clock className="text-orange-500 mr-2" size={18} />
                  <h3 className="font-medium">Regular Hours</h3>
                </div>
                <p className="text-gray-700">{landmark.openingHours.days}</p>
                <p className="text-gray-700 font-medium">{landmark.openingHours.hours}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <div className="flex items-center mb-2">
                  <Calendar className="text-orange-500 mr-2" size={18} />
                  <h3 className="font-medium">Best Time to Visit</h3>
                </div>
                <p className="text-gray-700">October to March (Pleasant Weather)</p>
                <p className="text-gray-700 text-sm">Avoid summer months (April-June) due to extreme heat</p>
              </div>
            </div>
            <div className="mt-3 text-sm text-orange-700 flex items-start">
              <AlertTriangle size={16} className="mr-2 flex-shrink-0 mt-0.5" />
              <p>Timings may vary during public holidays and festivals. Consider checking before visiting.</p>
            </div>
          </div>

          {/* Key Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <Calendar className="text-gray-600 mr-2" size={18} />
                <h3 className="font-medium">Year Built</h3>
              </div>
              <p className="text-gray-700">{landmark.yearBuilt}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center mb-2">
                <DollarSign className="text-gray-600 mr-2" size={18} />
                <h3 className="font-medium">Entry Fee</h3>
              </div>
              <p className="text-gray-700">{landmark.estimatedCost}</p>
            </div>
          </div>

          {/* Map */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Location</h2>
            <div className="h-64 rounded-lg overflow-hidden">
              <LandmarkMap
                position={[landmark.location.coordinates.lat, landmark.location.coordinates.lng]}
                name={landmark.name}
              />
            </div>
          </div>

          {/* Travel Information */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">How to Reach</h2>
            <div className="space-y-4">
              <div className="flex">
                <div className="flex-shrink-0 mr-3">
                  <div className="bg-gray-100 p-2 rounded-full">
                    <Car size={20} className="text-gray-700" />
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-1">By Road</h3>
                  <p className="text-gray-700 text-sm">{landmark.transportOptions.road}</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 mr-3">
                  <div className="bg-gray-100 p-2 rounded-full">
                    <TrainFront size={20} className="text-gray-700" />
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-1">By Rail</h3>
                  <p className="text-gray-700 text-sm">{landmark.transportOptions.rail}</p>
                </div>
              </div>
              <div className="flex">
                <div className="flex-shrink-0 mr-3">
                  <div className="bg-gray-100 p-2 rounded-full">
                    <Plane size={20} className="text-gray-700" />
                  </div>
                </div>
                <div>
                  <h3 className="font-medium mb-1">By Air</h3>
                  <p className="text-gray-700 text-sm">{landmark.transportOptions.air}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Nearby Attractions */}
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Nearby Attractions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {landmark.nearbyAttractions.map((attraction, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-3">
                  <h3 className="font-medium">{attraction.name}</h3>
                  <div className="flex justify-between text-sm text-gray-600 mt-1">
                    <span>{attraction.type}</span>
                    <span>{attraction.distance}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Guidelines */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Visitor Guidelines</h2>
            <div className="bg-amber-50 rounded-lg p-4">
              <div className="flex mb-3">
                <AlertTriangle size={20} className="text-amber-600 mr-2 flex-shrink-0" />
                <h3 className="font-medium">Important things to know</h3>
              </div>
              <ul className="space-y-2">
                {landmark.guidelines.map((guideline, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block h-2 w-2 bg-amber-500 rounded-full mt-1.5 mr-2"></span>
                    <span className="text-gray-700 text-sm">{guideline}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-6">
          {/* Accommodation Booking - Clear Section */}
          <div className="mb-8 border-b pb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Hotel size={20} className="text-orange-500 mr-2" />
              Accommodation
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                className="border border-gray-200 rounded-lg p-4"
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
                <p className="text-sm text-gray-600 mb-2">Luxury hotel with traditional decor, 1.2 km from {landmark.name}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800">₹5,999/night</span>
                  <a 
                    href={`https://www.makemytrip.com/hotels/hotel-listing/?locusId=CITY_${landmark.location.city.toUpperCase()}&locusType=city&checkin=2025-07-15&checkout=2025-07-17&roomStayQualifier=2e0e&reference=hotel&type=city`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-blue-600 transition"
                  >
                    Book Now
                    <ExternalLink size={12} className="ml-1" />
                  </a>
                </div>
              </motion.div>
              
              <motion.div
                whileHover={{ y: -4, boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}
                className="border border-gray-200 rounded-lg p-4"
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
                <p className="text-sm text-gray-600 mb-2">Budget-friendly accommodation, 1.8 km from {landmark.name}</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-gray-800">₹2,499/night</span>
                  <a 
                    href={`https://www.oyorooms.com/search?location=${landmark.location.city}`}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="bg-blue-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-blue-600 transition"
                  >
                    Book Now
                    <ExternalLink size={12} className="ml-1" />
                  </a>
                </div>
              </motion.div>
              
              <div className="sm:col-span-2">
                <a 
                  href={`https://www.booking.com/searchresults.html?ss=${encodeURIComponent(landmark.name + ' ' + landmark.location.city)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-sm flex items-center justify-center hover:underline"
                >
                  View all accommodation options near {landmark.name}
                  <ExternalLink size={12} className="ml-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Transport Booking - Clear Section */}
          <div className="mb-8 border-b pb-8">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Car size={20} className="text-orange-500 mr-2" />
              Transportation
            </h2>
            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Plane size={18} className="text-gray-700 mr-2" />
                  <h3 className="font-medium">Flight Tickets</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Book flights to {landmark.location.city} from major cities</p>
                <div className="flex gap-2">
                  <a 
                    href={`https://www.makemytrip.com/flights/airlines-to-${landmark.location.city.toLowerCase()}-${landmark.location.state.toLowerCase().replace(/\s+/g, '-')}.html`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-blue-600 transition"
                  >
                    MakeMyTrip
                  </a>
                  <a 
                    href={`https://www.skyscanner.co.in/flights-to/${landmark.location.city.slice(0, 3).toLowerCase()}/${landmark.location.city.toLowerCase()}-${landmark.location.state.toLowerCase().replace(/\s+/g, '-')}-airports/cheap-flights-to-${landmark.location.city.toLowerCase()}-${landmark.location.state.toLowerCase().replace(/\s+/g, '-')}.html`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-gray-600 transition"
                  >
                    Skyscanner
                  </a>
                </div>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <TrainFront size={18} className="text-gray-700 mr-2" />
                  <h3 className="font-medium">Train Tickets</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Book train tickets to {landmark.location.city} station</p>
                <div className="flex gap-2">
                  <a 
                    href="https://www.irctc.co.in/nget/train-search"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-blue-600 transition"
                  >
                    IRCTC
                  </a>
                  <a 
                    href={`https://www.confirmtkt.com/rbooking/trains-between-stations/${landmark.location.city.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-gray-600 transition"
                  >
                    Confirm TKT
                  </a>
                </div>
              </div>
              
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Car size={18} className="text-gray-700 mr-2" />
                  <h3 className="font-medium">Local Transport</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">Book taxis, autos or rent vehicles in {landmark.location.city}</p>
                <div className="flex gap-2">
                  <a 
                    href="https://m.uber.com/looking"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-gray-800 transition"
                  >
                    Uber
                  </a>
                  <a 
                    href="https://www.olacabs.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-green-600 transition"
                  >
                    Ola
                  </a>
                  <a 
                    href={`https://www.zoomcar.com/in/mumbai/search?lat=19.0759899&lng=72.8776559&city=${landmark.location.city.toLowerCase()}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-yellow-500 text-white text-sm px-3 py-1 rounded-md flex items-center hover:bg-yellow-600 transition"
                  >
                    Rent Vehicle
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Food Options - Clear Section */}
          <div>
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Utensils size={20} className="text-orange-500 mr-2" />
              Food & Restaurants
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {landmark.restaurants.map((restaurant, index) => (
                <motion.div 
                  key={index} 
                  className="border border-gray-200 rounded-lg p-4"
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
                      href={`https://www.zomato.com/search?q=${encodeURIComponent(restaurant.name + ' ' + landmark.location.city)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-500 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-red-600 transition"
                    >
                      Zomato
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                    <a 
                      href={`https://www.swiggy.com/search?query=${encodeURIComponent(restaurant.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-orange-500 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-orange-600 transition"
                    >
                      Swiggy
                      <ExternalLink size={10} className="ml-1" />
                    </a>
                    <a 
                      href={`tel:+91-${Math.floor(Math.random() * 9000000000) + 1000000000}`}
                      className="bg-blue-500 text-white text-xs px-2 py-1 rounded flex items-center flex-1 justify-center hover:bg-blue-600 transition"
                    >
                      <Phone size={10} className="mr-1" />
                      Call
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandmarkDetail;
