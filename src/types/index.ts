export interface Song {
  id: string;
  title: string;
  movie: string;
  artist: string[];
  url: string;
  cover: string;
  duration: string;
}

export interface Artist {
  name: string;
  avatar: string;
  songCount: number;
}

export type View = 'home' | 'artists' | 'liked' | 'mood';
export type Mood = 'sad' | 'happy' | 'love';

export type RepeatState = 'off' | 'list' | 'track';

export interface PlayerContextProps {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  repeatState: RepeatState;
  currentQueue: Song[];
  currentIndex: number;
  playSong: (songsList: Song[], startIndex: number) => void;
  togglePlay: () => void;
  next: () => void;
  prev: () => void;
  seek: (seconds: number) => void;
  changeVolume: (value: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
}
