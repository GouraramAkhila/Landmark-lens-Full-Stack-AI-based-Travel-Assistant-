import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bus, Car, ExternalLink, MapPin, Plane, TrainTrack } from 'lucide-react';
import { getLandmarkById } from '../data/landmarks';
import useGeolocation from '../hooks/useGeolocation';

const TravelInfoPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const landmark = getLandmarkById(id || '');
  const { location: userLocation, loading: locationLoading } = useGeolocation();
  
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

  const calculateDistance = () => {
    if (!userLocation) return 'Enable location to see distance';
    
    // Simple distance calculation using Haversine formula
    const toRad = (value: number) => (value * Math.PI) / 180;
    const R = 6371; // Earth radius in km
    const dLat = toRad(landmark.location.coordinates.lat - userLocation.lat);
    const dLon = toRad(landmark.location.coordinates.lng - userLocation.lng);
    const lat1 = toRad(userLocation.lat);
    const lat2 = toRad(landmark.location.coordinates.lat);
    
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.sin(dLon/2) * Math.sin(dLon/2) * Math.cos(lat1) * Math.cos(lat2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    
    return `${distance.toFixed(1)} km from your location`;
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Link to={`/landmark/${id}`} className="flex items-center text-orange-500 hover:underline mb-2">
            <ArrowLeft size={16} className="mr-1" />
            Back to Overview
          </Link>
          <h1 className="text-3xl font-bold mb-2">{landmark.name} - Travel Information</h1>
          <div className="flex items-center text-gray-600 mb-4">
            <MapPin size={18} className="mr-1" />
            <span>{landmark.location.city}, {landmark.location.state}</span>
          </div>
          
          {/* Distance from user */}
          <div className="bg-orange-50 rounded-lg p-4 mb-6 flex items-center">
            <div className="bg-orange-100 p-2 rounded-full mr-3">
              <MapPin size={20} className="text-orange-600" />
            </div>
            <div>
              <h3 className="font-medium">Distance</h3>
              <p className="text-gray-700">
                {locationLoading ? 'Calculating...' : calculateDistance()}
              </p>
            </div>
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-xl shadow-md overflow-hidden"
        >
          {/* Routes Available Section */}
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold mb-4">🛣️ Routes Available</h2>
            <div className="space-y-4">
              {/* TrainTrack */}
              <div className="card bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <TrainTrack size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">By TrainTrack</h3>
                    <p className="text-gray-700 text-sm mb-2">{landmark.transportOptions.rail}</p>
                    <a 
                      href="https://www.irctc.co.in" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-blue-600 text-sm flex items-center hover:underline"
                    >
                      Book train tickets on IRCTC
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Bus */}
              <div className="card bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-full mr-3">
                    <Bus size={20} className="text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">By Bus</h3>
                    <p className="text-gray-700 text-sm mb-2">Regular bus services available from nearby cities to {landmark.location.city}</p>
                    <a 
                      href="https://www.redbus.in" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-blue-600 text-sm flex items-center hover:underline"
                    >
                      Book bus tickets on RedBus
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Car */}
              <div className="card bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-red-100 p-2 rounded-full mr-3">
                    <Car size={20} className="text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">By Car</h3>
                    <p className="text-gray-700 text-sm mb-2">{landmark.transportOptions.road}</p>
                    <div className="flex gap-2">
                      <a 
                        href={`https://www.google.com/maps/dir/?api=1&destination=${landmark.location.coordinates.lat},${landmark.location.coordinates.lng}`}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-blue-600 text-sm flex items-center hover:underline"
                      >
                        Get directions
                        <ExternalLink size={12} className="ml-1" />
                      </a>
                      <span className="text-gray-400">|</span>
                      <a 
                        href="https://www.zoomcar.com" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-blue-600 text-sm flex items-center hover:underline"
                      >
                        Rent a car
                        <ExternalLink size={12} className="ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Flight */}
              <div className="card bg-gray-50 p-4 rounded-lg">
                <div className="flex items-start">
                  <div className="bg-purple-100 p-2 rounded-full mr-3">
                    <Plane size={20} className="text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium">By Flight</h3>
                    <p className="text-gray-700 text-sm mb-2">{landmark.transportOptions.air}</p>
                    <a 
                      href="https://www.makemytrip.com/flights/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-blue-600 text-sm flex items-center hover:underline"
                    >
                      Book flight tickets on MakeMyTrip
                      <ExternalLink size={12} className="ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Ticket Booking Links */}
          <div className="p-6 border-b">
            <h2 className="text-xl font-semibold mb-4">🔗 Ticket Booking Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <a 
                href="https://www.irctc.co.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-blue-50 hover:bg-blue-100 p-4 rounded-lg text-center transition"
              >
                <div className="font-medium mb-1">IRCTC</div>
                <div className="text-sm text-gray-600">Indian Railways</div>
              </a>
              
              <a 
                href="https://www.redbus.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-red-50 hover:bg-red-100 p-4 rounded-lg text-center transition"
              >
                <div className="font-medium mb-1">RedBus</div>
                <div className="text-sm text-gray-600">Bus Tickets</div>
              </a>
              
              <a 
                href="https://www.makemytrip.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-indigo-50 hover:bg-indigo-100 p-4 rounded-lg text-center transition"
              >
                <div className="font-medium mb-1">MakeMyTrip</div>
                <div className="text-sm text-gray-600">Flights, Hotels & More</div>
              </a>
            </div>
          </div>
          
          {/* App Launch Buttons */}
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">🔘 Launch Apps</h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=${landmark.name} ${landmark.location.city}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-100 hover:bg-gray-200 rounded-lg p-3 text-center transition"
              >
                <div className="text-sm font-medium">Google Maps</div>
              </a>
              
              <a 
                href="https://m.uber.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-100 hover:bg-gray-200 rounded-lg p-3 text-center transition"
              >
                <div className="text-sm font-medium">Uber</div>
              </a>
              
              <a 
                href="https://book.olacabs.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-100 hover:bg-gray-200 rounded-lg p-3 text-center transition"
              >
                <div className="text-sm font-medium">Ola</div>
              </a>
              
              <a 
                href="https://www.irctc.co.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-100 hover:bg-gray-200 rounded-lg p-3 text-center transition"
              >
                <div className="text-sm font-medium">IRCTC App</div>
              </a>
              
              <a 
                href="https://www.makemytrip.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-gray-100 hover:bg-gray-200 rounded-lg p-3 text-center transition"
              >
                <div className="text-sm font-medium">MakeMyTrip App</div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TravelInfoPage;
