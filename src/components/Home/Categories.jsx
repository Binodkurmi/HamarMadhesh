import React from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, Users, Briefcase, Camera, Calendar, Heart } from 'lucide-react';

const Categories = () => {
  const categories = [
    { name: 'Politics', icon: Users, count: 150, color: 'bg-blue-100', href: '/news/politics' },
    { name: 'Business', icon: Briefcase, count: 89, color: 'bg-green-100', href: '/business' },
    { name: 'Culture', icon: Heart, count: 120, color: 'bg-purple-100', href: '/culture' },
    { name: 'Events', icon: Calendar, count: 75, color: 'bg-orange-100', href: '/events' },
    { name: 'Gallery', icon: Camera, count: 200, color: 'bg-pink-100', href: '/gallery' },
    { name: 'Sports', icon: Newspaper, count: 95, color: 'bg-red-100', href: '/news/sports' },
  ];

  return (
    <section className="py-16">
      <div className="container-custom">
        <h2 className="section-title">Explore Categories</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                to={category.href}
                className="group text-center"
              >
                <div className={`${category.color} rounded-lg p-6 mb-3 group-hover:bg-primary-yellow transition-colors duration-300`}>
                  <Icon className="w-8 h-8 mx-auto text-dark" />
                </div>
                <h3 className="font-semibold mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} Articles</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;