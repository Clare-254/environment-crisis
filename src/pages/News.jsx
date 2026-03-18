import React, { useState } from 'react';

const News = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);
  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribe clicked with email:', email);
    
    if (email && email.includes('@')) {
      console.log('Email is valid, setting subscribed to true');
      // In a real app, this would send to a backend API
      setIsSubscribed(true);
      
      setTimeout(() => {
        console.log('Resetting subscription state');
        setIsSubscribed(false);
        setEmail('');
      }, 2000); // Increased to 2 seconds to see the message
    } else {
      console.log('Email validation failed');
    }
  };

  const newsArticles = [
    {
      id: 1,
      title: "UN Climate Summit Reaches Historic Agreement",
      excerpt: "World leaders commit to ambitious new targets for carbon emission reductions by 2030.",
      image: require('../assets/images/UN climate summit.jpg'),
      date: "2024-03-15",
      category: "Climate Policy",
      readTime: "5 min read",
      fullContent: "In a landmark agreement that climate activists are calling 'historic but insufficient', world leaders at the UN Climate Summit have committed to accelerated carbon emission reduction targets. The agreement, reached after two weeks of intense negotiations, represents the most ambitious global climate commitment to date.",
      keyPoints: [
        "2030 Targets: The UN is pushing to accelerate the decade of delivery, aiming to halve global emissions by 2030",
        "COP30 Focus (Belém, Brazil): The 2025 UN Climate Change Conference is critical for finalising national commitments",
        "Goal Shortfall: Current plans only suggest 2.6% reduction, far short of 43% reduction scientists say is needed",
        "Targeting Methane: The Global Methane Pledge continues to drive efforts to cut methane emissions by 30% by 2030"
      ]
    },
    {
      id: 2,
      title: "Breakthrough in Ocean Cleanup Technology",
      excerpt: "New innovative system shows promise in removing microplastics from marine environments.",
      image: require('../assets/images/oceancleaning robot.jpg'),
      date: "2024-03-14",
      category: "Innovation",
      readTime: "4 min read",
      fullContent: "Marine biologists and engineers have developed a revolutionary microplastic removal system that could transform ocean cleanup efforts. The technology, tested in the Pacific Ocean, successfully removed 95% of microplastics from test areas, offering hope for addressing the global plastic pollution crisis.",
      keyPoints: [
        "Revolutionary Technology: New system removes 95% of microplastics from test ocean areas",
        "Pacific Testing: Successfully deployed and validated in Pacific Ocean waters",
        "Scalable Solution: Technology can be scaled to address global ocean pollution",
        "Environmental Impact: Could significantly reduce marine microplastic contamination within 5 years"
      ]
    },
    {
      id: 3,
      title: "Renewable Energy Surpasses Coal in Global Power Generation",
      excerpt: "For the first time in history, renewable energy sources have generated more electricity than coal worldwide.",
      image: require('../assets/images/energy.jpg'),
      date: "2024-03-13",
      category: "Energy",
      readTime: "6 min read",
      fullContent: "In a historic milestone for the global energy transition, renewable energy sources including solar, wind, and hydroelectric power have collectively generated more electricity than coal-fired power plants for the first time. This achievement marks a significant turning point in the fight against climate change.",
      keyPoints: [
        "Historic Milestone: First time renewables outperformed coal in global power generation",
        "Energy Sources: Solar, wind, and hydroelectric power led the renewable energy surge",
        "Cost Reduction: Renewable energy costs have fallen by 85% over the past decade",
        "Future Outlook: Experts predict renewables will supply 50% of global electricity by 2030"
      ]
    },
    {
      id: 4,
      title: "Endangered Species Recovery Shows Conservation Success",
      excerpt: "Multiple endangered species show promising population recovery after decades of conservation efforts.",
      image: require('../assets/images/endangeredspecies.jpg'),
      date: "2024-03-12",
      category: "Wildlife",
      readTime: "7 min read",
      fullContent: "Conservation efforts are showing remarkable success as several endangered species demonstrate significant population recovery. From mountain gorillas to sea turtles, targeted conservation programs are reversing decades of decline and offering hope for biodiversity preservation.",
      keyPoints: [
        "Mountain Gorillas: Population increased by 25% over the past decade",
        "Sea Turtles: Nesting sites protected, hatchling survival rates improved by 40%",
        "Habitat Restoration: Over 2 million hectares of critical wildlife habitat restored",
        "Community Involvement: Local communities engaged in conservation benefitted from eco-tourism"
      ]
    },
    {
      id: 5,
      title: "Major Cities Ban Single-Use Plastics",
      excerpt: "Several metropolitan areas implement comprehensive bans on single-use plastic products.",
      image: require('../assets/images/plasticban.jpg'),
      date: "2024-03-11",
      category: "Pollution",
      readTime: "5 min read",
      fullContent: "In a coordinated effort to combat plastic pollution, major cities worldwide have implemented comprehensive bans on single-use plastic products. These measures aim to reduce plastic waste in oceans, landfills, and natural environments while promoting sustainable alternatives.",
      keyPoints: [
        "Global Movement: Over 50 major cities have banned single-use plastics",
        "Banned Items: Plastic bags, straws, cutlery, and food containers prohibited",
        "Alternative Solutions: Cities promoting reusable, compostable, and biodegradable alternatives",
        "Environmental Impact: Expected to reduce urban plastic waste by 70% within 2 years"
      ]
    },
    {
      id: 6,
      title: "Forest Restoration Initiative Plants 10 Million Trees",
      excerpt: "Ambitious reforestation project completes planting of 10 million trees across degraded forest areas.",
      image: require('../assets/images/seedlingreplanting.jpg'),
      date: "2024-03-10",
      category: "Conservation",
      readTime: "4 min read",
      fullContent: "A massive forest restoration initiative has successfully completed the planting of 10 million trees across previously deforested areas. This achievement represents one of the largest reforestation projects in recent history and demonstrates the power of coordinated conservation efforts.",
      keyPoints: [
        "10 Million Trees: Successfully planted across degraded forest areas",
        "Multiple Species: Native tree species planted to restore biodiversity",
        "Community Impact: Created over 5,000 jobs in local communities",
        "Carbon Sequestration: Project expected to absorb 2 million tons of CO2 annually"
      ]
    }
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="eco-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Environmental News</h1>
          <p className="text-xl text-green-100">
            Stay updated with the latest environmental news and developments
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main News Feed */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-eco-dark mb-8">Latest News</h2>
            <div className="space-y-8">
              {newsArticles.map((article) => (
                <article key={article.id} className="bg-white rounded-lg shadow-lg overflow-hidden card-hover">
                  <div className="md:flex">
                    <div className="md:w-1/3">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-48 md:h-full object-cover"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                        <span className="bg-eco-green text-white px-2 py-1 rounded text-xs">
                          {article.category}
                        </span>
                        <span>{formatDate(article.date)}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="text-xl font-bold text-eco-dark mb-3">{article.title}</h3>
                      <p className="text-gray-600 mb-4">{article.excerpt}</p>
                      <button 
                        onClick={() => setSelectedArticle(article)}
                        className="text-eco-green font-semibold hover:text-eco-dark transition-colors"
                      >
                        Read More →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Trending Topics */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-eco-dark mb-4">Trending Topics</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 hover:text-eco-green cursor-pointer">Climate Action</span>
                  <span className="text-sm text-gray-500">42 articles</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 hover:text-eco-green cursor-pointer">Renewable Energy</span>
                  <span className="text-sm text-gray-500">38 articles</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 hover:text-eco-green cursor-pointer">Wildlife Conservation</span>
                  <span className="text-sm text-gray-500">31 articles</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700 hover:text-eco-green cursor-pointer">Ocean Protection</span>
                  <span className="text-sm text-gray-500">28 articles</span>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-eco-dark mb-4">Newsletter</h3>
              <p className="text-gray-600 mb-4">
                Get weekly updates on environmental news delivered to your inbox.
              </p>
              <form onSubmit={handleSubscribe}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent mb-3"
                  required
                />
                <button 
                  type="submit"
                  disabled={!email || !email.includes('@')}
                  className="w-full eco-gradient text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubscribed ? '✅ Subscribed!' : 'Subscribe'}
                </button>
              </form>
              {isSubscribed && (
                <div className="mt-3 p-4 bg-green-100 border-2 border-green-400 text-green-700 rounded-lg animate-pulse">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">🎉</span>
                    <div>
                      <strong>Success!</strong> Thank you for subscribing! Check your email for confirmation.
                    </div>
                  </div>
                </div>
              )}
              
              {/* Debug info - remove in production */}
              {process.env.NODE_ENV === 'development' && (
                <div className="mt-2 p-2 bg-gray-100 text-xs text-gray-600 rounded">
                  Debug: Email state = "{email}" | Subscribed = {isSubscribed.toString()}
                </div>
              )}
            </div>

            {/* Categories */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold text-eco-dark mb-4">Categories</h3>
              <div className="space-y-2">
                {['Climate Policy', 'Innovation', 'Energy', 'Wildlife', 'Pollution', 'Conservation'].map((category) => (
                  <div key={category} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                    <span className="text-gray-700 hover:text-eco-green cursor-pointer">{category}</span>
                    <span className="text-sm text-gray-500">12</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Detail Modal */}
      {selectedArticle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              {/* Close button */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 z-10"
              >
                ✕
              </button>
              
              {/* Article Image */}
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-64 object-cover rounded-t-lg"
              />
              
              {/* Article Content */}
              <div className="p-8">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span className="bg-eco-green text-white px-2 py-1 rounded text-xs">
                    {selectedArticle.category}
                  </span>
                  <span>{formatDate(selectedArticle.date)}</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
                
                <h1 className="text-3xl font-bold text-eco-dark mb-6">
                  {selectedArticle.title}
                </h1>
                
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  {selectedArticle.fullContent}
                </p>
                
                <div className="prose max-w-none">
                  <h2 className="text-2xl font-semibold text-eco-dark mb-4">Key Points</h2>
                  <ul className="list-disc list-inside text-gray-700 mb-4 space-y-2">
                    {selectedArticle.keyPoints.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Action Buttons */}
                <div className="flex space-x-4 mt-8">
                  <button className="eco-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                    Share Article
                  </button>
                  <button 
                    onClick={() => setSelectedArticle(null)}
                    className="bg-gray-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default News;
