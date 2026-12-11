(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.createElement('div'); progress.className='progress-line'; progress.setAttribute('aria-hidden','true'); document.body.append(progress);
  const update = () => { const max=document.documentElement.scrollHeight-innerHeight; progress.style.transform=`scaleX(${max>0?scrollY/max:0})`; };
  addEventListener('scroll',update,{passive:true}); addEventListener('resize',update); update();
  document.addEventListener('pointerdown',e=>{
    if(reduced.matches || e.pointerType!=='mouse' || e.target.closest('.image-viewer')) return;
    for(let i=0;i<5;i++){ const s=document.createElement('span'); s.className='pixel-spark'; s.style.left=e.clientX+'px'; s.style.top=e.clientY+'px'; const a=i*Math.PI*2/5; s.style.setProperty('--dx',Math.cos(a)*24+'px'); s.style.setProperty('--dy',Math.sin(a)*24+'px'); document.body.append(s); s.addEventListener('animationend',()=>s.remove(),{once:true}); setTimeout(()=>s.remove(),700); }
  });
  document.querySelectorAll('.carousel,.carousel-soft').forEach(carousel=>{
    const readout=document.createElement('p'); readout.className='skill-readout'; readout.textContent='Hover an icon to discover'; carousel.parentElement.after(readout);
    carousel.querySelectorAll('.card').forEach(card=>{
      const name=card.querySelector('span')?.textContent.trim(); if(!name)return;
      if(card.querySelector('.fa-canva')) card.querySelector('i').className='fa-solid fa-palette';
      card.setAttribute('aria-label',name); if(!card.closest('[aria-hidden="true"]')) card.tabIndex=0;
      const show=()=>{readout.textContent=name;};
      card.addEventListener('pointerenter',show); card.addEventListener('focus',show);
      card.addEventListener('click',()=>{carousel.querySelectorAll('.skill-active').forEach(c=>c.classList.remove('skill-active')); card.classList.add('skill-active');show();});
      card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();card.click();}});
    });
  });
  const grid=document.querySelector('.quiz-grid,.laboratory-grid,.exam-grid'); if(!grid)return;
  grid.classList.add('gallery-enhanced');
  const cards=[...grid.querySelectorAll('article')];
  const bar=document.createElement('div'); bar.className='gallery-toolbar';
  bar.innerHTML='<span class="gallery-count"></span><div class="gallery-controls"><button class="pixel-button" type="button" aria-label="Previous cards">←</button><span>Browse</span><button class="pixel-button" type="button" aria-label="Next cards">→</button></div>';
  grid.before(bar); bar.querySelector('.gallery-count').textContent=`${cards.length} ${cards.length===1?'entry':'entries'} · Scroll to explore`;
  const [prev,next]=bar.querySelectorAll('button'); const refresh=()=>{prev.disabled=grid.scrollLeft<2;next.disabled=grid.scrollLeft+grid.clientWidth>=grid.scrollWidth-2;};
  const move=dir=>grid.scrollBy({left:dir*(cards[0].offsetWidth+28),behavior:reduced.matches?'auto':'smooth'});
  prev.onclick=()=>move(-1);next.onclick=()=>move(1);grid.addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);refresh();
  cards.forEach(card=>{ const img=card.querySelector('img');const empty=!img.getAttribute('src'); img.removeAttribute('onclick'); const btn=document.createElement('button');btn.className='card-action';btn.type='button';btn.textContent=empty?'Preview not uploaded':'View work ↗';btn.disabled=empty;card.append(btn);if(empty){card.dataset.empty='';img.src='../img/no-image-placeholder.jpg';}else{card.addEventListener('click',()=>openImage(img));} });
})();
