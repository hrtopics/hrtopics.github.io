(()=>{
const $=id=>document.getElementById(id),page=location.pathname.split('/').pop()||'index.html';
const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/ə/g,'e');
const get=async file=>{const r=await fetch('/'+file);if(!r.ok)throw Error(file);return r.text()};
const cache=(key,def)=>{try{return JSON.parse(localStorage.getItem(key))??def}catch{return def}};
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
function node(tag,t,root){const n=document.createElement(tag);n.textContent=t;root.append(n);return n}
const hist=cache('hrVisits',{});
hist[location.pathname]=(hist[location.pathname]||0)+1;save('hrVisits',hist);
document.documentElement.classList.toggle('night',cache('night',false));
const back=$('goBack');
if(back){
 const k=Math.max(0,['az','en','ru'].indexOf(cache('ui','az')));
 for(const a of back.parentElement.querySelectorAll('[data-ui]'))a.textContent=a.dataset.ui.split('|')[k];
 back.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
  const nav=window.navigation;
  const previous=nav?.currentEntry ? nav.entries()[nav.currentEntry.index-1]?.url : document.referrer;
  if(previous && new URL(previous,location.href).origin===location.origin && history.length>1){
   e.preventDefault();history.back();
  }
 });
}
if(!$('toolsNav'))return;
$('theme').onclick=()=>save('night',document.documentElement.classList.toggle('night'));
const nav=$('toolsNav'),mast=$('mast'),groups=[...nav.querySelectorAll('details')],compact=matchMedia('(max-width:1160px)');
const paths={
 videolar:'M2 4h20v16H2ZM10 8l6 4-6 4Z',
 cv:'M4 2h16v20H4ZM14 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0M8 15q4-6 8 0M8 18h8',
 look:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 burger:'M3 5h18M3 12h18M3 19h18',
 theme:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
 insta:'M8 2h8q6 0 6 6v8q0 6-6 6H8q-6 0-6-6V8q0-6 6-6ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M17.5 6.5h.1',
 award:'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7M18 5h4q0 7-5 7M12 15v6M8 21h8',
 telimler:'M1 8l11-5 11 5-11 5ZM5 10v7q7 5 14 0v-7M22 9v7',
 testler:'M4 3h16v18H4ZM8 11l3 3 5-6',
 sinaq:'M21 13a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 13l4-5M10 1h4',
 musahibe:'M3 4h18v13H9l-6 4ZM7 9h10M7 13h5',
 yoxla:'M3 12a9 9 0 1 0 3-7L3 8M3 3v5h5M12 7v6l4 2',
 kalkulyatorlar:'M4 2h16v20H4ZM8 6h8M8 11h1m6 0h1M8 16h1m6 0h1',
 panel:'M3 3h7v10H3ZM14 3h7v5h-7ZM3 17h7v4H3ZM14 12h7v9h-7Z',
 senedler:'M5 2h10l5 5v15H5ZM14 3v5h5M9 12h7M9 16h5',
 analizler:'M3 3v18h18M6 15l5-6 4 3 6-7M16 5h5v5',
 kitabxana:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 meqaleler:'M3 4h18v16H3ZM7 8h4v4H7ZM15 8h2M15 12h2M7 16h10',
 infoqrafikalar:'M10 3a9 9 0 1 0 11 11H10ZM14 2v8h8a9 9 0 0 0-8-8Z',
 luget:'M4 4h16v16H4ZM7 15l3-7 3 7M8 13h4M16 9v6',
 qanun:'M12 2v19M7 21h10M3 6h18M6 6l-4 9h8ZM18 6l-4 9h8Z'
};
function icon(n,key){
 n.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>');
}
for(const k of ['look','theme','burger','insta'])icon($(k),k);
function decorate(){
 icon($('award'),'award');
 for(const a of nav.querySelectorAll('details a'))icon(a,a.pathname.slice(1,-5));
}
for(const a of mast.querySelectorAll('a[data-ui]'))if(a.pathname===location.pathname)a.setAttribute('aria-current','page');
function closeGroups(except){for(const d of groups)if(d!==except)d.open=false}
function search(open){
 $('finder').hidden=!open;$('look').setAttribute('aria-expanded',open);
 if(open){menu(false);$('searchAll').focus()}
}
function menu(open){
 mast.classList.toggle('expanded',open);$('burger').setAttribute('aria-expanded',open);closeGroups();
 if(open)search(false)
}
$('burger').onclick=()=>menu(!mast.classList.contains('expanded'));
$('look').onclick=()=>search($('finder').hidden);
for(const d of groups){
 let timer;
 d.onpointerenter=e=>{clearTimeout(timer);if(!compact.matches&&e.pointerType==='mouse'){closeGroups(d);search(false);d.open=true}};
 d.onpointerleave=e=>{if(!compact.matches&&e.pointerType==='mouse')timer=setTimeout(()=>{if(!d.querySelector(':focus-visible'))d.open=false},160)};
 d.querySelector('summary').onclick=e=>{
  e.preventDefault();closeGroups(d);search(false);
  d.open=(!compact.matches&&e.detail&&matchMedia('(hover:hover)').matches)?true:!d.open;
 };
}
function dismiss(){menu(false);search(false)}
compact.onchange=dismiss;
window.addEventListener('pageshow',dismiss);
mast.addEventListener('click',e=>{if(e.target.closest('a'))dismiss()});
document.addEventListener('click',e=>{if(!mast.contains(e.target))dismiss()});
document.addEventListener('focusin',e=>{if(!mast.contains(e.target))dismiss();else if(!compact.matches)closeGroups(e.target.closest('details'))});
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape')return;
 const d=groups.find(n=>n.open);
 if(!$('finder').hidden){search(false);$('look').focus()}
 else if(d){d.open=false;d.querySelector('summary').focus()}
 else if(mast.classList.contains('expanded')){menu(false);$('burger').focus()}
});

const lang=cache('ui','az');
$('language').value=lang;
function translate(){
 const k=['az','en','ru'].indexOf($('language').value);
 document.querySelectorAll('[data-ui]').forEach(n=>n.textContent=n.dataset.ui.split('|')[k]);
 decorate();
 $('searchAll').placeholder=['Saytda axtar','Search site','Поиск'][$('language').selectedIndex];
}
translate();$('language').onchange=()=>{save('ui',$('language').value);translate()};
const pages=[...document.querySelectorAll('#toolsNav a,#award')].map(a=>[a.dataset.ui,a.pathname]);
function rows(dest,arr){dest.replaceChildren();for(const [name,path] of arr){let a=node('a',(name.split('|')[$('language').selectedIndex]||name.split('|')[0])+' ↗',dest);a.href=path;a.className='row';a.rel='noopener'}}
let links=pages.concat([['Müsahibədə nə deyim? · Video','/videolar.html#musahibe'],['HR biliyini sına! · Video','/videolar.html#test']]),articles=[];
async function load(){
 const doc=async file=>new DOMParser().parseFromString(await get(file),'text/html');
 const [a,b]=await Promise.all([doc('meqaleler.html'),doc('kitabxana.html')]);
 articles=[...a.querySelectorAll('.card')].map(c=>[c.querySelector('h3').textContent,'/'+c.getAttribute('href').replace(/^\.\//,'')]);
 links.push(...articles,...[...b.querySelectorAll('.book')].map(c=>[c.querySelector('h3').textContent,c.href]));
 get('terms.txt').then(v=>{for(const l of v.trim().split('\n'))if(!l.startsWith('#')){const [en,az]=l.split('|');links.push([en+' · '+az,'/luget.html?q='+encodeURIComponent(en)])}$('searchAll').oninput()}).catch(console.warn);
 if($('stats')){
 let values=[articles.length,window.hrBank.tests.flat().length,b.querySelectorAll('.book').length,document.querySelectorAll('#metric option').length+1+document.querySelectorAll('#extraMetric option').length];
 const start=performance.now();function frame(t){const f=Math.min(1,Math.max(0,(t-start)/900));document.querySelectorAll('#stats b').forEach((x,i)=>x.textContent=Math.round(values[i]*(1-(1-f)**3)));if(f<1)requestAnimationFrame(frame)}requestAnimationFrame(frame);
 rows($('fresh'),articles.slice(0,3));
 }
 if($('popular')){
 function refresh(){const data=cache('hrVisits',{});rows($('popular'),articles.filter(x=>data[x[1]]).sort((a,b)=>data[b[1]]-data[a[1]]).slice(0,4));if(!$('popular').children.length)$('popular').textContent='Məqalə oxuduqdan sonra siyahı burada görünəcək.';$('visits').textContent=Object.values(data).reduce((a,b)=>a+b,0)+' səhifə baxışı · yalnız bu brauzerdə'}
 refresh();window.addEventListener('storage',refresh);$('forget').onclick=()=>{save('hrVisits',{});refresh()};
 }
 $('searchAll').oninput();
}
$('searchAll').oninput=()=>{const q=fold($('searchAll').value.trim()),list=q?links.filter(x=>fold(x[0]).includes(q)).slice(0,12):[];rows($('found'),list);if(q&&!list.length)$('found').textContent='Nəticə tapılmadı.'};
$('searchAll').onfocus=()=>$('searchAll').oninput();load().catch(console.warn);
if($('terms'))get('terms.txt').then(data=>{
 let group;const all=[];
 for(const line of data.trim().split('\n')){
 if(line.startsWith('#')){group=line.slice(1);$('group').add(new Option(group));continue}
 const [en,az,desc]=line.split('|');all.push({en,az,group,desc})}
 function filter(){const out=$('terms');out.replaceChildren();const list=all.filter(a=>(!$('group').value||a.group===$('group').value)&&fold(a.en+' '+a.az).includes(fold($('word').value.trim())));$('hits').textContent=list.length+' termin';for(const a of list){let d=node('div','',out);node('small',a.group,d);node('h3',a.en,d);node("strong",a.az,d);node("p",a.desc,d)}}
 $('word').value=new URLSearchParams(location.search).get('q')||'';
 $('group').onchange=$('word').oninput=filter;filter()
});
const num=n=>n.toLocaleString('de-DE',{maximumFractionDigits:2}).replaceAll('.',' ');
const round=x=>Math.round(x*100+1e-7)/100;
function pay(g){
 const tax=round(g<=2500?Math.max(0,g-200)*.03:g<=8000?75+(g-2500)*.1:625+(g-8000)*.14);
 const social=round(g<=200?g*.03:6+(g-200)*.1),health=round(Math.min(g,2500)*.02+Math.max(0,g-2500)*.005),job=round(g*.005);
 return [round(g-tax-social-health-job),tax,social,health,job];
}
function wages(reverse,v){
 let g=v;
 if(reverse){
 let lo=v<=pay(2500)[0]?0:2500.01,hi=lo?Math.max(8001,v*2):2500;
 for(let i=0;i<50;i++){let mid=(lo+hi)/2;if(pay(mid)[0]<v)lo=mid;else hi=mid}g=round(hi);
 }
 const [net,t,s,h,j]=pay(g);
 return 'Brüt '+num(g)+' AZN · Xalis '+num(net)+' AZN\nGəlir vergisi '+num(t)+' · Sosial sığorta '+num(s)+' · Tibbi sığorta '+num(h)+' · İşsizlik '+num(j)+' AZN'+(reverse?'\nTəxmini uyğun brüt məbləğ göstərilir. 2500 AZN həddində güzəşt dəyişdiyi üçün birdən çox həll ola bilər.':'')
}
const wageNote='2026 · Özəl qeyri-neft-qaz sektoru, əsas iş yeri, standart 200 AZN güzəşti tətbiq edilən hallar. Əlavə güzəşt və tutulmalar daxil deyil.';
const leaveNote='Hesaba daxil edilən qazancın aylıq ortası ÷ 30,4 × ödənişli gün sayı. Tam işlənmiş ayları daxil edin (ən çox 12). Əmsallaşdırma və son əməkhaqqı ilə müqayisə ayrıca aparılmalıdır.';
const leave=(x,y,z)=>y>12||!Number.isInteger(y)||!Number.isInteger(z)?'Ay və gün tam ədəd, ay sayı 1–12 olmalıdır.':num(x/y/30.4*z)+' AZN · ilkin brüt hesab';
const metrics=[
 ['Brüt → Xalis',['Brüt maaş (AZN)'],[1500],x=>wages(false,x),wageNote],
 ['Xalis → Brüt',['Xalis maaş (AZN)'],[1200],x=>wages(true,x),wageNote],
 ['Məzuniyyət haqqı',['Qazancın cəmi (AZN)','Ay sayı','Ödənişli günlər'],[14400,12,21],leave,leaveNote],
 ['Məzuniyyət kompensasiyası',['Qazancın cəmi (AZN)','Ay sayı','Kompensasiya ediləcək günlər'],[14400,12,10],leave,leaveNote+' Gün sayını HR təsdiqləməlidir.'],
 ['Təlim ROI',['Maliyyə faydası (AZN)','Təlim xərci (AZN)'],[4500,3000],(x,y)=>num((x-y)/y*100)+'%','(Fayda − xərc) ÷ xərc × 100'],
 ['Ştat ehtiyacı · FTE',['Ümumi iş yükü (saat)','Bir ştatın faydalı vaxtı (saat)'],[350,140],(x,y)=>num(x/y)+' ştat ekvivalenti','Eyni dövr üzrə yük ÷ bir ştatın faydalı vaxtı'],
 ['Əmək məhsuldarlığı',['Hazır məhsul sayı','İş saatı'],[900,150],(x,y)=>num(x/y)+' vahid/saat','Məhsul sayı ÷ iş saatı'],
 ['eNPS',['Tərəfdar (9–10)','Neytral (7–8)','Tənqidçi (0–6)'],[55,25,20],(x,y,z)=>[x,y,z].every(Number.isInteger)&&x+y+z?num(100*(x-z)/(x+y+z))+' bal':'Cavab sayı müsbət, saylar tam olmalıdır.','Tərəfdar faizi − tənqidçi faizi. İşəgötürəni tövsiyə etmə meyli ölçülür.']
];
if($('calc')){
 const d=document.createElement('div');d.className='box';d.style.marginTop='24px';d.id='extra';
 d.innerHTML='<h3>Əməkhaqqı və HR hesablamaları</h3><label>Hesablama<select id="extraMetric"></select></label><div id="extraFields" class="grid"></div><output class="answer" id="extraAnswer"></output><p id="extraNote"></p><a href="/qanun.html">Hesablama mənbələri ↗</a>';
 $('calc').append(d);
 const m=$('extraMetric');metrics.forEach(a=>m.add(new Option(a[0])));
 function calculate(){let k=m.selectedIndex,v=[...$('extraFields').querySelectorAll('input')].map(a=>a.value.trim().replace(',','.'));
 $('extraAnswer').textContent=v.some((x,i)=>!/^\d{1,10}([.]\d{1,2})?$/.test(x)||(i===1&&k!==7&&!+x))?'Dəyərləri yoxlayın. Bölən sıfır ola bilməz.':metrics[k][3](...v.map(Number))}
 m.onchange=()=>{const [,labels,values,,note]=metrics[m.selectedIndex];$('extraFields').innerHTML=labels.map((l,i)=>'<label>'+l+'<input inputmode="decimal" value="'+values[i]+'"></label>').join('');$('extraNote').textContent=note;calculate()};
 d.oninput=e=>{if(e.target.tagName==='INPUT')calculate()};m.onchange();
 const toggle=node('label','',$('staj'));toggle.innerHTML='<input type="checkbox"> Yalnız dövlət qulluğu dövrlərini hesabla';
 toggle.onchange=()=>{if([...$('staj').querySelectorAll('input[type=text]')].some(n=>n.value)&&!confirm('Rejimi dəyişdikdə tarixlər silinəcək. Davam edirsiniz?')){toggle.firstChild.checked=!toggle.firstChild.checked;return}$('staj').querySelector('h3').textContent=toggle.firstChild.checked?'Dövlət qulluğu stajı · təqvim hesabı':'Əmək stajı kalkulyatoru';$('resetDates').click()};
 node('p','Rejimi dəyişəndə tarixlər silinir. Dövlət qulluğu üçün yalnız staja daxil olduğu təsdiqlənmiş dövrləri yazın. Xüsusi dövrlərin hüquqi uyğunluğu avtomatik müəyyən edilmir.',toggle.parentNode);
}
if($('exam')){
const {topics,tests,shuffled}=window.hrBank;
let pos,set,answers,end,timer;
const area=$('exam');
function button(label,action){const b=node('button',label,area);b.onclick=action;return b}
function finish(){
 clearInterval(timer);area.replaceChildren();
 const scores=topics.map(()=>0);
 set.forEach(([q,o,k,w,t],i)=>{if(answers[i]===k)scores[t]++});
 const sum=scores.reduce((a,b)=>a+b);
 window.hpSave?.('Sınaq imtahanı',sum,50);
 node('h2',sum+' / 50 · '+sum*2+'%',area);
 node('p','Hər istiqamət üzrə 5 sual. Aşağı nəticəli mövzular üçün tövsiyə olunan oxu materiallarını açın.',area);
 const slugs=['ilk-90-gun','liderlik-uslublari-ve-onlarin-effektiv-oldugu-ve-olmadigi-situasiyalar','musahibe-meyarlari','ilk-30-gun','geribildirim','telimin-neticesi','is-yuku','is-yuku','isci-sorgusu','bilik-oturulmesi'];
 const books=[1,5,3,0,10,1,2,0,16,17];
 scores.forEach((s,i)=>{
 const d=node('div','',area);d.className='skill';node('b',topics[i]+' · '+s*20+'%',d);
 const bar=node('progress','',d);bar.max=5;bar.value=s;
 if(s<4){
 const a=node('a','Məqalə ↗',d);a.href='/blog/'+slugs[i]+'.html';
 const b=node('a',' · Kitab ↗',d);b.href='/kitabxana.html#book'+books[i];
 const r=node('a',' · Test ↗',d);r.href='/testler.html?topic='+i;
 }
 });
 const details=node('details','',area);node('summary','Səhvlər və cavabsız suallar ('+(50-sum)+')',details);
 set.forEach(([q,o,k,w],i)=>{if(answers[i]!==k){node('strong',q,details);node('p','Düzgün cavab — '+o[k]+'. '+w,details)}});
 button('Yeni sınaq',startExam);button('Nəticəni çap et',()=>window.print())
}
function tick(){const left=Math.ceil((end-Date.now())/1000);if(left<=0)return finish();$('remaining').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')}
function display(){
 area.replaceChildren();
 const [q,o,k,w,t]=set[pos];node('b','',area).id='remaining';node('p',topics[t]+' · '+(pos+1)+' / 50',area);node('h3',q,area);
 for(const i of set[pos][5]){const b=button(o[i],()=>{answers[pos]=i;display()});b.className='choice '+(answers[pos]===i?'primary':'');b.setAttribute('aria-pressed',String(answers[pos]===i))}
 if(pos)button('← Geri',()=>{pos--;display()});
 if(pos<49)button('Növbəti →',()=>{pos++;display()});
 button('Bitir',()=>{if(confirm('Cavab sayı '+answers.filter(x=>x!==undefined).length+'/50. Sınağı bitirirsiniz?'))finish()});tick()
}
function startExam(){
 set=shuffled(tests.flatMap((l,t)=>window.hrBank.sample(l,5).map(q=>[...q,t,shuffled(q[1].map((_,i)=>i))])));
 pos=0;answers=[];end=Date.now()+45*60000;timer=setInterval(tick,1000);display()
}
button('Sınağa başla →',startExam).className='primary';
}
if($('dash')){
 const data=[[100,5,3,110],[102,6,4,110],[104,3,5,112],[102,7,2,112],[107,4,3,114],[108,5,2,114]];
 const names=['Yanvar','Fevral','Mart','Aprel','May','İyun'];
 function draw(){
 const i=$('month').selectedIndex;
 const [a,b,c,d]=data[i],end=a+b-c;
 const out=$('report');out.replaceChildren();
 if(c>a+b||d<end||!d||!a){out.textContent='Sayları yoxlayın. Ştat sayı işçi sayından az ola bilməz.';return}
 for(const [l,v] of [['Ayın sonu',end],['Dövriyyə',num(c/((a+end)/2)*100)+'%'],['Vakansiya',num((d-end)/d*100)+'%'],['Xalis artım',b-c]]){
 const div=node('div','',out);node('small',l,div);node('h3',v,div)}
 const chart=$('chart');chart.replaceChildren();const totals=data.map(([a,b,c])=>a+b-c);
 totals.forEach((x,j)=>{const d=node('div',names[j]+' · '+x,chart);const bar=node('progress','',d);bar.max=Math.max(...totals);bar.value=x});
 }
 names.forEach(n=>$('month').add(new Option(n)));
 $('month').onchange=()=>{const r=data[$('month').selectedIndex];document.querySelectorAll('#dash input').forEach((a,i)=>a.value=r[i]);draw()};
 $('dash').oninput=()=>{const v=[...document.querySelectorAll('#dash input')].map(x=>x.value);if(v.some(z=>!/^\d{1,7}$/.test(z))){$('report').textContent='Tam ədəd yazın.';$('chart').replaceChildren();return}const [a,b,c,d]=v.map(Number);if(!a||!d||c>a+b||d<a+b-c){$('report').textContent='Başlanğıc və ştat sayı müsbət olmalı, ayın sonundakı işçi sayı 0 ilə ştat sayı arasında qalmalıdır.';$('chart').replaceChildren();return}data[$('month').selectedIndex]=v.map(Number);$('chart').replaceChildren();draw()};
 $('month').onchange();
}
if($('interview')){
 const cases=[
 ['Münaqişə','İki şöbə eyni vakansiya üçün fərqli tələblər irəli sürdü. Nə etdiniz?','Şöbələrlə işin ilk 90 gününün nəticələrini razılaşdırdım. Tələbləri vacib və öyrədilə bilən bacarıqlara ayırdım. Nəticədə hər iki rəhbər vahid qiymətləndirmə cədvəlini qəbul etdi.'],
 ['Analitika','İşçi dövriyyəsi artdıqda hansı məlumatları araşdırardınız?','Əvvəl dövrü və orta işçi sayını yoxlayardım. Ayrılmaları staj və bölmə üzrə ayırıb əvvəlki dövrlə müqayisə edərdim. İlk aylarda ayrılanlar çoxdursa, uyğunlaşma görüşlərini araşdırardım.'],
 ['İşə qəbul','Vakansiyanı daha tez bağladığınız bir nümunə danışın.','Müsahibə tarixinin razılaşdırılması orta hesabla 7 gün çəkirdi. Rəhbərlərlə həftəlik vaxt ayırdıq. Növbəti beş seçimdə gözləmə 3 günə endi.'],
 ['Təlim','Təlim büdcəsini necə əsaslandırardınız?','Hesabat hazırlama vaxtını ölçər, kiçik qrupda sınaq keçirərdim. Qənaət olunan vaxtın dəyərini xərc ilə müqayisə edib səhv səviyyəsini də izləyərdim.'],
 ['Etika','Həmkarınız başqa əməkdaşın maaşını soruşur. Necə davranarsınız?','Fərdi məlumatı paylaşmaz, sorğunun məqsədini dəqiqləşdirərdim. Ehtiyac olduqda səlahiyyətli HR kanalını göstərərdim.']];
 let i=0;
 function show(){const d=$('interview');d.replaceChildren();let [cat,q,a]=cases[i];node('small',(i+1)+' / 5 · '+cat,d);node('h3',q,d);let t=node('textarea','',d);t.rows=6;t.placeholder='Vəziyyət, tapşırıq, addım və nəticəni qeyd edin…';let r=node('details','',d);node('summary','Nümunə cavabla müqayisə et',r);node('p',a,r);node('p','Öz addımınızı və nəticəni göstərdinizmi? Nümunə şərtidir. Cavabınızı şəxsi təcrübənizə uyğunlaşdırın.',r);node('button','Növbəti sual →',d).onclick=()=>{i=(i+1)%cases.length;show()}}
 show()
}
if($('checkID')){
 const lookup=()=>{const val=$('checkID').value.trim();const match=cache('hrRecords',[]).find(x=>x.id===val);$('lookup').textContent=match?[match.id,match.topic,match.date,match.score,'Bu brauzerdə yaradılmış yerli qeyd.'].join(' · '):'Bu brauzerdə qeyd tapılmadı. Sənədin həqiqiliyi təsdiqlənməyib.'};
 $('checkID').value=location.hash.slice(1);$('checkBtn').onclick=lookup;if($('checkID').value)lookup();
 for(const r of cache('hrRecords',[]))node('p',[r.id,r.topic,r.score,r.date].join(' · '),$('reg'));
 $('wipe').onclick=()=>{if(confirm('Bu brauzerdə sertifikat qeydləri silinsin?')){save('hrRecords',[]);location.reload()}}
}
})();
