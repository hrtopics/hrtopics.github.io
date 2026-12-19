(()=>{
'use strict';
const $=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>Array.from(p.querySelectorAll(s));
const style=document.createElement('style');
style.textContent=`
.hp-wrap{display:flex;flex-direction:column;min-width:0;gap:8px}
.hp-wrap>a{flex:1}
.hp-wrap:has(>a[hidden]){display:none}
button.hp-share{display:inline-flex;align-items:center;justify-content:center;gap:8px;align-self:flex-start;font:700 15px/1.25 Arial,sans-serif;border:1px solid #c6d1fb;border-radius:22px;background:#eff3ff;color:#233fc2;min-height:42px;padding:9px 16px;margin:12px 0 0;cursor:pointer;width:auto;letter-spacing:normal}
.hp-wrap>button.hp-share{margin:0}
.clip>button.hp-share{width:100%;margin-top:18px}
button.hp-share:hover:not(:disabled){background:#263fc7;color:white}
.hp-share svg{width:18px;height:18px}
dialog.hp-pop{font:16px/1.45 Arial,sans-serif;box-sizing:border-box;width:min(440px,94vw);max-height:89vh;overflow:auto;padding:22px;border:none;border-radius:22px;color:#142044;background:white;text-align:left;margin:auto;box-shadow:0 18px 65px #0a143c45}
.hp-pop::backdrop{background:#09143799}
.hp-pop [hidden]{display:none!important}
.hp-pop .hp-head{display:flex;align-items:center;justify-content:space-between;gap:12px}
.hp-pop strong{font-size:23px;color:#142044}
.hp-pop p{font:16px/1.45 Arial,sans-serif;margin:12px 0;overflow-wrap:anywhere;color:#36456b}
.hp-pop :is(button,a,input){box-sizing:border-box;width:100%;display:flex;align-items:center;gap:12px;border:1px solid #dbe1f1;background:white;color:#162755;border-radius:13px;padding:12px 14px;font:700 16px/1.3 Arial,sans-serif;text-decoration:none;margin:8px 0;text-align:left;min-height:46px;cursor:pointer}
.hp-pop button:hover:not(:disabled),.hp-pop a:hover{background:#eef2ff;color:#213dab}
.hp-pop :disabled{opacity:.65;cursor:wait}
.hp-pop .hp-close{width:42px;min-height:42px;justify-content:center;margin:0;padding:0;font-size:25px}
.hp-pop input{font-size:14px;font-weight:400;cursor:text}
.hp-pop i{background:#e9eeff;color:#2444bf;font:700 18px Arial;width:30px;height:30px;border-radius:9px;display:grid;place-items:center}
.hp-pop .hp-in{background:#0966bf;color:white}
.hp-pop .hp-ig{background:linear-gradient(35deg,#d84818,#b51c75,#673bcb);color:white}
.hp-pop [role=status]{font-size:14px;color:#2543b5;margin:8px 0 0}
.hp-pop [role=status]:empty{display:none}
.hp-pop :focus-visible,.hp-share:focus-visible{outline:3px solid #f5af00;outline-offset:2px}
@media print{.hp-share,.hp-pop{display:none!important}}
`;
document.head.append(style);
const d=document.createElement('dialog');
d.className='hp-pop';d.setAttribute('aria-labelledby','hp-heading');
d.innerHTML=`<div class="hp-head"><strong id="hp-heading">Paylaş</strong><button class="hp-close" aria-label="Bağla" autofocus>×</button></div>
<p id="hp-name"></p>
<div id="hp-options">
<a id="hp-li" target="_blank" rel="noopener noreferrer"><i class="hp-in" aria-hidden="true">in</i>LinkedIn-də paylaş ↗</a>
<button id="hp-inst"><i class="hp-ig" aria-hidden="true">◎</i>Instagram üçün hazırla</button>
<button id="hp-native"><i aria-hidden="true">↗</i>Digər tətbiqlər</button></div>
<div id="hp-media" hidden><p id="hp-how"></p>
<button id="hp-send" hidden>Paylaşım menyusunu aç</button>
<a id="hp-save" hidden download>Faylı endir ↓</a>
<a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">Instagram-ı aç ↗</a>
<button id="hp-back">← Digər seçimlər</button></div>
<button id="hp-copy"><i aria-hidden="true">⧉</i>Keçidi kopyala</button>
<input aria-label="Paylaşım keçidi" readonly hidden><p role="status"></p>`;
document.body.append(d);
const ui=id=>$('#hp-'+id,d),status=$('[role=status]',d),field=$('input',d);
let item,blobUrl,request;
function reset(){
 if(request)request.abort();
 if(blobUrl)URL.revokeObjectURL(blobUrl);
 request=blobUrl=null;
 ui('media').hidden=field.hidden=ui('send').hidden=ui('save').hidden=true;
 ui('options').hidden=false;status.textContent='';
 ui('send').onclick=null;ui('save').removeAttribute('href');
}
$('.hp-close',d).onclick=()=>d.close();
d.addEventListener('close',reset);
d.onclick=e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}};
ui('back').onclick=()=>{reset();ui('inst').focus()};
ui('copy').onclick=async()=>{
 const link=item.url;
 try{await navigator.clipboard.writeText(link);status.textContent='Keçid kopyalandı.'}
 catch{field.value=link;field.hidden=false;field.focus();field.select();status.textContent='Seçilmiş keçidi kopyalayın.'}
};
async function send(data){
 try{await navigator.share(data)}
 catch(e){if(e.name!=='AbortError')status.textContent=data.files?'Faylı endirib tətbiqə əlavə edin.':'Keçidi kopyalayıb paylaşın.'}
}
ui('native').hidden=typeof navigator.share!=='function';
ui('native').onclick=()=>send({title:item.title,url:item.url});
function story(title){
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
 const c=canvas.getContext('2d');
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function circle(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
 function line(t,y,size,color){c.fillStyle=color;c.font='bold '+size+'px Arial';c.fillText(t,88,y,904)}
 rect(0,0,1080,1920,'#142044');circle(966,0,476,'#304ee2');circle(966,0,290,'#142044');
 rect(88,226,119,13,'#ffcc51');line('HR Points',340,68,'white');
 let size=92,lines;
 do{
  lines=[];c.font='bold '+size+'px Arial';
  for(const word of title.split(/\s+/)){
   const i=lines.length-1;
   if(i>=0&&c.measureText(lines[i]+' '+word).width<=904)lines[i]+=' '+word;else lines.push(word);
  }
  if(lines.length*size*1.18<=814)break;size-=4;
 }while(size>=36);
 lines.forEach((t,i)=>line(t,960+(i-(lines.length-1)/2)*size*1.18,size,'white'));
 circle(90,1930,416,'#304ee2');circle(90,1930,228,'#ffcc51');
 line('@hrpoints',1550,48,'#ffcc51');
 return new Promise((ok,fail)=>canvas.toBlob(b=>b?ok(b):fail(Error()),'image/png'));
}
ui('inst').onclick=async()=>{
 const {src,title}=item,video=src&&src.endsWith('.mp4'),kind=video?'Videonu':'Şəkli';
 const ctrl=request=new AbortController();
 ui('options').hidden=true;ui('media').hidden=false;ui('back').focus();
 status.textContent='';ui('how').textContent='Fayl hazırlanır…';
 const save=ui('save'),btn=ui('send');
 save.textContent=kind+' endir ↓';
 if(src){save.href=src;save.download=src.split('/').pop();save.hidden=false}
 try{
  let blob;
  if(src){
   const res=await fetch(src,{signal:ctrl.signal});
   if(!res.ok)throw Error();
   blob=await res.blob();
   if(!/^(image\/(png|jpeg|webp)|video\/mp4)$/.test(blob.type))throw Error();
  }else blob=await story(title);
  if(ctrl.signal.aborted)return;
  if(!src){save.href=blobUrl=URL.createObjectURL(blob);save.download='HR-Points-Story.png';save.hidden=false}
  let can=false;
  if(navigator.share&&navigator.canShare&&window.File){
   const files=[new File([blob],save.download,{type:blob.type})];
   can=navigator.canShare({files});
   if(can){btn.hidden=false;btn.onclick=()=>send({files})}
  }
  ui('how').textContent=(can?'Paylaşım menyusundan Instagram-ı seçin. Siyahıda yoxdursa, faylı endirib Instagram-a yükləyin. ':kind+' endirin və Instagram-da yeni paylaşım yaradarkən seçin. ')+'Hekayəyə keçid əlavə etmək üçün linki kopyalayın və “Link” stikerinə yapışdırın.';
 }catch(e){if(!ctrl.signal.aborted)ui('how').textContent=src?'Faylı aşağıdakı keçiddən endirib Instagram-a yükləyin.':'Şəkil hazırlamaq alınmadı. Keçidi kopyalayıb Instagram-da paylaşın.'}
};
function add(target,resolve,after=false){
 if(!target)return;
 const b=document.createElement('button');b.type='button';b.className='hp-share';
 b.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4"/></svg>Paylaş';
 b.setAttribute('aria-haspopup','dialog');
 const initial=resolve();
 if(!initial||!initial[1])return;
 b.setAttribute('aria-label','Paylaş · '+initial[0]);
 b.onclick=()=>{
  const [title,link,src]=resolve(),url=new URL(link,location.href);
  if(!['https:','http:'].includes(url.protocol))return;
  reset();item={title:title.trim(),url:url.href,src:src&&new URL(src,location.href).origin===location.origin?src:null};
  ui('name').textContent=item.title;
  ui('li').href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(item.url);
  d.showModal();
 };
 if(after)target.after(b);else target.append(b);
}
function init(){
 const page=location.pathname.split('/').pop(),title=document.title.split('|')[0].trim();
 all('.clip').forEach(el=>add(el,()=>[$('h2',el).textContent,'/videolar.html#'+el.id,$('video source',el)?.src]));
 all('a.card,a.book,a.filmTile').forEach(a=>{
  const wrap=document.createElement('div');wrap.className='hp-wrap';
  wrap.style.gridColumn=a.style.gridColumn;
  a.before(wrap);wrap.append(a);
  if(a.matches('.book,.card'))new MutationObserver(()=>wrap.hidden=a.hidden).observe(a,{attributes:true,attributeFilter:['hidden']});
  wrap.hidden=a.hidden;
  add(wrap,()=>[$('h3,strong',a)?.textContent||a.textContent,a.href,a.dataset.shareFile]);
 });
 const article=$('article');
 if(article)add(article,()=>[$('h1',article)?.textContent||title,location.pathname]);
 all('.igItem').forEach(el=>add($('.igActions',el),()=>[$('h3',el).textContent,$('.igOpen',el).href,$('img',el).src]));
 const albums=$('#albums');
 function albumButtons(){
  all('#albums .album').forEach(a=>{
   if($('.hp-share',a))return;
   const h=$('h3',a);if(h)add(h.parentElement,()=>[h.textContent,$('a.sheets',a).href,$('img',a)?.src]);
  });
 }
 if(albums){albumButtons();new MutationObserver(albumButtons).observe(albums,{childList:true})}
 if(location.pathname.startsWith('/images/'))all('body>img').forEach((im,i)=>{
  im.id=im.id||'slayd-'+(i+1);
  add(im,()=>[im.alt||title,location.pathname+'#'+im.id,im.src],true);
 });
 all('.album .shelf').forEach(s=>add(s.nextElementSibling,()=>['HR kitabxanası','/kitabxana.html']));
 all('#library .row').forEach(a=>add(a,()=>[a.textContent.replace(/[↓↗]/g,'').trim(),a.href],true));
 all('#library details,#case-studies details,#posts details').forEach((el,i)=>{
  el.id=el.id||'material-'+(i+1);
  add(el,()=>[$('summary',el).textContent,location.pathname+'#'+el.id]);
 });
 if(/^#(?:slayd|material)-\d+$/.test(location.hash)){
  const el=document.getElementById(location.hash.slice(1));
  if(el){if(el.tagName==='DETAILS')el.open=true;el.scrollIntoView()}
 }
 const courses=$('#courses');
 function courseButtons(){
  const cards=all('#courses .grid>.box');
  for(const box of cards){
   const a=$('a.courseMore[href*="kurs="],a[href*="kurs="]',box);
   if(a&&!$('.hp-share',box))add(box,()=>[$('h2,h3',box)?.textContent||title,a.href]);
  }
  if((!cards.length||!cards.some(box=>$('a[href*="kurs="]',box)))&&!$('.hp-share',courses)){
   const q=new URLSearchParams(location.search);
   const kurs=q.get('kurs'),mod=q.get('modul');
   const link='/telimler.html'+(['hr','emek'].includes(kurs)?'?kurs='+kurs+(/^[1-4]$/.test(mod)?'&modul='+mod:''):'');
   add(courses,()=>[document.title.split('|')[0].trim(),link]);
  }
 }
 if(courses){courseButtons();new MutationObserver(courseButtons).observe(courses,{childList:true})}
 const topic=$('#topic');
 if(topic)add($('#quiz .box'),()=>[topic.selectedOptions[0]?.textContent.split(' · ')[0]||'HR testləri','/testler.html?topic='+topic.selectedIndex+'#quiz']);
 if($('#calc')){
  add($('#staj'),()=>['Əmək stajı kalkulyatoru','/kalkulyatorlar.html#staj']);
  add($('#calc'),()=>['HR kalkulyatorları','/kalkulyatorlar.html']);
 }
 if(page==='xeberler.html')all('main .box').forEach(box=>{
  const a=$('a[href]',box);if(a)add(box,()=>[$('h3',box)?.textContent||title,a.href]);
 });
 if(['senedler.html','luget.html','musahibe.html','cv.html','panel.html','sinaq.html','qanun.html'].includes(page))add($('main section'),()=>[title,location.pathname]);
}
document.addEventListener('DOMContentLoaded',init,{once:true});
})();
