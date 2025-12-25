import React, { useState } from 'react';
import './HorizontalMenu.css';

function HorizontalMenu({ viewMode, onViewModeChange, onFilterChange, onSortChange, currentSort }) {
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    department: '',
    class: '',
    minAge: '',
    maxAge: '',
  });

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    const activeFilters = {};
    if (filters.department) activeFilters.department = filters.department;
    if (filters.class) activeFilters.class = filters.class;
    if (filters.minAge) activeFilters.minAge = parseInt(filters.minAge);
    if (filters.maxAge) activeFilters.maxAge = parseInt(filters.maxAge);
    onFilterChange(activeFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      department: '',
      class: '',
      minAge: '',
      maxAge: '',
    });
    onFilterChange({});
  };

  const handleSortFieldChange = (field) => {
    const newOrder = currentSort.field === field && currentSort.order === 'ASC' ? 'DESC' : 'ASC';
    onSortChange({ field, order: newOrder });
  };

  return (
    <div className="horizontal-menu">
      <div className="menu-top">
        <div className="view-toggle">
          <button
            className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => onViewModeChange('grid')}
            title="Grid View"
          >
            <span>⊞</span>
            <span>Grid</span>
          </button>
          <button
            className={`view-button ${viewMode === 'tile' ? 'active' : ''}`}
            onClick={() => onViewModeChange('tile')}
            title="Tile View"
          >
            <span>⊡</span>
            <span>Tile</span>
          </button>
        </div>

        <div className="menu-actions">
          <button
            className={`action-button ${showFilters ? 'active' : ''}`}
            onClick={() => setShowFilters(!showFilters)}
          >
            <span>🔍</span>
            <span>Filters</span>
          </button>

          <div className="sort-dropdown">
            <button className="action-button">
              <span>⇅</span>
              <span>Sort</span>
            </button>
            <div className="sort-menu">
              <button
                className={`sort-option ${currentSort.field === 'NAME' ? 'active' : ''}`}
                onClick={() => handleSortFieldChange('NAME')}
              >
                Name {currentSort.field === 'NAME' && (currentSort.order === 'ASC' ? '↑' : '↓')}
              </button>
              <button
                className={`sort-option ${currentSort.field === 'AGE' ? 'active' : ''}`}
                onClick={() => handleSortFieldChange('AGE')}
              >
                Age {currentSort.field === 'AGE' && (currentSort.order === 'ASC' ? '↑' : '↓')}
              </button>
              <button
                className={`sort-option ${currentSort.field === 'ATTENDANCE' ? 'active' : ''}`}
                onClick={() => handleSortFieldChange('ATTENDANCE')}
              >
                Attendance {currentSort.field === 'ATTENDANCE' && (currentSort.order === 'ASC' ? '↑' : '↓')}
              </button>
              <button
                className={`sort-option ${currentSort.field === 'CLASS' ? 'active' : ''}`}
                onClick={() => handleSortFieldChange('CLASS')}
              >
                Class {currentSort.field === 'CLASS' && (currentSort.order === 'ASC' ? '↑' : '↓')}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="menu-title-section">
        <h2 className="menu-title">Employee Directory</h2>
      </div>

      {showFilters && (
        <div className="filters-panel">
          <form onSubmit={handleFilterSubmit} className="filters-form">
            <div className="filter-group">
              <label>Department</label>
              <select
                value={filters.department}
                onChange={(e) => setFilters({ ...filters, department: e.target.value })}
              >
                <option value="">All Departments</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">HR</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Class</label>
              <select
                value={filters.class}
                onChange={(e) => setFilters({ ...filters, class: e.target.value })}
              >
                <option value="">All Classes</option>
                <option value="Engineering">Engineering</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">HR</option>
                <option value="Sales">Sales</option>
                <option value="Finance">Finance</option>
                <option value="Operations">Operations</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Min Age</label>
              <input
                type="number"
                value={filters.minAge}
                onChange={(e) => setFilters({ ...filters, minAge: e.target.value })}
                placeholder="Min"
                min="18"
                max="100"
              />
            </div>

            <div className="filter-group">
              <label>Max Age</label>
              <input
                type="number"
                value={filters.maxAge}
                onChange={(e) => setFilters({ ...filters, maxAge: e.target.value })}
                placeholder="Max"
                min="18"
                max="100"
              />
            </div>

            <div className="filter-actions">
              <button type="submit" className="apply-button">Apply Filters</button>
              <button type="button" onClick={handleClearFilters} className="clear-button">
                Clear
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default HorizontalMenu;

