
import React, { useState, useRef, useEffect } from 'react';
import { VideoAsset } from '../types';

interface PlayerProps {
  video: VideoAsset;
  onClose: () => void;
  onUpdateTracking: (videoId: string, updates: Partial<VideoAsset>) => void;
}

const Player: React.FC<PlayerProps> = ({ video, onClose, onUpdateTracking }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(video.last_played_pos);
  const [duration, setDuration] = useState(video.duration);
  const [volume, setVolume] = useState(0.8);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const controlsTimeout = useRef<number | null>(null);

  // Initial setup: resume from last position
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = video.last_played_pos;
      videoRef.current.playbackRate = playbackRate;
      
      // Tracking: video_play_start
      onUpdateTracking(video.video_id, {
        play_count: video.play_count + 1
      });
    }
  }, [video.video_id]);

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
      // Periodically update last played position (e.g., every 5 seconds)
      if (Math.floor(videoRef.current.currentTime) % 5 === 0) {
        onUpdateTracking(video.video_id, { 
          last_played_pos: videoRef.current.currentTime,
          total_play_duration: video.total_play_duration + 5
        });
      }
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
      onUpdateTracking(video.video_id, { seek_count: video.seek_count + 1 });
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeout.current) clearTimeout(controlsTimeout.current);
    controlsTimeout.current = window.setTimeout(() => setShowControls(false), 3000);
  };

  const formatTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = Math.floor(s % 60);
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  return (
    <div 
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Background/Backdrop */}
      <video
        ref={videoRef}
        src="https://www.w3schools.com/html/mov_bbb.mp4" // Placeholder since we don't have local paths
        className="w-full h-full max-h-screen object-contain"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onClick={togglePlay}
        autoPlay
      />

      {/* Top Bar */}
      <div className={`absolute top-0 inset-x-0 p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent transition-opacity duration-500 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
            <i className="fas fa-chevron-left text-xl"></i>
          </button>
          <div>
            <h2 className="text-lg font-semibold text-white drop-shadow-md">{video.title}</h2>
            <p className="text-xs text-white/50">{video.source_site}</p>
          </div>
        </div>

        {/* Video Insight Button (Hidden/Placeholder per PRD) */}
        <button 
          id="btn_video_insight" 
          className={`px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-all shadow-lg ${video.insight_ready ? 'flex' : 'hidden'}`}
        >
          <i className="fas fa-sparkles"></i>
          Video Insight
        </button>
      </div>

      {/* Bottom Controls */}
      <div className={`absolute bottom-0 inset-x-0 p-6 pt-20 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-500 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
        {/* Progress Bar */}
        <div className="relative group/progress mb-4">
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="w-full h-1 bg-white/20 rounded-full cursor-pointer accent-blue-600 appearance-none group-hover/progress:h-2 transition-all"
          />
          <div className="absolute top-full mt-1 left-0 flex justify-between w-full text-[10px] text-white/40 font-mono">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        {/* Main Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button onClick={togglePlay} className="text-white hover:text-blue-400 text-2xl transition-colors w-8">
              <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
            </button>
            <div className="flex items-center gap-3">
              <i className="fas fa-volume-up text-white/60"></i>
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.1" 
                value={volume} 
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setVolume(v);
                  if (videoRef.current) videoRef.current.volume = v;
                }}
                className="w-20 h-1 bg-white/20 rounded-full accent-white appearance-none" 
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <select 
              value={playbackRate}
              onChange={(e) => {
                const r = parseFloat(e.target.value);
                setPlaybackRate(r);
                if (videoRef.current) videoRef.current.playbackRate = r;
              }}
              className="bg-transparent border-none text-white text-sm font-medium focus:outline-none cursor-pointer hover:text-blue-400 transition-colors"
            >
              <option value="0.5" className="bg-slate-900">0.5x</option>
              <option value="1" className="bg-slate-900">1.0x</option>
              <option value="1.25" className="bg-slate-900">1.25x</option>
              <option value="1.5" className="bg-slate-900">1.5x</option>
              <option value="2" className="bg-slate-900">2.0x</option>
            </select>
            <button className="text-white/70 hover:text-white transition-colors">
              <i className="fas fa-expand"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;
