const button = document.querySelector('.menu-btn');
const nav = document.querySelector('header nav');
const icon = button.querySelector('img');

button.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');

  if (isOpen) {
    icon.src = 'assets/shared/icon-close.svg';
  } else {
    icon.src = 'assets/shared/icon-hamburger.svg';
  }

  button.setAttribute('aria-expanded', isOpen);
});