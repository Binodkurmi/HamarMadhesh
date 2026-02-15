import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight } from 'lucide-react';

const LatestNews = () => {
  const latestNews = [
    {
      id: 4,
      title: "Education Reform Bill Passed in Provincial Assembly",
      time: "2 hours ago",
      category: "Politics",
      image: "/api/placeholder/100/100"
    },
    {
      id: 5,
      title: "New Agricultural Policy to Benefit Local Farmers",
      time: "5 hours ago",
      category: "Business",
      image: "/api/placeholder/100/100"
    },
    {
      id: 6,
      title: "Cultural Program at Janakpur Today",
      time: "8 hours ago",
      category: "Culture",
      image: "/api/placeholder/100/100"
    },
    {
      id: 7,
      title: "Sports Tournament Registration Open",
      time: "12 hours ago",
      category: "Sports",
      image: "/api/placeholder/100/100"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-8">
          <h2 className="section-title">Latest Updates</h2>
          <Link to="/news" className="text-dark hover:text-primary-yellow flex items-center">
            More News
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-6">
          {latestNews.map((news) => (
            <div key={news.id} className="flex items-start space-x-4 bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <img 
                src={news.image} 
                alt={news.title}
                className="w-24 h-24 object-cover rounded-lg"
              />
              <div className="flex-1">
                <span className="text-xs font-semibold text-primary-yellow bg-primary-yellow/10 px-2 py-1 rounded">
                  {news.category}
                </span>
                <h3 className="font-semibold mt-2 mb-1">
                  <Link to={`/news/${news.id}`} className="hover:text-primary-yellow">
                    {news.title}
                  </Link>
                </h3>
                <div className="flex items-center text-sm text-gray-500">
                  <Clock className="w-4 h-4 mr-1" />
                  {news.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestNews;