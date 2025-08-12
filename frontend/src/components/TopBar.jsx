import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Search, User } from 'lucide-react';

const TopBar = ({ activeView, setActiveView }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveView('search');
    }
  };

  return (
    <div className="bg-black bg-opacity-90 backdrop-blur-sm p-4 flex items-center justify-between sticky top-0 z-10">
      {/* Navigation */}
      <div className="flex items-center space-x-4">
        <button className="bg-black bg-opacity-70 rounded-full p-2 hover:bg-opacity-100 transition-colors">
          <ChevronLeft size={20} className="text-white" />
        </button>
        <button className="bg-black bg-opacity-70 rounded-full p-2 hover:bg-opacity-100 transition-colors">
          <ChevronRight size={20} className="text-white" />
        </button>
      </div>

      {/* Search Bar */}
      {activeView === 'search' && (
        <div className="flex-1 max-w-md mx-8">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="What do you want to listen to?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white rounded-full py-3 px-12 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
            />
          </form>
        </div>
      )}

      {/* User Profile */}
      <div className="flex items-center space-x-4">
        <button className="bg-black bg-opacity-70 rounded-full p-2 hover:bg-opacity-100 transition-colors">
          <User size={20} className="text-white" />
        </button>
        <div className="bg-gray-800 rounded-full px-4 py-2 hover:bg-gray-700 transition-colors cursor-pointer">
          <span className="text-white text-sm font-medium">Premium</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;