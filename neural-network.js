
'use strict';
(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const deck = document.getElementById('deck');
  const prev = document.getElementById('prev');
  const next = document.getElementById('next');
  const toggle = document.getElementById('view-toggle');
  const status = document.getElementById('slide-status');
  let index = 0;
  let all = false;
  const fromHash = /^#slide-(\d+)$/.exec(location.hash);
  if (fromHash) index = Math.max(0, Math.min(slides.length - 1, Number(fromHash[1]) - 1));
  function render() {
    slides.forEach((s, i) => { s.hidden = !all && i !== index; });
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
    toggle.textContent = all ? 'Show one slide' : 'Show all slides';
    toggle.setAttribute('aria-pressed', String(all));
    status.textContent = all ? 'All 11 slides' : 'Slide ' + (index + 1) + ' of ' + slides.length;
  }
  function go(delta) {
    index = Math.max(0, Math.min(slides.length - 1, index + delta));
    render();
    history.replaceState(null, '', '#slide-' + (index + 1));
    if (all) slides[index].scrollIntoView({block:'start'});
  }
  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  toggle.addEventListener('click', () => { all = !all; render(); });
  deck.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') {e.preventDefault(); go(1);}
    if (e.key === 'ArrowLeft') {e.preventDefault(); go(-1);}
    if (e.key === 'Home') {e.preventDefault(); index=0;render();}
    if (e.key === 'End') {e.preventDefault();index=slides.length-1;render();}
  });
  document.getElementById('print').addEventListener('click', () => window.print());
  render();
  const names = ['w1', 'w2', 'bias'];
  const input = names.map(n => document.getElementById(n));
  function calculate() {
    const [a,b,c] = input.map(e => Number(e.value));
    input.forEach((e,i) => { document.getElementById(names[i]+'-value').textContent=Number(e.value).toFixed(1); });
    const z = a*2+b+c;
    document.getElementById('calc').textContent='z = ('+a.toFixed(1)+' × 2) + ('+b.toFixed(1)+' × 1) + '+c.toFixed(1)+' = '+z.toFixed(1);
    document.getElementById('neuron-output').textContent=Math.max(0,z).toFixed(1);
  }
  input.forEach(e => e.addEventListener('input', calculate));
  document.getElementById('reset-neuron').addEventListener('click', () => {
    [0.5,-1,0.2].forEach((v,i) => { input[i].value=String(v); }); calculate();
  });
  calculate();
})();

