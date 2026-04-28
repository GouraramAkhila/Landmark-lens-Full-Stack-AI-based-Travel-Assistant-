import React from 'react';
import Hero from '../components/Hero';
import FeaturedLandmarks from '../components/FeaturedLandmarks';
import HowItWorks from '../components/HowItWorks';

const HomePage: React.FC = () => {
  return (
    <div>
      <Hero />
      <HowItWorks />
      <FeaturedLandmarks />
    </div>
  );
};

export default HomePage;
