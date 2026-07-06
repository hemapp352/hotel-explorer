import React from 'react';

export default function Pagination({ page, totalPages, setPage, status }) {
  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        type="button"
        onClick={() => setPage((p) => Math.max(0, p - 1))}
        disabled={page === 0 || status === 'loading'}
      >
        ← Prev
      </button>
      <span>
        Page {page + 1} / {totalPages}
      </span>
      <button
        type="button"
        onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
        disabled={page >= totalPages - 1 || status === 'loading'}
      >
        Next →
      </button>
    </div>
  );
}
