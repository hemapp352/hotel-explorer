import React from 'react';
import { CITIES } from '../constants/cities';

export default function Header({ filters, setFilters, resetFilters, count, status }) {
  function handleCityClick(cityName) {
    setFilters({ location: filters.location === cityName ? '' : cityName });
  }

  return (
    <header className="app-header">
      <div className="container">
        <div className="brand-row">
          <div className="brand">
            <span className="brand-mark">Rove</span>
            <span className="brand-tagline">Hotel Search Console</span>
          </div>
          <div className="result-tally">
            {status === 'loading' ? (
              'Searching…'
            ) : (
              <>
                <strong>{count}</strong> {count === 1 ? 'stay' : 'stays'} found
              </>
            )}
          </div>
        </div>

        <div className="city-rail" role="tablist" aria-label="Filter by city">
          {CITIES.map((city) => (
            <button
              key={city.code}
              className="city-chip"
              role="tab"
              aria-pressed={filters.location === city.name}
              onClick={() => handleCityClick(city.name)}
            >
              <span className="code">{city.code}</span>
              {city.name}
            </button>
          ))}
        </div>

        <div className="search-console">
          <div className="field">
            <label htmlFor="search">Search</label>
            <input
              id="search"
              type="text"
              placeholder="Hotel name or city…"
              value={filters.search}
              onChange={(e) => setFilters({ search: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="minPrice">Min price (₹)</label>
            <input
              id="minPrice"
              type="number"
              min="0"
              placeholder="1000"
              value={filters.minPrice}
              onChange={(e) => setFilters({ minPrice: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="maxPrice">Max price (₹)</label>
            <input
              id="maxPrice"
              type="number"
              min="0"
              placeholder="10000"
              value={filters.maxPrice}
              onChange={(e) => setFilters({ maxPrice: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="minRating">Min rating</label>
            <select
              id="minRating"
              value={filters.minRating}
              onChange={(e) => setFilters({ minRating: e.target.value })}
            >
              <option value="">Any</option>
              <option value="3">3.0+</option>
              <option value="3.5">3.5+</option>
              <option value="4">4.0+</option>
              <option value="4.5">4.5+</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="sortBy">Sort by</label>
            <select
              id="sortBy"
              value={filters.sortBy}
              onChange={(e) => setFilters({ sortBy: e.target.value })}
            >
              <option value="-rating">Rating: high to low</option>
              <option value="rating">Rating: low to high</option>
              <option value="price">Price: low to high</option>
              <option value="-price">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          <button className="reset-btn" onClick={resetFilters} type="button">
            Clear filters
          </button>
        </div>
      </div>
    </header>
  );
}
