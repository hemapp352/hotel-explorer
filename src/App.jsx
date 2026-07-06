import React, { useState } from 'react';
import Header from './components/Header.jsx';
import HotelGrid from './components/HotelGrid.jsx';
import Pagination from './components/Pagination.jsx';
import HotelModal from './components/HotelModal.jsx';
import Footer from './components/Footer.jsx';
import { useHotels } from './hooks/useHotels.js';

export default function App() {
  const {
    hotels,
    count,
    status,
    errorMessage,
    filters,
    setFilters,
    resetFilters,
    page,
    setPage,
    totalPages
  } = useHotels();

  const [selectedHotel, setSelectedHotel] = useState(null);

  return (
    <>
      <Header
        filters={filters}
        setFilters={setFilters}
        resetFilters={resetFilters}
        count={count}
        status={status}
      />

      <main className="container">
        <HotelGrid
          status={status}
          errorMessage={errorMessage}
          hotels={hotels}
          onOpenHotel={setSelectedHotel}
          onRetry={() => setFilters({})}
        />

        <Pagination page={page} totalPages={totalPages} setPage={setPage} status={status} />
      </main>

      <Footer />

      {selectedHotel && (
        <HotelModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />
      )}
    </>
  );
}
