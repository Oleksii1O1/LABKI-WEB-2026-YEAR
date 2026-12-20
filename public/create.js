// Додати пиво
createForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const name = document.getElementById('create-name').value.trim();
  const desc = document.getElementById('create-desc').value.trim();
  const price = parseFloat(document.getElementById('create-price').value);
  const volume = parseInt(document.getElementById('create-volume').value, 10);
  const abv = parseFloat(document.getElementById('create-abv').value);
  const image = document.getElementById('create-image').value.trim();

  if (!createForm.checkValidity() || !name || !desc || isNaN(price) || isNaN(volume) || isNaN(abv)) {
    alert('Будь ласка, коректно заповніть усі поля форми створення!');
    return;
  }

  if (price <= 0 || volume < 100 || volume > 3000 || abv < 0 || abv > 20) {
    alert('Введено некоректні числові значення для створення пива!');
    return;
  }

  const newBeer = { name, description: desc, price, volume, abv, image };
  // CREATE (POST)
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(newBeer)
  });
  if (!res.ok) {
    alert('Не вдалося створити пиво!');
    return;
  }

  await loadBeers();
  createForm.reset();
  updateCatalog();
  alert('Пиво успішно створено!');
});
