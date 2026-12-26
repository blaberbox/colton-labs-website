const el = id => document.getElementById(id);
const tabs = document.querySelectorAll('.appswitch button');
tabs.forEach(tab => tab.onclick = () => {
  for (const button of tabs) {
    button.setAttribute('aria-pressed', button === tab);
    el(button.getAttribute('aria-controls')).hidden = button !== tab;
  }
});
let added = false;
function updateCart() {
  const goal = Number(el('goal').value);
  const glasses = goal <= 430;
  const price = glasses ? 145 : 340;
  const total = 285 + (added ? price : 0);
  el('amount').value = '$' + goal;
  el('items').textContent = added ? 'Cart · 2 items' : 'Cart · 1 item';
  el('sum').textContent = '$' + total;
  const bar = document.querySelector('progress');
  bar.max = goal;
  bar.value = total;
  el('reward').textContent = added ? 'Free shipping unlocked' : '$' + (goal-total) + ' away from free shipping';
  el('pick').textContent = glasses ? 'Sunglasses' : 'Gold watch';
  el('pair').className = glasses ? 'photo right' : 'photo bottom';
  el('price').textContent = '$' + price + (added ? ' · Added' : ' · Unlocks shipping');
  el('add').textContent = added ? 'Remove' : 'Add';
}
el('goal').oninput = () => { added = false; updateCart(); };
el('add').onclick = () => { added = !added; updateCart(); };
el('group').onchange = () => {
  const split = el('group').selectedIndex === 1;
  document.querySelector('.tiles').classList.toggle('single', !split);
  el('status').textContent = (split ? '4 cards' : '1 card') + ' · 1 product record';
};
const colors = document.querySelectorAll('.tones button');
function chooseShade(index) {
  colors.forEach((button,i) => button.setAttribute('aria-pressed', i === index));
  const shade = colors[index].getAttribute('aria-label');
  el('shade').textContent = shade;
  el('bag').className = ['photo mini ivory','photo mini','photo mini forest','photo espresso'][index];
  el('bag').setAttribute('aria-label', shade + ' leather bag');
}
colors.forEach((button,index) => button.onclick = () => { autoplay(false); chooseShade(index); });
el('reset').onclick = () => {
  chooseShade(1);
  el('goal').value = 400;
  el('goal').oninput();
  el('group').selectedIndex = 1;
  el('group').onchange();
};
updateCart();

// Give the visitor control as soon as they interact with the example.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let tour, inView = false;
new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; }).observe(el("cart"));
function autoplay(on) {
  clearInterval(tour);
  el('auto').textContent = on ? 'Stop demo' : 'Play demo';
  if (!on) return;
  let tick = 0;
  function step() {
    if (!inView || document.hidden || el('cart').hidden) return;
    const n = tick % 48;
    const offset = Math.max(0, Math.min(8, n-6, 44-n));
    tick++;
    if (Number(el("goal").value) === 400 + 25 * offset && added === (n >= 21 && n < 34)) return;
    el("goal").value = 400 + 25 * offset;
    added = n >= 21 && n < 34;
    updateCart();
  }
  step();
  tour = setInterval(step, 250);
}
el('auto').onclick = () => autoplay(el('auto').textContent === 'Play demo');
for (const id of ['goal','add','reset']) {
  for (const event of ['pointerdown','focus','input','click']) {
    el(id).addEventListener(event, () => autoplay(false));
  }
}
motion.onchange = () => autoplay(!motion.matches && !navigator.connection?.saveData);
autoplay(!motion.matches && !navigator.connection?.saveData);

// Load collection imagery shortly before it comes into view.
const lazyPhotos = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    entry.target.classList.remove('defer-photo');
    lazyPhotos.unobserve(entry.target);
  }
}, {rootMargin:'420px'});
document.querySelectorAll('.collection-demo, #about .photo').forEach(element => {
  element.classList.add('defer-photo');
  lazyPhotos.observe(element);
});
