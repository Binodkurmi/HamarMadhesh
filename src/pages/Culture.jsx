import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Music, Theater, BookOpen, ArrowRight } from 'lucide-react';

const Culture = () => {
  const culturalItems = [
    {
      id: 1,
      title: "Traditional Madheshi Folk Music",
      description: "Explore the rich musical heritage of Madhesh, from traditional folk songs to modern interpretations.",
      image: "/api/placeholder/400/300",
      category: "Music",
      author: "Dr. Ram Prasad Yadav"
    },
    {
      id: 2,
      title: "Chhath Puja: The Grand Festival",
      description: "Understanding the significance and rituals of the most important festival of Madhesh.",
      image: "/api/placeholder/400/300",
      category: "Festivals",
      author: "Sita Devi"
    },
    {
      id: 3,
      title: "Maithili Art and Paintings",
      description: "Discover the beautiful Mithila paintings that have gained international recognition.",
      image: "/api/placeholder/400/300",
      category: "Art",
      author: "Rajkumar Sharma"
    },
    {
      id: 4,
      title: "Traditional Cuisine of Madhesh",
      description: "A journey through the unique flavors and cooking traditions of the region.",
      image: "/api/placeholder/400/300",
      category: "Food",
      author: "Anita Yadav"
    },
    {
      id: 5,
      title: "Madheshi Literature and Poetry",
      description: "Celebrating the works of renowned poets and writers from Madhesh.",
      image: "/api/placeholder/400/300",
      category: "Literature",
      author: "Dr. Mohan Sharma"
    },
    {
      id: 6,
      title: "Traditional Dance Forms",
      description: "Learn about the graceful dance traditions that tell stories of our culture.",
      image: "/api/placeholder/400/300",
      category: "Dance",
      author: "Priya Kumari"
    }
  ];

  const categories = [
    { name: "Music", icon: Music, count: 25 },
    { name: "Festivals", icon: Heart, count: 18 },
    { name: "Art", icon: Theater, count: 22 },
    { name: "Literature", icon: BookOpen, count: 30 },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dark to-dark-gray text-white py-20">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Madheshi <span className="text-primary-yellow">Culture & Heritage</span>
          </h1>
          <p className="text-xl max-w-3xl text-gray-300">
            Discover the rich cultural heritage, traditions, and artistic expressions of the Madhesh community.
          </p>
        </div>
      </section>

      {/* Culture Categories */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="section-title">Explore Cultural Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <div key={category.name} className="card p-6 text-center group hover:bg-primary-yellow transition-colors cursor-pointer">
                  <Icon className="w-12 h-12 mx-auto mb-4 text-dark" />
                  <h3 className="text-xl font-semibold mb-2">{category.name}</h3>
                  <p className="text-gray-600 group-hover:text-dark">{category.count} Articles</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Cultural Content */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="section-title">Featured Stories</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {culturalItems.map((item) => (
              <div key={item.id} className="card group">
                <div className="relative overflow-hidden h-48">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-4 left-4 bg-primary-yellow text-dark px-3 py-1 rounded-full text-sm font-semibold">
                    {item.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary-yellow transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">By {item.author}</span>
                    <Link to={`/culture/${item.id}`} className="text-primary-yellow font-semibold hover:underline">
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cultural Events */}
      <section className="py-16">
        <div className="container-custom">
          <h2 className="section-title">Upcoming Cultural Events</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="card p-6 flex items-start space-x-4">
              <div className="bg-primary-yellow rounded-lg p-4 text-center min-w-[100px]">
                <div className="text-2xl font-bold">15</div>
                <div className="text-sm">Feb 2024</div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Madheshi Folk Music Festival</h3>
                <p className="text-gray-600 mb-3">Janakpur Cultural Center • 6:00 PM</p>
                <button className="btn-primary text-sm">Register Now</button>
              </div>
            </div>
            <div className="card p-6 flex items-start space-x-4">
              <div className="bg-primary-yellow rounded-lg p-4 text-center min-w-[100px]">
                <div className="text-2xl font-bold">20</div>
                <div className="text-sm">Feb 2024</div>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Traditional Art Exhibition</h3>
                <p className="text-gray-600 mb-3">City Museum, Birgunj • 10:00 AM</p>
                <button className="btn-primary text-sm">Register Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Culture;