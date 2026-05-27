import React from 'react';
import { Artist } from '../../../types';
import { ArtistCard } from './ArtistCard';

interface ArtistsGridProps {
  artistsList: Artist[];
  onArtistSelect: (artistName: string) => void;
}

export const ArtistsGrid: React.FC<ArtistsGridProps> = ({ 
  artistsList, 
  onArtistSelect 
}) => {
  return (
    <div className="artists-grid">
      {artistsList.map(artist => (
        <ArtistCard
          key={artist.name}
          artist={artist}
          onClick={() => onArtistSelect(artist.name)}
        />
      ))}
    </div>
  );
};
