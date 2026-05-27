import React from 'react';
import { Song } from '../../../types';
import { SongCard } from './SongCard';

interface SongsGridProps {
  songsList: Song[];
  likedSongIds: string[];
  onLikeToggle: (id: string) => void;
}

export const SongsGrid: React.FC<SongsGridProps> = ({ 
  songsList, 
  likedSongIds, 
  onLikeToggle 
}) => {
  return (
    <div className="songs-grid">
      {songsList.map((song, idx) => (
        <SongCard
          key={song.id}
          song={song}
          isLiked={likedSongIds.includes(song.id)}
          onLikeToggle={onLikeToggle}
          songsQueue={songsList}
          songIndex={idx}
        />
      ))}
    </div>
  );
};
