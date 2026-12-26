const preview = document.querySelector('.collection-demo');
preview.innerHTML = `
<div class="row"><span class="label">Variant Lister™ · Demo</span><button class="play">Play</button></div>
<div class="switch"><button aria-pressed="false">By product</button><button aria-pressed="true">By color</button></div>
<div class="row"><strong>New arrivals</strong><small role="status"></small></div>
<div class="scroll" tabindex="0" role="region" aria-label="Scroll through sample collection"></div>
<small>Same three Shopify products in both views.</small>`;
const viewport = preview.querySelector('.scroll');
const play = preview.querySelector('.play');
const modes = preview.querySelectorAll('.switch button');
const products = [
  ['Top-handle bag','Ivory','leather'],
  ['Top-handle bag','Burgundy','leather right'],
  ['Sunglasses','Tortoiseshell','right'],
  ['Top-handle bag','Forest','leather bottom'],
  ['Top-handle bag','Espresso',''],
  ['Dress watch','Gold','bottom']
];
let frame, start, visible = false, enabled = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
function animate(now) {
  if (start === undefined) {
    const fraction = viewport.scrollTop / Math.max(1, viewport.scrollHeight-viewport.clientHeight);
    start = now - (fraction ? 1000 + 9000*fraction : 0);
  }
  const t = ((now-start)%14000)/1000;
  const progress = Math.min(1,Math.max(0,(t-1)/9),Math.max(0,(14-t)/2));
  viewport.scrollTop = progress*(viewport.scrollHeight-viewport.clientHeight);
  frame = requestAnimationFrame(animate);
}
function sync() {
  cancelAnimationFrame(frame);
  play.textContent = enabled ? 'Pause' : 'Play';
  if (enabled && visible) {
    start = undefined;
    frame = requestAnimationFrame(animate);
  }
}
function draw(split) {
  if (viewport.firstElementChild) viewport.scrollTop = 0;
  modes[0].setAttribute('aria-pressed',!split);
  modes[1].setAttribute('aria-pressed',split);
  const rows = products.filter((item,i)=>split || !i || item[0]!==products[0][0]);
  preview.querySelector('[role=status]').textContent = rows.length+' cards';
  viewport.innerHTML = rows.map(([name,color,image]) =>
    '<div><span class="photo '+image+'"></span>'+name+'<small>'+(!split && name===products[0][0]?'4 colors':color)+'</small></div>').join('');
  sync();
}
modes.forEach((button,i)=>button.onclick=()=>draw(i===1));
play.onclick=()=>{enabled=!enabled;sync()};
for (const event of ['wheel','touchstart','keydown','pointerdown','focus']) {
  viewport.addEventListener(event,()=>{enabled=false;sync()},{passive:true});
}
draw(true);
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting && entry.intersectionRatio >= .25;
  sync();
},{threshold:0.25}).observe(preview);
