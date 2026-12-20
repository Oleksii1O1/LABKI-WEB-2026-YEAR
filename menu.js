//бургер для іпфонів
burgerBtn.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  burgerBtn.textContent = isOpen ? '✕' : '☰';
});
// перевіряє чи відкрито це
menu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A') {
    menu.classList.remove('open');
    burgerBtn.textContent = '☰';
  }
});
