(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.createElement('div'); progress.className='progress-line'; progress.setAttribute('aria-hidden','true'); document.body.append(progress);
  const update = () => { const max=document.documentElement.scrollHeight-innerHeight; progress.style.transform=`scaleX(${max>0?scrollY/max:0})`; };
  addEventListener('scroll',update,{passive:true}); addEventListener('resize',update); update();
  document.addEventListener('pointerdown',e=>{
    if(reduced.matches||e.button!==0)return;
    const make=cls=>{const s=document.createElement('span');s.className=cls;s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';s.setAttribute('aria-hidden','true');document.body.append(s);setTimeout(()=>s.remove(),800);return s;};
    make('spark-ring');make('spark-glow');const colors=['#ff4ca8','#fff000','#00f5ff','#ffffff','#bc72ff'];
    for(let i=0;i<11;i++){const s=make('pixel-spark'),a=i*Math.PI*2/11,r=30+Math.random()*46;s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');s.style.setProperty('--spark',colors[i%5]);s.style.setProperty('--size',8+Math.random()*8+'px');}
  });
  const readout=document.querySelector('.inventory-readout');
  if(readout){const desc={'C#':'Application development','Java':'Object-oriented programming','Python':'Scripting and programming','JavaScript':'Interactive web experiences','HTML':'Web page structure','CSS':'Styling and visual effects','Blender':'3D modeling','Piskel':'Pixel-art and sprites','Godot':'Game development','Unity':'Game development tools','Canva':'Visual design','VS Code':'Code editing','GitHub':'Version control and collaboration','MySQL':'Relational databases'};const tiles=[...document.querySelectorAll('.skill-tile')];let selected=null;const show=t=>{readout.querySelector('strong').textContent=t?t.dataset.skill:'Select a skill';readout.querySelector('small').textContent=t?desc[t.dataset.skill]:'Discover the languages and tools I use.';};tiles.forEach(t=>{t.onpointerenter=()=>show(t);t.onpointerleave=()=>show(selected);t.onfocus=()=>show(t);t.onblur=()=>show(selected);t.onclick=()=>{selected=selected===t?null:t;tiles.forEach(x=>x.setAttribute('aria-pressed',String(x===selected)));show(selected);};});}
  const grid=document.querySelector('.quiz-grid,.laboratory-grid,.exam-grid'); if(!grid)return;
  grid.classList.add('work-grid');const cards=[...grid.querySelectorAll('article')];const summary=document.createElement('p');summary.className='work-summary';summary.textContent=`${cards.length} ${cards.length===1?'entry':'entries'} · Select a card to explore`;grid.before(summary);
  cards.forEach((card,i)=>{card.style.setProperty("--order",i); const img=card.querySelector('img');const empty=!img.getAttribute('src'); img.removeAttribute('onclick'); const btn=document.createElement('button');btn.className='card-action';btn.type='button';btn.textContent=empty?'Preview not uploaded':'View work ↗';btn.disabled=empty;card.append(btn);if(empty){card.dataset.empty='';img.src='../img/no-image-placeholder.jpg';}else{card.addEventListener('click',()=>{btn.focus({preventScroll:true});openImage(img);});} });
})();
