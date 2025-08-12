import React from 'react';
import { Play, Heart, MoreHorizontal, Clock } from 'lucide-react';
import { mockTracks, mockRecentlyPlayed, mockMadeForYou, mockPlaylists, mockArtists } from '../mockData';

const MainContent = ({ activeView, setCurrentTrack, currentTrack, setActiveView: setView }) => {
  const handleTrackPlay = (track) => {
    setCurrentTrack(track);
  };

  const TrackCard = ({ track, showIndex = false, index }) => (
    <div className="group flex items-center space-x-4 p-2 rounded-lg hover:bg-gray-800 transition-colors duration-200">
      {showIndex && (
        <div className="w-4 text-center">
          <span className="text-gray-400 group-hover:hidden">{index}</span>
          <Play 
            size={16} 
            className="text-white hidden group-hover:block cursor-pointer"
            onClick={() => handleTrackPlay(track)}
          />
        </div>
      )}
      <img 
        src={track.image} 
        alt={track.name}
        className="w-12 h-12 rounded cursor-pointer"
        onClick={() => handleTrackPlay(track)}
      />
      <div className="flex-1 min-w-0">
        <p className="text-white font-medium truncate hover:underline cursor-pointer">
          {track.name}
        </p>
        <p className="text-gray-400 text-sm truncate">{track.artist}</p>
      </div>
      <p className="text-gray-400 text-sm hidden md:block">{track.album}</p>
      <div className="flex items-center space-x-2">
        <Heart 
          size={16} 
          className={`${track.isLiked ? 'text-green-500' : 'text-gray-400 hover:text-white'} cursor-pointer`}
        />
        <span className="text-gray-400 text-sm">{track.duration}</span>
        <MoreHorizontal size={16} className="text-gray-400 hover:text-white cursor-pointer opacity-0 group-hover:opacity-100" />
      </div>
    </div>
  );

  const PlaylistCard = ({ playlist, size = 'normal' }) => (
    <div 
      className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 cursor-pointer group"
      onClick={() => setView(`playlist-${playlist.id}`)}
    >
      <div className="relative mb-4">
        <img 
          src={playlist.image} 
          alt={playlist.name}
          className={`w-full rounded-lg ${size === 'large' ? 'aspect-square' : 'aspect-square'}`}
        />
        <button className="absolute bottom-2 right-2 bg-green-500 rounded-full p-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
          <Play size={20} className="text-black fill-current" />
        </button>
      </div>
      <h3 className="text-white font-medium mb-1 truncate">{playlist.name}</h3>
      <p className="text-gray-400 text-sm truncate">{playlist.description || `${playlist.tracks} songs`}</p>
    </div>
  );

  const renderHomeView = () => (
    <div className="space-y-8">
      {/* Recently Played */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Recently played</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {mockRecentlyPlayed.slice(0, 6).map((track, index) => (
            <div 
              key={track.id}
              className="bg-gray-800 rounded-lg p-3 hover:bg-gray-700 transition-colors duration-200 cursor-pointer group flex items-center space-x-3"
              onClick={() => handleTrackPlay(track)}
            >
              <img 
                src={track.image} 
                alt={track.name}
                className="w-12 h-12 rounded"
              />
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">{track.name}</p>
                <p className="text-gray-400 text-sm truncate">{track.artist}</p>
              </div>
              <Play 
                size={16} 
                className="text-white opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Made For You */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Made for you</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {mockMadeForYou.map((playlist) => (
            <PlaylistCard key={playlist.id} playlist={playlist} />
          ))}
        </div>
      </section>

      {/* Popular Artists */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-4">Popular artists</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {mockArtists.map((artist) => (
            <div 
              key={artist.id}
              className="bg-gray-900 p-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 cursor-pointer group text-center"
            >
              <div className="relative mb-4">
                <img 
                  src={artist.image} 
                  alt={artist.name}
                  className="w-full aspect-square rounded-full mx-auto"
                />
                <button className="absolute bottom-2 right-2 bg-green-500 rounded-full p-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                  <Play size={16} className="text-black fill-current" />
                </button>
              </div>
              <h3 className="text-white font-medium mb-1">{artist.name}</h3>
              <p className="text-gray-400 text-sm">Artist</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  const renderPlaylistView = (playlistId) => {
    const playlist = mockPlaylists.find(p => p.id === playlistId);
    if (!playlist) return <div>Playlist not found</div>;

    return (
      <div className="space-y-6">
        {/* Playlist Header */}
        <div className="flex items-end space-x-6 bg-gradient-to-b from-green-800 to-green-900 p-8 rounded-lg">
          <img 
            src={playlist.image} 
            alt={playlist.name}
            className="w-52 h-52 rounded-lg shadow-2xl"
          />
          <div className="flex-1">
            <p className="text-sm font-medium text-white mb-2">PLAYLIST</p>
            <h1 className="text-6xl font-bold text-white mb-4">{playlist.name}</h1>
            <p className="text-gray-300 mb-4">{playlist.description}</p>
            <div className="flex items-center space-x-2 text-sm text-gray-300">
              <span className="font-medium">{playlist.owner}</span>
              <span>•</span>
              <span>{playlist.tracks} songs</span>
            </div>
          </div>
        </div>

        {/* Playlist Controls */}
        <div className="flex items-center space-x-6 px-8">
          <button className="bg-green-500 hover:bg-green-400 rounded-full p-4 transition-colors">
            <Play size={24} className="text-black fill-current" />
          </button>
          <Heart 
            size={32} 
            className={`${playlist.isLiked ? 'text-green-500' : 'text-gray-400 hover:text-white'} cursor-pointer`}
          />
          <MoreHorizontal size={32} className="text-gray-400 hover:text-white cursor-pointer" />
        </div>

        {/* Track List Header */}
        <div className="grid grid-cols-12 gap-4 px-8 py-2 text-gray-400 text-sm border-b border-gray-800">
          <div className="col-span-1">#</div>
          <div className="col-span-4">TITLE</div>
          <div className="col-span-3 hidden md:block">ALBUM</div>
          <div className="col-span-2 hidden lg:block">DATE ADDED</div>
          <div className="col-span-2 flex justify-end">
            <Clock size={16} />
          </div>
        </div>

        {/* Track List */}
        <div className="px-8 space-y-1">
          {mockTracks.map((track, index) => (
            <TrackCard key={track.id} track={track} showIndex={true} index={index + 1} />
          ))}
        </div>
      </div>
    );
  };

  const renderSearchView = () => (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Search</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[
          { name: 'Pop', color: 'bg-pink-500', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
          { name: 'Hip-Hop', color: 'bg-orange-500', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop' },
          { name: 'Rock', color: 'bg-red-500', image: 'https://images.unsplash.com/photo-1445985543470-41fba5c3144a?w=300&h=300&fit=crop' },
          { name: 'Electronic', color: 'bg-purple-500', image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop' },
          { name: 'Jazz', color: 'bg-blue-500', image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop' },
          { name: 'Classical', color: 'bg-green-500', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop' }
        ].map((genre) => (
          <div 
            key={genre.name}
            className={`${genre.color} rounded-lg p-4 cursor-pointer hover:scale-105 transition-transform duration-200 relative overflow-hidden h-32`}
          >
            <h3 className="text-white text-xl font-bold mb-2">{genre.name}</h3>
            <img 
              src={genre.image} 
              alt={genre.name}
              className="absolute -bottom-2 -right-2 w-20 h-20 rotate-12 rounded"
            />
          </div>
        ))}
      </div>
    </div>
  );

  const renderLibraryView = () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Your Library</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {mockPlaylists.map((playlist) => (
          <PlaylistCard key={playlist.id} playlist={playlist} />
        ))}
      </div>
    </div>
  );

  if (activeView.startsWith('playlist-')) {
    const playlistId = activeView.replace('playlist-', '');
    return renderPlaylistView(playlistId);
  }

  switch (activeView) {
    case 'search':
      return renderSearchView();
    case 'library':
      return renderLibraryView();
    default:
      return renderHomeView();
  }
};

export default MainContent;