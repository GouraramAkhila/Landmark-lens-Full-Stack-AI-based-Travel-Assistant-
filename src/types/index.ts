export interface Landmark {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  history: string;
  yearBuilt: string;
  estimatedCost: string;
  location: {
    city: string;
    state: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  nearbyAttractions: {
    name: string;
    type: string;
    distance: string;
  }[];
  restaurants: {
    name: string;
    cuisine: string;
    rating: number;
    distance: string;
  }[];
  transportOptions: {
    road: string;
    rail: string;
    air: string;
  };
  openingHours: {
    days: string;
    hours: string;
  };
  guidelines: string[];
}

export interface LandmarkFeature {
  landmarkId: string;
  features: {
    feature: string;
    confidence: number;
  }[];
}
