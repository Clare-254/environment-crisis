import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="eco-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About GreenFuture Portal</h1>
          <p className="text-xl text-green-100">
            Our mission to create a sustainable future through environmental awareness
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-eco-dark mb-6">Our Story</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            GreenFuture Portal was founded with a simple yet powerful mission: to create a comprehensive platform 
            that connects people with environmental events, awareness campaigns, and sustainable living resources. 
            We believe that collective action starts with awareness, and awareness starts with access to information.
          </p>
          
          <h3 className="text-2xl font-semibold text-eco-dark mb-4">What We Do</h3>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
            <li>Curate and promote environmental events worldwide</li>
            <li>Provide educational resources on sustainability</li>
            <li>Connect communities with environmental initiatives</li>
            <li>Share inspiring stories of environmental action</li>
            <li>Support organizations working towards a greener future</li>
          </ul>

          <h3 className="text-2xl font-semibold text-eco-dark mb-4">Our Impact</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-eco-green mb-2">150+</div>
              <div className="text-gray-600">Environmental Events</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-eco-green mb-2">50K+</div>
              <div className="text-gray-600">Active Participants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-eco-green mb-2">100+</div>
              <div className="text-gray-600">Partner Organizations</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
