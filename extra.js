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
if(!$('toolsNav'))return;
$('theme').onclick=()=>save('night',document.documentElement.classList.toggle('night'));
$('burger').onclick=()=> $('burger').setAttribute('aria-expanded',$('toolsNav').classList.toggle('opened'));
const lang=cache('ui','az');
$('language').value=lang;
function translate(){
 const k=['az','en','ru'].indexOf($('language').value);
 document.querySelectorAll('[data-ui]').forEach(n=>n.textContent=n.dataset.ui.split('|')[k]);
 $('searchAll').placeholder=['Saytda axtar','Search site','Поиск'][$('language').selectedIndex];
}
translate();$('language').onchange=()=>{save('ui',$('language').value);translate()};
const pages=[...document.querySelectorAll('#toolsNav a')].map(a=>[a.dataset.ui,a.pathname]);
function rows(dest,arr){dest.replaceChildren();for(const [name,path] of arr){let a=node('a',(name.split('|')[$('language').selectedIndex]||name.split('|')[0])+' ↗',dest);a.href=path;a.className='row';a.target='_blank';a.rel='noopener'}}
let links=pages.slice(),articles=[];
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
 node('h2',sum+' / 50 · '+sum*2+'%',area);
 node('p','Hər istiqamət üzrə 5 sual. Aşağı nəticəli mövzular üçün tövsiyə olunan oxu materiallarını açın.',area);
 const slugs=['ilk-90-gun','liderlik-uslublari-ve-onlarin-effektiv-oldugu-ve-olmadigi-situasiyalar','musahibe-meyarlari','ilk-30-gun','geribildirim','telimin-neticesi','is-yuku','is-yuku','isci-sorgusu','bilik-oturulmesi'];
 const books=[1,5,3,0,10,1,2,0,16,17];
 scores.forEach((s,i)=>{
 const d=node('div','',area);d.className='skill';node('b',topics[i]+' · '+s*20+'%',d);
 const bar=node('progress','',d);bar.max=5;bar.value=s;
 if(s<4){
 const a=node('a','Məqalə ↗',d);a.href='/blog/'+slugs[i]+'.html';a.target='_blank';
 const b=node('a',' · Kitab ↗',d);b.href='/kitabxana.html#book'+books[i];b.target='_blank';
 const r=node('a',' · Test ↗',d);r.href='/testler.html?topic='+i;r.target='_blank'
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
 set=shuffled(tests.flatMap((l,t)=>shuffled(l).slice(0,5).map(q=>[...q,t,shuffled(q[1].map((_,i)=>i))])));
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
document.querySelectorAll('#toolsNav details').forEach(menu=>menu.ontoggle=()=>{if(menu.open)for(const n of document.querySelectorAll('#toolsNav details'))if(n!==menu)n.open=false});
document.addEventListener('click',e=>{if(!e.target.closest('#toolsNav'))for(const n of document.querySelectorAll('#toolsNav details'))n.open=false;if(!e.target.closest('.find'))document.querySelector('#found')?.replaceChildren()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){for(const n of document.querySelectorAll('#toolsNav details'))n.open=false;document.querySelector('#found')?.replaceChildren()}});
