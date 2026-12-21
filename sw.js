const version='hrpoints-mobile-3';
const assets=["/blog/suni-intellekt-vaxt.html","/charts.js","/charts.css","/charts/telim.png","/charts/secim.png","/charts/vakansiya.png","/charts/bacariqlar.png","/charts/qalma.png","/charts/enps.png","/charts/is-yerleri.png","/charts/matris.png","/charts/kanallar.png","/albums.js","/analizler.html","/blog/bacariq-matrisi.html","/blog/bilik-oturulmesi.html","/blog/geribildirim.html","/blog/ilk-30-gun.html","/blog/ilk-90-gun.html","/blog/insan-resurslarinin-teskilati-idareetmede-istirak-seviyyesi.html","/blog/is-yuku.html","/blog/isci-sorgusu.html","/blog/liderlik-uslublari-ve-onlarin-effektiv-oldugu-ve-olmadigi-situasiyalar.html","/blog/musahibe-meyarlari.html","/blog/telimin-neticesi.html","/blog/vakansiya-muddeti.html","/courses.css","/courses.js","/cv.css","/cv.html","/cv.js","/ders.html","/extra.js","/hr.js","/icon.svg","/index.html","/infographics.json","/infoqrafikalar.html","/kalkulyatorlar.html","/kitabxana.html","/luget.html","/meqaleler.html","/musahibe.html","/panel.html","/platform.css","/qanun.html","/qr.js","/senedler.html","/sertifikat.html","/share.js","/sinaq.html","/staj.js","/style.css","/telimler.html","/terms.txt","/testler.html","/topic-bank.js","/videolar.html","/videos.css","/xeberler.html","/yoxla.html","/manifest.webmanifest","/app.html","/pwa.js","/app-192.png","/app-512.png","/app-180.png","/app-mask.png"];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('hrpoints-mobile-')&&k!==version)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||r.headers.has('range')||u.origin!==location.origin)return;
 const path=u.pathname==='/'?'/index.html':u.pathname;
 if(!assets.includes(path)){
 if(r.mode==='navigate')e.respondWith(fetch(r).catch(()=>new Response('<html lang="az"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><p>Bu səhifə üçün internet bağlantısı lazımdır.</p><a href="/app.html">HR Points</a></html>',{headers:{'Content-Type':'text/html;charset=utf-8'}})));
 return}
 const network=fetch(r,{cache:'no-cache'});
 e.waitUntil(network.then(async response=>{
 if(response.ok&&!response.redirected&&response.type==='basic'){
 const copy=response.clone();await (await caches.open(version)).put(path,copy)}
 }).catch(()=>{}));
 e.respondWith((async()=>{
 try{const response=await network;if(response.status<500)return response}catch{}
 return (await (await caches.open(version)).match(path))||Response.error()
 })())
});