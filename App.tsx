
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';
import Player from './components/Player';
import { VideoAsset, ViewType } from './types';
import { MOCK_VIDEOS } from './constants';

const App: React.FC = () => {
  const [videos, setVideos] = useState<VideoAsset[]>([]);
  const [currentView, setCurrentView] = useState<ViewType>('recent');
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [lastDownloaded, setLastDownloaded] = useState<VideoAsset | null>(null);

  // Initialize videos from mock data or local storage
  useEffect(() => {
    const savedVideos = localStorage.getItem('maxthon_video_assets');
    if (savedVideos) {
      setVideos(JSON.parse(savedVideos));
    } else {
      setVideos(MOCK_VIDEOS);
    }
  }, []);

  // Persist videos to local storage on change
  useEffect(() => {
    if (videos.length > 0) {
      localStorage.setItem('maxthon_video_assets', JSON.stringify(videos));
    }
  }, [videos]);

  // Filtering logic
  const filteredVideos = useMemo(() => {
    let list = [...videos];
    if (currentView === 'recent') {
      return list.sort((a, b) => b.download_time - a.download_time).slice(0, 10);
    }
    if (currentView === 'youtube') return list.filter(v => v.source_site === 'YouTube');
    if (currentView === 'bilibili') return list.filter(v => v.source_site === 'Bilibili');
    if (currentView === 'tiktok') return list.filter(v => v.source_site === 'TikTok');
    return list;
  }, [videos, currentView]);

  const handleUpdateVideo = (videoId: string, updates: Partial<VideoAsset>) => {
    setVideos(prev => prev.map(v => {
      if (v.video_id === videoId) {
        const updated = { ...v, ...updates };
        // Logic for insight_ready defined in PRD
        const isInsightReady = 
          updated.total_play_duration >= 1800 || // 30 minutes
          updated.play_count >= 3 || 
          updated.seek_count >= 10;
        
        return { ...updated, insight_ready: isInsightReady };
      }
      return v;
    }));
  };

  const simulateDownload = () => {
    const newId = `v${Date.now()}`;
    const newVideo: VideoAsset = {
      video_id: newId,
      file_path: `/downloads/video_${newId}.mp4`,
      source_site: (['YouTube', 'Bilibili', 'TikTok', 'Vimeo'] as any)[Math.floor(Math.random() * 4)],
      source_url: 'https://example.com/source',
      title: `Downloaded Video ${newId.slice(-4)}: Exploration into New Frontiers`,
      duration: Math.floor(Math.random() * 3600) + 60,
      download_time: Date.now(),
      thumbnail_path: `https://picsum.photos/seed/${newId}/640/360`,
      last_played_pos: 0,
      play_count: 0,
      total_play_duration: 0,
      seek_count: 0,
      insight_ready: false,
    };

    setVideos(prev => [newVideo, ...prev]);
    setLastDownloaded(newVideo);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 5000);
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden">
      <Sidebar currentView={currentView} setView={setCurrentView} />

      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header Bar */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50 backdrop-blur-md sticky top-0 z-10">
          <div className="flex items-center gap-4 flex-1">
             <div className="relative w-full max-w-md">
                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-sm"></i>
                <input 
                  type="text" 
                  placeholder="Search your video assets..." 
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                />
             </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={simulateDownload}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-semibold transition-all shadow-lg active:scale-95"
            >
              <i className="fas fa-download"></i>
              Simulate Download
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700">
               <i className="fas fa-user text-slate-400"></i>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-baseline justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1 capitalize">
                  {currentView === 'recent' ? 'Recently Downloaded' : `${currentView} Collection`}
                </h2>
                <p className="text-sm text-slate-500">
                  {filteredVideos.length} {filteredVideos.length === 1 ? 'asset' : 'assets'} found in your library
                </p>
              </div>
              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-1">
                 <button className="px-3 py-1.5 text-xs font-medium rounded bg-slate-800 text-white"><i className="fas fa-th-large mr-2"></i>Grid</button>
                 <button className="px-3 py-1.5 text-xs font-medium rounded text-slate-500 hover:text-slate-300"><i className="fas fa-list mr-2"></i>List</button>
              </div>
            </div>

            {filteredVideos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
                {filteredVideos.map((video) => (
                  <VideoCard
                    key={video.video_id}
                    video={video}
                    onPlay={(v) => setActiveVideo(v)}
                    onOpenSource={(url) => window.open(url, '_blank')}
                    onDelete={(id) => setVideos(prev => prev.filter(v => v.video_id !== id))}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center opacity-80">
                <div className="w-24 h-24 bg-slate-900 rounded-full flex items-center justify-center mb-6 border border-slate-800 shadow-inner">
                  <i className="fas fa-film text-4xl text-slate-700"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-300 mb-2">No videos found</h3>
                <p className="text-slate-500 max-w-xs mx-auto">
                  Try downloading some videos from YouTube or Bilibili to populate your asset collection.
                </p>
                <div className="mt-8 flex gap-3">
                   <button className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition-colors">Visit YouTube</button>
                   <button className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium transition-colors">Visit Bilibili</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Download Notification Toast */}
      {showToast && lastDownloaded && (
        <div className="fixed bottom-8 right-8 z-50 animate-bounce-in">
          <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-2xl flex items-center gap-4 min-w-[320px] backdrop-blur-xl border-l-4 border-l-blue-500">
            <div className="w-12 h-12 rounded bg-slate-800 overflow-hidden shrink-0 border border-slate-700">
              <img src={lastDownloaded.thumbnail_path} className="w-full h-full object-cover" alt="" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-xs font-bold text-blue-400 mb-0.5 uppercase tracking-wide">Download Complete</p>
              <p className="text-sm font-medium text-white truncate">{lastDownloaded.title}</p>
            </div>
            <div className="flex flex-col gap-1 shrink-0">
               <button 
                onClick={() => {
                  setActiveVideo(lastDownloaded);
                  setShowToast(false);
                }}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold rounded-lg transition-all"
               >
                 PLAY NOW
               </button>
               <button onClick={() => setShowToast(false)} className="text-[10px] text-slate-500 hover:text-slate-400 text-center">Dismiss</button>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Video Player */}
      {activeVideo && (
        <Player
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
          onUpdateTracking={handleUpdateVideo}
        />
      )}

      <style>{`
        @keyframes bounce-in {
          0% { transform: translateY(100px); opacity: 0; }
          70% { transform: translateY(-10px); opacity: 1; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-bounce-in {
          animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
