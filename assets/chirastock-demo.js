const levels = document.querySelectorAll('.levels button');
const mirror = document.querySelectorAll('.mirror span');
const result = document.querySelector('.shared');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let timer;

levels.forEach((button, index) => {
  button.addEventListener('click', () => {
    if (!reduceMotion.matches) {
      button.animate?.([
        { transform: 'scale(1)' },
        { transform: 'scale(.94)', offset: .155 },
        { transform: 'scale(1.12)', offset: .448 },
        { transform: 'scale(1)' },
      ], 290);
    }
    if (button.getAttribute('aria-pressed') === 'true') return;
    levels.forEach((option, i) => option.setAttribute('aria-pressed', String(index === i)));
    clearTimeout(timer);
    if (mirror[index].classList.contains('active')) return;
    timer = setTimeout(() => {
      mirror.forEach((option, i) => option.classList.toggle('active', index === i));
      result.textContent = button.dataset.result;
      if (!reduceMotion.matches) {
        mirror[index].closest('.sample').animate?.(
          [{transform:'scale(.96)'}, {transform:'scale(1.01)'}, {transform:'scale(1)'}], 320
        );
      }
    }, 420);
  });
});
