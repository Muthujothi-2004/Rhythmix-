import React from 'react';

interface LayoutProps {
  sidebar: React.ReactNode;
  topBar: React.ReactNode;
  mobileNavBar: React.ReactNode;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ 
  sidebar, 
  topBar, 
  mobileNavBar, 
  children 
}) => {
  return (
    <div className="app-container">
      {sidebar}
      <main className="main-content">
        {topBar}
        <div className="scroll-panel" id="scroll-panel">
          {children}
        </div>
      </main>
      {mobileNavBar}
    </div>
  );
};
