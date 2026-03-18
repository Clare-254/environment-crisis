import React, { useState } from 'react';
import EventCard from '../components/EventCard';

const Events = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');

  // Sample data - replace with API calls
  const events = [
    {
      id: 1,
      title: "World Environment Day 2024",
      description: "Join millions worldwide in celebrating our planet's biggest environmental event. This year's theme focuses on ecosystem restoration and biodiversity conservation through community-led initiatives.",
      date: "2024-06-05",
      category: "Climate Change",
      location: "Global",
      cover_image: require('../assets/images/world envirnment day.jpg')
    },
    {
      id: 2,
      title: "Earth Day Celebration",
      description: "Annual celebration promoting environmental protection and sustainability awareness in local communities through workshops, cleanups, and educational programs.",
      date: "2024-04-22",
      category: "Climate Change",
      location: "Local Communities",
      cover_image: require('../assets/images/earth day.jpg')
    },
    {
      id: 3,
      title: "World Water Day",
      description: "Raising awareness about the importance of freshwater and advocating for sustainable water management practices worldwide.",
      date: "2024-03-22",
      category: "Water Conservation",
      location: "Global",
      cover_image: require('../assets/images/water day.jpg')
    },
    {
      id: 4,
      title: "Forest Conservation Week",
      description: "Week-long campaign focused on protecting forests and planting trees in urban areas to combat climate change.",
      date: "2024-03-15",
      category: "Forest Conservation",
      location: "National Parks",
      cover_image: require('../assets/images/forest conservation week.jpg')
    },
    {
      id: 5,
      title: "International Day for Biological Diversity",
      description: "Celebrating the variety of life on Earth and raising awareness about the importance of protecting biodiversity.",
      date: "2024-05-22",
      category: "Wildlife",
      location: "Global",
      cover_image: require('../assets/images/biological.jpg')
    },
    {
      id: 6,
      title: "Ocean Cleanup Campaign",
      description: "Community-driven initiative to clean beaches and ocean waters, focusing on plastic pollution removal.",
      date: "2024-06-08",
      category: "Pollution",
      location: "Coastal Areas",
      cover_image: require('../assets/images/ocean cleanup.jpg')
    }
  ];

  const categories = ['All', 'Climate Change', 'Wildlife', 'Pollution', 'Forest Conservation', 'Water Conservation'];
  const years = ['All', '2024', '2023', '2022'];

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesYear = selectedYear === 'All' || new Date(event.date).getFullYear().toString() === selectedYear;
    
    return matchesSearch && matchesCategory && matchesYear;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="eco-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Environmental Events</h1>
          <p className="text-xl text-green-100">
            Discover and participate in environmental events worldwide
          </p>
        </div>
      </div>

      {/* Filters Section */}
      <div className="sticky top-16 z-40 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search events by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent"
                />
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                  🔍
                </span>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Year Filter */}
            <div>
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year === 'All' ? 'All Years' : year}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Active Filters */}
          <div className="mt-4 flex flex-wrap gap-2">
            {searchTerm && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-eco-green text-white">
                Search: {searchTerm}
                <button
                  onClick={() => setSearchTerm('')}
                  className="ml-2 hover:text-red-200"
                >
                  ×
                </button>
              </span>
            )}
            {selectedCategory !== 'All' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-eco-green text-white">
                {selectedCategory}
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="ml-2 hover:text-red-200"
                >
                  ×
                </button>
              </span>
            )}
            {selectedYear !== 'All' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-eco-green text-white">
                {selectedYear}
                <button
                  onClick={() => setSelectedYear('All')}
                  className="ml-2 hover:text-red-200"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-gray-600">
          Showing {filteredEvents.length} of {events.length} events
        </p>
      </div>

      {/* Events Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {filteredEvents.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-700 mb-2">No events found</h3>
            <p className="text-gray-500 mb-6">
              Try adjusting your search or filters to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
                setSelectedYear('All');
              }}
              className="eco-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {/* Newsletter Signup */}
      <section className="py-16 eco-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-4">
            Stay Updated on Environmental Events
          </h2>
          <p className="text-lg mb-8 text-green-100">
            Get notified about upcoming environmental events and campaigns in your area
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-eco-green px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;
