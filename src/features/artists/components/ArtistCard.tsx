import React from 'react';
import { Artist } from '../../../types';

interface ArtistCardProps {
  artist: Artist;
  onClick: () => void;
}

export const ArtistCard: React.FC<ArtistCardProps> = ({ artist, onClick }) => {
  return (
    <div className="artist-card" onClick={onClick}>
      <div className="artist-avatar-wrapper">
        <img src={artist.avatar} alt={artist.name} className="artist-avatar" loading="lazy" />
      </div>
      <div className="artist-name">{artist.name}</div>
      <div className="artist-song-count">
        {artist.songCount} {artist.songCount === 1 ? 'Track' : 'Tracks'}
      </div>
    </div>
  );
};
