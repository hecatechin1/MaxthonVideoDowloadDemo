
export type SourceSite = 'YouTube' | 'Bilibili' | 'TikTok' | 'Vimeo' | 'Local';

export interface VideoAsset {
  video_id: string;
  file_path: string;
  source_site: SourceSite;
  source_url: string;
  title: string;
  duration: number; // in seconds
  download_time: number; // timestamp
  thumbnail_path: string;
  last_played_pos: number; // in seconds
  play_count: number;
  total_play_duration: number; // cumulative in seconds
  seek_count: number;
  insight_ready: boolean;
}

export type ViewType = 'recent' | 'all' | 'youtube' | 'bilibili' | 'tiktok';

export interface TrackingEvent {
  eventName: string;
  timestamp: number;
  data: any;
}
