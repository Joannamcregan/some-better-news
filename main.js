const readMores = document.querySelectorAll('.read-more');

readMores.forEach((readMore) => {
  readMore.addEventListener('click', (event) => {
    event.target.closest('.item').querySelector('.hidden').classList.toggle('hidden');
    event.target.classList.add('hidden');
  });
});