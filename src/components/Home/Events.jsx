import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const Events = () => {
  const upcomingEvents = [
    {
      id: 1,
      title: "Madhesh Business Summit 2024",
      date: "Feb 15, 2024",
      location: "Janakpur Convention Center",
      image: "/api/placeholder/400/200"
    },
    {
      id: 2,
      title: "Cultural Festival & Mela",
      date: "Feb 20-25, 2024",
      location: "City Park, Birgunj",
      image: "/api/placeholder/400/200"
    },
    {
      id: 3,
      title: "Youth Leadership Workshop",
      date: "Mar 5, 2024",
      location: "Community Hall, Rajbiraj",
      image: "/api/placeholder/400/200"
    }
  ];

  return (
    <section className="py-16">
      <div className="container-custom">
        <div className="flex justify-between items-center mb-8">
          <h2 className="section-title">Upcoming Events</h2>
          <Link to="/events" className="text-dark hover:text-primary-yellow flex items-center">
            All Events
            <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="card">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">
                  <Link to={`/events/${event.id}`} className="hover:text-primary-yellow">
                    {event.title}
                  </Link>
                </h3>
                <div className="space-y-2 text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-primary-yellow" />
                    {event.date}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-primary-yellow" />
                    {event.location}
                  </div>
                </div>
                <Link 
                  to={`/events/${event.id}`}
                  className="inline-block text-primary-yellow font-semibold hover:underline"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Events;