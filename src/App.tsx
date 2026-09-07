import React, { useState, useEffect } from 'react';
import { View, Song, Artist, Mood } from './types';
import { usePlayer } from './context/PlayerContext';
import { Preloader } from './components/Preloader';
import { 
  songs, 
  getLikedSongIds, 
  getLikesKey,
  getArtistsList, 
  getSongsByArtist, 
  getSongsByMood
} from './features/songs/songsData';
import { Layout } from './components/Layout';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { MobileNavBar } from './components/MobileNavBar';
import { FeaturedBanner } from './features/songs/components/FeaturedBanner';
import { MobileFilters } from './features/songs/components/MobileFilters';
import { SongsGrid } from './features/songs/components/SongsGrid';
import { ArtistsGrid } from './features/artists/components/ArtistsGrid';
import { ArtistSongsView } from './features/artists/components/ArtistSongsView';
import { SongRowList } from './features/songs/components/SongRowList';
import { PlayerBar } from './features/player/components/PlayerBar';
import { MoodView } from './features/songs/components/MoodView';
import { LoginPage } from './components/LoginPage';

const AUTH_KEY = 'rythmix_username';

export const App: React.FC = () => {
  const { playSong } = usePlayer();

  // Auth State
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(AUTH_KEY);
    setLoggedInUser(stored || null);
    setAuthChecked(true);
  }, []);

  const handleLoginSuccess = (username: string) => {
    setLoggedInUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem('rythmix_password');
    setLoggedInUser(null);
  };

  // Navigation and Filter States
  const [currentView, setCurrentView] = useState<View>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  const [activeMood, setActiveMood] = useState<Mood | null>(null);

  // Persistent Likes State
  const [likedSongIds, setLikedSongIds] = useState<string[]>([]);

  // Load liked song IDs whenever the logged-in user changes (per-user likes)
  useEffect(() => {
    if (loggedInUser) {
      setLikedSongIds(getLikedSongIds(loggedInUser));
    } else {
      setLikedSongIds([]);
    }
  }, [loggedInUser]);

  // Sync likes with localStorage on change (per-user key)
  const handleLikeToggle = (songId: string) => {
    if (!loggedInUser) return;
    setLikedSongIds(prev => {
      let updated;
      if (prev.includes(songId)) {
        updated = prev.filter(id => id !== songId);
      } else {
        updated = [...prev, songId];
      }
      localStorage.setItem(getLikesKey(loggedInUser), JSON.stringify(updated));
      return updated;
    });
  };

  // --- Search & Filter Logic ---

  // When search changes, redirect to Home and clear active composer filters
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query.trim() !== '') {
      setCurrentView('home');
      setActiveFilter('all');
      setSelectedArtist(null);
    }
  };

  // When composer filter changes, clear search query and redirect to Home
  const handleFilterChange = (filterId: string) => {
    setActiveFilter(filterId);
    setSearchQuery('');
    setSelectedArtist(null);
    setCurrentView('home');
  };

  const handleArtistSelect = (artistName: string) => {
    setSelectedArtist(artistName);
    setCurrentView('artists');
  };

  // Play featured track
  const handlePlayFeatured = () => {
    let featuredIndex = songs.findIndex(s => s.id === 'song-1');
    if (featuredIndex === -1 && songs.length > 0) {
      featuredIndex = 0; // Fallback to play the first song if song-1 is not found
    }
    if (featuredIndex !== -1) {
      playSong(songs, featuredIndex);
    }
  };

  // Filter songs list based on active states
  const getFilteredSongs = (): Song[] => {
    // 1. If search query is active
    if (searchQuery.trim() !== '') {
      const clean = searchQuery.toLowerCase().trim();
      return songs.filter(song => 
        song.title.toLowerCase().includes(clean) || 
        song.movie.toLowerCase().includes(clean) || 
        song.artist.some(artist => artist.toLowerCase().includes(clean))
      );
    }

    // 2. Else if composer quick filter is active
    if (activeFilter === 'rahman') {
      return getSongsByArtist('A.R. Rahman');
    }
    if (activeFilter === 'anirudh') {
      return getSongsByArtist('Anirudh');
    }
    if (activeFilter === 'yuvan') {
      return getSongsByArtist('Yuvan');
    }

    return songs;
  };

  // Get liked song objects
  const getLikedSongObjects = (): Song[] => {
    return songs.filter(song => likedSongIds.includes(song.id));
  };

  // Render view panels
  const renderContent = () => {
    if (currentView === 'home') {
      return (
        <section className="content-view" id="view-home">
          <FeaturedBanner onPlayFeatured={handlePlayFeatured} />
          
          <MobileFilters 
            activeFilter={activeFilter} 
            onFilterChange={handleFilterChange} 
          />
          
          <div className="music-section">
            <h2 className="section-title">
              {searchQuery.trim() !== '' ? 'Search Results' : 'All Tamil Songs'}
            </h2>
            <SongsGrid
              songsList={getFilteredSongs()}
              likedSongIds={likedSongIds}
              onLikeToggle={handleLikeToggle}
              onArtistSelect={handleArtistSelect}
            />
          </div>
        </section>
      );
    }

    if (currentView === 'artists') {
      return (
        <section className="content-view" id="view-artists">
          <div className="music-section">
            <h2 className="section-title font-xxl">Composers & Artists</h2>
            <p className="section-description">Filter music by your favorite Tamil music directors.</p>
            
            {selectedArtist === null ? (
              <ArtistsGrid
                artistsList={getArtistsList()}
                onArtistSelect={(name) => setSelectedArtist(name)}
              />
            ) : (
              <ArtistSongsView
                artistName={selectedArtist}
                onBack={() => setSelectedArtist(null)}
                songsList={getSongsByArtist(selectedArtist)}
                likedSongIds={likedSongIds}
                onLikeToggle={handleLikeToggle}
                onArtistSelect={handleArtistSelect}
              />
            )}
          </div>
        </section>
      );
    }

    if (currentView === 'liked') {
      const likedSongs = getLikedSongObjects();
      return (
        <section className="content-view" id="view-liked">
          <div className="liked-banner">
            <div className="liked-banner-icon">
              <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: '36px', height: '36px', color: 'white' }}>
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
              </svg>
            </div>
            <div className="liked-banner-text">
              <span className="tag">PLAYLIST</span>
              <h1 className="font-xxl">Your Liked Songs</h1>
              <p className="banner-description">
                {likedSongs.length} {likedSongs.length === 1 ? 'song' : 'songs'} saved in your library
              </p>
            </div>
          </div>

          <div className="music-section">
            {likedSongs.length === 0 ? (
              <div className="empty-state">
                <svg 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  style={{ width: '64px', height: '64px', color: 'var(--text-muted)', marginBottom: '20px' }}
                >
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                </svg>
                <h3>No liked songs yet</h3>
                <p>Click the heart icon on any Tamil song to save it here.</p>
                <button className="btn btn-outline" onClick={() => setCurrentView('home')}>
                  Discover Songs
                </button>
              </div>
            ) : (
              <SongRowList
                songsList={likedSongs}
                likedSongIds={likedSongIds}
                onLikeToggle={handleLikeToggle}
                onArtistSelect={handleArtistSelect}
              />
            )}
          </div>
        </section>
      );
    }

    if (currentView === 'mood') {
      return (
        <MoodView
          activeMood={activeMood}
          onMoodSelect={setActiveMood}
          songsList={activeMood ? getSongsByMood(activeMood) : []}
          likedSongIds={likedSongIds}
          onLikeToggle={handleLikeToggle}
          onArtistSelect={handleArtistSelect}
        />
      );
    }

    return null;
  };

  // Show nothing until auth check completes
  if (!authChecked) return null;

  // Show login page if not logged in
  if (!loggedInUser) {
    return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <>
      <Preloader />
      <Layout
        sidebar={
          <Sidebar
            currentView={currentView}
            onViewChange={(view) => {
              setCurrentView(view);
              setSelectedArtist(null);
            }}
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
          />
        }
        topBar={
          <TopBar
            searchQuery={searchQuery}
            onSearchChange={handleSearchChange}
            username={loggedInUser}
            onLogout={handleLogout}
          />
        }
        mobileNavBar={
          <MobileNavBar
            currentView={currentView}
            onViewChange={(view) => {
              setCurrentView(view);
              setSelectedArtist(null);
            }}
          />
        }
      >
        {renderContent()}
        <PlayerBar
          likedSongIds={likedSongIds}
          onLikeToggle={handleLikeToggle}
          onArtistSelect={handleArtistSelect}
        />
      </Layout>
    </>
  );
};
