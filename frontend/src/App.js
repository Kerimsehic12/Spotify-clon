import React, { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Player from "./components/Player";
import TopBar from "./components/TopBar";

function App() {
  const [activeView, setActiveView] = useState('home');
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="App bg-black min-h-screen text-white flex flex-col">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar 
          activeView={activeView} 
          setActiveView={setActiveView}
          currentTrack={currentTrack}
        />
        
        {/* Main Content Area */}
        <div className="flex-1 flex flex-col bg-gradient-to-b from-gray-900 to-black overflow-hidden">
          <TopBar activeView={activeView} setActiveView={setActiveView} />
          
          <main className="flex-1 overflow-y-auto p-6 pb-32">
            <MainContent 
              activeView={activeView}
              setCurrentTrack={(track) => {
                setCurrentTrack(track);
                setIsPlaying(true);
              }}
              currentTrack={currentTrack}
              setActiveView={setActiveView}
            />
          </main>
        </div>
      </div>
      
      {/* Bottom Player */}
      <div className="fixed bottom-0 left-0 right-0 z-20">
        <Player 
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
        />
      </div>
    </div>
  );
}

export default App;
