import React from 'react';
import { Mood, Song } from '../../../types';
import { SongRowList } from './SongRowList';

interface MoodViewProps {
  activeMood: Mood | null;
  onMoodSelect: (mood: Mood) => void;
  songsList: Song[];
  likedSongIds: string[];
  onLikeToggle: (songId: string) => void;
  onArtistSelect: (artistName: string) => void;
}

const moods: { id: Mood; emoji: string; label: string; sublabel: string; gradient: string; glowColor: string }[] = [
  {
    id: 'sad',
    emoji: '😢',
    label: 'Sad',
    sublabel: 'Feel the emotion',
    gradient: 'linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)',
    glowColor: 'rgba(59, 130, 246, 0.35)',
  },
  {
    id: 'happy',
    emoji: '😊',
    label: 'Happy',
    sublabel: 'Boost your energy',
    gradient: 'linear-gradient(135deg, #3b2f0a 0%, #0f172a 100%)',
    glowColor: 'rgba(234, 179, 8, 0.35)',
  },
  {
    id: 'love',
    emoji: '❤️',
    label: 'Love',
    sublabel: 'Romantic vibes',
    gradient: 'linear-gradient(135deg, #4a1121 0%, #0f172a 100%)',
    glowColor: 'rgba(239, 68, 68, 0.35)',
  },
];

const moodMeta: Record<Mood, { title: string; description: string; accent: string; bg: string }> = {
  sad: {
    title: '😢 Sad Songs',
    description: 'Songs that speak to your heart when you\'re feeling low.',
    accent: '#3b82f6',
    bg: 'linear-gradient(135deg, rgba(30,58,95,0.5) 0%, transparent 60%)',
  },
  happy: {
    title: '😊 Happy Songs',
    description: 'Upbeat tracks to lift your spirits and get you moving!',
    accent: '#eab308',
    bg: 'linear-gradient(135deg, rgba(59,47,10,0.5) 0%, transparent 60%)',
  },
  love: {
    title: '❤️ Love Songs',
    description: 'Romantic Tamil melodies to set the perfect mood.',
    accent: '#ef4444',
    bg: 'linear-gradient(135deg, rgba(74,17,33,0.5) 0%, transparent 60%)',
  },
};

export const MoodView: React.FC<MoodViewProps> = ({
  activeMood,
  onMoodSelect,
  songsList,
  likedSongIds,
  onLikeToggle,
  onArtistSelect,
}) => {
  return (
    <section className="content-view" id="view-mood">
      {/* Header */}
      <div className="mood-header">
        <div className="mood-header-text">
          <span className="tag">MOOD SWINGS</span>
          <h1 className="font-xxl" style={{ marginTop: '10px' }}>How are you feeling?</h1>
          <p className="banner-description">Pick a mood and we'll set the perfect Tamil playlist for you.</p>
        </div>
      </div>

      {/* Mood Selector Cards */}
      <div className="mood-cards-row">
        {moods.map(mood => (
          <button
            key={mood.id}
            className={`mood-card ${activeMood === mood.id ? 'mood-card--active' : ''}`}
            style={{
              background: mood.gradient,
              '--mood-glow': mood.glowColor,
            } as React.CSSProperties}
            onClick={() => onMoodSelect(mood.id)}
            id={`mood-btn-${mood.id}`}
          >
            <span className="mood-card__emoji">{mood.emoji}</span>
            <span className="mood-card__label">{mood.label}</span>
            <span className="mood-card__sub">{mood.sublabel}</span>
            {activeMood === mood.id && (
              <span className="mood-card__active-badge">Selected</span>
            )}
          </button>
        ))}
      </div>

      {/* Song List */}
      {activeMood && (
        <div
          className="music-section mood-songs-section"
          style={{ background: moodMeta[activeMood].bg, borderRadius: '20px', padding: '24px' }}
        >
          <h2 className="section-title" style={{ color: moodMeta[activeMood].accent }}>
            {moodMeta[activeMood].title}
          </h2>
          <p className="section-description">{moodMeta[activeMood].description}</p>

          {songsList.length === 0 ? (
            <div className="empty-state">
              <span style={{ fontSize: '48px', marginBottom: '16px', display: 'block' }}>
                {moods.find(m => m.id === activeMood)?.emoji}
              </span>
              <h3>No songs found for this mood yet</h3>
              <p>We're adding more songs soon!</p>
            </div>
          ) : (
            <SongRowList
              songsList={songsList}
              likedSongIds={likedSongIds}
              onLikeToggle={onLikeToggle}
              onArtistSelect={onArtistSelect}
            />
          )}
        </div>
      )}

      {!activeMood && (
        <div className="mood-prompt">
          <span style={{ fontSize: '48px' }}>🎵</span>
          <p>Select a mood above to see your personalised playlist!</p>
        </div>
      )}
    </section>
  );
};
