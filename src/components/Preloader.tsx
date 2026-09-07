import React, { useEffect, useState } from 'react';

export const Preloader: React.FC = () => {
  const [fade, setFade] = useState(false);
  const [mounted, setMounted] = useState(true);

  useEffect(() => { 
    // Start fading out after 1800ms
    const fadeTimer = setTimeout(() => {
      setFade(true);
    }, 1800);

    // Unmount completely after fade transition finishes (600ms transition)
    const unmountTimer = setTimeout(() => {
      setMounted(false);
    }, 2400);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(unmountTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div className={`preloader-overlay ${fade ? 'fade-out' : ''}`}>
      <div className="preloader-content">
        <div className="preloader-logo-wrapper">
          <div className="preloader-logo-glow"></div>
          <div className="preloader-equalizer">
            <span className="preloader-bar"></span>
            <span className="preloader-bar"></span>
            <span className="preloader-bar"></span>
            <span className="preloader-bar"></span>
            <span className="preloader-bar"></span>
          </div>
        </div>
        <h1 className="preloader-title">Rythmix</h1>
        <p className="preloader-subtitle">Tuning Spatial Audio...</p>
      </div>
    </div>
  );
};
