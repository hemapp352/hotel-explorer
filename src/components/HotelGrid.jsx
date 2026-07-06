import React from 'react';
import HotelCard from './HotelCard.jsx';

function SkeletonGrid() {
  return (
    <div className="skeleton-grid" aria-hidden="true">
      {Array.from({ length: 6 }).map((_, i) => (
        <div className="skeleton-card" key={i} />
      ))}
    </div>
  );
}

export default function HotelGrid({ status, errorMessage, hotels, onOpenHotel, onRetry }) {
  if (status === 'loading' && hotels.length === 0) {
    return <SkeletonGrid />;
  }

  if (status === 'error') {
    return (
      <div className="state-block" role="alert">
        <h3>The search console lost connection</h3>
        <p>{errorMessage}</p>
        <button className="reset-btn" onClick={onRetry} type="button" style={{ marginTop: 12 }}>
          Try again
        </button>
      </div>
    );
  }

  if (status === 'success' && hotels.length === 0) {
    return (
      <div className="state-block">
        <h3>No stays match those filters</h3>
        <p>Try widening your price range or clearing a filter.</p>
      </div>
    );
  }

  return (
    <div className="hotel-grid">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} onOpen={onOpenHotel} />
      ))}
    </div>
  );
}
