function renderBeers(items) {
  beerList.innerHTML = '';
  const html = items.map(item => `
    <div class="beer-card">
      ${item.image ? `<img src="${item.image}" alt="${item.name}">` : ''}
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <p>Ціна: ${item.price} грн</p>
      <p>Об'єм: ${item.volume} мл</p>
      <p>Міцність: ${item.abv}%</p>
      <button type="button" class="edit-btn" data-id="${item.id}">Редагувати</button>
    </div>
  `).join('');
  beerList.insertAdjacentHTML('beforeend', html);
}

function updateCatalog() {
  const query = searchInput.value.trim().toLowerCase();
  let result = beers.filter(b => b.name.toLowerCase().includes(query)); // пошук
  const sortValue = sortSelect.value; // сортування
  if (sortValue === 'price-asc') result.sort((a, b) => a.price - b.price);
  else if (sortValue === 'price-desc') result.sort((a, b) => b.price - a.price);
  else if (sortValue === 'abv-asc') result.sort((a, b) => a.abv - b.abv);
  else if (sortValue === 'abv-desc') result.sort((a, b) => b.abv - a.abv);
  displayedBeers = result;
  renderBeers(displayedBeers);
}

searchInput.addEventListener('input', updateCatalog);
sortSelect.addEventListener('change', updateCatalog);

// підрахунок загальної вартості
countBtn.addEventListener('click', () => {
  const total = displayedBeers.reduce((sum, item) => sum + Number(item.price), 0);
  totalDisplay.textContent = `Загальна вартість: ${total.toFixed(2)} грн`;
});

updateCatalog();
