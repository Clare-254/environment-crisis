import React, { useState } from 'react';
import { useParams } from 'react-router-dom';

const EventDetails = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [isRegistered, setIsRegistered] = useState(false);

  const handleRegister = () => {
    setIsRegistered(true);
    alert(`Successfully registered for "${event.title}"!`);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: event.description,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href);
      alert('Event link copied to clipboard!');
    }
  };

  const handleAddToCalendar = () => {
    // Create a calendar event
    const calendarEvent = {
      title: event.title,
      start: event.date,
      description: event.description
    };
    
    // Create Google Calendar URL
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(calendarEvent.title)}&dates=${encodeURIComponent(calendarEvent.start)}&details=${encodeURIComponent(calendarEvent.description)}`;
    
    window.open(googleCalendarUrl, '_blank');
  };

  // Sample event data - replace with API call
  const event = {
    id: id,
    title: "World Environment Day 2024",
    description: "Join millions worldwide in celebrating our planet's biggest environmental event. This year's theme focuses on ecosystem restoration and biodiversity conservation through community-led initiatives.",
    fullDescription: "World Environment Day is the United Nations' principal vehicle for encouraging awareness and action for the protection of the environment. First held in 1974, it has been a flagship campaign for raising awareness on environmental issues emerging from marine pollution, human overpopulation, and global warming, to sustainable consumption and wildlife crime. World Environment Day has become a global platform for public outreach, with participation from over 143 countries annually. Each year, the program has provided a theme and forum for businesses, non-government organizations, communities, and governments to advocate environmental causes.",
    date: "2024-06-05",
    category: "Climate Change",
    location: "Global",
    cover_image: "https://images.unsplash.com/photo-1470252649378-9c29740a9fc8?w=1200&h=600&fit=crop",
    author: "United Nations Environment Programme",
    created_at: "2024-01-15",
    updated_at: "2024-02-20"
  };

  const mediaItems = [
    { id: 1, type: 'image', url: require('../assets/images/planting.jpg'), title: 'Forest Restoration Project' },
    { id: 2, type: 'video', url: require('../assets/videos/earthlove.mp4'), title: 'Environmental Awareness Video' },
    { id: 3, type: 'image', url: require('../assets/images/community.jpg'), title: 'Community Cleanup' },
    { id: 4, type: 'audio', url: require('../assets/audio/waterpollution.mp3'), title: 'Environmental Podcast Episode' }
  ];

  const comments = [
    { id: 1, author: 'Sarah Johnson', text: 'This is such an important initiative! Looking forward to participating.', date: '2024-03-01' },
    { id: 2, author: 'Michael Chen', text: 'Great event! Last year\'s celebration was incredibly inspiring.', date: '2024-03-02' },
    { id: 3, author: 'Emma Wilson', text: 'How can local communities get more involved in this year\'s activities?', date: '2024-03-03' }
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const renderMediaItem = (item) => {
    switch (item.type) {
      case 'image':
        return (
          <div className="relative group">
            <img
              src={item.url}
              alt={item.title}
              className="w-full h-48 object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 rounded-lg flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity">
                🖼️ {item.title}
              </span>
            </div>
          </div>
        );
      case 'video':
        return (
          <div className="relative h-48 rounded-lg overflow-hidden">
            <video
              src={item.url}
              className="w-full h-full object-cover"
              controls
              muted
              preload="metadata"
              playsInline
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center pointer-events-none">
              <div className="text-center opacity-0 hover:opacity-100 transition-opacity">
                <div className="text-4xl mb-2">▶️</div>
                <p className="text-white">{item.title}</p>
              </div>
            </div>
          </div>
        );
     case 'audio':
        return (
          <div className="bg-white h-64 rounded-lg shadow-md p-4 group hover:shadow-lg transition-shadow">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-center mb-4">
                <div className="text-6xl text-eco-green group-hover:scale-110 transition-transform">🎵</div>
              </div>
              <div className="flex-1 text-center">
                <h3 className="font-semibold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{item.category}</p>
                <audio
                  src={item.url}
                  controls
                  className="w-full"
                  preload="metadata"
                />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96">
        <img
          src={event.cover_image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-white text-eco-green px-3 py-1 rounded-full text-sm font-semibold">
                {event.category}
              </span>
              <span className="text-white flex items-center">
                <span className="mr-2">📅</span>
                {formatDate(event.date)}
              </span>
              <span className="text-white flex items-center">
                <span className="mr-2">📍</span>
                {event.location}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {event.title}
            </h1>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {['overview', 'media', 'discussion'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-2 px-1 border-b-2 font-medium text-sm capitalize ${
                  activeTab === tab
                    ? 'border-eco-green text-eco-green'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-eco-dark mb-4">About This Event</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {event.description}
              </p>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed">
                  {event.fullDescription}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-eco-dark mb-4">Event Details</h3>
                <dl className="space-y-3">
                  <div className="flex">
                    <dt className="font-semibold text-gray-600 w-24">Date:</dt>
                    <dd className="text-gray-700">{formatDate(event.date)}</dd>
                  </div>
                  <div className="flex">
                    <dt className="font-semibold text-gray-600 w-24">Location:</dt>
                    <dd className="text-gray-700">{event.location}</dd>
                  </div>
                  <div className="flex">
                    <dt className="font-semibold text-gray-600 w-24">Category:</dt>
                    <dd className="text-gray-700">{event.category}</dd>
                  </div>
                  <div className="flex">
                    <dt className="font-semibold text-gray-600 w-24">Organizer:</dt>
                    <dd className="text-gray-700">{event.author}</dd>
                  </div>
                </dl>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-eco-dark mb-4">Get Involved</h3>
                <div className="space-y-3">
                  <button 
                    onClick={handleRegister}
                    disabled={isRegistered}
                    className="w-full eco-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isRegistered ? '✅ Registered' : 'Register for Event'}
                  </button>
                  <button 
                    onClick={handleShare}
                    className="w-full border-2 border-eco-green text-eco-green px-6 py-3 rounded-lg font-semibold hover:bg-eco-green hover:text-white transition-colors"
                  >
                    Share Event
                  </button>
                  <button 
                    onClick={handleAddToCalendar}
                    className="w-full border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Add to Calendar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <div>
            <h2 className="text-2xl font-bold text-eco-dark mb-6">Media Gallery</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mediaItems.map((item) => (
                <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-md">
                  {renderMediaItem(item)}
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'discussion' && (
          <div>
            <h2 className="text-2xl font-bold text-eco-dark mb-6">Discussion</h2>
            
            {/* Comment Form */}
            <div className="bg-white rounded-lg p-6 mb-8 shadow-md">
              <h3 className="text-lg font-semibold text-eco-dark mb-4">Leave a Comment</h3>
              <textarea
                placeholder="Share your thoughts about this event..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent"
                rows="4"
              />
              <button className="mt-4 eco-gradient text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Post Comment
              </button>
            </div>

            {/* Comments List */}
            <div className="space-y-6">
              {comments.map((comment) => (
                <div key={comment.id} className="bg-white rounded-lg p-6 shadow-md">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-eco-green rounded-full flex items-center justify-center text-white font-semibold mr-3">
                        {comment.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-semibold text-eco-dark">{comment.author}</h4>
                        <p className="text-sm text-gray-500">{formatDate(comment.date)}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700">{comment.text}</p>
                  <div className="mt-4 flex items-center space-x-4 text-sm">
                    <button className="text-gray-500 hover:text-eco-green">👍 Like</button>
                    <button className="text-gray-500 hover:text-eco-green">💬 Reply</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Related Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-eco-dark mb-8">Related Events</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Related event cards would go here */}
            <div className="text-center text-gray-500">
              <p>More related events coming soon...</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventDetails;
