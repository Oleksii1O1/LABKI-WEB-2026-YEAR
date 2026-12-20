// щоб пиво показувалось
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
      <button type="button" class="delete-btn" data-id="${item.id}">Видалити</button>
    </div>
  `).join('');
  beerList.insertAdjacentHTML('beforeend', html);
}

function updateCatalog() {
  // щукання пива
  let result = [...beers]; // пошук уже виконав сервер
// сортування
  const sortValue = sortSelect.value;
  if (sortValue === 'price-asc') {
    result.sort((a, b) => a.price - b.price);
  } else if (sortValue === 'price-desc') {
    result.sort((a, b) => b.price - a.price);
  } else if (sortValue === 'abv-asc') {
    result.sort((a, b) => a.abv - b.abv);
  } else if (sortValue === 'abv-desc') {
    result.sort((a, b) => b.abv - a.abv);
  }

  displayedBeers = result;
  renderBeers(displayedBeers);
}
//щоб пиво показувалось при зміні інпутів
let searchTimer;
searchInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(async () => {
    await loadBeers();   // GET /api/beers?search=...
    updateCatalog();
  }, 300);               // чекаємо 300 мс після останнього символу
});
sortSelect.addEventListener('change', updateCatalog);
// підрахунок вартості всього пива
countBtn.addEventListener('click', () => {
  const totalPrice = displayedBeers.reduce((sum, item) => sum + Number(item.price), 0);
  totalDisplay.textContent = `Загальна вартість: ${totalPrice.toFixed(2)} грн`;
});

// DELETE: видалити пиво (DELETE)
beerList.addEventListener('click', async (e) => {
  if (!e.target.classList.contains('delete-btn')) {
    return;
  }
  const id = Number(e.target.dataset.id);
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  if (!res.ok) {
    alert('Не вдалося видалити пиво!');
    return;
  }
  if (editId === id) {
    editId = null;
    editForm.reset();
    editStatus.textContent = 'Оберіть пиво для редагування.';
  }
  await loadBeers();
  updateCatalog();
});

loadBeers().then(updateCatalog).catch(() => {
  beerList.textContent = 'Не вдалося підключитися до сервера. Запустіть його командою npm start.';
});
