import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, DollarSign, ExternalLink, MapPin, Star, Utensils, X } from 'lucide-react';
import { getLandmarkById } from '../data/landmarks';

const RestaurantsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const landmark = getLandmarkById(id || '');
  
  // Enhanced restaurant data with more details
  const restaurants = [
    {
      name: "The Royal Spice",
      rating: 4.8,
      cuisine: "North Indian, Mughlai",
      costForTwo: "₹1,500 for two",
      distance: "0.6 km from " + (landmark?.name || ""),
      deliveryAvailable: true,
      openNow: true,
      timings: "11:00 AM - 11:00 PM",
      signature: "Butter Chicken, Dal Makhani",
      imageUrl: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Dosa Delight",
      rating: 4.6,
      cuisine: "South Indian, Vegetarian",
      costForTwo: "₹700 for two",
      distance: "1.2 km from " + (landmark?.name || ""),
      deliveryAvailable: true,
      openNow: true,
      timings: "7:00 AM - 10:30 PM",
      signature: "Mysore Masala Dosa, Filter Coffee",
      imageUrl: "https://images.unsplash.com/photo-1604152135912-04a022e23696?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "The Heritage Cafe",
      rating: 4.5,
      cuisine: "Cafe, Continental, Desserts",
      costForTwo: "₹900 for two",
      distance: "0.8 km from " + (landmark?.name || ""),
      deliveryAvailable: false,
      openNow: true,
      timings: "9:00 AM - 9:00 PM",
      signature: "Sandwiches, Pastas, Cheesecake",
      imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Mughal Dynasty",
      rating: 4.7,
      cuisine: "Mughlai, Kebabs, Biryani",
      costForTwo: "₹1,200 for two",
      distance: "1.5 km from " + (landmark?.name || ""),
      deliveryAvailable: true,
      openNow: false,
      timings: "12:30 PM - 11:00 PM",
      signature: "Kakori Kebab, Lucknowi Biryani",
      imageUrl: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Street Food Corner",
      rating: 4.4,
      cuisine: "Street Food, Chaat, Fast Food",
      costForTwo: "₹400 for two",
      distance: "0.9 km from " + (landmark?.name || ""),
      deliveryAvailable: true,
      openNow: true,
      timings: "11:00 AM - 10:00 PM",
      signature: "Pani Puri, Pav Bhaji, Chole Bhature",
      imageUrl: "https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?q=80&w=1000&auto=format&fit=crop"
    },
    {
      name: "Tandoori Nights",
      rating: 4.2,
      cuisine: "North Indian, Tandoor",
      costForTwo: "₹1,000 for two",
      distance: "2.0 km from " + (landmark?.name || ""),
      deliveryAvailable: true,
      openNow: true,
      timings: "12:00 PM - 11:30 PM",
      signature: "Tandoori Chicken, Naan, Paneer Dishes",
      imageUrl: "https://images.unsplash.com/photo-1514412076816-d228b5c0973c?q=80&w=1000&auto=format&fit=crop"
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
          <h1 className="text-3xl font-bold mb-2">{landmark.name} - Restaurants</h1>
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
          <h2 className="text-xl font-semibold mb-4">🍽️ Top Restaurants Near {landmark.name}</h2>
          
          <div className="space-y-6">
            {restaurants.map((restaurant, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <div className="md:flex">
                  <div className="md:w-1/4 h-48 md:h-auto">
                    <img 
                      src={restaurant.imageUrl} 
                      alt={restaurant.name} 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6 md:w-3/4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center">
                          <h3 className="text-lg font-bold mr-2">{restaurant.name}</h3>
                          {restaurant.openNow ? (
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-0.5 rounded-full">Open Now</span>
                          ) : (
                            <span className="bg-red-100 text-red-800 text-xs px-2 py-0.5 rounded-full">Closed</span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm">{restaurant.cuisine}</p>
                        <p className="text-gray-500 text-xs">{restaurant.timings}</p>
                      </div>
                      <div className="flex items-center bg-green-50 px-2 py-1 rounded text-sm">
                        <Star size={14} className="text-yellow-500 mr-1 fill-current" />
                        <span className="font-medium">{restaurant.rating}</span>
                      </div>
                    </div>
                    
                    <div className="mt-3 mb-4">
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center">
                          <DollarSign size={14} className="text-gray-500 mr-1" />
                          <span>{restaurant.costForTwo}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin size={14} className="text-gray-500 mr-1" />
                          <span>{restaurant.distance}</span>
                        </div>
                        <div className="flex items-center">
                          {restaurant.deliveryAvailable ? (
                            <Check size={14} className="text-green-500 mr-1" />
                          ) : (
                            <X size={14} className="text-red-500 mr-1" />
                          )}
                          <span>Delivery {restaurant.deliveryAvailable ? 'Available' : 'Unavailable'}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="text-xs text-gray-600">Signature Dishes:</span>
                      <span className="bg-orange-50 text-orange-800 text-xs px-2 py-0.5 rounded">
                        {restaurant.signature}
                      </span>
                    </div>
                    
                    <div className="flex gap-2">
                      <a 
                        href={`https://www.zomato.com/search?q=${encodeURIComponent(restaurant.name + ' ' + landmark.location.city)}`}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="bg-red-500 text-white text-sm px-3 py-1 rounded flex items-center hover:bg-red-600 transition"
                      >
                        Order on Zomato
                        <ExternalLink size={12} className="ml-1" />
                      </a>
                      <a 
                        href={`https://www.swiggy.com/search?q=${encodeURIComponent(restaurant.name)}`}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="bg-orange-500 text-white text-sm px-3 py-1 rounded flex items-center hover:bg-orange-600 transition"
                      >
                        Order on Swiggy
                        <ExternalLink size={12} className="ml-1" />
                      </a>
                      <a 
                        href={`https://www.google.com/maps/search/${encodeURIComponent(restaurant.name + ' ' + landmark.location.city)}`}
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="bg-gray-500 text-white text-sm px-3 py-1 rounded flex items-center hover:bg-gray-600 transition"
                      >
                        View on Map
                        <ExternalLink size={12} className="ml-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 bg-orange-50 rounded-lg p-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <Utensils size={20} className="text-orange-500 mr-2" />
              Food Delivery Apps
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <a 
                href="https://www.zomato.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-red-600 mb-1">Zomato</div>
                <div className="text-xs text-gray-600">Restaurants & Reviews</div>
              </a>
              
              <a 
                href="https://www.swiggy.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-orange-600 mb-1">Swiggy</div>
                <div className="text-xs text-gray-600">Fast Delivery</div>
              </a>
              
              <a 
                href="https://www.eazydiner.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-purple-600 mb-1">EazyDiner</div>
                <div className="text-xs text-gray-600">Table Reservations</div>
              </a>
              
              <a 
                href="https://www.dineout.co.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white hover:bg-gray-50 rounded-lg p-4 text-center shadow-sm transition flex flex-col items-center justify-center"
              >
                <div className="font-medium text-blue-600 mb-1">Dineout</div>
                <div className="text-xs text-gray-600">Offers & Deals</div>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default RestaurantsPage;
