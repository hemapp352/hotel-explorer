import { useEffect, useRef, useState } from 'react';
import { fetchHotels } from '../api/hotelsApi';

const PAGE_SIZE = 12;
const DEBOUNCE_MS = 400;

const DEFAULT_FILTERS = {
  search: '',
  location: '',
  minPrice: '',
  maxPrice: '',
  minRating: '',
  sortBy: '-rating'
};

/**
 * Owns filter state, pagination, and the fetch lifecycle for the hotel list.
 * Debounces text search so we don't hammer the API on every keystroke.
 */
export function useHotels() {
  const [filters, setFiltersState] = useState(DEFAULT_FILTERS);
  const [page, setPage] = useState(0);
  const [hotels, setHotels] = useState([]);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | loading | error | success
  const [errorMessage, setErrorMessage] = useState('');

  const requestId = useRef(0);
  const debounceTimer = useRef(null);

  function setFilters(partial) {
    setPage(0);
    setFiltersState((prev) => ({ ...prev, ...partial }));
  }

  function resetFilters() {
    setPage(0);
    setFiltersState(DEFAULT_FILTERS);
  }

  useEffect(() => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      const currentRequest = ++requestId.current;
      setStatus('loading');
      setErrorMessage('');

      fetchHotels({
        search: filters.search || undefined,
        location: filters.location || undefined,
        min_price: filters.minPrice || undefined,
        max_price: filters.maxPrice || undefined,
        min_rating: filters.minRating || undefined,
        order_by: filters.sortBy || undefined,
        limit: PAGE_SIZE,
        skip: page * PAGE_SIZE
      })
        .then(({ hotels: data, count: total }) => {
          if (currentRequest !== requestId.current) return; // stale response
          setHotels(data);
          setCount(total);
          setStatus('success');
        })
        .catch((err) => {
          if (currentRequest !== requestId.current) return;
          setStatus('error');
          setErrorMessage(err.message || 'Something went wrong.');
        });
    }, DEBOUNCE_MS);

    return () => clearTimeout(debounceTimer.current);
  }, [filters, page]);

  const totalPages = Math.max(1, Math.ceil(count / PAGE_SIZE));

  return {
    hotels,
    count,
    status,
    errorMessage,
    filters,
    setFilters,
    resetFilters,
    page,
    setPage,
    totalPages,
    pageSize: PAGE_SIZE
  };
}
