import React, { useState } from 'react';
import { Song, RepeatState } from '../../../types';
import { usePlayer } from '../../../context/PlayerContext';

interface PlayerBarProps {
  likedSongIds: string[];
  onLikeToggle: (id: string) => void;
  onArtistSelect: (artistName: string) => void;
}

export const PlayerBar: React.FC<PlayerBarProps> = ({ 
  likedSongIds, 
  onLikeToggle,
  onArtistSelect
}) => {
  const {
    currentSong,
    isPlaying,
    progress,
    duration,
    volume,
    isMuted,
    isShuffle,
    repeatState,
    togglePlay,
    next,
    prev,
    seek,
    changeVolume,
    toggleMute,
    toggleShuffle,
    toggleRepeat
  } = usePlayer();

  const [tempProgress, setTempProgress] = useState<number | null>(null);

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === Infinity) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleLikeClick = () => {
    if (currentSong) {
      onLikeToggle(currentSong.id);
    }
  };

  const isLiked = currentSong ? likedSongIds.includes(currentSong.id) : false;

  // Timeline Progress Calculations
  const displayProgress = tempProgress !== null ? tempProgress : progress;
  const percent = duration > 0 ? (displayProgress / duration) * 100 : 0;

  const handleProgressInput = (e: React.FormEvent<HTMLInputElement>) => {
    const val = parseFloat((e.target as HTMLInputElement).value);
    setTempProgress(val);
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    seek(val);
    setTempProgress(null);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    changeVolume(val);
  };

  return (
    <footer className={`player-bar ${isPlaying ? 'playing' : ''}`}>
      {/* Left: Song Details */}
      <div className="player-track-info">
        <div className="track-artwork-container">
          <img 
            src={currentSong?.cover || ''} 
            alt={currentSong?.title || ''} 
            className={`track-artwork ${isPlaying ? 'rotating' : ''}`} 
            style={{ display: currentSong ? 'block' : 'none' }}
          />
          {currentSong && (
            <div className="visualizer-overlay">
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </div>
          )}
        </div>
        <div className="track-details">
          <h4 className="track-title">{currentSong?.title || 'Not Playing'}</h4>
          <span className="track-artist">
            {currentSong ? (
              <>
                {currentSong.movie} •{' '}
                {currentSong.artist.map((name, idx) => (
                  <React.Fragment key={name}>
                    <span 
                      className="artist-link"
                      onClick={() => onArtistSelect(name)}
                    >
                      {name}
                    </span>
                    {idx < currentSong.artist.length - 1 && ', '}
                  </React.Fragment>
                ))}
              </>
            ) : (
              'Select a song'
            )}
          </span>
        </div>
        {currentSong && (
          <button 
            className={`btn-like-player ${isLiked ? 'liked' : ''}`} 
            onClick={handleLikeClick}
            aria-label="Like song"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
            </svg>
          </button>
        )}
      </div>

      {/* Center: Controls & Slider */}
      <div className="player-controls">
        <div className="control-buttons">
          <button 
            id="ctrl-shuffle"
            className={`btn-control ${isShuffle ? 'active' : ''}`} 
            onClick={toggleShuffle} 
            title="Shuffle"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 18h4.5a3 3 0 0 0 2.5-1.5L14 10.5a3 3 0 0 1 2.5-1.5H21"></path>
              <path d="m18 6 3 3-3 3"></path>
              <path d="M3 6h4.5a3 3 0 0 1 2.5 1.5L14 13.5a3 3 0 0 0 2.5 1.5H21"></path>
              <path d="m18 15 3 3-3 3"></path>
            </svg>
          </button>
          
          <button 
            id="ctrl-prev"
            className="btn-control" 
            onClick={prev} 
            title="Previous"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <polygon points="19 20 9 12 19 4 19 20"></polygon>
              <line x1="5" y1="4" x2="5" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></line>
            </svg>
          </button>
          
          <button 
            id="ctrl-play-pause"
            className="btn-control btn-play-pause" 
            onClick={togglePlay} 
            title={isPlaying ? "Pause" : "Play"}
          >
            {!isPlaying ? (
              <svg id="play-icon" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6 3 20 12 6 21 6 3"></polygon>
              </svg>
            ) : (
              <svg id="pause-icon" viewBox="0 0 24 24" fill="currentColor">
                <rect x="14" y="4" width="4" height="16" rx="1"></rect>
                <rect x="6" y="4" width="4" height="16" rx="1"></rect>
              </svg>
            )}
          </button>
          
          <button 
            id="ctrl-next"
            className="btn-control" 
            onClick={next} 
            title="Next"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5 4 15 12 5 20 5 4"></polygon>
              <line x1="19" y1="4" x2="19" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></line>
            </svg>
          </button>
          
          <button 
            id="ctrl-repeat"
            className={`btn-control ${repeatState !== 'off' ? 'active' : ''}`} 
            onClick={toggleRepeat} 
            title="Repeat"
            style={{ color: repeatState === 'track' ? 'var(--accent-cyan)' : undefined }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m17 2 4 4-4 4"></path>
              <path d="M3 11v-1a4 4 0 0 1 4-4h14"></path>
              <path d="m7 22-4-4 4-4"></path>
              <path d="M21 13v1a4 4 0 0 1-4 4H3"></path>
            </svg>
          </button>
        </div>

        {/* Playback Timeline slider */}
        <div className="progress-container">
          <span className="time-stamp" id="time-current">{formatTime(displayProgress)}</span>
          <div className="timeline-wrapper">
            <input 
              type="range" 
              id="progress-bar" 
              className="progress-bar" 
              min="0" 
              max={duration || 100} 
              value={displayProgress} 
              step="0.1"
              onInput={handleProgressInput}
              onChange={handleProgressChange}
              disabled={!currentSong}
            />
            <div className="progress-fill" style={{ width: `${percent}%` }}></div>
          </div>
          <span className="time-stamp" id="time-duration">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Volume controls right side */}
      <div className="player-volume-controls">
        <button className="btn-control" onClick={toggleMute} title={isMuted ? "Unmute" : "Mute"}>
          {isMuted || volume === 0 ? (
            <svg id="volume-muted-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <line x1="22" y1="9" x2="16" y2="15"></line>
              <line x1="16" y1="9" x2="22" y2="15"></line>
            </svg>
          ) : (
            <svg id="volume-high-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
          )}
        </button>
        <div className="volume-slider-wrapper">
          <input 
            type="range" 
            id="volume-bar" 
            className="volume-bar" 
            min="0" 
            max="1" 
            value={isMuted ? 0 : volume} 
            step="0.05"
            onChange={handleVolumeChange}
          />
          <div className="volume-fill" style={{ width: `${isMuted ? 0 : volume * 100}%` }}></div>
        </div>
      </div>
    </footer>
  );
};
