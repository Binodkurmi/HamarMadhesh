import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight } from 'lucide-react';

const FeaturedNews = () => {
  const featuredNews = [
    {
      id: 1,
      title: "Madhesh Province Launches New Development Initiative",
      excerpt: "The provincial government announces major infrastructure projects to boost economic growth...",
      image: "/api/placeholder/400/300",
      category: "Politics",
      date: "2024-01-15",
      author: "Raj Kumar Yadav"
    },
    {
      id: 2,
      title: "Traditional Festival Celebrated with Great Enthusiasm",
      excerpt: "Thousands gather in Janakpur to celebrate the vibrant cultural heritage of Madhesh...",
      image: "/api/placeholder/400/300",
      category: "Culture",
      date: "2024-01-14",
      author: "Sita Devi"
    },
    {
      id: 3,
      title: "Local Business Expo Attracts International Investors",
      excerpt: "Madhesh's first international business expo showcases regional products and opportunities...",
      image: "/api/placeholder/400/300",
      category: "Business",
      date: "2024-01-13",
      author: "Mohan Sharma"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-8">
          <h2 className="section-title">Featured News</h2>
          <Link to="/news" className="text-dark hover:text-primary-yellow flex items-center">
            View All
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredNews.map((news) => (
            <div key={news.id} className="card group">
              <div className="relative overflow-hidden h-48">
                <img 
                  src={news.image} 
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 bg-primary-yellow text-dark px-3 py-1 rounded-full text-sm font-semibold">
                  {news.category}
                </span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-yellow transition-colors">
                  <Link to={`/news/${news.id}`}>{news.title}</Link>
                </h3>
                <p className="text-gray-600 mb-4">{news.excerpt}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    {news.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(news.date).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedNews;