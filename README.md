# Rove — Hotel Search Explorer

A responsive, interactive front end for the [Hotel Search API](https://demohotelsapi.pythonanywhere.com/), built with React + Vite. Search 500 hotels across 12 Indian cities by name, location, price range, and rating, sort results, and view full hotel details in a photo-driven detail view.

## Live data source

- API docs / playground: https://demohotelsapi.pythonanywhere.com/
- Base endpoint: `https://demohotelsapi.pythonanywhere.com/hotels/`

All querying (search, filters, sorting, pagination) is delegated to the API's query parameters rather than being done client-side, so the app scales cleanly with the dataset.

## Features

- **Live search** across hotel name and location, debounced to avoid excessive requests.
- **City rail** for one-click filtering by city.
- **Price range and minimum rating filters**, combined with search and sort.
- **Server-side sorting** (rating, price, name) via the API's `order_by` param.
- **Server-side pagination** via `limit` / `skip`.
- **Detail view** with a photo strip pulled from the hotel's full `photos` array.
- Loading skeletons, empty state, and error state with retry.
- Fully responsive layout (mobile → desktop) and visible keyboard focus states.

## Project structure

```
hotel-explorer/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Top-level layout & state wiring
│   ├── api/
│   │   └── hotelsApi.js        # Fetch wrapper for the Hotel Search API
│   ├── hooks/
│   │   └── useHotels.js        # Filter state, debouncing, pagination, fetch lifecycle
│   ├── constants/
│   │   └── cities.js           # City list used by the city rail
│   ├── components/
│   │   ├── Header.jsx          # Brand, city rail, search/filter console
│   │   ├── HotelGrid.jsx       # Grid + loading/empty/error states
│   │   ├── HotelCard.jsx       # Boarding-pass style hotel card
│   │   ├── HotelModal.jsx      # Hotel detail dialog with photo strip
│   │   ├── Pagination.jsx      # Prev/next pagination controls
│   │   └── Footer.jsx
│   └── styles/
│       └── index.css           # Design tokens + all component styles
└── .eslintrc.cjs
```

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to `http://localhost:5173`).

### Build for production

```bash
npm run build
npm run preview
```

## API parameters used

| Purpose            | Query param                     |
|---------------------|----------------------------------|
| Free-text search    | `search`                        |
| Filter by city      | `location`                      |
| Minimum price       | `min_price`                     |
| Maximum price       | `max_price`                     |
| Minimum rating      | `min_rating`                    |
| Sorting             | `order_by` (e.g. `-rating`)      |
| Pagination          | `limit`, `skip`                 |

## Notes

- Prices are rendered in ₹ (INR) to match the dataset.
- The card's "boarding pass" stub (price + rating) is the app's signature visual element, echoing the travel/booking domain.
