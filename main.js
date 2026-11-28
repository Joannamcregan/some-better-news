const header = document.querySelector('header');
const logoText = document.querySelector('#logo-text');
const readMores = document.querySelectorAll('.read-more');
const hamburgerIcon = document.querySelector('#hamburger-icon');
const xIcon = document.querySelector('#x-icon');

function toggleMobileMenu(){
    header.classList.toggle('activated');
    xIcon.classList.toggle('hidden');
    hamburgerIcon.classList.toggle('hidden');
    logoText.classList.toggle('hidden');
}

readMores.forEach((readMore) => {
  readMore.addEventListener('click', (event) => {
    event.target.closest('.item').querySelector('.hidden').classList.toggle('hidden');
    event.target.classList.add('hidden');
  });
});
hamburgerIcon.addEventListener('click', toggleMobileMenu);
xIcon.addEventListener('click', toggleMobileMenu);