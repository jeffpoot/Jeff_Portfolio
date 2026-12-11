let viewerIndex=0, viewerItems=[], viewerReturn=null, previousOverflow='';
function setupViewer(){
 const viewer=document.getElementById('image-viewer'); if(viewer.dataset.ready)return viewer;
 viewer.dataset.ready='true';viewer.removeAttribute('onclick');viewer.setAttribute('role','dialog');viewer.setAttribute('aria-modal','true');viewer.setAttribute('aria-label','Schoolwork preview');
 const img=document.getElementById('viewer-image');const close=document.createElement('button');close.type='button';close.className='close-image';close.textContent='×';close.setAttribute('aria-label','Close preview');close.onclick=closeImage;viewer.querySelector('.close-image').replaceWith(close);
 const title=document.createElement('p');title.className='viewer-title';viewer.append(title);
 const stage=document.createElement('div');stage.className='viewer-stage';stage.append(img);viewer.append(stage);
 const bar=document.createElement('div');bar.className='viewer-bar';bar.innerHTML='<button type="button" class="pixel-button" data-prev>← Previous</button><span data-count></span><button type="button" class="pixel-button" data-next>Next →</button><button type="button" class="pixel-button" data-zoom>Zoom in</button>';viewer.append(bar);
 bar.querySelector('[data-prev]').onclick=()=>changeImage(-1);bar.querySelector('[data-next]').onclick=()=>changeImage(1);
 const zoom=()=>{const active=stage.classList.toggle('zoomed');bar.querySelector('[data-zoom]').textContent=active?'Zoom out':'Zoom in';};img.onclick=zoom;bar.querySelector('[data-zoom]').onclick=zoom;
 viewer.addEventListener('click',e=>{if(e.target===viewer||e.target===stage)closeImage();});
 document.addEventListener('keydown',e=>{if(viewer.style.display!=='flex')return;if(e.key==='Escape')closeImage();if(e.key==='ArrowLeft')changeImage(-1);if(e.key==='ArrowRight')changeImage(1);if(e.key==='Tab'){const controls=[...viewer.querySelectorAll('button:not(:disabled)')];const first=controls[0],last=controls.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}});return viewer;
}
function normalizeItem(item){
 if(!item) return {src:'',alt:'',title:''};
 if(item.nodeType===1){
  return {
   src:item.getAttribute('src')||'',
   alt:item.getAttribute('alt')||'',
   title:item.closest('article')?.dataset.title || item.closest('article')?.querySelector('h3')?.textContent.trim() || item.getAttribute('alt') || ''
  };
 }
 return item;
}
function renderImage(){
 const viewer=document.getElementById('image-viewer');
 const item=normalizeItem(viewerItems[viewerIndex]);
 const img=document.getElementById('viewer-image');
 img.src=item.src;img.alt=item.alt||item.title||'Preview image';
 viewer.querySelector('.viewer-title').textContent=item.title||item.alt||'';
 viewer.querySelector('[data-count]').textContent=`${viewerIndex+1} / ${viewerItems.length}`;
 viewer.querySelector('[data-prev]').disabled=viewerIndex===0;viewer.querySelector('[data-next]').disabled=viewerIndex===viewerItems.length-1;viewer.querySelector('.viewer-stage').classList.remove('zoomed');viewer.querySelector('[data-zoom]').textContent='Zoom in';
}
function changeImage(delta){const index=viewerIndex+delta;if(index>=0&&index<viewerItems.length){viewerIndex=index;renderImage();const img=document.getElementById("viewer-image");img.classList.remove("preview-next","preview-prev");void img.offsetWidth;img.classList.add(delta>0?"preview-next":"preview-prev");}}
function openGallery(items, startIndex=0){const viewer=setupViewer();viewerItems=items.map(normalizeItem).filter(item=>item.src);viewerIndex=Math.max(0,Math.min(startIndex, viewerItems.length-1));if(!viewerItems.length)return;viewerReturn=document.activeElement;previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';viewer.classList.remove('viewer-closing','viewer-opening');viewer.style.display='flex';document.getElementById('viewer-image').classList.remove('preview-next','preview-prev');void viewer.offsetWidth;viewer.classList.add('viewer-opening');renderImage();viewer.querySelector('.close-image').focus();}
function openGalleryFromCard(card){
 const gallery=(card.dataset.gallery||'').split('||').map(v=>v.trim()).filter(Boolean);
 const altBase=card.dataset.title || card.querySelector('h3')?.textContent.trim() || 'Preview';
 const items=gallery.map((src,i)=>({src,alt:`${altBase} — Page ${i+1}`,title:`${altBase} — Page ${i+1}`}));
 openGallery(items,0);
}
function openImage(image){
 const group=[...document.querySelectorAll('article:not([data-empty]) img')].filter(i=>i.getAttribute('src') && !i.closest('article')?.dataset.gallery);
 const startIndex=group.indexOf(image);
 if(startIndex<0) return;
 openGallery(group,startIndex);
}
function closeImage(){const viewer=document.getElementById('image-viewer');if(viewer.style.display!=='flex'||viewer.classList.contains('viewer-closing'))return;viewer.classList.remove('viewer-opening');viewer.classList.add('viewer-closing');const finish=()=>{viewer.style.display='none';viewer.classList.remove('viewer-closing');document.body.style.overflow=previousOverflow;viewerReturn?.focus();};if(matchMedia('(prefers-reduced-motion: reduce)').matches)finish();else setTimeout(finish,320);}
