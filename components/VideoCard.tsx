
import React from 'react';
import { VideoAsset } from '../types';
import { SOURCE_ICONS } from '../constants';

interface VideoCardProps {
  video: VideoAsset;
  onPlay: (video: VideoAsset) => void;
  onOpenSource: (url: string) => void;
  onDelete: (id: string) => void;
}

const formatDuration = (seconds: number) => {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
};

const VideoCard: React.FC<VideoCardProps> = ({ video, onPlay, onOpenSource, onDelete }) => {
  return (
    <div className="group relative bg-slate-800/40 rounded-xl overflow-hidden border border-slate-700/50 transition-all hover:border-blue-500/50 hover:shadow-2xl hover:shadow-blue-900/20">
      {/* Thumbnail Container */}
      <div className="relative aspect-video overflow-hidden bg-slate-900">
        <img
          src={video.thumbnail_path}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button
            onClick={() => onPlay(video)}
            className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl hover:bg-blue-500 transition-transform hover:scale-110 active:scale-95 shadow-xl"
          >
            <i className="fas fa-play ml-1"></i>
          </button>
        </div>

        {/* Labels */}
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/80 rounded text-[11px] font-bold text-white tracking-wide">
          {formatDuration(video.duration)}
        </div>
        
        {video.last_played_pos > 0 && (
          <div className="absolute bottom-0 left-0 h-1 bg-blue-600" style={{ width: `${(video.last_played_pos / video.duration) * 100}%` }}></div>
        )}
      </div>

      {/* Info Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-sm font-semibold text-slate-100 line-clamp-2 leading-snug h-10 group-hover:text-blue-400 transition-colors">
            {video.title}
          </h3>
          <div className="flex items-center gap-1.5 relative shrink-0">
             <button className="text-slate-500 hover:text-slate-300 p-1 rounded-full hover:bg-slate-700/50">
                <i className="fas fa-ellipsis-v"></i>
             </button>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto pt-2 border-t border-slate-700/50">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            {SOURCE_ICONS[video.source_site]}
            <span className="truncate max-w-[80px]">{video.source_site}</span>
          </div>
          <span className="text-[11px] text-slate-500">
            {new Date(video.download_time).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Insight Ready Badge (Optional hidden feature) */}
      {video.insight_ready && (
        <div className="absolute top-2 left-2 px-2 py-0.5 bg-purple-600/90 rounded-full text-[10px] font-bold text-white flex items-center gap-1 shadow-lg backdrop-blur-sm">
          <i className="fas fa-sparkles text-[8px]"></i>
          INSIGHT READY
        </div>
      )}
    </div>
  );
};

export default VideoCard;
