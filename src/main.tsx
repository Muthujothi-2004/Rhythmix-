import React from 'react';
import ReactDOM from 'react-dom/client';
import { PlayerProvider } from './context/PlayerContext';
import { App } from './App';
import './styles/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PlayerProvider>
      <App />
    </PlayerProvider>
  </React.StrictMode>
);
