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
if(el('quiz')||el('exam')||el('trainingPage')){
const topics=["HR analitikası", "Liderlik və idarəetmə", "İşə qəbul və seçim", "İşə uyğunlaşma", "Performansın idarə edilməsi", "Təlim və inkişaf", "Əməkhaqqı və mükafatlandırma", "İşçi qüvvəsinin planlaşdırılması", "İşçi bağlılığı və motivasiya", "HR etikası və məlumatların idarə edilməsi"];
const tests=[
[
["Orta işçi sayı 200-dür. 12 nəfər ayrılıb. Dövriyyə neçə faizdir?", ["12%", "6%", "16%"], 1, "12 ÷ 200 × 100 = 6%."],
["Ayrılma səviyyəsi 8%-dən 6%-ə düşüb. Fərq neçə faiz bəndidir?", ["2", "25", "14"], 0, "8 − 6 = 2 faiz bəndi. Nisbi azalma isə 25%-dir."],
["Dörd işə qəbul üçün 2 400 AZN xərclənib. Bir nəfərə düşən xərc nə qədərdir?", ["400 AZN", "800 AZN", "600 AZN"], 2, "Ümumi xərci işə qəbul sayına bölürük."],
["80 ştatın 72-si doludur. Vakansiya səviyyəsi nə qədərdir?", ["90%", "10%", "8%"], 1, "8 vakant ştatı 80-ə bölüb 100-ə vururuq."],
["İki namizəd müvafiq olaraq 10 və 20 günə təklifi qəbul edib. Orta müddət nə qədərdir?", ["15 gün", "30 gün", "10 gün"], 0, "Günlərin cəmini namizədlərin sayına bölürük."],
["500 planlı saatın 25-i itirilib. İtki faizi nədir?", ["5%", "20%", "25%"], 0, "25 ÷ 500 × 100 = 5%."],
["10, 12 və 50 günlük seçim müddətlərinin medianı neçə gündür?", ["12", "24", "10"], 0, "Sıralanmış üç qiymətdən ortada yerləşən 12 mediandır."],
["Ayın əvvəlində 90, sonunda 110 işçi var. İki sayın ədədi ortası neçədir?", ["100", "20", "105"], 0, "(90 + 110) ÷ 2 = 100."],
["40 təklifdən 30-u qəbul edilib. Qəbul faizi nədir?", ["75%", "25%", "30%"], 0, "30 təklifi bütün 40 təklifə bölürük."],
["200 müraciətdən 8 nəfər işə götürülüb. Seçim faizi nədir?", ["4%", "8%", "25%"], 0, "8 ÷ 200 = 0,04."],
["60 əməkdaşın 45-i sorğunu tamamlayıb. Cavab faizi nədir?", ["75%", "15%", "45%"], 0, "45 ÷ 60 = 0,75."],
["50 yeni işçidən 6-sı ilk 90 gündə ayrılıb. Neçə faizi qalıb?", ["88%", "94%", "12%"], 0, "44 nəfərdən ibarət qalıq qrup ilkin sayın 88%-dir."],
["İşə qəbul müddəti 40 gündən 30 günə enib. Nisbi azalma nədir?", ["25%", "10%", "33,3%"], 0, "Fərq olan 10 günü ilkin 40 günə bölürük."],
["Bir ayda 120 saat təlimi 30 nəfər arasında böləndə orta göstərici nədir?", ["4 saat", "3 saat", "6 saat"], 0, "120 ÷ 30 = 4."],
["100 cavabın 55-i tərəfdar, 20-si tənqidçidir. eNPS neçədir?", ["35", "55", "75"], 0, "Tərəfdarların faizindən tənqidçilərin faizi çıxılır."],
["Şöbələr üzrə dövriyyəni müqayisə etmək üçün hansı qrafik uyğundur?", ["Sütun", "Dairəvi", "Səpələnmə"], 0, "Ayrı qrupların səviyyələri sütunlarla müqayisə olunur."],
["İki ədədi göstəricinin əlaqəsini hansı qrafik göstərir?", ["Səpələnmə", "Dairəvi", "Təşkilati sxem"], 0, "Hər nöqtə eyni müşahidəyə aid iki qiyməti göstərir."],
["İşçi reyestrində eyniadlı şəxsləri necə ayıraq?", ["Unikal işçi kodu ilə", "Şöbə adı ilə", "Vəzifə ilə"], 0, "Unikal kod hər əməkdaşı ayrıca tanıdır."],
["Təlim saatı ilə nəticə arasında müsbət korrelyasiya nə göstərir?", ["Birlikdə artma meylini", "Səbəbin sübutunu", "Eyni ölçü vahidini"], 0, "Əlaqəyə başqa amillər də təsir edə bilər."],
["10 nəfərlik qrupda 80%, 90 nəfərlik qrupda 60% razıdır. Ümumi razılıq neçədir?", ["62%", "70%", "68%"], 0, "8 və 54 nəfərin cəmi 100 nəfərdən 62-dir."]
],
[
["Komandanın təcrübəsindən yararlanaraq birgə qərar vermək üçün hansı üslub uyğundur?", ["Məcburedici", "Demokratik", "Yüksək temp tələb edən"], 1, "Demokratik lider komandanı qərar prosesinə cəlb edir."],
["Əməkdaşın uzunmüddətli inkişafına hansı yanaşma daha çox kömək edir?", ["Yalnız nəticəni elan etmək", "Bütün işi rəhbərin görməsi", "Kouçinq və müntəzəm geribildirim"], 2, "Kouçinq fərdi məqsədləri və məşqi birləşdirir."],
["Hansı məqsəd daha aydın ölçülür?", ["Üç ayda səhv payını 5%-dən 3%-ə endirmək", "Daha yaxşı işləmək", "Səyləri artırmaq"], 0, "Başlanğıc, hədəf və müddət göstərilib."],
["Komanda daxilində etimad zəifləyib. İlk addım nə ola bilər?", ["Müzakirəni qadağan etmək", "Əməkdaşları dinləyib narazılığın səbəbini öyrənmək", "İş yükünü artırmaq"], 1, "Dinləmə problemin səbəbini anlamağa kömək edir."],
["Təlimdən sonra davranış dəyişikliyini hansı üsulla qiymətləndirmək olar?", ["İştirakçıları saymaq", "Təlimin xərcini hesablamaq", "Eyni meyarlarla iş prosesini əvvəl və sonra müşahidə etmək"], 2, "Müşahidə bacarığın işdə tətbiqini göstərir."],
["Yeni işçiyə tanış olmadığı prosesi ilk dəfə necə həvalə etmək məqsədəuyğundur?", ["Nümunə və yoxlama vaxtı verməklə", "Yalnız son tarixi bildirməklə", "İlk yoxlamanı ilin sonuna saxlamaqla"], 0, "İlkin nümunə gözləntiləri aydınlaşdırır."],
["Təcrübəli əməkdaşa səlahiyyət ötürərkən nə dəqiqləşdirilməlidir?", ["Qərar sərhədləri", "Hər addım üçün ayrıca icazə", "Yalnız vəzifə adı"], 0, "Əməkdaş hansı qərarı özü verə biləcəyini bilməlidir."],
["İki şöbə eyni resursu istəyir. Ortaq qərara nə kömək edər?", ["Təsir və təcililik meyarları", "Ən uzun təqdimat", "Şöbə adlarının sırası"], 0, "Ortaq meyarlar alternativləri müqayisə etməyə imkan verir."],
["Kouçinq üçün hansı sual daha açıqdır?", ["Hansı həll yollarını görürsən?", "Mənimlə razısan?", "İşi bitirdinmi?"], 0, "Açıq sual alternativləri düşünməyə imkan yaradır."],
["Rəhbər əməkdaşın hər kiçik qərarını özü təsdiqləyir. Bu hansı davranışdır?", ["Mikroidarəetmə", "Mentorluq", "Səlahiyyət ötürülməsi"], 0, "Xırda addımlara həddən artıq nəzarət müstəqilliyi məhdudlaşdırır."],
["İclasda hamı rəhbərin fikrini təkrarlayır. Müstəqil fikirləri necə toplamaq olar?", ["Əvvəlcə fərdi yazılı rəy almaq", "Rəhbərin mövqeyini yenidən oxumaq", "Yalnız açıq səsvermə keçirmək"], 0, "İlkin fərdi cavablar qrup təsirini azalda bilər."],
["Təcili hadisədə saniyələr vacibdir. Hansı yanaşma daha operativdir?", ["Aydın əmrlər və rol bölgüsü", "Geniş konsensus axtarışı", "Növbəti iclası gözləmək"], 0, "Vaxt məhdudluğu sürətli koordinasiya tələb edir."],
["İki əməkdaşın tapşırıqları üst-üstə düşür. İlk addım nədir?", ["Məsuliyyətləri dəqiqləşdirmək", "Hər ikisinə yeni titul vermək", "İclas sayını artırmaq"], 0, "İşin sahibini müəyyənləşdirmək təkrarı azaldır."],
["Rəhbər öz səhvini açıq etiraf edir. Hansı davranışa nümunə göstərir?", ["Hesabatlılıq", "Rəqabət", "Mərkəzləşdirmə"], 0, "Rəhbər öz qərarının nəticəsinə görə məsuliyyət götürür."],
["Komanda məqsədini gündəlik işlə necə bağlamaq olar?", ["Tapşırığın nəticəyə töhfəsini göstərmək", "Yalnız missiyanı əzbərlətmək", "Bütün tapşırıqlara eyni prioritet vermək"], 0, "Əlaqə əməkdaşa işin məqsədini göstərir."],
["Hansı təşəkkür ifadəsi daha konkretdir?", ["Səhvi vaxtında tapıb gecikməni önlədin", "Yaxşısan", "Həmişə belə ol"], 0, "Davranış və onun təsiri birlikdə göstərilir."],
["Komandanın fərqli hazırlıq səviyyələrinə uyğun rəhbərlik necə adlanır?", ["Situativ liderlik", "Dəyişməz direktiv üslub", "Formal iyerarxiya"], 0, "Dəstək və istiqamətləndirmə ehtiyaca uyğun dəyişir."],
["Mentorun xüsusilə faydalı töhfəsi nədir?", ["Öz təcrübəsindən yol göstərmək", "İşçini hər gün qiymətləndirmək", "Onun işini daimi əvəz etmək"], 0, "Mentor təcrübəsini inkişaf üçün bölüşür."],
["Qərardan sonra icranı izləmək üçün nə qeyd edilməlidir?", ["Məsul şəxs və son tarix", "Yalnız iştirakçı sayı", "Yalnız iclasın müddəti"], 0, "İşin sahibi və vaxtı izləməni mümkün edir."],
["Hansı ifadə psixoloji təhlükəsizliyi dəstəkləyir?", ["Bu qərarda hansı riski gözdən qaçırmışıq?", "Etiraz edən varmı, tez bitirək?", "Qərarı şübhə altına almayın"], 0, "Risklər barədə açıq danışmağa dəvət edilir."]
],
[
["Vəzifənin gündəlik tapşırıqları araşdırılır. Hansı anlayışa uyğundur?", ["İş təhlili", "Namizəd axtarışı", "İlkin seçim", "İş təklifi"], 0, "İşin məzmunu və tələbləri müəyyənləşdirilir."],
["Uyğun mütəxəssislərlə peşəkar şəbəkədə əlaqə yaradılır. Hansı anlayışa uyğundur?", ["İş təhlili", "Namizəd axtarışı", "İlkin seçim", "İş təklifi"], 1, "Məqsəd potensial namizədləri cəlb etməkdir."],
["CV-lər əvvəlcədən müəyyən edilmiş minimum tələblərlə tutuşdurulur. Hansı anlayışa uyğundur?", ["İş təhlili", "Namizəd axtarışı", "İlkin seçim", "İş təklifi"], 2, "Əsas uyğunluq meyarları ilk mərhələdə yoxlanılır."],
["Seçilən şəxsə maaş və başlama tarixi yazılı təqdim olunur. Hansı anlayışa uyğundur?", ["İş təhlili", "Namizəd axtarışı", "İlkin seçim", "İş təklifi"], 3, "Namizədə konkret şərtlər təklif edilir."],
["“Son dəfə müştəri şikayətini necə həll etdiniz?” Hansı anlayışa uyğundur?", ["Davranış sualı", "Situativ sual", "İş nümunəsi", "Strukturlaşdırılmış müsahibə"], 0, "Keçmişdə baş vermiş konkret hadisə soruşulur."],
["“İki təcili tapşırıq eyni anda gəlsə, nə edərdiniz?” Hansı anlayışa uyğundur?", ["Davranış sualı", "Situativ sual", "İş nümunəsi", "Strukturlaşdırılmış müsahibə"], 1, "Namizəd ehtimal olunan vəziyyətə cavab verir."],
["Analitik namizədə sınaq məlumatlarından hesabat hazırlamaq tapşırılır. Hansı anlayışa uyğundur?", ["Davranış sualı", "Situativ sual", "İş nümunəsi", "Strukturlaşdırılmış müsahibə"], 2, "Bacarıq real işə bənzər tapşırıqla ölçülür."],
["Bütün namizədlərə eyni əsas suallar verilir və vahid bal şkalası tətbiq olunur. Hansı anlayışa uyğundur?", ["Davranış sualı", "Situativ sual", "İş nümunəsi", "Strukturlaşdırılmış müsahibə"], 3, "Standart sual və meyarlar müqayisəni asanlaşdırır."],
["Gözəl nitqə görə namizədin texniki biliyi də yüksək qiymətləndirilir. Hansı anlayışa uyğundur?", ["Halo effekti", "Oxşarlıq qərəzi", "Təsdiqləmə qərəzi", "Kontrast effekti"], 0, "Bir müsbət keyfiyyət digər meyarlara yayılır."],
["Müsahibəçi öz universitetinin məzununa əlavə üstünlük verir. Hansı anlayışa uyğundur?", ["Halo effekti", "Oxşarlıq qərəzi", "Təsdiqləmə qərəzi", "Kontrast effekti"], 1, "Ortaq keçmiş qərara təsir edir."],
["Müsahibəçi ilkin fikrini dəstəkləyən faktları seçib əks dəlilləri kənarda qoyur. Hansı anlayışa uyğundur?", ["Halo effekti", "Oxşarlıq qərəzi", "Təsdiqləmə qərəzi", "Kontrast effekti"], 2, "Mövcud inancı təsdiqləyən məlumat seçilir."],
["Orta səviyyəli namizəd çox zəif namizəddən sonra əla görünür. Hansı anlayışa uyğundur?", ["Halo effekti", "Oxşarlıq qərəzi", "Təsdiqləmə qərəzi", "Kontrast effekti"], 3, "Əvvəlki namizədlə müqayisə balı dəyişir."],
["Vakansiya yalnız mövcud işçilərə açılır. Hansı anlayışa uyğundur?", ["Daxili müsabiqə", "Əməkdaş tövsiyəsi", "Kampusda işə qəbul", "İstedad bazası"], 0, "Namizədlər təşkilat daxilindən seçilir."],
["Komanda üzvü keçmiş həmkarını vakansiyaya yönləndirir. Hansı anlayışa uyğundur?", ["Daxili müsabiqə", "Əməkdaş tövsiyəsi", "Kampusda işə qəbul", "İstedad bazası"], 1, "Namizəd işçi vasitəsilə tanınır."],
["Şirkət universitetin karyera günündə məzunlarla görüşür. Hansı anlayışa uyğundur?", ["Daxili müsabiqə", "Əməkdaş tövsiyəsi", "Kampusda işə qəbul", "İstedad bazası"], 2, "Axtarış təhsil müəssisəsində aparılır."],
["Gələcək vakansiyalar üçün maraqlı namizədlərin razılıqla saxlanan siyahısı yaradılır. Hansı anlayışa uyğundur?", ["Daxili müsabiqə", "Əməkdaş tövsiyəsi", "Kampusda işə qəbul", "İstedad bazası"], 3, "Sonrakı axtarış üçün namizəd ehtiyatı formalaşır."],
["Eyni bacarıq sabit şəraitdə təkrar ölçüləndə yaxın nəticələr alınır. Hansı anlayışa uyğundur?", ["Etibarlılıq", "Proqnozlaşdırıcı keçərlilik", "Namizəd təcrübəsi", "İşəgötürən brendi"], 0, "Ölçmənin sabitliyi yoxlanır."],
["Seçim balının sonrakı iş nəticəsini nə dərəcədə proqnozlaşdırdığı araşdırılır. Hansı anlayışa uyğundur?", ["Etibarlılıq", "Proqnozlaşdırıcı keçərlilik", "Namizəd təcrübəsi", "İşəgötürən brendi"], 1, "Test gələcək performansla tutuşdurulur."],
["Müraciət edənlərdən müsahibə və cavab müddəti barədə rəy alınır. Hansı anlayışa uyğundur?", ["Etibarlılıq", "Proqnozlaşdırıcı keçərlilik", "Namizəd təcrübəsi", "İşəgötürən brendi"], 2, "Seçim prosesinin namizəd tərəfindən necə yaşandığı ölçülür."],
["Əmək bazarında şirkətin iş yeri kimi nüfuzu araşdırılır. Hansı anlayışa uyğundur?", ["Etibarlılıq", "Proqnozlaşdırıcı keçərlilik", "Namizəd təcrübəsi", "İşəgötürən brendi"], 3, "Diqqət təşkilatın işəgötürən kimi imicinə yönəlir."]
],
[
["Yeni işçinin gəlişindən əvvəl kompüteri və girişləri hazırlanır. Hansı anlayışa uyğundur?", ["İşə başlamazdan əvvəl hazırlıq", "İlk gün tanışlığı", "İş başında öyrənmə", "Yekun uyğunlaşma görüşü"], 0, "Resurslar ilk gündən istifadəyə hazır olur."],
["İlk səhər əməkdaşa ofis və komanda təqdim edilir. Hansı anlayışa uyğundur?", ["İşə başlamazdan əvvəl hazırlıq", "İlk gün tanışlığı", "İş başında öyrənmə", "Yekun uyğunlaşma görüşü"], 1, "Məqsəd yeni mühitlə tanışlıqdır."],
["Əməkdaş müştəri sorğusunu təlimçinin yanında özü cavablandırır. Hansı anlayışa uyğundur?", ["İşə başlamazdan əvvəl hazırlıq", "İlk gün tanışlığı", "İş başında öyrənmə", "Yekun uyğunlaşma görüşü"], 2, "Bacarıq tapşırığı icra etməklə inkişaf edir."],
["İlkin plan bitdikdə əldə olunan nəticələr və növbəti hədəflər müzakirə olunur. Hansı anlayışa uyğundur?", ["İşə başlamazdan əvvəl hazırlıq", "İlk gün tanışlığı", "İş başında öyrənmə", "Yekun uyğunlaşma görüşü"], 3, "Uyğunlaşma mərhələsinə yekun vurulur."],
["Komanda daxilində ilk ayın iş prioritetlərini və qəbul meyarlarını müəyyən edir. Hansı anlayışa uyğundur?", ["Birbaşa rəhbər", "Dəstəkçi həmkar", "İT xidməti", "HR koordinatoru"], 0, "Tapşırıqların nəticəsinə rəhbər cavabdehdir."],
["Yeni gələnə qeyri-rəsmi komanda adətlərini və gündəlik qaydaları izah edir. Hansı anlayışa uyğundur?", ["Birbaşa rəhbər", "Dəstəkçi həmkar", "İT xidməti", "HR koordinatoru"], 1, "Həmkar gündəlik uyğunlaşmanı asanlaşdırır."],
["İstifadəçi hesabındakı texniki nasazlığı aradan qaldırır. Hansı anlayışa uyğundur?", ["Birbaşa rəhbər", "Dəstəkçi həmkar", "İT xidməti", "HR koordinatoru"], 2, "Sistemə qoşulma texniki dəstək tələb edir."],
["Bütün şöbələr üzrə ümumi adaptasiya proqramının icrasını əlaqələndirir. Hansı anlayışa uyğundur?", ["Birbaşa rəhbər", "Dəstəkçi həmkar", "İT xidməti", "HR koordinatoru"], 3, "HR ümumi prosesi koordinasiya edir."],
["Yeni əməkdaş təcrübəli həmkarın prosesi necə apardığını izləyir. Hansı anlayışa uyğundur?", ["İş müşahidəsi", "Əks nümayiş", "Müstəqil icra", "Birgə icra"], 0, "Öyrənən bu mərhələdə müşahidəçidir."],
["Təlimdən sonra yeni əməkdaş üsulu öyrəndiyini göstərmək üçün təlimçiyə nümayiş etdirir. Hansı anlayışa uyğundur?", ["İş müşahidəsi", "Əks nümayiş", "Müstəqil icra", "Birgə icra"], 1, "Təlimçi bacarığın mənimsənilməsini görür."],
["Əməkdaş həftəlik hesabatı heç bir kömək almadan tamamlayır. Hansı anlayışa uyğundur?", ["İş müşahidəsi", "Əks nümayiş", "Müstəqil icra", "Birgə icra"], 2, "İş sərbəst görülür."],
["İki əməkdaş eyni sifarişi addımları bölüşərək birlikdə hazırlayır. Hansı anlayışa uyğundur?", ["İş müşahidəsi", "Əks nümayiş", "Müstəqil icra", "Birgə icra"], 3, "Hər iki tərəf icrada iştirak edir."],
["Yeni əməkdaş hansı qərarı özü verə biləcəyini bilmir. Hansı anlayışa uyğundur?", ["Rol aydınlığı", "Sosial inteqrasiya", "Resurslara çıxış", "Proses biliyi"], 0, "Səlahiyyət sərhədləri aydınlaşdırılmalıdır."],
["Yeni gələn özünü komandanın bir hissəsi kimi hiss etmir. Hansı anlayışa uyğundur?", ["Rol aydınlığı", "Sosial inteqrasiya", "Resurslara çıxış", "Proses biliyi"], 1, "Əlaqə və aidiyyət dəstəklənməlidir."],
["İşçi istifadə edəcəyi qovluğu bilir, lakin onu açmağa icazəsi yoxdur. Hansı anlayışa uyğundur?", ["Rol aydınlığı", "Sosial inteqrasiya", "Resurslara çıxış", "Proses biliyi"], 2, "Maneə giriş hüququ ilə bağlıdır."],
["Sistem işləyir, amma əməkdaş müraciəti hansı ardıcıllıqla emal edəcəyini bilmir. Hansı anlayışa uyğundur?", ["Rol aydınlığı", "Sosial inteqrasiya", "Resurslara çıxış", "Proses biliyi"], 3, "İş axınının addımları izah edilməlidir."],
["İlk gündən sərbəst işləmə meyarına çatana qədər keçən günlər hesablanır. Hansı anlayışa uyğundur?", ["Müstəqilliyə çatma müddəti", "Erkən ayrılma faizi", "Tamamlama faizi", "Uyğunlaşmadan məmnunluq"], 0, "Göstərici sərbəst fəaliyyətə keçidi ölçür."],
["İlk üç ayda gedənlərin yeni başlayanlara nisbəti ölçülür. Hansı anlayışa uyğundur?", ["Müstəqilliyə çatma müddəti", "Erkən ayrılma faizi", "Tamamlama faizi", "Uyğunlaşmadan məmnunluq"], 1, "İlkin dövr ərzində ayrılanlar hesablanır."],
["Proqramı bitirənlərin sayı qeydiyyatdan keçənlərin sayına bölünür. Hansı anlayışa uyğundur?", ["Müstəqilliyə çatma müddəti", "Erkən ayrılma faizi", "Tamamlama faizi", "Uyğunlaşmadan məmnunluq"], 2, "Proqramı sona çatdıranların payı tapılır."],
["Yeni əməkdaşlar proqramın faydalılığını beşballıq şkalada dəyərləndirirlər. Hansı anlayışa uyğundur?", ["Müstəqilliyə çatma müddəti", "Erkən ayrılma faizi", "Tamamlama faizi", "Uyğunlaşmadan məmnunluq"], 3, "İştirakçıların subyektiv rəyi toplanır."]
],
[
["Proqramın əsas məqsədi olan 100 yeni müştərinin qazanılması izlənir. Hansı anlayışa uyğundur?", ["Nəticə göstəricisi", "Fəaliyyət göstəricisi", "Keyfiyyət göstəricisi", "Vaxt göstəricisi"], 0, "Hədəflənmiş yekun nailiyyət ölçülür."],
["Satış əməkdaşının etdiyi zənglər sayılır. Hansı anlayışa uyğundur?", ["Nəticə göstəricisi", "Fəaliyyət göstəricisi", "Keyfiyyət göstəricisi", "Vaxt göstəricisi"], 1, "Göstərici görülən fəaliyyətin həcmini ölçür."],
["Düzəlişsiz qəbul edilən sənədlərin payı ölçülür. Hansı anlayışa uyğundur?", ["Nəticə göstəricisi", "Fəaliyyət göstəricisi", "Keyfiyyət göstəricisi", "Vaxt göstəricisi"], 2, "Sənədlərin tələbə uyğunluğu yoxlanılır."],
["Sorğuya ilk cavabadək keçən dəqiqələr izlənir. Hansı anlayışa uyğundur?", ["Nəticə göstəricisi", "Fəaliyyət göstəricisi", "Keyfiyyət göstəricisi", "Vaxt göstəricisi"], 3, "Xidmətin sürəti ölçülür."],
["Əməkdaş öz nəticələrini meyarlarla müqayisə edir. Hansı anlayışa uyğundur?", ["Özünüqiymətləndirmə", "Həmkar rəyi", "360 dərəcə qiymətləndirmə", "Kalibrləmə"], 0, "Qiymətləndirən şəxsin özüdür."],
["Eyni səviyyədə işləyən komanda yoldaşları bir-birinə rəy verir. Hansı anlayışa uyğundur?", ["Özünüqiymətləndirmə", "Həmkar rəyi", "360 dərəcə qiymətləndirmə", "Kalibrləmə"], 1, "Rəy eyni səviyyəli əməkdaşlardan gəlir."],
["Rəhbər, tabelikdə olanlar və həmkarlar bir şəxsə rəy verir. Hansı anlayışa uyğundur?", ["Özünüqiymətləndirmə", "Həmkar rəyi", "360 dərəcə qiymətləndirmə", "Kalibrləmə"], 2, "Bir neçə istiqamətdən məlumat toplanır."],
["Şöbə müdirləri eyni meyarın fərqli tətbiqini nümunələrlə müzakirə edirlər. Hansı anlayışa uyğundur?", ["Özünüqiymətləndirmə", "Həmkar rəyi", "360 dərəcə qiymətləndirmə", "Kalibrləmə"], 3, "Məqsəd bal standartlarını uyğunlaşdırmaqdır."],
["İlin nəticəsini yalnız son həftədəki uğursuzluq müəyyən edir. Hansı anlayışa uyğundur?", ["Son hadisə qərəzi", "Mərkəzə meyil", "Həddən artıq yumşaqlıq", "Həddən artıq sərtlik"], 0, "Ən yeni hadisə bütün ili kölgədə qoyur."],
["Nəticələr fərqli olsa da, hamıya orta bal verilir. Hansı anlayışa uyğundur?", ["Son hadisə qərəzi", "Mərkəzə meyil", "Həddən artıq yumşaqlıq", "Həddən artıq sərtlik"], 1, "Qiymətləndirən şkalanın orta hissəsində qalır."],
["Meyarlar ödənməsə də, rəhbər hər kəsə maksimum bal yazır. Hansı anlayışa uyğundur?", ["Son hadisə qərəzi", "Mərkəzə meyil", "Həddən artıq yumşaqlıq", "Həddən artıq sərtlik"], 2, "Ballar süni şəkildə yüksəldilir."],
["Əla nəticələr belə əsas olmadan daim aşağı qiymətləndirilir. Hansı anlayışa uyğundur?", ["Son hadisə qərəzi", "Mərkəzə meyil", "Həddən artıq yumşaqlıq", "Həddən artıq sərtlik"], 3, "Ballar dəlillərin göstərdiyindən aşağıdır."],
["Layihə başlamazdan əvvəl səhv payı 8% olub. Hansı anlayışa uyğundur?", ["İlkin səviyyə", "Hədəf", "Faktiki nəticə", "Hədəfdən kənarlaşma"], 0, "Bu, müqayisə üçün başlanğıc nöqtəsidir."],
["Komanda ilin sonuna səhv payını 3%-ə endirməyi planlaşdırır. Hansı anlayışa uyğundur?", ["İlkin səviyyə", "Hədəf", "Faktiki nəticə", "Hədəfdən kənarlaşma"], 1, "Arzu olunan səviyyə əvvəlcədən seçilir."],
["İlin son ölçməsində səhv payı 4% çıxıb. Hansı anlayışa uyğundur?", ["İlkin səviyyə", "Hədəf", "Faktiki nəticə", "Hədəfdən kənarlaşma"], 2, "Ölçülmüş yekun dəyər göstərilir."],
["4% faktiki nəticə ilə 3% plan arasında 1 faiz bəndi fərq var. Hansı anlayışa uyğundur?", ["İlkin səviyyə", "Hədəf", "Faktiki nəticə", "Hədəfdən kənarlaşma"], 3, "Faktiki dəyər hədəflə müqayisə edilir."],
["“Dünənki cədvəldə iki şöbənin məlumatı çatışmırdı.” Hansı anlayışa uyğundur?", ["Konkret müşahidə", "Təsirin izahı", "Açıq sual", "Razılaşdırılmış addım"], 0, "Yoxlanıla bilən fakt göstərilir."],
["“Buna görə yekun hesabatı bir gün gec təqdim etdik.” Hansı anlayışa uyğundur?", ["Konkret müşahidə", "Təsirin izahı", "Açıq sual", "Razılaşdırılmış addım"], 1, "Hadisənin nəticəsi izah edilir."],
["“Məlumatları toplamağa nə mane oldu?” Hansı anlayışa uyğundur?", ["Konkret müşahidə", "Təsirin izahı", "Açıq sual", "Razılaşdırılmış addım"], 2, "Cavabın məzmunu əvvəlcədən məhdudlaşdırılmır."],
["“Razılaşdıq ki, növbəti cümə siyahını birlikdə yoxlayacağıq.” Hansı anlayışa uyğundur?", ["Konkret müşahidə", "Təsirin izahı", "Açıq sual", "Razılaşdırılmış addım"], 3, "Gələcək fəaliyyət və vaxt müəyyənləşdirilir."]
],
[
["İştirakçılar təlimçinin izahını qiymətləndirirlər. Hansı anlayışa uyğundur?", ["Reaksiya", "Öyrənmə", "Davranış", "Təşkilati nəticə"], 0, "Təlimə münasibət ölçülür."],
["Kursdan əvvəl və sonra bilik testi aparılır. Hansı anlayışa uyğundur?", ["Reaksiya", "Öyrənmə", "Davranış", "Təşkilati nəticə"], 1, "Mənimsənilən bilik müqayisə edilir."],
["Rəhbər yeni üsulun bir ay sonra işdə tətbiqini müşahidə edir. Hansı anlayışa uyğundur?", ["Reaksiya", "Öyrənmə", "Davranış", "Təşkilati nəticə"], 2, "Öyrənilənin işə keçidi yoxlanır."],
["Təlimdən sonra şöbə üzrə məhsul itkilərinin dəyişməsi izlənir. Hansı anlayışa uyğundur?", ["Reaksiya", "Öyrənmə", "Davranış", "Təşkilati nəticə"], 3, "Şöbə nəticəsi ölçülür, səbəb ayrıca araşdırılmalıdır."],
["Əməkdaş təcrübə qazanmaq üçün növbə ilə üç şöbədə çalışır. Hansı anlayışa uyğundur?", ["Rotasiya", "Mentorluq", "Simulyasiya", "Elektron təlim"], 0, "Fərqli rollarda iş təcrübəsi qazanılır."],
["Təcrübəli rəhbər gənc mütəxəssislə karyera təcrübəsini bölüşür. Hansı anlayışa uyğundur?", ["Rotasiya", "Mentorluq", "Simulyasiya", "Elektron təlim"], 1, "Uzunmüddətli istiqamətləndirmə verilir."],
["İşçi real müştəriyə təsir etməyən süni çağrı mühitində məşq edir. Hansı anlayışa uyğundur?", ["Rotasiya", "Mentorluq", "Simulyasiya", "Elektron təlim"], 2, "İş şəraiti təhlükəsiz şəkildə modelləşdirilir."],
["Əməkdaş onlayn platformada videodərsləri öz sürəti ilə keçir. Hansı anlayışa uyğundur?", ["Rotasiya", "Mentorluq", "Simulyasiya", "Elektron təlim"], 3, "Məzmun rəqəmsal kanalla təqdim edilir."],
["Tələb olunan bacarıqla mövcud bacarıq arasındakı fərq araşdırılır. Hansı anlayışa uyğundur?", ["Ehtiyac təhlili", "Təlimin dizaynı", "Materialların hazırlanması", "Təlimin keçirilməsi"], 0, "İnkişaf ehtiyacı müəyyən edilir."],
["Təlim məqsədləri və məşqlərin ardıcıllığı planlaşdırılır. Hansı anlayışa uyğundur?", ["Ehtiyac təhlili", "Təlimin dizaynı", "Materialların hazırlanması", "Təlimin keçirilməsi"], 1, "Proqramın quruluşu seçilir."],
["Təlimçi video çəkir və iş vərəqlərini tərtib edir. Hansı anlayışa uyğundur?", ["Ehtiyac təhlili", "Təlimin dizaynı", "Materialların hazırlanması", "Təlimin keçirilməsi"], 2, "İstifadə ediləcək resurslar yaradılır."],
["İştirakçılar planlaşdırılmış seminarı təlimçi ilə keçirlər. Hansı anlayışa uyğundur?", ["Ehtiyac təhlili", "Təlimin dizaynı", "Materialların hazırlanması", "Təlimin keçirilməsi"], 3, "Proqram praktikada həyata keçirilir."],
["İşçi formulu heç vaxt öyrənməyib və tətbiq edə bilmir. Hansı anlayışa uyğundur?", ["Bilik çatışmazlığı", "Texniki maneə", "Qeyri-müəyyən gözlənti", "Vaxt çatışmazlığı"], 0, "Formulun izahı və məşq lazımdır."],
["Əməkdaş üsulu bilir, proqram isə hər dəfə bağlanır. Hansı anlayışa uyğundur?", ["Bilik çatışmazlığı", "Texniki maneə", "Qeyri-müəyyən gözlənti", "Vaxt çatışmazlığı"], 1, "Nasazlığı aradan qaldırmaq lazımdır."],
["İki rəhbər eyni sənəd üçün ziddiyyətli nəticələr tələb edir. Hansı anlayışa uyğundur?", ["Bilik çatışmazlığı", "Texniki maneə", "Qeyri-müəyyən gözlənti", "Vaxt çatışmazlığı"], 2, "Tələblər uzlaşdırılmalıdır."],
["İşin icrası altı saat çəkir, cədvəldə iki saat ayrılıb. Hansı anlayışa uyğundur?", ["Bilik çatışmazlığı", "Texniki maneə", "Qeyri-müəyyən gözlənti", "Vaxt çatışmazlığı"], 3, "Tapşırıq üçün ayrılmış vaxt yetərsizdir."],
["Bir əməkdaşın inkişaf hədəfləri, tapşırıqları və müddətləri yazılır. Hansı anlayışa uyğundur?", ["Fərdi inkişaf planı", "Bacarıq matrisi", "Təlim təqvimi", "Təlim büdcəsi"], 0, "Plan konkret şəxs üçündür."],
["Cədvəlin sətirlərində işçilər, sütunlarında bacarıq səviyyələri göstərilir. Hansı anlayışa uyğundur?", ["Fərdi inkişaf planı", "Bacarıq matrisi", "Təlim təqvimi", "Təlim büdcəsi"], 1, "Komandanın bacarıqları müqayisə edilir."],
["Seminarların tarixləri və saatları vahid siyahıda verilir. Hansı anlayışa uyğundur?", ["Fərdi inkişaf planı", "Bacarıq matrisi", "Təlim təqvimi", "Təlim büdcəsi"], 2, "Tədbirlərin vaxtı əlaqələndirilir."],
["Təlimçi, məkan və material xərcləri üçün vəsait ayrılır. Hansı anlayışa uyğundur?", ["Fərdi inkişaf planı", "Bacarıq matrisi", "Təlim təqvimi", "Təlim büdcəsi"], 3, "Maliyyə ehtiyacı planlaşdırılır."]
],
[
["Əməkdaşın hər ay aldığı sabit əsas məbləğ göstərilir. Hansı anlayışa uyğundur?", ["Baza maaşı", "Satış komissiyası", "Nəticə bonusu", "Qeyri-pul mükafatı"], 0, "Sabit ödəniş vəzifə üzrə müəyyən edilir."],
["Satış məbləğinin 3%-i əməkdaşa ödənilir. Hansı anlayışa uyğundur?", ["Baza maaşı", "Satış komissiyası", "Nəticə bonusu", "Qeyri-pul mükafatı"], 1, "Ödəniş birbaşa satış həcminə bağlıdır."],
["İllik məqsədlər yerinə yetiriləndə birdəfəlik ödəniş verilir. Hansı anlayışa uyğundur?", ["Baza maaşı", "Satış komissiyası", "Nəticə bonusu", "Qeyri-pul mükafatı"], 2, "Mükafat hədəfin icrasına bağlıdır."],
["Uğurlu işə görə əməkdaşa təşəkkürnamə təqdim edilir. Hansı anlayışa uyğundur?", ["Baza maaşı", "Satış komissiyası", "Nəticə bonusu", "Qeyri-pul mükafatı"], 3, "Töhfə pul ödənişi olmadan tanınır."],
["Eyni təşkilatda oxşar məsuliyyətlər üzrə ödəniş fərqləri araşdırılır. Hansı anlayışa uyğundur?", ["Daxili ədalət", "Xarici rəqabətlilik", "Vəzifənin qiymətləndirilməsi", "Maaş diapazonu"], 0, "Müqayisə təşkilat daxilindədir."],
["Şirkət təklif etdiyi maaşı bazardakı analoji işlərlə müqayisə edir. Hansı anlayışa uyğundur?", ["Daxili ədalət", "Xarici rəqabətlilik", "Vəzifənin qiymətləndirilməsi", "Maaş diapazonu"], 1, "Bazar mövqeyi araşdırılır."],
["Rolun mürəkkəbliyi və qərar məsuliyyəti balla ölçülür. Hansı anlayışa uyğundur?", ["Daxili ədalət", "Xarici rəqabətlilik", "Vəzifənin qiymətləndirilməsi", "Maaş diapazonu"], 2, "Vəzifənin nisbi dəyəri müəyyən edilir."],
["Bir dərəcə üçün minimum və maksimum əməkhaqqı göstərilir. Hansı anlayışa uyğundur?", ["Daxili ədalət", "Xarici rəqabətlilik", "Vəzifənin qiymətləndirilməsi", "Maaş diapazonu"], 3, "Ödəniş sərhədləri müəyyən edilir."],
["Maaş 1600, diapazonun orta nöqtəsi 2000 AZN-dir. Maaşın orta nöqtəyə nisbəti nədir?", ["80%", "100%", "120%", "90%"], 0, "1600 ÷ 2000 = 0,8."],
["Maaş və diapazonun orta nöqtəsi 1800 AZN-dir. Nisbət nədir?", ["80%", "100%", "120%", "90%"], 1, "İki bərabər məbləğin nisbəti 1-dir."],
["Maaş 2400, orta nöqtə 2000 AZN-dir. Nisbət nədir?", ["80%", "100%", "120%", "90%"], 2, "2400 ÷ 2000 = 1,2."],
["Maaş 1350, orta nöqtə 1500 AZN-dir. Nisbət nədir?", ["80%", "100%", "120%", "90%"], 3, "1350 ÷ 1500 = 0,9."],
["1500 AZN maaşın 10%-i qədər artım neçə manatdır?", ["150 AZN", "200 AZN", "250 AZN", "300 AZN"], 0, "1500 × 0,10 = 150."],
["4000 AZN satışın 5%-i qədər komissiya nə qədərdir?", ["150 AZN", "200 AZN", "250 AZN", "300 AZN"], 1, "4000 × 0,05 = 200."],
["1000 AZN mükafat dörd nəfərə bərabər bölünür. Hərəsinə nə çatır?", ["150 AZN", "200 AZN", "250 AZN", "300 AZN"], 2, "1000 ÷ 4 = 250."],
["İllik 3600 AZN əlavə ödənişin aylıq orta məbləği nədir?", ["150 AZN", "200 AZN", "250 AZN", "300 AZN"], 3, "3600 ÷ 12 = 300."],
["Mükafat yalnız əməkdaşın öz satış hədəfinə bağlıdır. Hansı anlayışa uyğundur?", ["Fərdi təşviq", "Komanda təşviqi", "Mənfəətdə iştirak", "Çevik güzəşt paketi"], 0, "Şəxsi nəticə əsas götürülür."],
["Bütün layihə üzvlərinin mükafatı ortaq keyfiyyət balından asılıdır. Hansı anlayışa uyğundur?", ["Fərdi təşviq", "Komanda təşviqi", "Mənfəətdə iştirak", "Çevik güzəşt paketi"], 1, "Qrupun nəticəsi birlikdə qiymətləndirilir."],
["Şirkət illik mənfəətin bir hissəsini işçilər arasında bölür. Hansı anlayışa uyğundur?", ["Fərdi təşviq", "Komanda təşviqi", "Mənfəətdə iştirak", "Çevik güzəşt paketi"], 2, "Bölgü müəssisənin mənfəətinə bağlıdır."],
["İşçi verilmiş limit daxilində nəqliyyat və ya idman dəstəyi seçir. Hansı anlayışa uyğundur?", ["Fərdi təşviq", "Komanda təşviqi", "Mənfəətdə iştirak", "Çevik güzəşt paketi"], 3, "Faydaların tərkibini işçi seçir."]
],
[
["Yeni filial üçün gələn il lazım olacaq işçi sayı hesablanır. Hansı anlayışa uyğundur?", ["Tələbin proqnozu", "Daxili təklifin təhlili", "Kadr boşluğu", "Fəaliyyət planı"], 0, "Gələcək ehtiyac ölçülür."],
["Mövcud işçilərdən neçəsinin yeni rola keçə biləcəyi araşdırılır. Hansı anlayışa uyğundur?", ["Tələbin proqnozu", "Daxili təklifin təhlili", "Kadr boşluğu", "Fəaliyyət planı"], 1, "Daxili kadr imkanları qiymətləndirilir."],
["Tələb olunan 12 və əlçatan 9 mütəxəssis arasındakı fərq göstərilir. Hansı anlayışa uyğundur?", ["Tələbin proqnozu", "Daxili təklifin təhlili", "Kadr boşluğu", "Fəaliyyət planı"], 2, "Çatışmayan ehtiyat üç nəfərdir."],
["İki nəfərin təlimə göndərilməsi və bir nəfərin işə qəbulu üçün tarixlər seçilir. Hansı anlayışa uyğundur?", ["Tələbin proqnozu", "Daxili təklifin təhlili", "Kadr boşluğu", "Fəaliyyət planı"], 3, "Boşluğu bağlamaq üçün tədbirlər müəyyənləşdirilir."],
["Tam həftə 40 saatdır. İki nəfər hərəsi 20 saat işləyir. Cəmi nə qədərdir?", ["1 tam ştat ekvivalenti", "1,5 tam ştat ekvivalenti", "2 tam ştat ekvivalenti", "2,5 tam ştat ekvivalenti"], 0, "40 ÷ 40 = 1."],
["Tam iş həftəsi 40 saatdır. Üç nəfər hərəsi 20 saat işləyir. Cəmi nə qədərdir?", ["1 tam ştat ekvivalenti", "1,5 tam ştat ekvivalenti", "2 tam ştat ekvivalenti", "2,5 tam ştat ekvivalenti"], 1, "60 ÷ 40 = 1,5."],
["Aylıq yük 240, bir ştatın məhsuldar vaxtı 120 saatdır. Ehtiyac nədir?", ["1 tam ştat ekvivalenti", "1,5 tam ştat ekvivalenti", "2 tam ştat ekvivalenti", "2,5 tam ştat ekvivalenti"], 2, "240 ÷ 120 = 2."],
["Aylıq yük 350, bir ştatın məhsuldar vaxtı 140 saatdır. Ehtiyac nədir?", ["1 tam ştat ekvivalenti", "1,5 tam ştat ekvivalenti", "2 tam ştat ekvivalenti", "2,5 tam ştat ekvivalenti"], 3, "350 ÷ 140 = 2,5."],
["Son beş ilin işçi sayı dinamikası gələcək dövrə tətbiq edilir. Hansı anlayışa uyğundur?", ["Trend təhlili", "Nisbət üsulu", "Ssenari planlaşdırması", "Ekspert rəyi"], 0, "Tarixi istiqamət əsas götürülür."],
["Hər 50 müştəriyə bir məsləhətçi nəzərdə tutulur. Hansı anlayışa uyğundur?", ["Trend təhlili", "Nisbət üsulu", "Ssenari planlaşdırması", "Ekspert rəyi"], 1, "İş həcmi ilə işçi sayı arasında əmsal qurulur."],
["Tələbin azalması, sabit qalması və artması üçün ayrı planlar hazırlanır. Hansı anlayışa uyğundur?", ["Trend təhlili", "Nisbət üsulu", "Ssenari planlaşdırması", "Ekspert rəyi"], 2, "Alternativ gələcək vəziyyətlər araşdırılır."],
["Yeni sahədə məlumat azdır və təcrübəli mütəxəssislərin mülahizələri toplanır. Hansı anlayışa uyğundur?", ["Trend təhlili", "Nisbət üsulu", "Ssenari planlaşdırması", "Ekspert rəyi"], 3, "Peşəkar mühakiməyə əsaslanılır."],
["Kritik rəhbər rolu üçün namizədlər iki il ərzində inkişaf etdirilir. Hansı anlayışa uyğundur?", ["Varislik planı", "Vəzifə təsviri", "Təşkilati struktur", "Əvəzləmə cədvəli"], 0, "Gələcək rəhbərlik üçün hazırlıq aparılır."],
["Bir rolun məqsədi, tapşırıqları və məsuliyyətləri yazılır. Hansı anlayışa uyğundur?", ["Varislik planı", "Vəzifə təsviri", "Təşkilati struktur", "Əvəzləmə cədvəli"], 1, "Vəzifənin məzmunu təsvir edilir."],
["Şöbələr və onların kimə tabe olduğu sxemdə göstərilir. Hansı anlayışa uyğundur?", ["Varislik planı", "Vəzifə təsviri", "Təşkilati struktur", "Əvəzləmə cədvəli"], 2, "Hesabat əlaqələri göstərilir."],
["Məzuniyyətdə olan əməkdaşın işini həmin həftə kimin görəcəyi yazılır. Hansı anlayışa uyğundur?", ["Varislik planı", "Vəzifə təsviri", "Təşkilati struktur", "Əvəzləmə cədvəli"], 3, "Müvəqqəti əvəzetmə təşkil olunur."],
["240 sadə müraciətin hərəsi 15 dəqiqə çəkir. Ümumi yük nədir?", ["60 saat", "90 saat", "120 saat", "150 saat"], 0, "240 × 15 ÷ 60 = 60."],
["120 sorğunun hərəsi 45 dəqiqə çəkir. Ümumi yük nədir?", ["60 saat", "90 saat", "120 saat", "150 saat"], 1, "120 × 45 ÷ 60 = 90."],
["160 saatın 25%-i iclaslara gedir. Digər işlərə nə qalır?", ["60 saat", "90 saat", "120 saat", "150 saat"], 2, "160 × 0,75 = 120."],
["300 sənədin hərəsinə yarım saat sərf edilir. Yük nədir?", ["60 saat", "90 saat", "120 saat", "150 saat"], 3, "300 × 0,5 = 150."]
],
[
["“İş şəraitimdən və əməkhaqqımdan razıyam.” Hansı anlayışa uyğundur?", ["İş məmnuniyyəti", "İşə bağlılıq", "Təşkilata aidiyyət", "Ayrılmaq niyyəti"], 0, "Mövcud şərtlərin necə dəyərləndirildiyi ifadə edilir."],
["“Tapşırıqlarımı həvəslə görür və işimə dərindən diqqət ayırıram.” Hansı anlayışa uyğundur?", ["İş məmnuniyyəti", "İşə bağlılıq", "Təşkilata aidiyyət", "Ayrılmaq niyyəti"], 1, "Enerji və işə həvəslə qoşulma vurğulanır."],
["“Özümü burada komandanın bir hissəsi kimi hiss edirəm.” Hansı anlayışa uyğundur?", ["İş məmnuniyyəti", "İşə bağlılıq", "Təşkilata aidiyyət", "Ayrılmaq niyyəti"], 2, "Qəbul olunma və qrupa mənsubiyyət ifadə edilir."],
["“Yaxın altı ayda başqa iş axtarmağı planlaşdırıram.” Hansı anlayışa uyğundur?", ["İş məmnuniyyəti", "İşə bağlılıq", "Təşkilata aidiyyət", "Ayrılmaq niyyəti"], 3, "Gələcəkdə təşkilatı tərk etmək istəyi bildirilir."],
["Hər iki həftədən bir kollektivə eyni üç sual göndərilir. Hansı anlayışa uyğundur?", ["Qısa nəbz sorğusu", "Çıxış müsahibəsi", "Qalma müsahibəsi", "Fokus qrupu"], 0, "Qısa və təkrarlanan sorğu dəyişiklikləri izləyir."],
["İşdən gedən əməkdaşla ayrılma səbəbləri müzakirə olunur. Hansı anlayışa uyğundur?", ["Qısa nəbz sorğusu", "Çıxış müsahibəsi", "Qalma müsahibəsi", "Fokus qrupu"], 1, "Məlumat ayrılma zamanı toplanır."],
["İşini davam etdirən əməkdaşla onu təşkilatda saxlayan amillər barədə fərdi söhbət aparılır. Hansı anlayışa uyğundur?", ["Qısa nəbz sorğusu", "Çıxış müsahibəsi", "Qalma müsahibəsi", "Fokus qrupu"], 2, "Məqsəd qalma səbəblərini anlamaqdır."],
["Moderator altı əməkdaşla eyni mövzunu birgə müzakirə edir. Hansı anlayışa uyğundur?", ["Qısa nəbz sorğusu", "Çıxış müsahibəsi", "Qalma müsahibəsi", "Fokus qrupu"], 3, "Kiçik qrupun qarşılıqlı müzakirəsi aparılır."],
["Əməkdaş işi hansı üsulla görəcəyini özü seçməkdən həvəslənir. Hansı anlayışa uyğundur?", ["Muxtariyyət", "Səriştə hissi", "Əlaqəlilik", "Xarici maddi stimul"], 0, "Qərar azadlığı motivasiya yaradır."],
["Əvvəl çətin görünən işi bacardığını görmək əməkdaşı həvəsləndirir. Hansı anlayışa uyğundur?", ["Muxtariyyət", "Səriştə hissi", "Əlaqəlilik", "Xarici maddi stimul"], 1, "Bacarığın artdığını hiss etmək ön plandadır."],
["Əməkdaşı həmkarları ilə yaxın münasibət və qarşılıqlı dəstək ruhlandırır. Hansı anlayışa uyğundur?", ["Muxtariyyət", "Səriştə hissi", "Əlaqəlilik", "Xarici maddi stimul"], 2, "Sosial bağlar motivasiya mənbəyidir."],
["Əməkdaş əlavə ödəniş almaq üçün müsabiqəyə qatılır. Hansı anlayışa uyğundur?", ["Muxtariyyət", "Səriştə hissi", "Əlaqəlilik", "Xarici maddi stimul"], 3, "Davranışı maddi mükafat təşviq edir."],
["İcraçıya öz işini planlaşdırmaq və keyfiyyət qərarı vermək səlahiyyəti də verilir. Hansı anlayışa uyğundur?", ["İşin zənginləşdirilməsi", "İşin genişləndirilməsi", "İş rotasiyası", "İşin sadələşdirilməsi"], 0, "Qərar məsuliyyəti dərinləşir."],
["Vəzifəyə eyni məsuliyyət səviyyəsində iki əlavə tapşırıq daxil edilir. Hansı anlayışa uyğundur?", ["İşin zənginləşdirilməsi", "İşin genişləndirilməsi", "İş rotasiyası", "İşin sadələşdirilməsi"], 1, "Üfüqi tapşırıq çeşidi artır."],
["Əməkdaş hər rüb fərqli iş funksiyasına keçir. Hansı anlayışa uyğundur?", ["İşin zənginləşdirilməsi", "İşin genişləndirilməsi", "İş rotasiyası", "İşin sadələşdirilməsi"], 2, "İş rolları növbəli dəyişir."],
["Təkrarlanan prosesdə artıq addımlar çıxarılır və iş daha asan hala gətirilir. Hansı anlayışa uyğundur?", ["İşin zənginləşdirilməsi", "İşin genişləndirilməsi", "İş rotasiyası", "İşin sadələşdirilməsi"], 3, "Mürəkkəblik azaldılır."],
["Sorğuya cavab verənlərin sayı dəvət olunanlara bölünür. Hansı anlayışa uyğundur?", ["İştirak səviyyəsi", "Müsbət cavab payı", "Cavabların yayılması", "Tədbirlərin icra faizi"], 0, "Əhatə və iştirak ölçülür."],
["4 və 5 bal verənlərin sayı bütün etibarlı cavablara bölünür. Hansı anlayışa uyğundur?", ["İştirak səviyyəsi", "Müsbət cavab payı", "Cavabların yayılması", "Tədbirlərin icra faizi"], 1, "Şkalada yüksək qiymətlərin payı hesablanır."],
["Eyni orta bala malik iki qrupun standart kənarlaşması müqayisə edilir. Hansı anlayışa uyğundur?", ["İştirak səviyyəsi", "Müsbət cavab payı", "Cavabların yayılması", "Tədbirlərin icra faizi"], 2, "Standart kənarlaşma qiymətlərin səpələnməsini göstərir."],
["Sorğudan sonra tamamlanan işlərin sayı planlaşdırılan tədbirlərin sayına bölünür. Hansı anlayışa uyğundur?", ["İştirak səviyyəsi", "Müsbət cavab payı", "Cavabların yayılması", "Tədbirlərin icra faizi"], 3, "Rəydən sonra görülən işlər izlənir."]
],
[
["Komissiya üzvünün yaxın qohumu vakansiyaya müraciət edib. Hansı anlayışa uyğundur?", ["Maraqların toqquşması", "Məxfilik riski", "Məlumatın təhrif edilməsi", "Qərəzli seçim"], 0, "Şəxsi maraq qərarın obyektivliyinə təsir edə bilər."],
["Fərdi maaş siyahısı səhvən bütün şöbəyə göndərilib. Hansı anlayışa uyğundur?", ["Maraqların toqquşması", "Məxfilik riski", "Məlumatın təhrif edilməsi", "Qərəzli seçim"], 1, "Fərdi məlumatı səlahiyyəti olmayan şəxslər görə bilər."],
["Hesabatı yaxşı göstərmək üçün faktiki ayrılma sayı azaldılıb. Hansı anlayışa uyğundur?", ["Maraqların toqquşması", "Məxfilik riski", "Məlumatın təhrif edilməsi", "Qərəzli seçim"], 2, "Göstərici bilərəkdən dəyişdirilib."],
["Müsahibəçi vəzifəyə aidiyyəti olmayan şəxsi zövqə əsasən namizədə bal verir. Hansı anlayışa uyğundur?", ["Maraqların toqquşması", "Məxfilik riski", "Məlumatın təhrif edilməsi", "Qərəzli seçim"], 3, "Qərar iş meyarlarından kənara çıxır."],
["Təlim qeydiyyatından ehtiyac olmayan şəxsi məlumat xanaları çıxarılır. Hansı anlayışa uyğundur?", ["Məlumatın minimuma endirilməsi", "Məqsədin məhdudlaşdırılması", "Saxlama müddətinin idarəsi", "Girişin məhdudlaşdırılması"], 0, "Yalnız zəruri məlumat toplanır."],
["Sorğu cavablarından yalnız əvvəlcədən bildirilmiş araşdırmada istifadə edilir. Hansı anlayışa uyğundur?", ["Məlumatın minimuma endirilməsi", "Məqsədin məhdudlaşdırılması", "Saxlama müddətinin idarəsi", "Girişin məhdudlaşdırılması"], 1, "İstifadə məqsədi müəyyən çərçivədə saxlanılır."],
["Sənədlərin nə vaxt nəzərdən keçiriləcəyi və silinəcəyi cədvəldə göstərilir. Hansı anlayışa uyğundur?", ["Məlumatın minimuma endirilməsi", "Məqsədin məhdudlaşdırılması", "Saxlama müddətinin idarəsi", "Girişin məhdudlaşdırılması"], 2, "Məlumatın saxlanma dövrü idarə olunur."],
["Komanda rəhbəri sistemdə yalnız öz bölməsinin fərdi nəticələrini görə bilir. Hansı anlayışa uyğundur?", ["Məlumatın minimuma endirilməsi", "Məqsədin məhdudlaşdırılması", "Saxlama müddətinin idarəsi", "Girişin məhdudlaşdırılması"], 3, "Səlahiyyət rola uyğun verilir."],
["İşə başlama tarixi tələb olunur, amma bəzi xanalarda məlumat yoxdur. Hansı anlayışa uyğundur?", ["Tamlıq", "Dəqiqlik", "Unikallıq", "Ardıcıllıq"], 0, "Zəruri dəyərlər çatışmır."],
["Sistemdəki tarix ilkin sənəddəki həqiqi tarixdən fərqlənir. Hansı anlayışa uyğundur?", ["Tamlıq", "Dəqiqlik", "Unikallıq", "Ardıcıllıq"], 1, "Qeyd faktla uyğun gəlmir."],
["Bir əməkdaş eyni reyestrə səhvən iki dəfə daxil edilib. Hansı anlayışa uyğundur?", ["Tamlıq", "Dəqiqlik", "Unikallıq", "Ardıcıllıq"], 2, "Təkrarlanan qeyd yaranıb."],
["İki sistem eyni şöbəni razılaşdırılmamış fərqli kodlarla göstərir. Hansı anlayışa uyğundur?", ["Tamlıq", "Dəqiqlik", "Unikallıq", "Ardıcıllıq"], 3, "Sistemlər arasında vahid kodlaşdırma pozulub."],
["Fərdi cavablar əvəzinə şöbə üzrə ümumi say təqdim olunur. Hansı anlayışa uyğundur?", ["Aqreqasiya", "Psevdonimləşdirmə", "Maskalama", "Dəyişiklik jurnalı"], 0, "Məlumat qrup səviyyəsində birləşdirilir."],
["Adlar kodlarla əvəz edilir, uyğunluq açarı ayrıca saxlanılır. Hansı anlayışa uyğundur?", ["Aqreqasiya", "Psevdonimləşdirmə", "Maskalama", "Dəyişiklik jurnalı"], 1, "Açarla şəxsi yenidən müəyyən etmək mümkündür."],
["Ekranda telefon nömrəsinin yalnız son iki rəqəmi görünür. Hansı anlayışa uyğundur?", ["Aqreqasiya", "Psevdonimləşdirmə", "Maskalama", "Dəyişiklik jurnalı"], 2, "Dəyərin bir hissəsi gizlədilir."],
["Sistem qeydi kimin nə vaxt yenilədiyini saxlayır. Hansı anlayışa uyğundur?", ["Aqreqasiya", "Psevdonimləşdirmə", "Maskalama", "Dəyişiklik jurnalı"], 3, "Əməliyyatların tarixçəsi izlənir."],
["Namizədə avtomatik qiymətləndirmənin hansı mərhələdə istifadə edildiyi izah olunur. Hansı anlayışa uyğundur?", ["Şəffaflıq", "İnsan nəzarəti", "Ədalətlilik yoxlaması", "Düzəliş imkanı"], 0, "Proses barədə məlumat verilir."],
["Mütəxəssis sistemin tövsiyəsini araşdırır və əsas olduqda dəyişir. Hansı anlayışa uyğundur?", ["Şəffaflıq", "İnsan nəzarəti", "Ədalətlilik yoxlaması", "Düzəliş imkanı"], 1, "Yekun qərara real insan müdaxiləsi mümkündür."],
["Eyni ixtisas səviyyəsinə malik qruplar üzrə nəticə fərqləri araşdırılır. Hansı anlayışa uyğundur?", ["Şəffaflıq", "İnsan nəzarəti", "Ədalətlilik yoxlaması", "Düzəliş imkanı"], 2, "Mümkün sistematik qeyri-bərabərlik yoxlanır."],
["Əməkdaş profildəki səhv təcrübə məlumatını yeniləmək üçün müraciət edə bilir. Hansı anlayışa uyğundur?", ["Şəffaflıq", "İnsan nəzarəti", "Ədalətlilik yoxlaması", "Düzəliş imkanı"], 3, "Səhvin aradan qaldırılması üçün mexanizm var."]
]];
function offerCertificate(topic,points,total,parent=el("question"),courseEN=""){
 const date=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',day:'2-digit',month:'2-digit',year:'numeric'}).format(new Date()).replaceAll('/','.');
 const form=document.createElement('form');parent.append(form);
 form.style.cssText='background:#edf1ff;padding:20px;border-radius:16px;margin:16px 0';
 form.innerHTML=`<h3>Təbriklər! ${courseEN?'Dörd modulu uğurla tamamladınız.':'Testi uğurla tamamladınız.'}</h3>
 <label>Ad və soyad<input required maxlength="72" autocomplete="off" placeholder="Məsələn, Aysel Əliyeva"></label>
 <label>Dil<select><option>Azərbaycan dili</option><option>English</option></select></label> <button class="primary">Sertifikatı PDF kimi yüklə ↓</button>
 <p style="font-size:14px">Adınız yalnız bu cihazda işlənir. Bu sənəd ${courseEN?'təlim üzrə dörd modul testinin':'HR Points özünüqiymətləndirmə testinin'} nəticəsini göstərir. Şəxsiyyət və nəticə müstəqil təsdiqlənmir.</p>`;
 const input=form.querySelector('input');
 input.oninput=()=>input.setCustomValidity('');
 form.onsubmit=e=>{
  e.preventDefault();
  const name=input.value.normalize('NFC').trim().replace(/\s+/g,' ');
  if(!/^[\p{L}][\p{L}\p{M} ’'.-]*$/u.test(name)||name.split(' ').filter(x=>/\p{L}/u.test(x)).length<2){
   input.setCustomValidity('Adınızı və soyadınızı yazın.');input.reportValidity();return;
  }
  const en=form.querySelector('select').selectedIndex===1;
  const id='HR-'+crypto.randomUUID().slice(0,18).toUpperCase();
  const url='https://hrtopics.github.io/yoxla.html#'+id;
  const title=en?courseEN||['HR Analytics','Leadership and Management','Recruitment and Selection','Onboarding','Performance Management','Learning and Development','Compensation and Rewards','Workforce Planning','Employee Engagement and Motivation','HR Ethics and Data Management','HR Request Management','Shift Scheduling'][topics.indexOf(topic)]||topic:topic;
  const canvas=document.createElement('canvas');
  canvas.width=2382;canvas.height=1684;
  const c=canvas.getContext('2d');
  c.scale(2,2);
  const blue='#304ee2',navy='#142044',gold='#ffca46',paper='#fffdf6';
  function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function disc(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
  function text(str,x,y,size,color=navy,max=990,font='bold Arial'){
   const [weight,family]=font.split(' ');
   do{c.font=weight+' '+size--+'px '+family}while(c.measureText(str).width>max&&size>15);
   c.textAlign='center';c.fillStyle=color;c.fillText(str,x,y,max);
  }
  box(0,0,1191,842,navy);box(18,18,1155,806,paper);
  c.strokeStyle='#c8a34f';c.lineWidth=1.5;c.strokeRect(36,36,1119,770);
  box(36,36,144,18,blue);box(180,36,74,18,gold);
  box(937,788,74,18,gold);box(1011,788,144,18,blue);
  box(508,75,65,50,blue);text('HR',540,111,30,'white');text('Points',634,111,31);
  text(courseEN?(en?'CERTIFICATE OF COMPLETION':'TƏLİM SERTİFİKATI'):(en?'CERTIFICATE OF ACHIEVEMENT':'UĞUR SERTİFİKATI'),595,225,62);
  text(courseEN?(en?'4 MODULES  •  20 QUESTIONS':'4 MODUL  •  20 SUAL'):(en?'ONLINE  •  SELF-ASSESSMENT':'ONLAYN  •  ÖZÜNÜQİYMƏTLƏNDİRMƏ'),595,275,17,blue);
  text(name,595,382,62,navy,982,'bold Georgia');
  box(290,409,610,2,'#c8a34f');
  text('“'+title+'”',595,484,36,blue);
  text(courseEN?(en?'Completed all four modules and passed each module assessment.':'təliminin dörd modulunu tamamlayıb və bütün modul testlərini keçib.') : en?'Successfully completed the HR Points self-assessment shown above.':'mövzusu üzrə HR Points testini uğurla tamamlayıb.',595,536,27,navy,990,'normal Arial');
  disc(595,658,78,gold);disc(595,658,71,navy);
  text(Math.round(points/total*100)+'%',595,660,36,'white');
  text(points+' / '+total,595,692,19,gold);
  text(en?'COMPLETION DATE':'TAMAMLANMA TARİXİ',275,642,16,blue);text(date,275,685,25);
  const qr=qrcode(0,'M');qr.addData(url);qr.make();
  const side=qr.getModuleCount();box(842,565,side*3+24,side*3+24,'white');
  for(let i=0;i<side;i++)for(let j=0;j<side;j++)if(qr.isDark(i,j))box(854+j*3,577+i*3,3,3,'#000000');
  text(id,854+side*1.5,721,16,navy);
  text('hrtopics.github.io',275,721,16,blue);
  try{const records=JSON.parse(localStorage.getItem('hrRecords')||'[]');records.unshift({id,date,topic,score:points+'/'+total});localStorage.setItem('hrRecords',JSON.stringify(records.slice(0,100)))}catch{}
  let share=form.querySelector('a.share');
  if(!share){share=document.createElement('a');share.className='share';share.rel='noopener';form.append(share)}
  share.href='https://www.linkedin.com/sharing/share-offsite/?url='+encodeURIComponent(courseEN?'https://hrtopics.github.io/telimler.html':'https://hrtopics.github.io/sertifikat.html');
  share.textContent=courseEN?'LinkedIn-də təlimi paylaş ↗':'LinkedIn-də test keçidini paylaş ↗';
  text(en?'Self-assessment only. Participant identity has not been verified.':'Sənəd onlayn test nəticəsinə əsaslanır. İştirakçının şəxsiyyəti yoxlanılmayıb.',595,776,15,navy,950,'normal Arial');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(pdfFromCanvas(canvas));
  link.download='HR-Points-'+topic.replaceAll(' ','-')+'.pdf';
  form.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000);
 };
}
// Single A4 landscape page, embedded JPEG keeps Azerbaijani glyphs intact.
function pdfFromCanvas(canvas){
 const jpeg=Uint8Array.from(atob(canvas.toDataURL('image/jpeg',0.96).split(',')[1]),ch=>ch.charCodeAt(0));
 const parts=[],offsets=[];
 let size=0;
 function write(v){parts.push(v);size+=typeof v==='string'?v.length:v.byteLength}
 function obj(v){offsets.push(size);write(offsets.length+' 0 obj\n'+v+'\n')}
 write('%PDF-1.4\n');
 obj('<< /Type /Catalog /Pages 2 0 R >> endobj');
 obj('<< /Type /Pages /Count 1 /Kids [3 0 R] >> endobj');
 obj('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Img 4 0 R >> >> /Contents 5 0 R >> endobj');
 obj('<< /Type /XObject /Subtype /Image /Width '+canvas.width+' /Height '+canvas.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jpeg.length+' >>\nstream');
 write(jpeg);write('\nendstream\nendobj\n');
 const draw='q 842 0 0 595 0 0 cm /Img Do Q\n';
 obj('<< /Length '+draw.length+' >>\nstream\n'+draw+'endstream endobj');
 const xref=size;
 write('xref\n0 6\n0000000000 65535 f \n');
 offsets.forEach(n=>write(String(n).padStart(10,'0')+' 00000 n \n'));
 write('trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'});
}
if(window.extendTopics && (el('quiz')||el('exam')))window.extendTopics(tests);
function sample(bank,n){
 const seen=new Set(),chosen=[];
 for(const item of shuffled(bank)){
  const group=item[4]||item;
  if(seen.has(group))continue;
  seen.add(group);chosen.push(item.slice(0,4));
  if(chosen.length===n)break;
 }
 return chosen;
}
window.hrBank={tests,topics,shuffled,offerCertificate,sample};
if(el('quiz')){
const select=el('topic');
topics.push('HR müraciətlərinin idarə edilməsi');
tests.push([
 ["Həftənin əvvəlində HR komandasının 14 açıq müraciəti var idi. Həftə ərzində 38 yeni müraciət daxil oldu, 41 müraciət bağlandı. Heç biri yenidən açılmadı. Həftənin sonunda neçə müraciət açıq qaldı?",["3","11","17","52"],1,"Əvvəlki qalığa yeni müraciətləri əlavə edib bağlananları çıxırıq. 14 + 38 − 41 = 11."],
 ["Yeni əməkdaş eyni giriş problemi barədə həm e-poçtla, həm də portalda yazıb. Komanda unikal problemlərin sayını ölçür. Bu iki qeydi necə işləmək lazımdır?",["Hər kanalda ayrıca həll prosesi başlatmaq","Yalnız son mesajı saxlayıb əvvəlkini silmək","Qeydləri əlaqələndirib problemi bir dəfə saymaq və hər iki mesajı saxlamaq","Hər iki qeydi həll olunmuş kimi bağlamaq"],2,"İki mesaj bir problemə aiddir. Əlaqələndirilmiş qeydlər yazışma tarixçəsini qoruyur və problemi iki dəfə saymağın qarşısını alır."],
 ["HR komandası ilk fərdi cavab üçün iki saatlıq hədəf qoyub. Müraciət saat 09:10-da daxil olub, avtomatik bildiriş 09:11-də, mütəxəssisin ilk fərdi cavabı 10:45-də göndərilib. Həll 12:00-da təqdim edilib. İlk fərdi cavab müddəti nə qədərdir?",["1 dəqiqə","75 dəqiqə","170 dəqiqə","95 dəqiqə"],3,"09:10-dan 10:45-dək 1 saat 35 dəqiqə keçir. Avtomatik bildiriş və həll vaxtı bu göstəriciyə daxil edilmir."],
 ["Daxili qaydaya görə əvvəlcə ən çox əməkdaşın işini dərhal dayandıran problem həll edilir. Hansı müraciət birinci seçilməlidir?",["Bu gün işə başlayan 12 nəfər iş sisteminə daxil ola bilmir","40 nəfər gələn ayın təlim cədvəlini gözləyir","Bir əməkdaş bu gün hesabatını sistemə yükləyə bilmir","25 nəfər növbəti rübün seminarına qeydiyyat tarixini soruşur"],0,"12 nəfərin işi hazırda dayanıb. Təlim və seminarla bağlı sorğular daha çox insana aid olsa da, onların cari işinə mane olmur."],
 ["HR komandası 80 müraciətdən 60-nı ilk əlaqədə, 12-ni ikinci əlaqədə həll edib. Qalan 8 müraciət açıqdır. Daxil olan bütün müraciətlərin neçə faizi ilk əlaqədə həll edilib?",["60%","75%","83,3%","90%"],1,"Baza daxil olan 80 müraciətin hamısıdır. 60 ÷ 80 × 100 = 75%. Yalnız bağlananları götürsəydik, məxrəc 72 olardı."],
 ["HR mütəxəssisi müraciəti təlim komandasına ötürür. Əməkdaşın eyni məlumatı yenidən izah etməməsi və işin sahibsiz qalmaması üçün hansı addım daha uyğundur?",["Müraciəti ümumi ünvana göndərib bağlamaq","Əməkdaşdan yeni müraciət açmasını istəmək","Problemi və görülən işləri qeyd edib yeni məsulu və növbəti cavab vaxtını təsdiqləmək","Yalnız müraciətin kateqoriyasını dəyişmək"],2,"Qısa tarixçə təkrar izahı azaldır. Yeni məsulun işi qəbul etməsi və cavab vaxtının razılaşdırılması izləməni asanlaşdırır."],
 ["Komandanın üç açıq müraciəti müvafiq olaraq 1, 3 və 9 gündür gözləyir. Hesabatda yalnız bağlanmış müraciətlərin orta həll müddəti göstərilir. Gecikən açıq işləri görmək üçün nə əlavə edilməlidir?",["Açıq müraciətlərin neçə gündür gözlədiyini göstərən bölgü","Bağlanmış müraciətlərin kanallar üzrə sayı","Göndərilmiş cavabların orta uzunluğu","Həftə ərzində portala daxil olanların sayı"],0,"Açıq işlər bağlanmış müraciətlərin ortalamasına düşmür. Gözləmə müddətləri üzrə bölgü 9 gündür açıq qalan işi üzə çıxarır."],
 ["Bir ayda bağlanan 50 müraciətin 6-sı növbəti 7 gündə yenidən açılıb. Bu 6 müraciətdən biri həmin müddətdə iki dəfə açılıb. Ən azı bir dəfə yenidən açılmış unikal müraciətlərin payı nədir?",["7%","14%","6%","12%"],3,"Hər müraciət bir dəfə sayılır. 6 ÷ 50 × 100 = 12%. Açılma hadisələrinin sayı isə 7-dir."],
 ["Təlim portalında yeni təlimat yerləşdirilib. Əvvəlki ay 200 qeydiyyat cəhdinə 30 yardım müraciəti, sonrakı ay 400 cəhdə 40 müraciət düşüb. Hər 100 cəhdə düşən müraciət sayı necə dəyişib?",["10-dan 15-ə yüksəlib","15-dən 10-a enib","30-dan 40-a yüksəlib","Hər iki ay 10 olub"],1,"30 ÷ 200 × 100 = 15, 40 ÷ 400 × 100 = 10. Cəhd başına müraciət azalıb. Bu müqayisə azalmanın səbəbini təkbaşına sübut etmir."],
 ["HR komandası orta bağlanma müddətini azaldıb, amma əməkdaşlar problemin həll olunmadığını yazırlar. Müraciətlərin vaxtından əvvəl bağlanıb-bağlanmadığını necə yoxlamaq olar?",["Ən sürətli mütəxəssisin nəticəsini hamıya hədəf qoymaq","Yalnız gündə bağlanan müraciətləri saymaq","Bağlanmış işlərdən təsadüfi nümunə seçib həlli əməkdaşlarla dəqiqləşdirmək və təkrar müraciətləri yoxlamaq","Avtomatik cavabların göndərilmə vaxtını müqayisə etmək"],2,"Əməkdaşın təsdiqi və eyni problemlə bağlı təkrar əlaqə həllin keyfiyyətini yoxlamağa kömək edir. Bağlanma sürəti bunu ayrıca göstərmir."]
]);
topics.push('Növbə cədvəlinin planlaşdırılması');
tests.push([
 ["Saat 10-dan 12-dək hər an 6 əməkdaş lazımdır. İlk saatda 5, ikinci saatda 7 nəfər işləyir. İşləri başqa saata keçirmək olmur. Hansı nəticə doğrudur?",["İki saatın tələbatı tam ödənir","İlk saatda bir nəfər çatışmır","Hər iki saatda bir nəfər çatışmır"],1,"Orta hesabla 6 nəfər işləsə də, saat 10-dan 11-dək cəmi 5 nəfər var. Sonrakı saatın əlavə əməkdaşı həmin boşluğu doldurmur."],
 ["Növbədə 8 nəfər var. Xidmət üçün daim azı 6 nəfər iş başında qalmalıdır. Başqa işi olan yoxdursa, eyni anda ən çox neçə nəfər fasiləyə çıxa bilər?",["2","3","6"],0,"8 − 6 = 2. Üç nəfər fasiləyə çıxsa, xidmətdə yalnız 5 nəfər qalar."],
 ["Eyni vaxtda iki kassir və bir anbar işçisi lazımdır. İki nəfər yalnız kassada, üçüncü şəxs hər iki sahədə işləyə bilir. Hər kəs bir işi görür. Hər iki işi bacaran əməkdaş hara təyin edilməlidir?",["İkinci kassaya","Ehtiyat heyətə","Anbara"],2,"İki kassanın hər birini bir kassir idarə edə bilər. Anbarda işləyə bilən yeganə şəxs üçüncü əməkdaşdır."],
 ["Bir saatda 85 sənəd yoxlanmalıdır. Hər əməkdaş saatda ən çox 20 sənəd yoxlayır. Bütün sənədlər hazırdır. İşi vaxtında bitirmək üçün ən azı neçə nəfər lazımdır?",["4","5","6"],1,"4 nəfər ən çox 80 sənəd yoxlayır. Qalan 5 sənəd üçün beşinci əməkdaş lazımdır."],
 ["Səhər növbəsində 9, axşam növbəsində 8 nəfər qeyd olunub. Üç əməkdaş hər iki siyahıdadır. Gün ərzində neçə fərqli şəxs işləyəcək?",["14","17","11"],0,"9 + 8 − 3 = 14. Hər iki siyahıdakı üç nəfər cəmdə iki dəfə sayıldığı üçün onları bir dəfə çıxırıq."],
 ["Birinci komanda saat 15:00-da işi bitirir. Təhvil zamanı hər iki komanda 20 dəqiqə birlikdə işləməlidir. İkinci komanda ən gec nə vaxt başlamalıdır?",["15:20","15:00","14:40"],2,"Saat 14:40-dan 15:00-dək komandalar 20 dəqiqə birlikdə işləyə bilər."],
 ["Bir həftə üçün nəzərdə tutulan 40 növbə yerindən 36-sına əməkdaş təyin edilib. Təminat hədəfi 95%-dir. Hədəfə çatmaq üçün daha neçə yer doldurulmalıdır?",["4","2","3"],1,"40 × 0,95 = 38. Artıq 36 yer doludur. 38 − 36 = 2."],
 ["Şənbə günü 4 nəfər lazımdır və 4 nəfər planlaşdırılıb. Bazar günü 3 nəfər lazımdır və 5 nəfər planlaşdırılıb. Hamı eyni işi görür. Bir nəfər bazar növbəsini şənbədəki həmkarı ilə dəyişsə, bazar günü neçə nəfər artıq olacaq?",["1","0","2"],2,"Qarşılıqlı dəyişmə zamanı hər gün bir nəfər gedir, biri gəlir. Bazar günü yenə 5 nəfər işləyir və tələbatdan 2 nəfər artıq qalır."],
 ["İki saatlıq dövrdə ilk 30 dəqiqə üçün 4, qalan 90 dəqiqə üçün 2 əməkdaş tələb olunur. Ümumi tələbat neçə nəfər-saatdır?",["5","6","8"],0,"İlk yarım saat üçün 4 × 0,5 = 2, sonrakı dövr üçün 2 × 1,5 = 3 nəfər-saat lazımdır. Cəmi 5 nəfər-saat edir."],
 ["Cədvəldə 12 nəfər var. Onlardan 3-ü təlimdə, 2-si başqa filialdadır. Başqa filialdakılardan biri orada təlim keçir və hər iki siyahıya daxildir. Hazırda əsas filialda neçə nəfər xidmət göstərə bilər?",["7","9","8"],2,"Xidmətə çıxa bilməyən fərqli əməkdaşların sayı 3 + 2 − 1 = 4-dür. Əsas filialda 12 − 4 = 8 nəfər qalır."]
]);
const quickLinks=el('quiz').querySelector('a[href*="?topic=10"]')?.parentElement;
if(quickLinks){
 const link=document.createElement('a');
 link.href='/testler.html?topic=11#quiz';
 link.textContent='Qısa test · Növbə cədvəlinin planlaşdırılması · 10 sual';
 quickLinks.append(link);
}
select.replaceChildren(...topics.map((name,i)=>new Option((name==='HR müraciətlərinin idarə edilməsi'?'HR müraciətləri':name==='Növbə cədvəlinin planlaşdırılması'?'Növbə planı':name)+' · '+tests[i].length+(tests[i].length>20?' sualdan 20-si':' sual'),String(i))));
const summary=document.createElement('p');
summary.textContent=topics.length+' mövzu · Cəmi '+tests.flat().length+' sual · Əsas testlərdə təsadüfi 20 sual, qısa testlərdə 10 sual';
select.closest('label').before(summary);
function shuffleOptions(list){
 const result=[...list];
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [result[i],result[j]]=[result[j],result[i]];
 }
 return result;
}
let index,score,list,missed,fullTest;
const threshold=0.8;
const rule=document.createElement('p');
select.closest('label').after(rule);
const area=el('question');
function add(type,text,cls=''){
 const item=document.createElement(type);item.textContent=text;item.className=cls;area.append(item);return item;
}
function render(){

 area.replaceChildren();
 if(index===list.length){
  if(fullTest)window.hpSave?.(topics[select.selectedIndex],score,list.length);
  add('h3','Nəticə · '+score+' / '+list.length+' ('+Math.round(score/list.length*100)+'%)');
  if(fullTest&&score>=Math.ceil(list.length*threshold))offerCertificate(topics[select.selectedIndex],score,list.length);
  else add('p',fullTest?'Sertifikat almaq üçün tam testi yenidən işləyə bilərsiniz.':'Bu, məşq nəticəsidir. Sertifikat üçün tam testi tamamlayın.');
  if(missed.length){
   add('button','Səhv cavabları təkrarla ('+missed.length+')').onclick=()=>begin(missed);
  }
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
   if(i===key)score++;else {missed.push(list[index]);e.currentTarget.classList.add('wrong');}
   add('p',(i===key?'Doğrudur. ':'Düzgün cavab — '+options[key]+'. ')+why);
   add('button',index===list.length-1?'Nəticəni göstər':'Növbəti sual →','primary').onclick=()=>{index++;render()};
  };
 });
}
function begin(items,graded=false){
 fullTest=graded;
 rule.textContent=fullTest?'Sertifikat üçün '+items.length+' sualdan ən azı '+Math.ceil(items.length*threshold)+' düzgün cavab tələb olunur (80%).':'Məşq rejimi · Yalnız səhv cavablar təkrarlanır.';
 index=score=0;missed=[];
 list=shuffled(items).map(([q,options,key,why])=>{
  const answers=shuffled(options);
  return [q,answers,answers.indexOf(options[key]),why];
 });
 render();
}
function start(){const bank=tests[select.selectedIndex];begin(sample(bank,Math.min(20,bank.length)),true)}
select.selectedIndex=Math.min(topics.length-1,Math.max(0,parseInt(new URLSearchParams(location.search).get('topic'))||0));
select.onchange=start;start();
}
function shuffled(list){const pool=list.slice();for(let j=pool.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[pool[k],pool[j]]=[pool[j],pool[k]]}return pool}

}
