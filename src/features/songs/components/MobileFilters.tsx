import React from 'react';

interface MobileFiltersProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

export const MobileFilters: React.FC<MobileFiltersProps> = ({ 
  activeFilter, 
  onFilterChange 
}) => {
  const filters = [
    { id: 'all', label: 'All Tracks' },
    { id: 'rahman', label: 'Rahman' },
    { id: 'anirudh', label: 'Anirudh' },
    { id: 'yuvan', label: 'Yuvan' }
  ];

  return (
    <div className="mobile-filters-container">
      {filters.map(item => (
        <button
          key={item.id}
          className={`filter-chip ${activeFilter === item.id ? 'active' : ''}`}
          onClick={() => onFilterChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
};
