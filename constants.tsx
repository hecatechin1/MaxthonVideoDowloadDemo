
import React from 'react';

export const SOURCE_ICONS: Record<string, React.ReactNode> = {
  YouTube: <i className="fab fa-youtube text-red-500"></i>,
  Bilibili: <i className="fas fa-tv text-blue-400"></i>,
  TikTok: <i className="fab fa-tiktok text-white"></i>,
  Vimeo: <i className="fab fa-vimeo text-blue-500"></i>,
  Local: <i className="fas fa-file-video text-gray-400"></i>,
};

export const MOCK_VIDEOS = [
  {
    video_id: 'v1',
    file_path: '/videos/sample1.mp4',
    source_site: 'YouTube' as const,
    source_url: 'https://youtube.com/watch?v=123',
    title: 'How to build a futuristic UI with Tailwind CSS',
    duration: 642,
    download_time: Date.now() - 3600000,
    thumbnail_path: 'https://picsum.photos/seed/vid1/640/360',
    last_played_pos: 45,
    play_count: 2,
    total_play_duration: 120,
    seek_count: 4,
    insight_ready: false,
  },
  {
    video_id: 'v2',
    file_path: '/videos/sample2.mp4',
    source_site: 'Bilibili' as const,
    source_url: 'https://bilibili.com/video/BV123',
    title: 'Maxthon Browser: Professional Download Manager Guide',
    duration: 1205,
    download_time: Date.now() - 86400000,
    thumbnail_path: 'https://picsum.photos/seed/vid2/640/360',
    last_played_pos: 0,
    play_count: 0,
    total_play_duration: 0,
    seek_count: 0,
    insight_ready: false,
  },
  {
    video_id: 'v3',
    file_path: '/videos/sample3.mp4',
    source_site: 'TikTok' as const,
    source_url: 'https://tiktok.com/@user/video/123',
    title: 'Amazing AI generated landscape animation',
    duration: 15,
    download_time: Date.now() - 172800000,
    thumbnail_path: 'https://picsum.photos/seed/vid3/640/360',
    last_played_pos: 10,
    play_count: 5,
    total_play_duration: 75,
    seek_count: 2,
    insight_ready: false,
  }
];
