import React from 'react';
import { Song } from '../../../types';
import { SongRow } from './SongRow';

interface SongRowListProps {
  songsList: Song[];
  likedSongIds: string[];
  onLikeToggle: (id: string) => void;
  onArtistSelect: (artistName: string) => void;
}

export const SongRowList: React.FC<SongRowListProps> = ({ 
  songsList, 
  likedSongIds, 
  onLikeToggle,
  onArtistSelect
}) => {
  if (songsList.length === 0) {
    return (
      <div className="empty-state">
        <h3>No songs found</h3>
      </div>
    );
  }

  return (
    <div className="songs-list-row">
      {songsList.map((song, idx) => (
        <SongRow
          key={song.id}
          song={song}
          index={idx + 1}
          isLiked={likedSongIds.includes(song.id)}
          onLikeToggle={onLikeToggle}
          songsQueue={songsList}
          songIndex={idx}
          onArtistSelect={onArtistSelect}
        />
      ))}
    </div>
  );
};
