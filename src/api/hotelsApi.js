// Thin wrapper around the Hotel Search API.
// Docs: https://demohotelsapi.pythonanywhere.com/
const BASE_URL = 'https://demohotelsapi.pythonanywhere.com/hotels/';

/**
 * Build a query string from a params object, skipping empty/undefined values.
 */
function buildQuery(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    search.set(key, value);
  });
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

/**
 * Fetch hotels from the API with optional filters.
 *
 * Supported filter keys (per API docs):
 *  - location        icontains match on location
 *  - search          icontains match on name OR location
 *  - price           exact price match
 *  - min_price       price >= value
 *  - max_price       price <= value
 *  - rating          exact rating match
 *  - min_rating      rating >= value
 *  - max_rating      rating <= value
 *  - order_by        e.g. "rating", "-rating", "price", "-price"
 *  - limit           page size
 *  - skip            offset for pagination
 */
export async function fetchHotels(params = {}) {
  const url = `${BASE_URL}${buildQuery(params)}`;
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`Hotel Search API responded with ${res.status}`);
  }

  const payload = await res.json();

  if (payload.status && payload.status !== 200) {
    throw new Error(payload.message || 'Hotel Search API returned an error');
  }

  return {
    count: payload.count ?? 0,
    returned: payload.returned ?? payload.data?.length ?? 0,
    hotels: payload.data ?? []
  };
}

/**
 * Fetch a single hotel by id, e.g. GET /hotels/5/
 */
export async function fetchHotelById(id) {
  const res = await fetch(`${BASE_URL}${id}/`);
  if (!res.ok) {
    throw new Error(`Hotel Search API responded with ${res.status}`);
  }
  const payload = await res.json();
  return payload.data ?? payload;
}
