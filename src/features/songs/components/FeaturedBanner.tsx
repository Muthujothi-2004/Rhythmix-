import React from 'react';

interface FeaturedBannerProps {
  onPlayFeatured: () => void;
}

export const FeaturedBanner: React.FC<FeaturedBannerProps> = ({ onPlayFeatured }) => {
  return (
    <div className="featured-banner">
      <div className="banner-overlay"></div>
      <div className="banner-content">
        <span className="tag">FEATURED MIX</span>
        <h1 className="banner-title">Modern Tamil Hits</h1>
        <p className="banner-description">
          Experience the best of Tamil cinema music with custom spatial audio rendering. Selected tracks from top composers.
        </p>
        <button className="btn btn-primary" id="btn-play-featured" onClick={onPlayFeatured}>
          <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '16px', height: '16px' }}>
            <polygon points="6 3 20 12 6 21 6 3"></polygon>
          </svg>
          Play Now
        </button>
      </div>
    </div>
  );
};
