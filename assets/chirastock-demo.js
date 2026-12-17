const levels = document.querySelectorAll('.levels button');
const mirror = document.querySelectorAll('.mirror span');
const result = document.querySelector('.shared');
const feedback = [
  'Blue on both screens. Your partner knows you restocked and can skip the extra bottle.',
  'Yellow on both screens. Your partner knows to pick up dish soap soon.',
  result.textContent,
];
levels.forEach((button, index) => {
  button.addEventListener('click', () => {
    levels.forEach((option, i) => {
      option.setAttribute('aria-pressed', String(index === i));
      mirror[i].classList.toggle('active', index === i);
    });
    result.textContent = feedback[index];
  });
});
