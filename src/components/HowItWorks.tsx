import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Map, MapPin, Search } from 'lucide-react';

const steps = [
  {
    icon: <Camera size={32} />,
    title: 'Upload a Photo',
    description: 'Take a picture of any Indian landmark or upload an existing photo from your gallery.'
  },
  {
    icon: <Search size={32} />,
    title: 'AI Recognition',
    description: 'Our advanced AI analyzes the image to identify the landmark with high accuracy.'
  },
  {
    icon: <MapPin size={32} />,
    title: 'Get Information',
    description: 'Learn about the history, significance, and interesting facts about the landmark.'
  },
  {
    icon: <Map size={32} />,
    title: 'Plan Your Visit',
    description: 'Get travel routes, nearby attractions, accommodation options, and dining recommendations.'
  }
];

const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">How Landmark Lens Works</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore the rich heritage of India with our advanced landmark recognition technology. Just four simple steps to discover everything about a landmark.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-md text-center relative"
            >
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-1 bg-orange-200"></div>
              )}
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-100 text-orange-500 mb-4 mx-auto">
                {step.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
