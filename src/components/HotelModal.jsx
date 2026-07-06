import React, { useEffect, useState } from 'react';

function formatPrice(price) {
  const num = Number(price);
  return `₹${num.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
}

export default function HotelModal({ hotel, onClose }) {
  const [activePhoto, setActivePhoto] = useState(hotel.thumbnail);

  useEffect(() => {
    setActivePhoto(hotel.thumbnail);
    function handleKey(e) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [hotel, onClose]);

  const photos = hotel.photos && hotel.photos.length > 0 ? hotel.photos : [hotel.thumbnail];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-panel"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <button className="modal-close" onClick={onClose} aria-label="Close hotel details" type="button">
          ✕
        </button>

        <img className="modal-hero" src={activePhoto} alt={hotel.name} />

        <div className="modal-photo-strip">
          {photos.map((photo, i) => (
            <img
              key={i}
              src={photo}
              alt={`${hotel.name} view ${i + 1}`}
              className={photo === activePhoto ? 'active' : ''}
              onClick={() => setActivePhoto(photo)}
            />
          ))}
        </div>

        <div className="modal-body">
          <span className="modal-eyebrow">{hotel.location}</span>
          <h2 className="modal-title" id="modal-title">{hotel.name}</h2>

          <div className="modal-meta-row">
            <span className="meta-pill">★ {Number(hotel.rating).toFixed(1)} rating</span>
            <span className="meta-pill">{formatPrice(hotel.price)} / night</span>
          </div>

          <p className="modal-desc">{hotel.description}</p>
        </div>
      </div>
    </div>
  );
}
