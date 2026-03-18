import React, { useState } from 'react';

const Campaigns = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCampaign, setNewCampaign] = useState({
    title: '',
    description: '',
    goal: '',
    category: 'Climate Change'
  });
  const handleCreateCampaign = () => {
    if (newCampaign.title && newCampaign.description && newCampaign.goal) {
      // In a real app, this would send to a backend API
      console.log('New campaign created:', newCampaign);
      alert(`Campaign "${newCampaign.title}" created successfully!`);
      
      // Reset form
      setNewCampaign({
        title: '',
        description: '',
        goal: '',
        category: 'Climate Change'
      });
      setShowCreateModal(false);
    }
  };

  const handleJoinCampaign = (campaignTitle) => {
    alert(`You have joined the "${campaignTitle}" campaign!`);
  };

  const campaigns = [
    {
      id: 1,
      title: "Clean River Campaign",
      description: "Join us in cleaning local rivers and waterways to protect aquatic ecosystems.",
      image: require('../assets/images/clean river.jpg'),
      participants: 1234,
      goal: 2000,
      category: "Water Conservation"
    },
    {
      id: 2,
      title: "Tree Planting Week",
      description: "Help us plant 10,000 trees in urban areas to combat climate change.",
      image: require('../assets/images/Afforestation.jpg'),
      participants: 892,
      goal: 1500,
      category: "Forest Conservation"
    },
    {
      id: 3,
      title: "Plastic-Free Challenge",
      description: "Reduce single-use plastic consumption in your daily life for 30 days.",
      image: require('../assets/images/plastic.jpg'),
      participants: 3456,
      goal: 5000,
      category: "Pollution"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="eco-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Awareness Campaigns</h1>
          <p className="text-xl text-green-100">
            Join active campaigns and make a real impact on environmental issues
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="bg-white rounded-lg shadow-lg overflow-hidden card-hover">
              <div className="relative h-48">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <span className="bg-white text-eco-green px-3 py-1 rounded-full text-sm font-semibold">
                    {campaign.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-eco-dark mb-3">{campaign.title}</h3>
                <p className="text-gray-600 mb-4">{campaign.description}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>{campaign.participants} participants</span>
                    <span>Goal: {campaign.goal}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="eco-gradient h-2 rounded-full"
                      style={{ width: `${(campaign.participants / campaign.goal) * 100}%` }}
                    />
                  </div>
                </div>
                
                <button 
                  onClick={() => handleJoinCampaign(campaign.title)}
                  className="w-full eco-gradient text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Join Campaign
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => setShowCreateModal(true)}
            className="eco-gradient text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
          >
            Start Your Own Campaign
          </button>
        </div>
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-eco-dark mb-6">Create New Campaign</h2>
            
            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Title
                </label>
                <input
                  type="text"
                  value={newCampaign.title}
                  onChange={(e) => setNewCampaign({...newCampaign, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green"
                  placeholder="Enter campaign title"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description
                </label>
                <textarea
                  value={newCampaign.description}
                  onChange={(e) => setNewCampaign({...newCampaign, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green"
                  placeholder="Describe your campaign"
                  rows="3"
                />
              </div>

              {/* Goal */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Participant Goal
                </label>
                <input
                  type="number"
                  value={newCampaign.goal}
                  onChange={(e) => setNewCampaign({...newCampaign, goal: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green"
                  placeholder="Number of participants"
                  min="1"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  value={newCampaign.category}
                  onChange={(e) => setNewCampaign({...newCampaign, category: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green"
                >
                  <option value="Climate Change">Climate Change</option>
                  <option value="Wildlife">Wildlife</option>
                  <option value="Pollution">Pollution</option>
                  <option value="Forest Conservation">Forest Conservation</option>
                  <option value="Water Conservation">Water Conservation</option>
                </select>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex space-x-4 mt-6">
              <button
                onClick={handleCreateCampaign}
                disabled={!newCampaign.title || !newCampaign.description || !newCampaign.goal}
                className="flex-1 eco-gradient text-white px-4 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Create Campaign
              </button>
              <button
                onClick={() => {
                  setShowCreateModal(false);
                  setNewCampaign({
                    title: '',
                    description: '',
                    goal: '',
                    category: 'Climate Change'
                  });
                }}
                className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Campaigns;
