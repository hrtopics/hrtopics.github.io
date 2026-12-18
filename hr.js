const el=id=>document.getElementById(id);
if(el("articles")){
const cards=[...document.querySelectorAll('#articles .card,#posts details')];
const normalize=s=>s.toLocaleLowerCase('az').replace(/[ıi]/g,'i').replace(/ə/g,'e').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o');
const tag=c=>c.querySelector('small').textContent.trim();
for(const t of new Set(cards.map(tag))) el('category').add(new Option(t,t));
function filter(){
  for(const c of cards) c.hidden=(el('category').value && tag(c)!==el('category').value)||!normalize(c.textContent).includes(normalize(el('search').value.trim()));
  el('empty').hidden=cards.some(c=>!c.hidden);
}
el('search').oninput=el('category').onchange=filter;

}
if(el("calc")){
const measures=[
 ['İşçi dövriyyəsi','Ayrılan işçi sayı','Orta işçi sayı',18,120,'%','Ayrılanlar ÷ orta işçi sayı × 100','Eyni dövrü seçin. Orta say üçün dövrün əvvəlindəki və sonundakı sayların ədədi ortasını götürə bilərsiniz.'],
 ['İşə çıxmama səviyyəsi','Planlaşdırılmamış itki (saat)','Planlaşdırılmış iş saatları',48,1600,'%','İtirilmiş saatlar ÷ planlaşdırılmış saatlar × 100','Planlı məzuniyyəti itirilmiş saatlara daxil etməyin.'],
 ['Bir işə qəbulun xərci','Ümumi işə qəbul xərci (AZN)','İşə qəbul edilənlərin sayı',3600,6,'AZN','Ümumi xərc ÷ işə qəbul edilənlərin sayı','Daxili və xarici xərcləri eyni dövr üzrə toplayın.'],
 ['Orta işə qəbul müddəti','Namizədlər üzrə günlərin cəmi','Təklifi qəbul edənlərin sayı',72,4,'gün','Təklif qəbul edilənədək günlərin cəmi ÷ namizəd sayı','Time to hire üçün hər namizədin seçim prosesinə daxil olduğu gündən təklifi qəbul etdiyi günədək təqvim günlərini hesablayın.'],
 ['Vakansiya səviyyəsi','Vakant ştat sayı','Ümumi ştat sayı',12,150,'%','Vakant ştatlar ÷ ümumi ştat sayı × 100','Ümumi saya dolu və vakant ştatları daxil edin.']
];
const metric=el('metric');
measures.forEach(m=>metric.add(new Option(m[0])));
function calculate(){
 const k=metric.selectedIndex,m=measures[k];
 const raw=[el('a').value.trim(),el('b').value.trim()];
 const [a,b]=raw.map(x=>Number(x.replace(',','.')));
 let error='';
 if(raw.some(x=>!x)) error='Hər iki sahəni doldurun.';
 else if(raw.some(x=>!/^\d{1,12}([.,]\d{1,6})?$/.test(x))||b<=0) error='Mənfi dəyər yazmayın. İkinci rəqəm sıfırdan böyük olmalıdır.';
 else if(([0,3,4].includes(k)&&!Number.isInteger(a))||(k>=2&&!Number.isInteger(b))) error='Say və gün üçün tam ədəd yazın.';
 else if((k===1||k===4)&&a>b) error='Birinci dəyər ümumi miqdarı keçə bilməz.';
 el('value').textContent=error?'—':(a/b*(m[5]==='%'?100:1)).toLocaleString('az-AZ',{maximumFractionDigits:2})+' '+m[5];
 el('note').textContent=error||m[7];
}
function sample(){
 const m=measures[metric.selectedIndex];
 el('a').value=m[3];el('b').value=m[4];calculate();
}
function setup(){
 const m=measures[metric.selectedIndex];
 el('measure').textContent=m[0];el('formula').textContent=m[6];
 el('fields').innerHTML='<label>'+m[1]+'<input id=a inputmode=decimal></label><label>'+m[2]+'<input id=b inputmode=decimal></label>';
 sample();
}
metric.onchange=setup;el('example').onclick=sample;
el('clear').onclick=()=>{el('a').value=el('b').value='';calculate();el('a').focus()};
el('fields').oninput=calculate;setup();

}
if(el("quiz")){
const tests=[
 [
 ['Orta işçi sayı 200-dür. 12 nəfər ayrılıb. Dövriyyə neçə faizdir?',['12%','6%','16%'],1,'12 ÷ 200 × 100 = 6%.'],
 ['Ayrılma səviyyəsi 8%-dən 6%-ə düşüb. Fərq neçə faiz bəndidir?',['2','25','14'],0,'8 − 6 = 2 faiz bəndi. Nisbi azalma isə 25%-dir.'],
 ['Dörd işə qəbul üçün 2 400 AZN xərclənib. Bir nəfərə düşən xərc nə qədərdir?',['400 AZN','800 AZN','600 AZN'],2,'Ümumi xərci işə qəbul sayına bölürük.'],
 ['80 ştatın 72-si doludur. Vakansiya səviyyəsi nə qədərdir?',['90%','10%','8%'],1,'8 vakant ştatı 80-ə bölüb 100-ə vururuq.'],
 ['İki namizəd müvafiq olaraq 10 və 20 günə təklifi qəbul edib. Orta müddət nə qədərdir?',['15 gün','30 gün','10 gün'],0,'Günlərin cəmini namizədlərin sayına bölürük.']
 ],[
 ['Komandanın təcrübəsindən yararlanaraq birgə qərar vermək üçün hansı üslub uyğundur?',['Məcburedici','Demokratik','Yüksək temp tələb edən'],1,'Demokratik lider komandanı qərar prosesinə cəlb edir.'],
 ['Əməkdaşın uzunmüddətli inkişafına hansı yanaşma daha çox kömək edir?',['Yalnız nəticəni elan etmək','Bütün işi rəhbərin görməsi','Kouçinq və müntəzəm geribildirim'],2,'Kouçinq fərdi məqsədləri və məşqi birləşdirir.'],
 ['Hansı məqsəd daha aydın ölçülür?',['Üç ayda səhv payını 5%-dən 3%-ə endirmək','Daha yaxşı işləmək','Səyləri artırmaq'],0,'Başlanğıc, hədəf və müddət göstərilib.'],
 ['Komanda daxilində etimad zəifləyib. İlk addım nə ola bilər?',['Müzakirəni qadağan etmək','Əməkdaşları dinləyib narazılığın səbəbini öyrənmək','İş yükünü artırmaq'],1,'Dinləmə problemin səbəbini anlamağa kömək edir.'],
 ['Təlimdən sonra davranış dəyişikliyini hansı üsulla qiymətləndirmək olar?',['İştirakçıları saymaq','Təlimin xərcini hesablamaq','Eyni meyarlarla iş prosesini əvvəl və sonra müşahidə etmək'],2,'Müşahidə bacarığın işdə tətbiqini göstərir.']
 ]];
let index,score;
const area=el('question');
function add(type,text,cls=''){
 const item=document.createElement(type);item.textContent=text;item.className=cls;area.append(item);return item;
}
function render(){
 const list=tests[el('topic').selectedIndex];
 area.replaceChildren();
 if(index===list.length){
  add('h3','Nəticə · '+score+' / '+list.length+' ('+score/list.length*100+'%)');
  add('button','Yenidən başla','primary').onclick=start;return;
 }
 const [q,options,key,why]=list[index];
 add('small','Sual '+(index+1)+' / '+list.length);
 add('h3',q);
 options.forEach((answer,i)=>{
  add('button',answer,'choice').onclick=e=>{
   const buttons=area.querySelectorAll('button');
   buttons.forEach(b=>b.disabled=true);
   buttons[key].classList.add('right');
   if(i===key)score++;else e.currentTarget.classList.add('wrong');
   add('p',(i===key?'Doğrudur. ':'Düzgün cavab — '+options[key]+'. ')+why);
   add('button',index===list.length-1?'Nəticəni göstər':'Növbəti sual →','primary').onclick=()=>{index++;render()};
  };
 });
}
function start(){index=score=0;render()}
el('topic').onchange=start;start();

}
