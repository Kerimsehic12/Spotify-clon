import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart, Maximize2 } from 'lucide-react';

const Player = ({ currentTrack, isPlaying, setIsPlaying }) => {
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [showYoutube, setShowYoutube] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // off, track, all

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e) => {
    const progressBar = e.currentTarget;
    const rect = progressBar.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (e) => {
    setVolume(parseInt(e.target.value));
  };

  const toggleShuffle = () => {
    setIsShuffled(!isShuffled);
  };

  const toggleRepeat = () => {
    const modes = ['off', 'all', 'track'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  const toggleYoutubePlayer = () => {
    setShowYoutube(!showYoutube);
  };

  // Simulate playback progress
  useEffect(() => {
    let interval;
    if (isPlaying && currentTrack) {
      // Simulate 3-4 minute tracks
      const trackDuration = 180 + Math.random() * 60; // 3-4 minutes
      setDuration(trackDuration);
      
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= trackDuration) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, setIsPlaying]);

  // Reset time when track changes
  useEffect(() => {
    setCurrentTime(0);
  }, [currentTrack]);

  if (!currentTrack) {
    return (
      <div className="bg-black border-t border-gray-800 p-4">
        <div className="flex items-center justify-center text-gray-500">
          <p>Select a song to start playing</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-black border-t border-gray-800 p-4">
        <div className="flex items-center justify-between">
          {/* Currently Playing */}
          <div className="flex items-center space-x-4 w-1/4">
            <img 
              src={currentTrack.image} 
              alt={currentTrack.name}
              className="w-14 h-14 rounded cursor-pointer"
              onClick={toggleYoutubePlayer}
            />
            <div className="min-w-0">
              <p className="text-white font-medium truncate hover:underline cursor-pointer">
                {currentTrack.name}
              </p>
              <p className="text-gray-400 text-sm truncate hover:underline cursor-pointer">
                {currentTrack.artist}
              </p>
            </div>
            <Heart 
              size={16} 
              className={`${currentTrack.isLiked ? 'text-green-500' : 'text-gray-400 hover:text-white'} cursor-pointer`}
            />
          </div>

          {/* Player Controls */}
          <div className="flex flex-col items-center w-1/2 max-w-2xl">
            <div className="flex items-center space-x-4 mb-2">
              <button 
                onClick={toggleShuffle}
                className={`${isShuffled ? 'text-green-500' : 'text-gray-400 hover:text-white'} transition-colors`}
              >
                <Shuffle size={20} />
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <SkipBack size={20} />
              </button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="bg-white hover:bg-gray-200 rounded-full p-2 transition-colors"
              >
                {isPlaying ? 
                  <Pause size={20} className="text-black" /> : 
                  <Play size={20} className="text-black fill-current" />
                }
              </button>
              <button className="text-gray-400 hover:text-white transition-colors">
                <SkipForward size={20} />
              </button>
              <button 
                onClick={toggleRepeat}
                className={`${repeatMode !== 'off' ? 'text-green-500' : 'text-gray-400 hover:text-white'} transition-colors relative`}
              >
                <Repeat size={20} />
                {repeatMode === 'track' && (
                  <span className="absolute -top-1 -right-1 bg-green-500 text-black text-xs w-3 h-3 rounded-full flex items-center justify-center text-[10px]">
                    1
                  </span>
                )}
              </button>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center space-x-2 w-full">
              <span className="text-xs text-gray-400 w-10 text-right">
                {formatTime(currentTime)}
              </span>
              <div 
                className="flex-1 bg-gray-600 rounded-full h-1 cursor-pointer group"
                onClick={handleProgressClick}
              >
                <div 
                  className="bg-white group-hover:bg-green-500 h-1 rounded-full relative transition-colors"
                  style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
                >
                  <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              </div>
              <span className="text-xs text-gray-400 w-10">
                {formatTime(duration)}
              </span>
            </div>
          </div>

          {/* Volume and Controls */}
          <div className="flex items-center space-x-4 w-1/4 justify-end">
            <button 
              onClick={toggleYoutubePlayer}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Maximize2 size={16} />
            </button>
            <div className="flex items-center space-x-2">
              <Volume2 size={16} className="text-gray-400" />
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={handleVolumeChange}
                className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>
      </div>

      {/* YouTube Player Modal */}
      {showYoutube && currentTrack.youtubeId && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-lg p-6 max-w-4xl w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white text-xl font-bold">
                {currentTrack.name} - {currentTrack.artist}
              </h2>
              <button 
                onClick={toggleYoutubePlayer}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${currentTrack.youtubeId}?autoplay=1`}
                title={currentTrack.name}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              ></iframe>
            </div>
          </div>
        </div>
      )}

      {/* Custom slider styles */}
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.2s;
        }
        
        .slider:hover::-webkit-slider-thumb {
          opacity: 1;
        }
        
        .slider::-webkit-slider-track {
          background: #4b5563;
          border-radius: 4px;
        }
        
        .slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: white;
          cursor: pointer;
          border: none;
          opacity: 0;
          transition: opacity 0.2s;
        }
        
        .slider:hover::-moz-range-thumb {
          opacity: 1;
        }
      `}</style>
    </>
  );
};

export default Player;