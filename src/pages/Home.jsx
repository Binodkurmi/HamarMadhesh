import React from 'react';
import HeroSection from '../components/Home/HeroSection';
import FeaturedNews from '../components/Home/FeaturedNews';
import Categories from '../components/Home/Categories';
import LatestNews from '../components/Home/LatestNews';
import Events from '../components/Home/Events';
import Newsletter from '../components/Home/Newsletter';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <FeaturedNews />
      <Categories />
      <LatestNews />
      <Events />
      <Newsletter />
    </div>
  );
};

export default Home;