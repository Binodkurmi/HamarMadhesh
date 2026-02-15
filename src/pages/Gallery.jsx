import React, { useState } from 'react';
import { X, Camera, Heart } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = ['All', 'Festivals', 'Culture', 'Events', 'People', 'Places'];

  const galleryImages = [
    {
      id: 1,
      title: "Chhath Puja Celebration",
      category: "Festivals",
      image: "/api/placeholder/400/300",
      date: "2023-11-20",
      likes: 234
    },
    {
      id: 2,
      title: "Traditional Dance Performance",
      category: "Culture",
      image: "/api/placeholder/400/300",
      date: "2023-11-15",
      likes: 189
    },
    {
      id: 3,
      title: "Janakpur Temple",
      category: "Places",
      image: "/api/placeholder/400/300",
      date: "2023-11-10",
      likes: 456
    },
    {
      id: 4,
      title: "Local Artisan at Work",
      category: "People",
      image: "/api/placeholder/400/300",
      date: "2023-11-05",
      likes: 167
    },
    {
      id: 5,
      title: "Holi Festival",
      category: "Festivals",
      image: "/api/placeholder/400/300",
      date: "2023-10-28",
      likes: 345
    },
    {
      id: 6,
      title: "Mithila Painting Exhibition",
      category: "Culture",
      image: "/api/placeholder/400/300",
      date: "2023-10-20",
      likes: 278
    },
    {
      id: 7,
      title: "Business Summit 2023",
      category: "Events",
      image: "/api/placeholder/400/300",
      date: "2023-10-15",
      likes: 156
    },
    {
      id: 8,
      title: "Sunset over Gandak River",
      category: "Places",
      image: "/api/placeholder/400/300",
      date: "2023-10-10",
      likes: 567
    }
  ];

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category.toLowerCase() === activeCategory.toLowerCase());

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-dark to-dark-gray text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Photo <span className="text-primary-yellow">Gallery</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-300">
            Capturing the beauty, culture, and moments of Madhesh through our lens
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category.toLowerCase())}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  activeCategory === category.toLowerCase()
                    ? 'bg-primary-yellow text-dark'
                    : 'bg-gray-100 text-dark hover:bg-primary-yellow/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredImages.map((item) => (
              <div
                key={item.id}
                className="relative group cursor-pointer overflow-hidden rounded-lg"
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <div className="flex items-center justify-between text-sm">
                      <span>{item.category}</span>
                      <div className="flex items-center">
                        <Heart className="w-4 h-4 mr-1 fill-current" />
                        {item.likes}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-primary-yellow transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-4xl w-full">
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-4 text-white">
              <h3 className="text-2xl font-bold mb-2">{selectedImage.title}</h3>
              <p className="text-gray-300">Category: {selectedImage.category}</p>
              <p className="text-gray-300">Date: {selectedImage.date}</p>
              <div className="flex items-center mt-2">
                <Heart className="w-5 h-5 mr-2 fill-primary-yellow text-primary-yellow" />
                <span>{selectedImage.likes} likes</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;