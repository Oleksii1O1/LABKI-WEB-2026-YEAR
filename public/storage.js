const API_URL = '/api/beers';
let beers = [];
let displayedBeers = [];
let editId = null;

async function loadBeers() {
  const search = searchInput.value.trim();
  const res = await fetch(`${API_URL}?search=${encodeURIComponent(search)}`);
  beers = await res.json();
}
