(()=>{
const $=id=>document.getElementById(id);
let design='classic';
const examples={
 fullName:'Nigar Əliyeva',role:'İnsan resursları üzrə mütəxəssis',phone:'+994 XX XXX XX XX',mail:'nigar@example.com',city:'Bakı',
 bio:'İşə qəbul və yeni əməkdaşların uyğunlaşması üzrə çalışıram. Namizədlərin seçim prosesini izləmək üçün Excel hesabatları hazırlayıram.',
 work:[['HR mütəxəssisi','Nümunə şirkəti','2023 – hazırda','Yeni əməkdaşlar üçün 30 günlük uyğunlaşma proqramı hazırladım. İlk həftənin tapşırıqlarını vahid siyahıda topladım.']],
 education:[['Menecment, bakalavr','Nümunə Universiteti','2019 – 2023','']],
 skills:'Excel, Power BI, strukturlaşdırılmış müsahibə',languages:'Azərbaycan dili — ana dili\nİngilis dili — B2',
 projects:'Karyera günündə 40 tələbənin sınaq müsahibələrini təşkil etdim.',certs:'HR analitikası üzrə təlim · 2025'
};
const blanks={fullName:'[Ad və soyad]',role:'[Vəzifə və ya ixtisas]',phone:'[Telefon]',city:'[Şəhər]',mail:'[E-poçt]',web:'[LinkedIn və ya portfolio]',bio:'[Təcrübə və əsas nailiyyətlər]',work:[['[Vəzifə]','[Şirkət]','[İş dövrü]','[Öhdəliklər və nəticələr]']],education:[['[İxtisas, dərəcə]','[Təhsil müəssisəsi]','[Təhsil dövrü]','[Nailiyyətlər]']],skills:'[Peşə bacarıqları]',languages:'[Dil və səviyyə]',certs:'[Sertifikat, təşkilat, tarix]',projects:'[Layihə, rol və nəticə]'};
const groups=['work','education'];
const fields=['fullName','role','phone','city','mail','web','bio','projects','certs','skills','languages'];
function create(parent,tag,text='',cls=''){
 const e=document.createElement(tag);e.textContent=text;e.className=cls;parent.append(e);return e
}
function addRow(id){
 const target=$(id).querySelector('div'),row=create(target,'fieldset');
 create(row,'legend',id==='work'?'İş yeri':'Təhsil məlumatı');
 const titles=id==='work'?['Vəzifə','Şirkət','İş dövrü','Öhdəliklər və nailiyyətlər']:['İxtisas və dərəcə','Təhsil müəssisəsi','Təhsil dövrü','Əlavə məlumat'];
 titles.forEach((title,i)=>{
  const input=create(create(row,'label',title),i===3?'textarea':'input');
  if(i===2)input.placeholder=id==='work'?'01.2023 – hazırda':'2018 – 2022';
  if(i===3)input.rows=3;
 });
 create(row,'button','Bu qeydi sil','removeCV').onclick=()=>{
  if([...row.querySelectorAll('input,textarea')].some(n=>n.value)&&!confirm('Bu qeyd silinsin?'))return;
  row.remove();render()
 };
 return row
}
function read(){
 const d=Object.fromEntries(fields.map(k=>[k,$(k).value.trim()]));
 groups.forEach(k=>d[k]=[...$(k).querySelectorAll('fieldset')].map(row=>[...row.querySelectorAll('input,textarea')].map(n=>n.value.trim())).filter(a=>a.some(Boolean)));
 return fields.some(k=>d[k])||groups.some(k=>d[k].length)?d:null
}
function lines(d){
 const result=[];
 function line(type,value){if(value)result.push([type,value])}
 line('name',d.fullName);line('role',d.role);
 line('contactLine',[d.city,d.phone,d.mail,d.web].filter(Boolean).join('  ·  '));
 const headings={bio:'Profil',work:'İş təcrübəsi',education:'Təhsil',skills:'Bacarıqlar',projects:'Layihələr və könüllülük',languages:'Dil bilikləri',certs:'Sertifikatlar və təlimlər'};
 const order=design==='graduate'?['bio','education','projects','skills','work','languages','certs']:['bio','work','education','skills','projects','languages','certs'];
 for(const k of order){
  if(!d[k]?.length)continue;
  line('heading',headings[k]);
  if(groups.includes(k))for(const [title,org,date,body] of d[k]){
   line('entry',[title,org].filter(Boolean).join(' · '));line('meta',date);line('body',body)
  }else line('body',d[k])
 }
 return result
}
function render(){
 const d=read();$('paper').className=design;$('paper').replaceChildren();
 $('previewTitle').textContent=d?'CV-nin önizləməsi':'Nümunə CV';
 for(const [type,value] of lines(d||examples))create($('paper'),'div',value,type);
 $('cvMsg').textContent='';
}
for(const id of groups){
 addRow(id);$(id).querySelector('button:last-child:not(.removeCV)').onclick=()=>addRow(id).querySelector('input').focus();
}
$('fieldsCV').oninput=render;
const designs=document.querySelectorAll('[data-design]');
for(const b of designs)b.onclick=()=>{
 design=b.dataset.design;for(const a of designs)a.setAttribute('aria-pressed',a===b);render()
};
$('clearCV').onclick=()=>{
 if(!confirm('Daxil etdiyiniz bütün CV məlumatları silinsin?'))return;
 fields.forEach(k=>$(k).value='');groups.forEach(k=>{$(k).querySelector('div').replaceChildren();addRow(k)});render()
};
function valid(){
 for(const id of ['fullName','mail']){
  const n=$(id);
  if(!n.checkValidity()||(id==='fullName'&&!n.value.trim())){
   $('cvMsg').textContent=id==='mail'?'E-poçt ünvanını yoxlayın.':'Əvvəlcə adınızı və soyadınızı daxil edin.';
   n.closest('details').open=true;n.focus();n.reportValidity();return false
  }
 }
 return true
}
$('pdf').onclick=()=>{if(valid())window.print()};
// Minimal stored ZIP for a self-contained editable DOCX, without network calls.
function docx(files){
 const chunks=[],central=[],enc=new TextEncoder();
 const u16=n=>[n&255,n>>>8&255],u32=n=>[...u16(n),...u16(n>>>16)];
 let offset=0;
 for(const [path,content] of Object.entries(files)){
  const name=enc.encode(path),data=enc.encode(content);
  let crc=-1;
  for(const v of data){crc^=v;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0)}
  const info=[20,0,0,0,0,0,0,0,33,0,...u32(~crc),...u32(data.length),...u32(data.length),...u16(name.length),0,0];
  const header=Uint8Array.from([80,75,3,4,...info,...name]);
  chunks.push(header,data);
  central.push(80,75,1,2,20,0,...info,...Array(10).fill(0),...u32(offset),...name);
  offset+=header.length+data.length;
 }
 const count=Object.keys(files).length;
 return new Blob([...chunks,Uint8Array.from(central),Uint8Array.from([80,75,5,6,0,0,0,0,...u16(count),...u16(count),...u32(central.length),...u32(offset),0,0])],{type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'})
}
function word(data,blank){
 const xml=s=>s.replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replace(/\r?\n/g,'</w:t><w:br/><w:t xml:space="preserve">');
 const accent={classic:'172442',modern:'2446C2',graduate:'086658'}[design];
 const content=lines(data).map(([k,v])=>{
  const head=k==='heading',name=k==='name',bold=head||name||k==='entry'||k==='role';
  const center=design==='classic'&&['name','role','contactLine'].includes(k);
  const size=name?42:head?26:k==='role'?24:k==='meta'?19:21;
  const border=head&&design!=='graduate'?'<w:pBdr><w:bottom w:val="single" w:sz="6" w:color="'+accent+'"/></w:pBdr>':'';
  return '<w:p><w:pPr>'+(bold?'<w:keepNext/>':'')+border+'<w:spacing w:before="'+(head?220:40)+'" w:after="70"/>'+(center?'<w:jc w:val="center"/>':'')+'</w:pPr><w:r><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial"/>'+(bold?'<w:b/>':'')+'<w:color w:val="'+(head||name?accent:'202D40')+'"/><w:sz w:val="'+size+'"/></w:rPr><w:t xml:space="preserve">'+xml(v)+'</w:t></w:r></w:p>'
 }).join('');
 const file=docx({
  '[Content_Types].xml':'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
  '_rels/.rels':'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
  'word/document.xml':'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+content+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="980" w:bottom="980" w:left="1000" w:right="1000" w:header="400" w:footer="400" w:gutter="0"/></w:sectPr></w:body></w:document>'
 });
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='CV-'+(blank?'forma-':'')+design+'.docx';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
}
$('word').onclick=()=>{if(valid())word(read(),false)};
$('blank').onclick=()=>word(blanks,true);
render()
})();
