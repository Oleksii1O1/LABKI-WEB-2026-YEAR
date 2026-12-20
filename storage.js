const STORAGE_KEY = 'beers';
let editId = null;
let displayedBeers = [];

function loadBeers() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (e) {}
  return [...defaultBeers];
}
function saveBeers() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(beers));
}
let beers = loadBeers();
