import React from 'react';

const Footer = () => {
  return (
    <footer className="eco-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center mr-3">
                <span className="text-eco-green font-bold text-lg">🌍</span>
              </div>
              <span className="font-bold text-xl">GreenFuture Portal</span>
            </div>
            <p className="text-green-100 mb-4 max-w-md">
              Your comprehensive platform for environmental awareness, events, and sustainable living. 
              Join us in making the world a greener place.
            </p>
            <div className="flex space-x-4">
              <button className="text-green-100 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </button>
              <button className="text-green-100 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </button>
              <button className="text-green-100 hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.849.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.281-.07-1.689-.07-4.948 0-3.259.014-3.668.072-4.948.2-4.358 2.618-6.78 6.98-6.98 1.281-.058 1.689-.073 4.948-.073 3.259 0 3.668.014 4.948.072 4.354.2 6.782 2.618 6.979 6.98.059 1.28.073 1.689.073 4.948 0 3.259-.014 3.667-.072 4.947-.196 4.354-2.617 6.78-6.979 6.98-1.281.058-1.689.072-4.948.072-3.259 0-3.667-.014-4.947-.072-4.354-.196-6.782-2.617-6.979-6.98-.059-1.28-.073-1.689-.073-4.948 0-3.259.014-3.667.072-4.947.196-4.354 2.617-6.78 6.979-6.98 1.281-.059 1.689-.073 4.948-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/events" className="text-green-100 hover:text-white transition-colors">Environmental Events</a></li>
              <li><a href="/media" className="text-green-100 hover:text-white transition-colors">Media Gallery</a></li>
              <li><a href="/campaigns" className="text-green-100 hover:text-white transition-colors">Awareness Campaigns</a></li>
              <li><a href="/news" className="text-green-100 hover:text-white transition-colors">Latest News</a></li>
              <li><a href="/about" className="text-green-100 hover:text-white transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-2 text-green-100">
              <li className="flex items-center">
                <span className="mr-2">📧</span>
                info@greenfuture.org
              </li>
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                +254 712 345 678
              </li>
              <li className="flex items-center">
                <span className="mr-2">📍</span>
                123 Green Street, Eco City
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-green-400 mt-8 pt-8 text-center text-green-100">
          <p>&copy; 2026 GreenFuture Portal. All rights reserved. | Making the world greener, one step at a time.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
