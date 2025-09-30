// Mobile menu toggle
const toggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('nav ul');

if (toggle) {
  toggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });
}