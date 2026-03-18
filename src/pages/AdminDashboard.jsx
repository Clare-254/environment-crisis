import React, { useState } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Sample data - replace with API calls
  const stats = [
    { label: 'Total Events', value: '24', change: '+3 this month', icon: '📅' },
    { label: 'Media Files', value: '156', change: '+12 this week', icon: '📁' },
    { label: 'Active Users', value: '1,234', change: '+89 this week', icon: '👥' },
    { label: 'Engagement', value: '89%', change: '+5% this month', icon: '📊' }
  ];

  const recentEvents = [
    { id: 1, title: 'World Environment Day', date: '2024-06-05', status: 'Published' },
    { id: 2, title: 'Earth Day Celebration', date: '2024-04-22', status: 'Published' },
    { id: 3, title: 'Forest Conservation Week', date: '2024-03-15', status: 'Draft' }
  ];

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { id: 'events', label: 'Manage Events', icon: '📅' },
    { id: 'media', label: 'Upload Media', icon: '📁' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'analytics', label: 'Analytics', icon: '📊' },
    { id: 'settings', label: 'Settings', icon: '⚙️' }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div>
            <h2 className="text-2xl font-bold text-eco-dark mb-6">Dashboard Overview</h2>
            
            {/* Stats Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl">{stat.icon}</span>
                    <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                  </div>
                  <div className="text-2xl font-bold text-eco-dark mb-1">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Recent Events */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-eco-dark mb-4">Recent Events</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Event</th>
                      <th className="text-left py-2">Date</th>
                      <th className="text-left py-2">Status</th>
                      <th className="text-left py-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentEvents.map((event) => (
                      <tr key={event.id} className="border-b">
                        <td className="py-3">{event.title}</td>
                        <td className="py-3">{event.date}</td>
                        <td className="py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            event.status === 'Published' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {event.status}
                          </span>
                        </td>
                        <td className="py-3">
                          <button className="text-eco-green hover:text-eco-dark mr-3">Edit</button>
                          <button className="text-red-500 hover:text-red-700">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'events':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-eco-dark">Manage Events</h2>
              <button className="eco-gradient text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Add New Event
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">Event management interface will be implemented here.</p>
            </div>
          </div>
        );

      case 'media':
        return (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-eco-dark">Upload Media</h2>
              <button className="eco-gradient text-white px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                Upload Files
              </button>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">Media upload interface will be implemented here.</p>
            </div>
          </div>
        );

      case 'users':
        return (
          <div>
            <h2 className="text-2xl font-bold text-eco-dark mb-6">User Management</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">User management interface will be implemented here.</p>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div>
            <h2 className="text-2xl font-bold text-eco-dark mb-6">Analytics</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">Analytics dashboard will be implemented here.</p>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div>
            <h2 className="text-2xl font-bold text-eco-dark mb-6">Settings</h2>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-600">Settings panel will be implemented here.</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen">
          <div className="p-6">
            <h1 className="text-xl font-bold text-eco-dark mb-8">Admin Panel</h1>
            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                    activeTab === item.id
                      ? 'bg-eco-green text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
