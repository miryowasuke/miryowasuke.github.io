const list = document.querySelector('#packing-list');
const choices = [...list.querySelectorAll('select')];
const output = document.querySelector('#packing-result');
const summary = document.querySelector('#packing-summary');
const printButton = document.querySelector('#print-list');

function updateList() {
  const remaining = choices.filter(field => !field.value).length;
  const buys = choices.filter(field => field.value === 'buy');
  output.replaceChildren(...buys.map(field => {
    const entry = document.createElement('li');
    entry.textContent = field.labels[0].textContent;
    return entry;
  }));
  summary.textContent = remaining
    ? `${remaining} left to decide · ${buys.length} to buy`
    : buys.length ? `All set · ${buys.length} to buy` : 'All set. Nothing to buy.';
  printButton.disabled = !buys.length;
}

list.addEventListener('change', updateList);
printButton.addEventListener('click', () => window.print());
window.addEventListener('pageshow', updateList);
updateList();
document.querySelector('#shopping-result').hidden = false;
