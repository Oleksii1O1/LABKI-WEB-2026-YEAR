function initBurgerMenu() {
  const burger = document.querySelector('.header__burger');
  const nav = document.querySelector('.header__nav');
  if (!burger || !nav) return;

  const closeMenu = () => {
    burger.setAttribute('aria-expanded', 'false');
    nav.classList.remove('header__nav--open');
  };

  const openMenu = () => {
    burger.setAttribute('aria-expanded', 'true');
    nav.classList.add('header__nav--open');
  };

  const toggleMenu = () => {
    const isOpen = burger.getAttribute('aria-expanded') === 'true';
    isOpen ? closeMenu() : openMenu();
  };

  burger.addEventListener('click', toggleMenu);

  nav.querySelectorAll('.header__menu-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.header__container')) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBurgerMenu);
} else {
  initBurgerMenu();
}
