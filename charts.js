(()=>{
 const grid=document.querySelector('.igGrid');
 if(!grid)return;
 const filters=document.getElementById('igFilters');
 const items=[...grid.children];
 const zoom=document.createElement('dialog');
 zoom.id='igZoom';
 zoom.innerHTML='<div class="igTools"><button type="button" aria-pressed="false">Böyüt +</button><a download>↓ PNG endir</a><button type="button">Bağla ×</button></div><div class="igScroll" tabindex="0"><img alt=""></div>';
 document.body.append(zoom);
 const [resize,close]=zoom.querySelectorAll('button'),image=zoom.querySelector('img'),scroll=image.parentElement,save=zoom.querySelector('a');
 function size(big){
  resize.textContent=big?'Kiçilt −':'Böyüt +';
  resize.setAttribute('aria-pressed',big);
  scroll.classList.toggle('large',big);
  scroll.scrollTo(0,0)
 }
 resize.onclick=()=>size(!scroll.classList.contains('large'));
 close.onclick=()=>zoom.close();
 zoom.onclick=e=>{if(e.target===zoom)zoom.close()};
 function open(card){
  const img=card.querySelector('img');
  image.src=save.href=img.src;image.alt=img.alt;
  save.download=card.querySelector('[download]').download;
  zoom.setAttribute('aria-label',card.querySelector('h3').textContent);
  size(false);zoom.showModal()
 }
 items.forEach(card=>card.querySelector('.igOpen').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();open(card)
 });
 if(!filters)return;
 function filter(btn){
  for(const b of filters.children)b.setAttribute('aria-pressed',b===btn);
  items.forEach(card=>card.hidden=btn!==filters.firstElementChild&&card.dataset.cat!==btn.firstChild.textContent.trim())
 }
 for(const btn of filters.children)btn.onclick=()=>filter(btn);
 function linked(){
  const card=items.find(c=>'#'+c.id===location.hash);
  if(!card)return;
  filter(filters.firstElementChild);card.scrollIntoView();open(card);
  history.replaceState(null,'',location.pathname+location.search)
 }
 addEventListener('hashchange',linked);linked()
})();