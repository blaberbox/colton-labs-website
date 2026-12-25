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
  el('items').textContent = added ? 'Cart · 2 items' : 'Leather bag';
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
el('reset').onclick = () => {
  el('goal').value = 400;
  el('goal').oninput();
  el('group').selectedIndex = 1;
  el('group').onchange();
};
updateCart();
