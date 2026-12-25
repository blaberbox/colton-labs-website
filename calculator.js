const calc = document.querySelector('.calc');
const result = calc.querySelector('output');
const bar = calc.querySelector('.meter div');
const usd = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'});
const fmt = new Intl.NumberFormat('en-US');
function update() {
  if (!calc.checkValidity()) {
    result.textContent = calc.id === 'shipping' ? 'Enter a cart of at least $1, a margin from 0 to 100% and a nonnegative shipping cost.' : 'Use whole numbers from 1 to 1,000 in each field.';
    bar.style.width = '0%';
    return;
  }
  const [x,y,z] = Array.from(calc.querySelectorAll('input'), el => el.valueAsNumber);
  let headline, detail, fraction;
  if (calc.id === 'shipping') {
    const margin = y / 100;
    const target = margin ? Math.ceil((x + z / margin)*100 - 1e-7)/100 : null;
    headline = target ? usd.format(target) : 'No positive margin';
    detail = target ? usd.format(target-x)+' in extra merchandise at this margin covers '+usd.format(z)+' of new shipping cost.' : 'With zero margin, extra sales cannot fund a shipping subsidy.';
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
