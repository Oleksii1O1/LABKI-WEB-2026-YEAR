//щоб нармально редагувати пива
beerList.addEventListener('click', (e) => {
  if (!e.target.classList.contains('edit-btn')) {
    return;
  }
  editId = Number(e.target.dataset.id);
  const beer = beers.find(b => b.id === editId);
  document.getElementById('edit-name').value = beer.name;
  document.getElementById('edit-desc').value = beer.description;
  document.getElementById('edit-price').value = beer.price;
  document.getElementById('edit-volume').value = beer.volume;
  document.getElementById('edit-abv').value = beer.abv;
  document.getElementById('edit-image').value = beer.image;
  editStatus.textContent = `Редагування: ${beer.name}`;
  editForm.scrollIntoView({ behavior: 'smooth' });
});

// Редагувати пиво
editForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (editId === null) {
    alert('Спочатку оберіть пиво для редагування!');
    return;
  }

  const name = document.getElementById('edit-name').value.trim();
  const desc = document.getElementById('edit-desc').value.trim();
  const price = parseFloat(document.getElementById('edit-price').value);
  const volume = parseInt(document.getElementById('edit-volume').value, 10);
  const abv = parseFloat(document.getElementById('edit-abv').value);
  const image = document.getElementById('edit-image').value.trim();

  if (!editForm.checkValidity() || !name || !desc || isNaN(price) || isNaN(volume) || isNaN(abv)) {
    alert('Будь ласка, коректно заповніть усі поля форми редагування!');
    return;
  }

  if (price <= 0 || volume < 100 || volume > 3000 || abv < 0 || abv > 20) {
    alert('Введено некоректні числові значення для редагування пива!');
    return;
  }

  // UPDATE (PUT)
  const res = await fetch(`${API_URL}/${editId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, description: desc, price, volume, abv, image })
  });
  if (!res.ok) {
    alert('Не вдалося оновити пиво!');
    return;
  }

  await loadBeers();
  editId = null;
  editForm.reset();
  editStatus.textContent = 'Оберіть пиво для редагування.';
  updateCatalog();
  alert('Пиво успішно оновлено!');
});
