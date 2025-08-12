import React from 'react';
import { Home, Search, Library, Plus, Heart, Download } from 'lucide-react';
import { mockPlaylists } from '../mockData';

const Sidebar = ({ activeView, setActiveView, currentTrack }) => {
  const sidebarItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'library', icon: Library, label: 'Your Library' }
  ];

  return (
    <div className="w-60 bg-black text-white flex flex-col h-full">
      {/* Main Navigation */}
      <div className="p-6">
        <div className="flex items-center mb-8">
          <div className="text-2xl font-bold text-white">
            <span className="text-green-500">Spotify</span>
          </div>
        </div>
        
        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`flex items-center space-x-4 w-full p-2 rounded-lg transition-colors duration-200 ${
                activeView === item.id 
                  ? 'bg-gray-800 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-800'
              }`}
            >
              <item.icon size={24} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Library Section */}
      <div className="px-6 mb-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Library size={20} className="text-gray-300" />
            <span className="text-gray-300 font-medium">Your Library</span>
          </div>
          <Plus size={20} className="text-gray-300 hover:text-white cursor-pointer" />
        </div>
        
        <div className="flex items-center space-x-2 mb-4">
          <div className="bg-gray-800 rounded-full p-2">
            <Heart size={16} className="text-white" />
          </div>
          <span className="text-sm">Liked Songs</span>
        </div>
        
        <div className="flex items-center space-x-2 mb-4">
          <div className="bg-gray-800 rounded-full p-2">
            <Download size={16} className="text-green-500" />
          </div>
          <span className="text-sm">Downloaded</span>
        </div>
      </div>

      {/* Playlist List */}
      <div className="flex-1 overflow-y-auto px-6">
        <div className="space-y-2">
          {mockPlaylists.map((playlist) => (
            <button
              key={playlist.id}
              onClick={() => setActiveView(`playlist-${playlist.id}`)}
              className="block w-full text-left p-2 text-sm text-gray-300 hover:text-white transition-colors duration-200 rounded"
            >
              {playlist.name}
            </button>
          ))}
        </div>
      </div>

      {/* Now Playing Mini */}
      {currentTrack && (
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center space-x-3">
            <img 
              src={currentTrack.image} 
              alt={currentTrack.name}
              className="w-12 h-12 rounded"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{currentTrack.name}</p>
              <p className="text-xs text-gray-400 truncate">{currentTrack.artist}</p>
            </div>
            <Heart size={16} className={currentTrack.isLiked ? 'text-green-500' : 'text-gray-400'} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;