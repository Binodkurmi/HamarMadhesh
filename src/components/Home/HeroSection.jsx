import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-r from-dark to-dark-gray text-white">
      <div className="container-custom py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-primary-yellow">HamarMadhesh</span>
              <br />Your Voice, Our Community
            </h1>
            <p className="text-lg text-gray-300 mb-8">
              Stay connected with the latest news, cultural events, and community updates 
              from the heart of Madhesh.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/news" className="btn-primary inline-flex items-center">
                Latest News
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/about" className="btn-outline text-white border-white hover:bg-primary-yellow hover:text-dark hover:border-primary-yellow">
                Learn More
              </Link>
            </div>
          </div>
          
          {/* Featured Image/Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">10K+</div>
              <div className="text-gray-300">Daily Readers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">500+</div>
              <div className="text-gray-300">News Articles</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">50+</div>
              <div className="text-gray-300">Events Covered</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">24/7</div>
              <div className="text-gray-300">Updates</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Yellow accent line */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-primary-yellow"></div>
    </section>
  );
};

export default HeroSection;