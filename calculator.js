const calc = document.querySelector('.calc');
const result = calc.querySelector('output');
const bar = calc.querySelector('.meter div');
const usd = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const fmt = new Intl.NumberFormat('en-US');
function update() {
  if (!calc.checkValidity()) {
    result.textContent = calc.id === 'shipping' ? 'Enter an order of at least $1, a margin from 0 to 100% and a shipping cost of $0 or more.' : 'Use whole numbers from 1 to 1,000 in each field.';
    bar.style.width = '0%';
    return;
  }
  const [x,y,z] = Array.from(calc.querySelectorAll('input'), el => el.valueAsNumber);
  let headline, detail, fraction;
  if (calc.id === 'shipping') {
    const margin = y / 100;
    const target = z === 0 ? x : margin ? Math.ceil((x + z / margin)*100 - 1e-7)/100 : null;
    headline = target ? usd.format(target) : 'No profit on extra sales';
    if (!z) {
      detail = 'You have no extra shipping cost to cover.';
    } else if (!margin) {
      detail = 'At a 0% margin, selling more won’t cover shipping.';
    } else {
      detail = 'On a typical ' + usd.format(x) + ' order, ' + usd.format(target - x) +
        ' in extra sales would cover the ' + usd.format(z) + ' shipping cost.';
    }
    fraction = target ? x/target : 0;
  } else {
    const cards = x*y;
    headline = fmt.format(cards)+' color '+(cards===1?'card':'cards');
    detail = fmt.format(x)+' by style · '+fmt.format(cards*z)+' by color and size. Grouping by color keeps '+fmt.format(cards*(z-1))+' size repeats out of the grid.';
    fraction = 1/z;
  }
  const number = document.createElement('b');
  number.textContent = headline;
  result.replaceChildren(number,detail);
  bar.style.width = fraction*100+'%';
}
calc.addEventListener('input',update);
calc.addEventListener('submit',e=>e.preventDefault());
update();
