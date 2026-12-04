import React from 'react';
import './FilterBar.css';

export default function FilterBar({ options, active, onChange }) {
  return (
    <div className="filter-bar" role="tablist" aria-label="Filter">
      {['All', ...options].map((o) => (
        <button
          key={o}
          type="button"
          role="tab"
          aria-selected={active === o}
          className={`filter-chip ${active === o ? 'active' : ''}`}
          onClick={() => onChange(o)}
        >
          {o}
        </button>
      ))}
    </div>
  );
}