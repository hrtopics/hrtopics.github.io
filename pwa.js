(()=>{
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
const home=location.pathname==='/app.html';
const by=id=>document.getElementById(id);
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{if(home)by('connection').textContent='Oflayn rejim aktivləşmədi.'});
let promptEvent;
const install=document.querySelector('[data-install]');
function installed(){if(install)install.hidden=true;if(by('hpBanner'))by('hpBanner').remove()}
if(standalone)installed();
if(install&&!standalone){
 addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();promptEvent=ev});
 addEventListener('appinstalled',installed);
 install.onclick=async()=>{
 if(promptEvent){const ev=promptEvent;promptEvent=null;try{await ev.prompt();await ev.userChoice;return}catch{}}
 let dialog=by('hpHelp');
 if(!dialog){
 dialog=document.createElement('dialog');dialog.id='hpHelp';
 dialog.style.cssText='width:min(90vw,390px);padding:24px;border:0;border-radius:20px;color:#17244a;font:16px/1.5 system-ui';
 dialog.innerHTML='<strong>HR Points-i quraşdır</strong><p>Android · Saytı Chrome-da aç. ⋮ menyusundan “Əsas ekrana əlavə et” seç və quraşdırmanı təsdiqlə.</p><p>iPhone · Safari-də “Paylaş” düyməsinə toxun, “Əsas ekrana əlavə et” seç və təsdiqlə.</p><p>Kompüter · Chrome və ya Edge menyusunda tətbiqi quraşdırma seçimini axtar.</p><form method="dialog"><button>Bağla</button></form>';
 document.body.append(dialog)}
 dialog.showModal()
 }}
const read=k=>{try{const a=JSON.parse(localStorage.getItem(k));return Array.isArray(a)?a:[]}catch{return []}};
const key='hp.results.v1';
window.hpSave=(title,score,total)=>{
 try{localStorage.setItem(key,JSON.stringify([{title,score,total,date:new Date().toLocaleDateString('az-AZ')},...read(key)].slice(0,20)))}catch{const msg=document.createElement('p');msg.textContent='Nəticə bu cihazda saxlanmadı.';(by('question')||document.body).append(msg)}
};
if(home){
 function refresh(){
 for(const k of ['hr','emek']){
 const n=read('hrCourse.v1.'+k).slice(0,4).filter(x=>x===4||x===5).length;
 by('count-'+k).textContent=n+'/4';by('p-'+k).value=n}
 by('certs').textContent=read('hrRecords').length+' →';
 const list=by('results');list.replaceChildren();
 for(const item of read(key).slice(0,20)){
 if(!item?.title)continue;
 const li=document.createElement('li');li.textContent=[item.date,item.title,item.score+'/'+item.total].join(' · ');list.append(li)}
 if(!list.childElementCount)list.textContent='Hələ tamamlanmış test yoxdur.'
 }
 function online(){by('connection').textContent=navigator.onLine?'':'Oflayn rejim · Videolar və xarici keçidlər üçün internet lazımdır.'}
 refresh();online();addEventListener('pageshow',refresh);addEventListener('storage',refresh);addEventListener('online',online);addEventListener('offline',online)
}
if(!standalone&&!home)return;
if(standalone)document.querySelectorAll('a[href="/"]').forEach(a=>a.href='/app.html');
const style=document.createElement('style');
style.textContent='@media screen{body{padding-bottom:calc(92px + env(safe-area-inset-bottom))!important}#hpDock{position:fixed;bottom:0;left:0;right:0;max-width:720px;margin:auto;display:flex;background:white;box-shadow:0 -4px 22px #12235612;z-index:9999;padding:7px 0 calc(7px + env(safe-area-inset-bottom));border-radius:18px 18px 0 0}#hpDock a{flex:1;display:grid;justify-items:center;gap:4px;padding:6px 0;color:#536080;font:600 11px system-ui;text-decoration:none}#hpDock a[aria-current]{color:#304ee2;background:#eef1ff;border-radius:14px}#hpDock svg{width:21px;height:21px}}@media print{#hpDock,#hpBanner{display:none!important}}';
document.head.append(style);
const dock=document.createElement('div');dock.id='hpDock';dock.setAttribute('role','navigation');dock.setAttribute('aria-label','Mobil menyu');
for(const [href,label,d] of [
['/app.html','Ana səhifə','M3 10L12 3 21 10V21H15V14H9V21H3Z'],
['/telimler.html','Təlimlər','M2 5Q8 3 12 6Q16 3 22 5V20Q16 18 12 21Q8 18 2 20ZM12 6V21'],
['/testler.html','Testlər','M4 3H20V21H4ZM7 12L11 16 17 8'],
['/kalkulyatorlar.html','Hesabla','M4 2H20V22H4ZM7 7H17M8 12H9M15 12H16M8 17H9M15 17H16'],
['/app.html#men','Nəticələr','M4 20V13H7V20ZM11 20V4H14V20ZM18 20V9H21V20Z']]){
 const a=document.createElement('a');a.href=href;a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'+label;dock.append(a)}
document.body.append(dock);
function active(){for(const a of dock.children){if(a.pathname===location.pathname&&a.hash===(home&&location.hash==='#men'?'#men':''))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}}
active();addEventListener('hashchange',active)
})();