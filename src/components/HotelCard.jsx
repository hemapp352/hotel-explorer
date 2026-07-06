import React from 'react';

function ratingClass(rating) {
  if (rating >= 4) return '';
  if (rating >= 3) return 'mid';
  return 'low';
}

function formatPrice(price) {
  const num = Number(price);
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

export default function HotelCard({ hotel, onOpen }) {
  return (
    <button className="boarding-card" onClick={() => onOpen(hotel)} type="button">
      <div className="card-photo">
        <img src={hotel.thumbnail} alt={hotel.name} loading="lazy" />
      </div>

      <div className="card-body">
        <span className="card-location">{hotel.location}</span>
        <h3 className="card-name">{hotel.name}</h3>
        <p className="card-desc">{hotel.description}</p>
      </div>

      <div className="card-stub">
        <span className={`stub-rating ${ratingClass(hotel.rating)}`}>
          ★ {Number(hotel.rating).toFixed(1)}
        </span>
        <span className="stub-price">
          {formatPrice(hotel.price)}
          <small>per night</small>
        </span>
      </div>
    </button>
  );
}
