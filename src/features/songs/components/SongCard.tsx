import React from 'react';
import { Song } from '../../../types';
import { usePlayer } from '../../../context/PlayerContext';

interface SongCardProps {
  song: Song;
  isLiked: boolean;
  onLikeToggle: (id: string) => void;
  songsQueue: Song[];
  songIndex: number;
  onArtistSelect: (artistName: string) => void;
}

export const SongCard: React.FC<SongCardProps> = ({ 
  song, 
  isLiked, 
  onLikeToggle, 
  songsQueue, 
  songIndex,
  onArtistSelect
}) => {
  const { currentSong, isPlaying, playSong, togglePlay } = usePlayer();
  const isCurrent = currentSong?.id === song.id;

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCurrent) {
      togglePlay();
    } else {
      playSong(songsQueue, songIndex);
    }
  };

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLikeToggle(song.id);
  };

  return (
    <div 
      className={`song-card ${isLiked ? 'liked' : ''} ${isCurrent ? 'active-playing' : ''}`}
      onClick={handlePlayClick}
    >
      <div className="card-artwork-wrapper">
        <img src={song.cover} alt={song.title} className="card-artwork" loading="lazy" />
        <div className="card-hover-overlay">
          <button 
            className="btn-card-play" 
            aria-label={isCurrent && isPlaying ? "Pause song" : "Play song"} 
            onClick={handlePlayClick}
          >
            {isCurrent && isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <rect x="14" y="4" width="4" height="16" rx="1"></rect>
                <rect x="6" y="4" width="4" height="16" rx="1"></rect>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 3 20 12 6 21 6 3"></polygon>
              </svg>
            )}
          </button>
        </div>
        <button 
          className="card-like-badge" 
          aria-label="Like song" 
          onClick={handleLikeClick}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
          </svg>
        </button>
      </div>
      <div className="card-info">
        <h3 className="card-title">{song.title}</h3>
        <span className="card-metadata">
          {song.movie} •{' '}
          {song.artist.map((name, idx) => (
            <React.Fragment key={name}>
              <span 
                className="artist-link"
                onClick={(e) => {
                  e.stopPropagation();
                  onArtistSelect(name);
                }}
              >
                {name}
              </span>
              {idx < song.artist.length - 1 && ', '}
            </React.Fragment>
          ))}
        </span>
      </div>
    </div>
  );
};
