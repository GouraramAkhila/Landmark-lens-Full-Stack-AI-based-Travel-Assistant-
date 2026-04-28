import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, MapPin, Star } from 'lucide-react';
import { getLandmarkById } from '../data/landmarks';

const AccommodationPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const landmark = getLandmarkById(id || '');
  
  // Mock data for hotels
  const hotels = [
    {
      name: "The Heritage Palace",
      rating: 4.8,
      price: "₹12,000 - ₹18,000",
      type: "5-star Luxury",
      distance: "1.2 km from " + (landmark?.name || ""),
      amenities: ["Swimming Pool", "Spa", "Restaurant", "Free WiFi", "Airport Shuttle"],
      imageUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "City Center Inn",
      rating: 4.2,
      price: "₹5,000 - ₹8,000",
      type: "4-star Business Hotel",
      distance: "0.8 km from " + (landmark?.name || ""),
      amenities: ["Restaurant", "Free WiFi", "Business Center", "Room Service"],
      imageUrl: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Budget Stay Inn",
      rating: 3.9,
      price: "₹2,000 - ₹4,000",
      type: "3-star Budget Hotel",
      distance: "1.5 km from " + (landmark?.name || ""),
      amenities: ["Free WiFi", "Air Conditioning", "TV", "24-hour Reception"],
      imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Traveller's Hostel",
      rating: 4.3,
      price: "₹800 - ₹1,500",
      type: "Hostel",
      distance: "2.0 km from " + (landmark?.name || ""),
      amenities: ["Free WiFi", "Shared Kitchen", "Lockers", "Common Area"],
      imageUrl: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Homestay Experience",
      rating: 4.7,
      price: "₹3,500 - ₹5,000",
      type: "Homestay",
      distance: "1.8 km from " + (landmark?.name || ""),
      amenities: ["Free WiFi", "Kitchen", "Local Experience", "Homemade Food"],
      imageUrl: "https://images.unsplash.com/photo-1501876725168-00c445821c9e?q=80&w=1000&auto=format&fit=crop"
    }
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
          <h1 className="text-3xl font-bold mb-2">{landmark.name} - Accommodation</h1>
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
          <h2 className="text-xl font-semibold mb-4">🏨 Top-rated Hotels Nearby</h2>
          
          <div className="space-y-6">
            {hotels.map((hotel, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 h-48 md:h-auto">
                    <img 
                      src={hotel.imageUrl} 
                      alt={hotel.name} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-2/3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg font-bold mb-1">{hotel.name}</h3>
                        <p className="text-gray-600 text-sm mb-2">{hotel.type} • {hotel.distance}</p>
                      </div>
                      <div className="flex items-center bg-green-50 px-2 py-1 rounded text-sm">
                        <Star size={14} className="text-yellow-500 mr-1 fill-current" />
                        <span className="font-medium">{hotel.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {hotel.amenities.map((amenity, i) => (
                        <span key={i} className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded">
                          {amenity}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="text-orange-600 font-bold">{hotel.price}</div>
                      <div className="flex gap-2">
                        <a 
                          href="https://www.oyorooms.com" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="bg-red-500 text-white text-sm px-3 py-1 rounded flex items-center hover:bg-red-600 transition"
                        >
                          Book on OYO
                          <ExternalLink size={12} className="ml-1" />
                        </a>
                        <a 
                          href="https://www.makemytrip.com/hotels/" 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="bg-blue-500 text-white text-sm px-3 py-1 rounded flex items-center hover:bg-blue-600 transition"
                        >
                          MakeMyTrip
                          <ExternalLink size={12} className="ml-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 bg-blue-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4">🔗 Booking Sites</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <a 
                href="https://www.oyorooms.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-red-600 mb-1">OYO</div>
                <div className="text-xs text-gray-600">Budget Options</div>
              </a>
              
              <a 
                href="https://www.booking.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-blue-600 mb-1">Booking.com</div>
                <div className="text-xs text-gray-600">International Options</div>
              </a>
              
              <a 
                href="https://www.makemytrip.com/hotels/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-indigo-600 mb-1">MakeMyTrip</div>
                <div className="text-xs text-gray-600">Packages Available</div>
              </a>
              
              <a 
                href="https://www.agoda.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-purple-600 mb-1">Agoda</div>
                <div className="text-xs text-gray-600">Deals & Discounts</div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AccommodationPage;
