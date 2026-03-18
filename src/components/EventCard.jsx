import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Climate Change': 'bg-red-100 text-red-800',
      'Wildlife': 'bg-green-100 text-green-800',
      'Pollution': 'bg-gray-100 text-gray-800',
      'Forest Conservation': 'bg-emerald-100 text-emerald-800',
      'Water Conservation': 'bg-blue-100 text-blue-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="glass-effect rounded-xl overflow-hidden card-hover cursor-pointer">
      <Link to={`/events/${event.id}`}>
        {event.cover_image && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={event.cover_image}
              alt={event.title}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-4 right-4">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(event.category)}`}>
                {event.category}
              </span>
            </div>
          </div>
        )}
        
        <div className="p-6">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <span className="mr-2">📅</span>
            {formatDate(event.date)}
            <span className="mx-2">•</span>
            <span className="mr-2">📍</span>
            {event.location}
          </div>
          
          <h3 className="text-xl font-bold text-eco-dark mb-3 line-clamp-2">
            {event.title}
          </h3>
          
          <p className="text-gray-600 mb-4 line-clamp-3">
            {event.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <button className="flex items-center hover:text-eco-green transition-colors">
                <span className="mr-1">❤️</span>
                <span>Like</span>
              </button>
              <button className="flex items-center hover:text-eco-green transition-colors">
                <span className="mr-1">💬</span>
                <span>Comment</span>
              </button>
              <button className="flex items-center hover:text-eco-green transition-colors">
                <span className="mr-1">🔗</span>
                <span>Share</span>
              </button>
            </div>
            
            <button className="eco-gradient text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
              Learn More
            </button>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default EventCard;
