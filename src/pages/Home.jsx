import React from 'react';
import { Link } from 'react-router-dom';
import EventCard from '../components/EventCard';

const Home = () => {
  // Sample data - replace with API calls
  const featuredEvent = {
    id: 1,
    title: "World Environment Day 2026",
    description: "Join millions worldwide in celebrating our planet's biggest environmental event. This year's theme focuses on ecosystem restoration and biodiversity conservation.",
    date: "2026-06-05",
    category: "Climate Change",
    location: "Global",
    cover_image: require('../assets/images/world envirnment day.jpg')
  };

  const recentEvents = [
    {
      id: 2,
      title: "Earth Day Celebration",
      description: "Annual celebration promoting environmental protection and sustainability awareness in local communities.",
      date: "2026-04-22",
      category: "Climate Change",
      location: "Local Communities",
    cover_image: require('../assets/images/earth day.jpg')
    },
    {
      id: 3,
      title: "World Water Day",
      description: "Raising awareness about the importance of freshwater and advocating for sustainable water management.",
      date: "2026-03-22",
      category: "Water Conservation",
      location: "Global",
    cover_image: require('../assets/images/water day.jpg')
    },
    {
      id: 4,
      title: "Forest Conservation Week",
      description: "Week-long campaign focused on protecting forests and planting trees in urban areas.",
      date: "2026-03-15",
      category: "Forest Conservation",
      location: "National Parks",
    cover_image: require('../assets/images/forest conservation week.jpg')
    }
  ];

  const stats = [
    { number: "150+", label: "Environmental Events", icon: "🌍" },
    { number: "50K+", label: "Active Participants", icon: "👥" },
    { number: "100+", label: "Countries", icon: "🌏" },
    { number: "1M+", label: "Trees Planted", icon: "🌳" }
  ];

  const tips = [
    { icon: "♻️", title: "Reduce, Reuse, Recycle", description: "Minimize waste by following the 3R principle in daily life." },
    { icon: "💧", title: "Conserve Water", description: "Fix leaks and use water-saving appliances to reduce consumption." },
    { icon: "🌱", title: "Plant Trees", description: "Join local tree planting initiatives to combat climate change." },
    { icon: "🚴", title: "Use Green Transport", description: "Choose cycling, walking, or public transport over cars." }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={require('../assets/images/greenfuture.jpg')}
            alt="Environmental hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Protect Our Planet
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-green-100">
            Join the global movement for environmental awareness and sustainable living
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/events" className="bg-white text-eco-green px-8 py-4 rounded-full font-semibold hover:bg-green-50 transition-colors">
              Explore Events
            </Link>
            <Link to="/campaigns" className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-eco-green transition-colors">
              Join Campaigns
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-eco-dark mb-1">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Event */}
      <section className="py-16 bg-gradient-to-r from-eco-light to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-eco-dark mb-12">
            Featured Environmental Event
          </h2>
          <div className="max-w-4xl mx-auto">
            <EventCard event={featuredEvent} />
          </div>
        </div>
      </section>

      {/* Recent Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-eco-dark mb-12">
            Recent Environmental Events
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/events" className="eco-gradient text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity inline-block">
              View All Events
            </Link>
          </div>
        </div>
      </section>

      {/* Environmental Tips */}
      <section className="py-16 bg-gradient-to-r from-eco-light to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-eco-dark mb-12">
            Environmental Tips
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((tip, index) => (
              <div key={index} className="glass-effect rounded-xl p-6 text-center card-hover">
                <div className="text-4xl mb-4">{tip.icon}</div>
                <h3 className="text-xl font-semibold text-eco-dark mb-3">{tip.title}</h3>
                <p className="text-gray-600">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 eco-gradient text-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl mb-8 text-green-100">
            Join thousands of environmental advocates working towards a sustainable future
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-eco-green px-8 py-4 rounded-full font-semibold hover:bg-green-50 transition-colors">
              Sign Up Now
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-eco-green transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
