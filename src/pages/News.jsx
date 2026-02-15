import React, { useState } from 'react';
import { Search, Calendar, User, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';

const News = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['All', 'Politics', 'Business', 'Sports', 'Entertainment', 'Education'];
  
  const newsArticles = [
    {
      id: 1,
      title: "Madhesh Province Budget Announcement 2024",
      excerpt: "Provincial government unveils record budget focusing on infrastructure and development...",
      category: "Politics",
      date: "2024-01-15",
      author: "Raj Kumar",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "New Industrial Corridor Proposed in Birgunj",
      excerpt: "Major investment plan to boost manufacturing and create thousands of jobs...",
      category: "Business",
      date: "2024-01-14",
      author: "Sita Devi",
      image: "/api/placeholder/400/250"
    },
    // Add more articles as needed
  ];

  return (
    <div>
      {/* Header */}
      <section className="bg-gradient-to-r from-dark to-dark-gray text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Latest News</h1>
          <p className="text-xl text-gray-300">Stay informed with the latest updates from Madhesh</p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 border-b">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search news..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-yellow"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat.toLowerCase()}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsArticles.map((article) => (
              <div key={article.id} className="card group">
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-primary-yellow text-dark px-3 py-1 rounded-full text-sm font-semibold">
                    {article.category}
                  </span>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-yellow transition-colors">
                    <Link to={`/news/${article.id}`}>{article.title}</Link>
                  </h3>
                  <p className="text-gray-600 mb-4">{article.excerpt}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {article.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(article.date).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-12">
            <nav className="flex items-center space-x-2">
              <button className="px-4 py-2 border rounded-lg hover:bg-primary-yellow hover:border-primary-yellow transition-colors">
                Previous
              </button>
              <button className="px-4 py-2 bg-primary-yellow text-dark rounded-lg">1</button>
              <button className="px-4 py-2 border rounded-lg hover:bg-primary-yellow hover:border-primary-yellow transition-colors">
                2
              </button>
              <button className="px-4 py-2 border rounded-lg hover:bg-primary-yellow hover:border-primary-yellow transition-colors">
                3
              </button>
              <button className="px-4 py-2 border rounded-lg hover:bg-primary-yellow hover:border-primary-yellow transition-colors">
                Next
              </button>
            </nav>
          </div>
        </div>
      </section>
    </div>
  );
};

export default News;