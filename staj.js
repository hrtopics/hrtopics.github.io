(() => {
 const panel=document.querySelector('#staj');
 panel.innerHTML=`
 <style>
 #staj{margin:22px 0 32px;scroll-margin-top:18px}
 #staj fieldset{border:0;border-bottom:1px solid #ddd;padding:12px 0;margin:0 0 14px;min-width:0}
 #staj legend{color:#304ee2;font-weight:bold}
 #staj .dates{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(205px,100%),1fr));gap:0 16px}
 #staj label{min-width:0}
 #staj input[type=text]{display:block;width:100%;min-height:49px;appearance:none}
 #staj input[type=checkbox]{width:18px;height:18px;vertical-align:middle;margin:0 6px 0 0}
 #staj .line{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px}
 #staj .line label{margin:0;font-weight:400}
 #staj .summary{background:#142044;color:white;border-radius:14px;padding:22px;margin:18px 0}
 #staj output{display:block;color:#ffcf51;font-size:clamp(24px,4vw,40px);font-weight:bold;margin:10px 0}
 #staj p{font-size:16px;margin:10px 0}
 </style>
 <h3>Əmək stajı kalkulyatoru</h3>
 <div id="periods"></div>
 <button type="button" id="more">+ İş dövrü əlavə et</button>
 <button type="button" id="resetDates">Təmizlə</button>
 <label style="margin-top:16px"><input type="checkbox" checked id="inclusive">Çıxış gününü də hesabla</label>
 <div class="summary" aria-live="polite">Ümumi staj
 <output id="duration">—</output><span id="days"></span></div>
 <details><summary>Hesablama qaydası</summary><p>İşə giriş günü həmişə sayılır. Hazırda işləyənlər üçün son tarix Bakı vaxtı ilə bu gündür. Fasilələr çıxılır, üst-üstə düşən günlər bir dəfə sayılır. Ardıcıl dövrlər birləşdirilir.</p>
 <p>Hər fasiləsiz dövrdə tam təqvim ayları və qalan günlər hesablanır. Bir neçə ayrı dövrün qalıq günləri toplananda 30 gün şərti olaraq bir aya çevrilir. Ümumi gün sayı dəqiq təqvim günləridir. Tarixlər yalnız brauzerdə hesablanır.</p></details>`;
 const q=id=>panel.querySelector('#'+id), rows=q('periods'), day=86400000;
 const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Baku'}).format(new Date());
 const display=iso=>iso.split('-').reverse().join('.');
 function parse(value){
  if(!/^\d{2}\.\d{2}\.\d{4}$/.test(value))return NaN;
  const [d,m,y]=value.split('.').map(Number);
  const stamp=Date.UTC(y,m-1,d);
  return display(new Date(stamp).toISOString().slice(0,10))===value?stamp:NaN;
 }
 function calendar(field){
  const label=field.parentElement;
  const picker=document.createElement('input');
  picker.type='date';picker.min='1900-01-01';picker.max=today();
  picker.setAttribute('aria-label',label.textContent+' üçün təqvim');
  const wrap=document.createElement('div');
  wrap.style.position='relative';
  label.replaceWith(wrap);wrap.append(label,picker);
  field.style.paddingRight='48px';
  picker.style.cssText='position:absolute;right:0;top:28px;width:44px;height:46px;opacity:0;cursor:pointer';
  const icon=document.createElement('span');
  icon.textContent='📅';icon.setAttribute('aria-hidden','true');
  icon.style.cssText='position:absolute;right:13px;top:41px;pointer-events:none';
  wrap.append(icon);
  picker.onclick=()=>{if(picker.showPicker)picker.showPicker()};
  picker.onchange=()=>{field.value=display(picker.value);update()};
  field.oninput=()=>{
   const old=field.value;
   const digits=old.replace(/\D/g,'').slice(0,8);
   const count=old.slice(0,field.selectionStart).replace(/\D/g,'').length;
   field.value=[digits.slice(0,2),digits.slice(2,4),digits.slice(4)].filter(Boolean).join('.');
   const pos=count+(count>2?1:0)+(count>4?1:0);
   field.setSelectionRange(pos,pos);
  };
  field.picker=picker;
 }
 function add(){
  const row=document.createElement('fieldset');
  row.innerHTML=`<legend></legend><div class="dates"><label>İşə giriş tarixi<input type="text" inputmode="numeric" placeholder="GG.AA.İİİİ" maxlength="10" autocomplete="off"></label>
  <label>İşdən çıxış tarixi<input type="text" inputmode="numeric" placeholder="GG.AA.İİİİ" maxlength="10" autocomplete="off"></label></div>
  <div class="line"><label><input type="checkbox">Hazırda işləyir</label><button type="button">Dövrü sil</button></div>`;
  rows.append(row);
  row.querySelectorAll("input[type=text]").forEach(calendar);
  row.querySelector('button').onclick=()=>{row.remove();update()};
  update();
 }
 function update(){
  const now=today(), periods=[], fields=[...rows.children];
  let error='';
  fields.forEach((row,i)=>{
   const [a,b,current]=row.querySelectorAll('input:not([type=date])');
   row.querySelector('legend').textContent=(i+1)+'. iş dövrü';
   row.querySelector('button').hidden=fields.length===1;
   b.picker.disabled=current.checked;
   if(current.checked){b.value=display(now);b.disabled=true}
   else if(b.disabled){b.disabled=false;b.value=''}
   if(error)return;
   const start=parse(a.value),end=parse(b.value);
   for(const field of [a,b])field.picker.value=Number.isFinite(parse(field.value))?field.value.split('.').reverse().join('-'):'';
   if(!a.value||!b.value)error='Hər iki tarixi daxil edin və ya “Hazırda işləyir” seçin.';
   else if(!Number.isFinite(start)||!Number.isFinite(end))error='Tarixi gün.ay.il formatında düzgün yazın (məsələn, 25.03.2024).';
   else if(Math.min(start,end)<Date.UTC(1900,0,1)||Math.max(start,end)>Date.parse(now))error='1900-cü ildən bu günədək olan tarixləri seçin.';
   else if(end<start)error='Çıxış tarixi giriş tarixindən əvvəl ola bilməz.';
   if(error)error=(i+1)+'. dövr — '+error;
   periods.push([start,end+(q('inclusive').checked?day:0)]);
  });
  q('duration').textContent='—';q('days').textContent=error;
  if(error)return;
  const merged=[];let overlap=false;
  for(const [a,b] of periods.sort((x,y)=>x[0]-y[0])){
   if(a===b)continue;
   const last=merged.at(-1);
   if(last&&a<=last[1]){overlap ||= a<last[1];last[1]=Math.max(b,last[1])}
   else merged.push([a,b]);
  }
  let total=0,months=0,days=0;
  for(const [start,end] of merged){
   total+=(end-start)/day;
   const a=new Date(start),b=new Date(end),y=a.getUTCFullYear(),m=a.getUTCMonth();
   const plus=n=>Date.UTC(y,m+n,Math.min(a.getUTCDate(),new Date(Date.UTC(y,m+n+1,0)).getUTCDate()));
   let n=(b.getUTCFullYear()-y)*12+b.getUTCMonth()-m;
   if(plus(n)>end)n--;
   months+=n;days+=(end-plus(n))/day;
  }
  if(merged.length>1){months+=Math.floor(days/30);days%=30}
  q('duration').textContent=Math.floor(months/12)+' il '+months%12+' ay '+days+' gün';
  q('days').textContent='Cəmi '+total+' təqvim günü.'+(overlap?' Təkrarlanan günlər bir dəfə sayıldı.':'')+(merged.length>1?' Qalıq günlər üçün 30 gün = 1 ay.':'');
 }
 q('more').onclick=()=>{add();rows.lastChild.querySelector('input').focus()};
 q('resetDates').onclick=()=>{rows.replaceChildren();q('inclusive').checked=true;add()};
 panel.oninput=e=>{if(e.target.type!=='date')update()};panel.onchange=update;add();
 if(location.hash==='#staj')panel.scrollIntoView();
})();
