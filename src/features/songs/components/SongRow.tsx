import React from 'react';
import { Song } from '../../../types';
import { usePlayer } from '../../../context/PlayerContext';

interface SongRowProps {
  song: Song;
  index: number;
  isLiked: boolean;
  onLikeToggle: (id: string) => void;
  songsQueue: Song[];
  songIndex: number;
  onArtistSelect: (artistName: string) => void;
}

export const SongRow: React.FC<SongRowProps> = ({
  song,
  index,
  isLiked,
  onLikeToggle,
  songsQueue,
  songIndex,
  onArtistSelect
}) => {
  const { currentSong, playSong } = usePlayer();

  const isCurrent = currentSong?.id === song.id;

  const handleRowClick = () => {
    playSong(songsQueue, songIndex);
  };

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onLikeToggle(song.id);
  };

  return (
    <div
      className={`song-row-item ${isLiked ? 'liked' : ''} ${
        isCurrent ? 'active-playing' : ''
      }`}
      onClick={handleRowClick}
    >
      <div className="song-row-index">{index}</div>

      <img
        src={song.cover}
        alt={song.title}
        className="song-row-artwork"
        loading="lazy"
      />

      <div className="song-row-details">
        <div>
          <div className="row-track-name">{song.title}</div>

          <div className="row-track-movie">{song.movie}</div>
        </div>

        <div className="row-track-artist">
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
        </div>
      </div>

      <div className="song-row-controls">
        <button
          className="btn-row-like"
          aria-label="Like song"
          onClick={handleLikeClick}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </svg>
        </button>

        <div className="song-row-duration">
          {song.duration}
        </div>
      </div>
    </div>
  );
};