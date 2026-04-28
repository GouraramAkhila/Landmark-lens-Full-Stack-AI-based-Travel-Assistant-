import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import LandmarkDetail from '../components/LandmarkDetail';
import { getLandmarkById } from '../data/landmarks';
import { Landmark } from '../types';
import useGeolocation from '../hooks/useGeolocation';

const LandmarkDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [landmark, setLandmark] = useState<Landmark | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const { location: userLocation } = useGeolocation();

  useEffect(() => {
    if (id) {
      const landmarkData = getLandmarkById(id);
      if (landmarkData) {
        setLandmark(landmarkData);
      }
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
        </div>
      </div>
    );
  }

  if (!landmark) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Landmark Not Found</h1>
          <p className="text-gray-600 mb-6">The landmark you're looking for doesn't exist or has been removed.</p>
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center justify-center mx-auto bg-orange-500 text-white px-4 py-2 rounded-lg"
          >
            <ArrowLeft size={16} className="mr-2" />
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <LandmarkDetail landmark={landmark} userLocation={userLocation} />
      </div>
    </div>
  );
};

export default LandmarkDetailPage;
