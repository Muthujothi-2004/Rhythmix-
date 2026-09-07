import React from 'react';
import { Song } from '../../../types';
import { SongRowList } from '../../songs/components/SongRowList';

interface ArtistSongsViewProps {
  artistName: string;
  onBack: () => void;
  songsList: Song[];
  likedSongIds: string[];
  onLikeToggle: (id: string) => void;
  onArtistSelect: (artistName: string) => void;
}

export const ArtistSongsView: React.FC<ArtistSongsViewProps> = ({ 
  artistName, 
  onBack, 
  songsList, 
  likedSongIds, 
  onLikeToggle,
  onArtistSelect
}) => {
  return (
    <div className="artist-songs-section">
      <div className="artist-songs-header">
        <button className="btn-back" onClick={onBack}>
          <svg 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            style={{ width: '16px', height: '16px' }}
          >
            <path d="m15 18-6-6 6-6"></path>
          </svg>
          Back to Artists
        </button>
        <h3 className="artist-songs-title">{artistName} Collection</h3>
      </div>
      <SongRowList
        songsList={songsList}
        likedSongIds={likedSongIds}
        onLikeToggle={onLikeToggle}
        onArtistSelect={onArtistSelect}
      />
    </div>
  );
};
