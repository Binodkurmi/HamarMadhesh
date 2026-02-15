import React from 'react';
import { Users, Target, Eye, Award } from 'lucide-react';

const About = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dark to-dark-gray text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-primary-yellow">HamarMadhesh</span>
          </h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-300">
            Your trusted source for news, culture, and community from the heart of Madhesh
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8 text-center">
              <Target className="w-12 h-12 mx-auto mb-4 text-primary-yellow" />
              <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-gray-600">
                To provide accurate, timely, and relevant news and information that empowers 
                the Madheshi community and promotes cultural understanding.
              </p>
            </div>
            <div className="card p-8 text-center">
              <Eye className="w-12 h-12 mx-auto mb-4 text-primary-yellow" />
              <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-gray-600">
                To be the leading digital platform connecting Madheshis worldwide and 
                preserving our rich cultural heritage for future generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">5+</div>
              <div className="text-gray-600">Years of Service</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">50K+</div>
              <div className="text-gray-600">Monthly Readers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">1000+</div>
              <div className="text-gray-600">Articles Published</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-yellow mb-2">100+</div>
              <div className="text-gray-600">Community Events</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="section-title text-center">Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card text-center p-6">
                <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4"></div>
                <h3 className="text-xl font-bold mb-1">Team Member {i}</h3>
                <p className="text-primary-yellow font-semibold mb-3">Position</p>
                <p className="text-gray-600">
                  Brief description about team member and their role in HamarMadhesh.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;