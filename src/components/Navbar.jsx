import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="glass-effect sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <div className="w-8 h-8 bg-eco-green rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">🌍</span>
              </div>
              <span className="text-eco-dark font-bold text-xl">GreenFuture Network</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-eco-dark hover:text-eco-green transition-colors duration-200 font-medium">
              Home
            </Link>
            <Link to="/events" className="text-eco-dark hover:text-eco-green transition-colors duration-200 font-medium">
              Events
            </Link>
            <Link to="/media" className="text-eco-dark hover:text-eco-green transition-colors duration-200 font-medium">
              Media Gallery
            </Link>
            <Link to="/campaigns" className="text-eco-dark hover:text-eco-green transition-colors duration-200 font-medium">
              Campaigns
            </Link>
            <Link to="/news" className="text-eco-dark hover:text-eco-green transition-colors duration-200 font-medium">
              News
            </Link>
            <Link to="/about" className="text-eco-dark hover:text-eco-green transition-colors duration-200 font-medium">
              About
            </Link>
            <Link to="/contact" className="text-eco-dark hover:text-eco-green transition-colors duration-200 font-medium">
              Contact
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center">
            <div className="relative">
              <input
                type="text"
                placeholder="Search events..."
                className="w-64 px-4 py-2 rounded-full border border-eco-light bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent"
              />
              <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-eco-green hover:text-eco-dark">
                🔍
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-eco-dark hover:text-eco-green focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block px-3 py-2 text-eco-dark hover:text-eco-green font-medium">Home</Link>
              <Link to="/events" className="block px-3 py-2 text-eco-dark hover:text-eco-green font-medium">Events</Link>
              <Link to="/media" className="block px-3 py-2 text-eco-dark hover:text-eco-green font-medium">Media Gallery</Link>
              <Link to="/campaigns" className="block px-3 py-2 text-eco-dark hover:text-eco-green font-medium">Campaigns</Link>
              <Link to="/news" className="block px-3 py-2 text-eco-dark hover:text-eco-green font-medium">News</Link>
              <Link to="/about" className="block px-3 py-2 text-eco-dark hover:text-eco-green font-medium">About</Link>
              <Link to="/contact" className="block px-3 py-2 text-eco-dark hover:text-eco-green font-medium">Contact</Link>
            </div>
            <div className="px-4 py-3 border-t border-eco-light">
              <input
                type="text"
                placeholder="Search events..."
                className="w-full px-4 py-2 rounded-full border border-eco-light bg-white bg-opacity-70 focus:outline-none focus:ring-2 focus:ring-eco-green"
              />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
