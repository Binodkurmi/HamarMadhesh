import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Briefcase, DollarSign, Users, ArrowRight } from 'lucide-react';

const Business = () => {
  const businessNews = [
    {
      id: 1,
      title: "New Industrial Park Announced in Birgunj",
      description: "Major investment of Rs. 500 crore to boost manufacturing sector and create thousands of jobs.",
      image: "/api/placeholder/400/300",
      category: "Investment",
      date: "2024-01-15"
    },
    {
      id: 2,
      title: "Agricultural Export Reaches New Heights",
      description: "Madhesh's agricultural products see 40% growth in exports to India and third countries.",
      image: "/api/placeholder/400/300",
      category: "Agriculture",
      date: "2024-01-14"
    },
    {
      id: 3,
      title: "Small Business Grants Announced",
      description: "Provincial government launches scheme to support local entrepreneurs and small businesses.",
      image: "/api/placeholder/400/300",
      category: "SME",
      date: "2024-01-13"
    }
  ];

  const stats = [
    { label: "Active Businesses", value: "15,000+", icon: Briefcase },
    { label: "Annual Trade Volume", value: "₹500Cr+", icon: DollarSign },
    { label: "Employment Generated", value: "50,000+", icon: Users },
    { label: "Growth Rate", value: "12.5%", icon: TrendingUp }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dark to-dark-gray text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Madhesh <span className="text-primary-yellow">Business Hub</span>
          </h1>
          <p className="text-xl max-w-3xl text-gray-300">
            Latest updates on business, investment opportunities, and economic growth in Madhesh Province.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="card p-6 text-center">
                  <Icon className="w-8 h-8 mx-auto mb-3 text-primary-yellow" />
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Business News */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h2 className="section-title">Latest Business News</h2>
            <Link to="/news/business" className="text-dark hover:text-primary-yellow flex items-center">
              View All
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {businessNews.map((news) => (
              <div key={news.id} className="card group">
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <span className="text-sm text-primary-yellow font-semibold mb-2 block">
                    {news.category}
                  </span>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-yellow transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{news.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{news.date}</span>
                    <Link to={`/business/${news.id}`} className="text-primary-yellow hover:underline">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Opportunities */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="section-title">Investment Opportunities</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-6">
              <h3 className="text-xl font-bold mb-3">Special Economic Zone</h3>
              <p className="text-gray-600 mb-4">
                Investment opportunities in the newly established SEZ with tax benefits and infrastructure support.
              </p>
              <ul className="space-y-2 text-gray-600 mb-4">
                <li>• 100 acres of developed land</li>
                <li>• Tax holidays for 5 years</li>
                <li>• Single window clearance</li>
              </ul>
              <button className="btn-primary">Learn More</button>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-bold mb-3">Agro-Processing Park</h3>
              <p className="text-gray-600 mb-4">
                Specialized park for food processing industries with cold storage facilities.
              </p>
              <ul className="space-y-2 text-gray-600 mb-4">
                <li>• 50 acres allocated</li>
                <li>• Near major highways</li>
                <li>• Export facilitation</li>
              </ul>
              <button className="btn-primary">Learn More</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Business;