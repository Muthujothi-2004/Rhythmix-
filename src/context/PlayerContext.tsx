import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Song, RepeatState, PlayerContextProps } from '../types';

const PlayerContext = createContext<PlayerContextProps | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const audioRef = useRef<HTMLAudioElement>(new Audio());
  
  const [currentQueue, setCurrentQueue] = useState<Song[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(-1);
  const [currentSong, setCurrentSong] = useState<Song | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isShuffle, setIsShuffle] = useState<boolean>(false);
  const [repeatState, setRepeatState] = useState<RepeatState>('list'); // 'off' | 'list' | 'track'
  
  const prevVolumeRef = useRef<number>(0.8);

  // Sync volume with audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  // Sync event listeners for audio element
  useEffect(() => {
    const audio = audioRef.current;
    
    const onTimeUpdate = () => {
      setProgress(audio.currentTime);
    };
    
    const onLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };
    
    const onEnded = () => {
      handleTrackEnded();
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, [currentIndex, currentQueue, isShuffle, repeatState]); // Reload listeners with latest state dependencies

  // Load and play track when queue/index updates
  useEffect(() => {
    const targetSong = currentQueue[currentIndex] || null;
    
    if (targetSong) {
      // CRITICAL PREVENT RESET BUG: Only load if it's actually a different song
      if (currentSong?.id !== targetSong.id) {
        audioRef.current.src = targetSong.url;
        audioRef.current.load();
        setCurrentSong(targetSong);
        setProgress(0);
        
        if (isPlaying) {
          audioRef.current.play().catch(err => {
            console.warn("Audio play interrupted: ", err);
            setIsPlaying(false);
          });
        }
      }
    } else {
      setCurrentSong(null);
      setIsPlaying(false);
      setProgress(0);
      setDuration(0);
      audioRef.current.src = '';
    }
  }, [currentIndex, currentQueue]);

  // Handle Playback Ending
  const handleTrackEnded = () => {
    if (repeatState === 'track') {
      // Loop current track
      audioRef.current.currentTime = 0;
      setProgress(0);
      audioRef.current.play().catch(err => console.warn(err));
    } else {
      next();
    }
  };

  // --- Actions ---

  const playSong = (songsList: Song[], startIndex: number) => {
    setCurrentQueue([...songsList]);
    setCurrentIndex(startIndex);
    setIsPlaying(true);
    
    // Force direct load & play immediately
    const song = songsList[startIndex];
    if (song) {
      audioRef.current.src = song.url;
      audioRef.current.load();
      setCurrentSong(song);
      setProgress(0);
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.warn("Play failed: ", err);
          setIsPlaying(false);
        });
    }
  };

  const togglePlay = () => {
    if (!currentSong) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.warn("Play failed: ", err);
          setIsPlaying(false);
        });
    }
  };

  const next = () => {
    if (currentQueue.length === 0) return;

    let nextIndex = currentIndex;
    if (isShuffle && currentQueue.length > 1) {
      while (nextIndex === currentIndex) {
        nextIndex = Math.floor(Math.random() * currentQueue.length);
      }
      setCurrentIndex(nextIndex);
    } else {
      nextIndex = currentIndex + 1;
      if (nextIndex >= currentQueue.length) {
        if (repeatState === 'list') {
          setCurrentIndex(0);
        } else {
          setIsPlaying(false);
          audioRef.current.pause();
        }
      } else {
        setCurrentIndex(nextIndex);
      }
    }
  };

  const prev = () => {
    if (currentQueue.length === 0) return;

    if (audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      setProgress(0);
      return;
    }

    let prevIndex = currentIndex;
    if (isShuffle && currentQueue.length > 1) {
      while (prevIndex === currentIndex) {
        prevIndex = Math.floor(Math.random() * currentQueue.length);
      }
      setCurrentIndex(prevIndex);
    } else {
      prevIndex = currentIndex - 1;
      if (prevIndex < 0) {
        if (repeatState === 'list') {
          setCurrentIndex(currentQueue.length - 1);
        } else {
          setCurrentIndex(0);
        }
      } else {
        setCurrentIndex(prevIndex);
      }
    }
  };

  const seek = (seconds: number) => {
    if (!currentSong) return;
    audioRef.current.currentTime = seconds;
    setProgress(seconds);
  };

  const changeVolume = (value: number) => {
    const vol = Math.max(0, Math.min(1, value));
    setVolume(vol);
    if (vol > 0) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
    } else {
      prevVolumeRef.current = volume;
      setIsMuted(true);
    }
  };

  const toggleShuffle = () => {
    setIsShuffle(prev => !prev);
  };

  const toggleRepeat = () => {
    setRepeatState(prev => {
      if (prev === 'list') return 'track';
      if (prev === 'track') return 'off';
      return 'list';
    });
  };

  return (
    <PlayerContext.Provider value={{
      currentSong,
      isPlaying,
      progress,
      duration,
      volume,
      isMuted,
      isShuffle,
      repeatState,
      currentQueue,
      currentIndex,
      playSong,
      togglePlay,
      next,
      prev,
      seek,
      changeVolume,
      toggleMute,
      toggleShuffle,
      toggleRepeat
    }}>
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
};
