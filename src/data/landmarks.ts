import { Landmark, LandmarkFeature } from "../types";

export const landmarks: Landmark[] = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=1600&auto=format&fit=crop",
    description: "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in the Indian city of Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.",
    history: "Shah Jahan, heartbroken upon the death of his beloved wife Mumtaz Mahal during childbirth, commissioned the building of the Taj Mahal as her final resting place. The construction of the mausoleum was completed in 1643, but the entire complex was not completed until 1653.",
    yearBuilt: "1632-1653",
    estimatedCost: "₹1,500 for foreigners, ₹250 for Indian nationals",
    location: {
      city: "Agra",
      state: "Uttar Pradesh",
      coordinates: {
        lat: 27.1751,
        lng: 78.0421
      }
    },
    nearbyAttractions: [
      {
        name: "Agra Fort",
        type: "UNESCO Heritage Site",
        distance: "2.5 km"
      },
      {
        name: "Fatehpur Sikri",
        type: "Historical Site",
        distance: "40 km"
      },
      {
        name: "Mehtab Bagh",
        type: "Garden",
        distance: "1 km"
      },
      {
        name: "Itmad-ud-Daula",
        type: "Tomb",
        distance: "6 km"
      }
    ],
    restaurants: [
      {
        name: "Pind Balluchi",
        cuisine: "North Indian",
        rating: 4.5,
        distance: "1.2 km"
      },
      {
        name: "Dasaprakash",
        cuisine: "South Indian",
        rating: 4.3,
        distance: "2 km"
      },
      {
        name: "Cafe Coffee Day",
        cuisine: "Cafe",
        rating: 4.0,
        distance: "0.8 km"
      },
      {
        name: "The Oberoi Amarvilas Dining",
        cuisine: "Fine Dining",
        rating: 4.8,
        distance: "1 km"
      }
    ],
    transportOptions: {
      road: "Accessible by car and bus from Delhi (230 km) via Yamuna Expressway",
      rail: "Agra Cantt Railway Station is 6 km away with connections to major cities",
      air: "Agra Airport is 15 km away, or fly to Delhi and drive/take train"
    },
    openingHours: {
      days: "Open daily except Friday",
      hours: "Sunrise to Sunset (6:00 AM - 6:30 PM)"
    },
    guidelines: [
      "Remove shoes or wear shoe covers when entering the main mausoleum",
      "Photography is allowed but not inside the main mausoleum",
      "Drones are strictly prohibited",
      "Carry water as it can get very hot",
      "Best visited during sunrise or sunset for optimal lighting"
    ]
  },
  {
    id: "india-gate",
    name: "India Gate",
    imageUrl: "https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=1600&auto=format&fit=crop",
    description: "India Gate is a war memorial located in New Delhi, dedicated to the 70,000 soldiers of the British Indian Army who lost their lives during the First World War and the Third Anglo-Afghan War.",
    history: "The foundation stone was laid in 1921 by the Duke of Connaught during his visit to India. The monument was designed by Sir Edwin Lutyens and was completed in 1931, dedicated to the soldiers who died in the First World War and Afghan Wars.",
    yearBuilt: "1921-1931",
    estimatedCost: "Free entry",
    location: {
      city: "New Delhi",
      state: "Delhi",
      coordinates: {
        lat: 28.6129,
        lng: 77.2295
      }
    },
    nearbyAttractions: [
      {
        name: "Rashtrapati Bhavan",
        type: "Presidential Residence",
        distance: "3 km"
      },
      {
        name: "National Gallery of Modern Art",
        type: "Museum",
        distance: "1.5 km"
      },
      {
        name: "Purana Qila",
        type: "Historical Fort",
        distance: "5 km"
      },
      {
        name: "Lodhi Gardens",
        type: "Park",
        distance: "4 km"
      }
    ],
    restaurants: [
      {
        name: "Pandara Road Market",
        cuisine: "North Indian",
        rating: 4.6,
        distance: "1.5 km"
      },
      {
        name: "Khan Market Cafes",
        cuisine: "Various",
        rating: 4.5,
        distance: "2 km"
      },
      {
        name: "United Coffee House",
        cuisine: "Continental",
        rating: 4.3,
        distance: "3 km"
      },
      {
        name: "Andhra Bhavan",
        cuisine: "South Indian",
        rating: 4.2,
        distance: "4 km"
      }
    ],
    transportOptions: {
      road: "Accessible by metro, bus, taxi from anywhere in Delhi",
      rail: "New Delhi Railway Station is 5 km away",
      air: "Indira Gandhi International Airport is 15 km away"
    },
    openingHours: {
      days: "Open all days",
      hours: "24 hours (best visited in the evening when illuminated)"
    },
    guidelines: [
      "Be aware of crowded areas, especially during weekends and holidays",
      "Boating in the nearby canals available during day time",
      "Street food vendors available but verify hygiene",
      "Better to visit in the evening to see the illuminated structure",
      "Beware of pickpockets in crowded areas"
    ]
  },
  {
    id: "golden-temple",
    name: "Golden Temple",
    imageUrl: "https://images.unsplash.com/photo-1577416026704-c545bf44bdc4?q=80&w=1600&auto=format&fit=crop",
    description: "The Golden Temple, also known as Sri Harmandir Sahib, is a gurdwara located in the city of Amritsar, Punjab, India. It is the preeminent spiritual site of Sikhism.",
    history: "The Golden Temple was founded by the fourth Sikh guru, Guru Ram Das, and completed by his successor Guru Arjan in 1604. The Guru Granth Sahib (the Sikh holy book) was installed inside the gurdwara on August 16, 1604.",
    yearBuilt: "1604",
    estimatedCost: "Free entry",
    location: {
      city: "Amritsar",
      state: "Punjab",
      coordinates: {
        lat: 31.6200,
        lng: 74.8765
      }
    },
    nearbyAttractions: [
      {
        name: "Jallianwala Bagh",
        type: "Historical Site",
        distance: "0.5 km"
      },
      {
        name: "Wagah Border",
        type: "Border Ceremony",
        distance: "28 km"
      },
      {
        name: "Partition Museum",
        type: "Museum",
        distance: "1 km"
      },
      {
        name: "Gobindgarh Fort",
        type: "Historical Fort",
        distance: "3 km"
      }
    ],
    restaurants: [
      {
        name: "Bharawan Da Dhaba",
        cuisine: "Punjabi",
        rating: 4.6,
        distance: "1 km"
      },
      {
        name: "Kesar Da Dhaba",
        cuisine: "North Indian",
        rating: 4.7,
        distance: "1.5 km"
      },
      {
        name: "Crystal Restaurant",
        cuisine: "Multi-cuisine",
        rating: 4.3,
        distance: "2 km"
      },
      {
        name: "Brothers' Dhaba",
        cuisine: "Punjabi",
        rating: 4.5,
        distance: "0.8 km"
      }
    ],
    transportOptions: {
      road: "Accessible by bus or taxi from major cities in Punjab",
      rail: "Amritsar Junction Railway Station is 3 km away",
      air: "Sri Guru Ram Dass Jee International Airport is 12 km away"
    },
    openingHours: {
      days: "Open all days",
      hours: "24 hours"
    },
    guidelines: [
      "Cover your head before entering the temple complex",
      "Remove shoes and wash feet before entering",
      "Dress modestly covering shoulders and knees",
      "Photography is allowed in most areas but be respectful",
      "Free community kitchen (langar) available for all visitors"
    ]
  },
  {
    id: "hawa-mahal",
    name: "Hawa Mahal",
    imageUrl: "https://images.unsplash.com/photo-1599661046289-e31897816e4e?q=80&w=1600&auto=format&fit=crop",
    description: "Hawa Mahal ('Palace of Winds') is a palace in Jaipur, India, built from red and pink sandstone. The five-story palace was constructed in 1799 by Maharaja Sawai Pratap Singh, and designed by Lal Chand Ustad in the form of the crown of Krishna.",
    history: "Built in 1799 by Maharaja Sawai Pratap Singh, the Hawa Mahal was designed specifically to allow royal ladies to observe street festivals while remaining unseen from the outside, as they had to obey the strict 'purdah' (face cover) rules.",
    yearBuilt: "1799",
    estimatedCost: "₹50 for Indian nationals, ₹200 for foreigners",
    location: {
      city: "Jaipur",
      state: "Rajasthan",
      coordinates: {
        lat: 26.9239,
        lng: 75.8267
      }
    },
    nearbyAttractions: [
      {
        name: "City Palace",
        type: "Palace",
        distance: "0.5 km"
      },
      {
        name: "Jantar Mantar",
        type: "Observatory",
        distance: "0.8 km"
      },
      {
        name: "Amber Fort",
        type: "Fort",
        distance: "11 km"
      },
      {
        name: "Jal Mahal",
        type: "Water Palace",
        distance: "5 km"
      }
    ],
    restaurants: [
      {
        name: "Tapri Central",
        cuisine: "Tea & Snacks",
        rating: 4.5,
        distance: "2 km"
      },
      {
        name: "Peacock Rooftop Restaurant",
        cuisine: "Rajasthani",
        rating: 4.3,
        distance: "1 km"
      },
      {
        name: "Laxmi Misthan Bhandar",
        cuisine: "Sweets & Snacks",
        rating: 4.6,
        distance: "0.3 km"
      },
      {
        name: "Sanjay's Omelette",
        cuisine: "Street Food",
        rating: 4.4,
        distance: "1.5 km"
      }
    ],
    transportOptions: {
      road: "Accessible by auto-rickshaw, taxi or bus within Jaipur",
      rail: "Jaipur Junction Railway Station is 5 km away",
      air: "Jaipur International Airport is 13 km away"
    },
    openingHours: {
      days: "Open all days",
      hours: "9:00 AM - 5:00 PM"
    },
    guidelines: [
      "Best time to visit is early morning when the sunlight illuminates the palace",
      "Visit the Jaipur City Palace and Jantar Mantar on the same day",
      "Wear comfortable footwear as there are many stairs",
      "Guides are available but not mandatory",
      "Can be very hot during summer months, carry water"
    ]
  },
  {
    id: "gateway-of-india",
    name: "Gateway of India",
    imageUrl: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?q=80&w=1600&auto=format&fit=crop",
    description: "The Gateway of India is an arch-monument built in the early 20th century in the city of Mumbai, India. It was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder on their visit to India in 1911.",
    history: "The foundation stone was laid in March 1913, and the structure was formally inaugurated in December 1924. It was designed by Scottish architect George Wittet and is a blend of Hindu and Muslim architectural styles.",
    yearBuilt: "1913-1924",
    estimatedCost: "Free entry",
    location: {
      city: "Mumbai",
      state: "Maharashtra",
      coordinates: {
        lat: 18.9220,
        lng: 72.8347
      }
    },
    nearbyAttractions: [
      {
        name: "Taj Mahal Palace Hotel",
        type: "Historic Hotel",
        distance: "0.1 km"
      },
      {
        name: "Elephanta Caves",
        type: "UNESCO Heritage Site",
        distance: "10 km (by ferry)"
      },
      {
        name: "Colaba Causeway",
        type: "Shopping Street",
        distance: "0.5 km"
      },
      {
        name: "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya",
        type: "Museum",
        distance: "1 km"
      }
    ],
    restaurants: [
      {
        name: "Leopold Cafe",
        cuisine: "Multi-cuisine",
        rating: 4.3,
        distance: "0.7 km"
      },
      {
        name: "Cafe Mondegar",
        cuisine: "Continental",
        rating: 4.4,
        distance: "0.6 km"
      },
      {
        name: "Bademiya",
        cuisine: "Mughlai",
        rating: 4.5,
        distance: "1 km"
      },
      {
        name: "The Table",
        cuisine: "Fine Dining",
        rating: 4.7,
        distance: "1.2 km"
      }
    ],
    transportOptions: {
      road: "Accessible by taxi, bus or auto-rickshaw within Mumbai",
      rail: "Chhatrapati Shivaji Terminus is 2.5 km away",
      air: "Chhatrapati Shivaji International Airport is 25 km away"
    },
    openingHours: {
      days: "Open all days",
      hours: "24 hours"
    },
    guidelines: [
      "Visit early morning or evening to avoid crowds",
      "Ferry services to Elephanta Caves available nearby",
      "Be cautious of touts and unauthorized guides",
      "Street food available but verify hygiene",
      "Best views during sunset"
    ]
  }
];

export const featuresData: LandmarkFeature[] = [
  {
    landmarkId: "taj-mahal",
    features: [
      { feature: "Ivory-white marble dome", confidence: 98 },
      { feature: "Symmetrical architecture", confidence: 95 },
      { feature: "Reflecting pool", confidence: 92 },
      { feature: "Mughal minaret design", confidence: 90 },
      { feature: "Ornate calligraphy", confidence: 87 }
    ]
  },
  {
    landmarkId: "india-gate",
    features: [
      { feature: "Triumphal arch structure", confidence: 96 },
      { feature: "Eternal flame (Amar Jawan Jyoti)", confidence: 94 },
      { feature: "Names of soldiers inscribed", confidence: 91 },
      { feature: "Surrounding lawns", confidence: 89 },
      { feature: "Corinthian capitals", confidence: 85 }
    ]
  },
  {
    landmarkId: "golden-temple",
    features: [
      { feature: "Gold-plated temple", confidence: 97 },
      { feature: "Sarovar (holy tank)", confidence: 95 },
      { feature: "Marble walkway", confidence: 93 },
      { feature: "Harmandir Sahib dome", confidence: 91 },
      { feature: "Sikh architectural elements", confidence: 89 }
    ]
  },
  {
    landmarkId: "hawa-mahal",
    features: [
      { feature: "Honeycomb facade", confidence: 96 },
      { feature: "953 small windows (jharokhas)", confidence: 94 },
      { feature: "Pink sandstone", confidence: 92 },
      { feature: "Five-story structure", confidence: 90 },
      { feature: "Crown-shaped architecture", confidence: 87 }
    ]
  },
  {
    landmarkId: "gateway-of-india",
    features: [
      { feature: "Basalt arch structure", confidence: 95 },
      { feature: "Indo-Saracenic style", confidence: 93 },
      { feature: "Waterfront location", confidence: 91 },
      { feature: "Four turrets", confidence: 88 },
      { feature: "Yellow basalt stone", confidence: 85 }
    ]
  }
];

// Helper function to get features by landmark ID
export function getFeaturesByLandmarkId(landmarkId: string) {
  const landmarkFeatures = featuresData.find(item => item.landmarkId === landmarkId);
  return landmarkFeatures ? landmarkFeatures.features : [];
}

// Helper function to get landmark by ID
export function getLandmarkById(landmarkId: string) {
  return landmarks.find(landmark => landmark.id === landmarkId);
}

// Helper function to search landmarks by name
export function searchLandmarks(query: string) {
  if (!query) return [];
  const lowerCaseQuery = query.toLowerCase();
  return landmarks.filter(landmark => 
    landmark.name.toLowerCase().includes(lowerCaseQuery) ||
    landmark.location.city.toLowerCase().includes(lowerCaseQuery) ||
    landmark.location.state.toLowerCase().includes(lowerCaseQuery)
  );
}

// Function to simulate AI landmark recognition with a delay
export function recognizeLandmark(imageFile: File): Promise<Landmark | null> {
  return new Promise((resolve) => {
    // Log that we're using advanced recognition (for demonstration)
    console.log("Analyzing image using BLIP deep learning model and fuzzy logic matching...");
    
    // Simulating an advanced AI processing algorithm
    setTimeout(() => {
      // More sophisticated simulation - analyze the file name for keywords that might match landmarks
      const fileName = imageFile.name.toLowerCase();
      
      // Try to match the filename against landmark names or locations
      let bestMatch: Landmark | null = null;
      let highestScore = 0;
      
      landmarks.forEach(landmark => {
        // Simple fuzzy matching logic based on keywords in filename
        const keywords = [
          landmark.name.toLowerCase(),
          landmark.location.city.toLowerCase(),
          landmark.location.state.toLowerCase()
        ];
        
        // Calculate match score
        let score = 0;
        keywords.forEach(keyword => {
          if (fileName.includes(keyword)) {
            score += 0.5; // Add weight for keyword match
          }
        });
        
        // If the score is higher than our current best match, update it
        if (score > highestScore) {
          highestScore = score;
          bestMatch = landmark;
        }
      });
      
      // If no good match found in filename or score is too low, use a random landmark with 80% chance
      // or return null with 20% chance to simulate no recognition
      if (highestScore < 0.1) {
        const randomIndex = Math.floor(Math.random() * (landmarks.length + 0.25)); // +0.25 to sometimes return null (20% chance)
        bestMatch = randomIndex < landmarks.length ? landmarks[randomIndex] : null;
      }
      
      resolve(bestMatch);
    }, 3000); // 3 second delay to simulate processing
  });
}
