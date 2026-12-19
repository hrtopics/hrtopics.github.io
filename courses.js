(()=>{
const {tests,shuffled,offerCertificate}=window.hrBank;
const law=[
{
title:'Əmək müqaviləsini necə yoxlamalı?',
refs:'43 və 45',
intro:'Təsəvvür edin ki, şirkətə yeni mütəxəssis qəbul edirsiniz. Namizəd iş təklifini qəbul edib. Müqavilə layihəsini ona göndərməzdən əvvəl hansı məlumatları tutuşdurmalısınız?',
parts:[
['İşin məzmununu dəqiqləşdirin','Əvvəl tərəflərin məlumatlarını və iş yerini yoxlayın. Vəzifənin adı işçinin təşkilatdakı rolunu göstərir. Əmək funksiyası isə onun hansı işi görəcəyini açıqlayır. “HR mütəxəssisi” yazısı həmin şəxsin namizəd seçəcəyini, yoxsa kadr uçotu aparacağını təkbaşına izah etmir.'],
['Şərtləri bir-biri ilə tutuşdurun','İşə başlama tarixini, müqavilənin müddətini, iş və istirahət vaxtını, əməkhaqqını və məzuniyyət şərtlərini nəzərdən keçirin. 43-cü maddədəki bütün tələb olunan məlumatları ayrıca yoxlayın. Müqavilənin bağlandığı günlə işə başlanılan günü qarışdırmayın.'],
['Müddəti düzgün oxuyun','Müqavilə müddətli və ya müddətsiz ola bilər. Müddət göstərilməyibsə, müqavilə müddətsiz sayılır. Müddətli müqavilə üçün tətbiq olunan hüquqi əsası da yoxlamaq lazımdır. Təkcə bitmə tarixi yazmaqla bu yoxlama tamamlanmır.']],
task:'Layihədə “mütəxəssis, 1 200 manat” yazılıb. Rəhbərdən hansı iki məlumatı istərdiniz?',
solution:'Məsələn, işçinin konkret funksiyalarını və işə başlayacağı tarixi soruşun. Sonra iş rejimini və digər məcburi şərtləri 43-cü maddə ilə tutuşdurun.',
questions:[
['Müqavilənin məzmununa dair əsas tələblər hansı maddədədir?',['43','89','140'],0,'43-cü maddə müqavilənin məzmununu müəyyən edir.'],
['Hansı ifadə əmək funksiyasını təsvir edir?',['Aylıq maaş 1 200 manatdır','Namizədlərin müraciətlərini qiymətləndirir','İş yeri Bakı şəhəridir'],1,'Əmək funksiyası görüləcək işi göstərir.'],
['Müqavilədə müddət göstərilməyib. Ümumi qayda ilə necə sayılır?',['Birillik','Üçaylıq','Müddətsiz'],2,'45-ci maddə bu halda müqaviləni müddətsiz hesab edir.'],
['Müqavilə ayın 3-də bağlanır, iş isə 8-də başlayır. İşə başlama tarixi hansıdır?',['Ayın 8-i','Ayın 3-ü','İlk maaş günü'],0,'İşə başlanılan gün ayrıca müəyyən olunur.'],
['Müddətli müqavilə layihəsində bitmə tarixi var. Nəyi də yoxlayırsınız?',['Şöbənin reklam büdcəsini','Müddətli müqavilənin hüquqi əsasını','Müsahibənin müddətini'],1,'Seçilmiş müddətin qanuni şərtlərə uyğunluğunu araşdırın.']]
},
{
title:'İş vaxtı və həftəlik qrafik',
refs:'89, 90, 96 və 104',
intro:'Rəhbər beş günlük iş qrafikini təsdiqə göndərib. Cədvəldə həftəlik cəm 40 saatdır. Bu rəqəm qrafiki təsdiq etmək üçün kifayətdirmi?',
parts:[
['Gündəlik və həftəlik həddi ayırın','Adi tam iş vaxtı rejimində gündəlik normal müddət ən çox 8 saat, həftəlik normal müddət ən çox 40 saatdır. İş saatlarını hesablayarkən iş vaxtına daxil olmayan fasilələri çıxın. Məsələn, 09:00–18:00 aralığında belə fasilə bir saatdırsa, iş vaxtı 8 saat edir.'],
['Həftənin quruluşuna baxın','Bir qayda olaraq, beşgünlük həftədə iki istirahət günü olur. Altıgünlük həftədə bir istirahət günü nəzərdə tutulur. Həftəlik norma 40 saat olduqda altıgünlük rejimdə gündəlik hədd 7 saatdır. Altı günü də 7 saat yazsanız, cəm 42 saat olacaq.'],
['Xüsusi rejimi əvvəlcədən müəyyən edin','Cəmlənmiş uçot tətbiq olunursa, iş vaxtı müəyyən uçot dövrü üzrə yoxlanılır. Qısaldılmış iş vaxtı olan işçilər üçün də ayrıca normalar var. Əvvəl tətbiq olunan rejimi dəqiqləşdirin, sonra gündəlik və dövr üzrə saatları hesablayın.']],
task:'Cəmlənmiş uçot olmayan adi beşgünlük qrafikdə iş saatları 9, 7, 8, 8 və 8-dir. Hansı məsələni qaldırardınız?',
solution:'Cəm 40 olsa da, birinci gün 8 saatlıq gündəlik normanı keçir. Adi rejim üçün ilk iki günü 8 və 8 saat kimi planlaşdırmaq olar.',
questions:[
['Adi rejimdə gündəlik normal iş vaxtının yuxarı həddi neçə saatdır?',['7','8','9'],1,'89-cu maddə gündəlik həddi 8 saat müəyyən edir.'],
['Həftəlik normal iş vaxtının yuxarı həddi neçə saatdır?',['40','42','48'],0,'Adi tam iş vaxtında həftəlik hədd 40 saatdır.'],
['Beşgünlük həftədə neçə istirahət günü olur?',['Bir','Üç','İki'],2,'Beş iş günündən əlavə iki istirahət günü nəzərdə tutulur.'],
['09:00–18:00 aralığında iş vaxtına daxil olmayan 1 saatlıq fasilə var. İş vaxtı nə qədərdir?',['9 saat','8 saat','7 saat'],1,'9 saatlıq aralıqdan 1 saatı çıxırıq.'],
['40 saatlıq altıgünlük həftə üçün hansı bölgü hər iki həddə uyğundur?',['7+7+7+7+7+5','8+8+8+8+4+4','7+7+7+7+7+7'],0,'Cəm 40-dır və heç bir gün 7 saatı keçmir.']]
},
{
title:'Məzuniyyət müddəti və ödənişi',
refs:'114, 139 və 140',
intro:'İşçi 21 günlük məzuniyyət üçün nə qədər ödəniş alacağını soruşur. Əvvəl onun məzuniyyət hüququnu, sonra hesablamaya daxil olan qazancı müəyyənləşdirin.',
parts:[
['Gün sayının əsasını yoxlayın','Ümumi qaydada ödənişli əsas məzuniyyət ən azı 21 təqvim günüdür. Bəzi vəzifə və işçi kateqoriyaları üçün daha uzun müddət nəzərdə tutulur. İşçinin kateqoriyasını, əlavə məzuniyyət hüququnu, iş ilini və istifadə etdiyi günləri ayrı yoxlayın.'],
['Hesablama dövrünü seçin','Standart halda məzuniyyətin verildiyi aydan əvvəlki 12 təqvim ayı götürülür. Məsələn, dekabrda başlayan məzuniyyət üçün əvvəlki ilin dekabrından cari ilin noyabrınadək dövrə baxın. 12 aydan az işləyənlər üçün faktiki işlənmiş tam təqvim ayları üzrə qaydanı yoxlayın.'],
['Gündəlik məbləği tapın','12 tam ay üzrə nəzərə alınan qazanc 18 240 manatdırsa, aylıq orta 1 520 manatdır. Onu 30,4-ə böləndə gündəlik 50 manat alınır. 21 ödənişli gün üçün ilkin brüt məbləğ 1 050 manatdır. Yekun ödənişdən əvvəl nəzərə alınan ödənişləri, əmsallaşdırmanı və son əməkhaqqı ilə müqayisəni yoxlayın.']],
task:'Bir günlük orta əməkhaqqı 50 manatdır. Təsdiqlənmiş 14 ödənişli gün üçün ilkin məbləğ nə qədərdir?',
solution:'50 × 14 = 700 manat. Bu nümunədə gün sayı artıq təsdiqlənib. Hesablanan brüt məbləğdən tutulmalar ayrıca müəyyən edilir.',
questions:[
['Ümumi qaydada əsas məzuniyyətin minimumu nədir?',['21 iş günü','21 təqvim günü','14 təqvim günü'],1,'114-cü maddədə ümumi minimum təqvim günləri ilə göstərilir.'],
['Dekabrda məzuniyyətə çıxan və iki ildir işləyən şəxsin standart hesablama dövrü nə vaxt bitir?',['Dekabrın sonunda','Yanvarın sonunda','Noyabrın sonunda'],2,'Məzuniyyətin başlandığı aydan əvvəlki 12 təqvim ayı götürülür.'],
['12 tam ay üzrə qazanc 18 240 manatdır. Aylıq orta nə qədərdir?',['1 520 manat','1 824 manat','1 500 manat'],0,'18 240 ÷ 12 = 1 520.'],
['Aylıq ortadan gündəlik məbləğə keçmək üçün hansı böləndən istifadə edilir?',['30','30,4','22'],1,'140-cı maddə təqvim günlərinin orta illik miqdarı kimi 30,4 nəzərdə tutur.'],
['50 manat gündəlik orta və 21 ödənişli gün üçün ilkin brüt məbləğ nə qədərdir?',['1 000 manat','1 520 manat','1 050 manat'],2,'50 × 21 = 1 050 manat.']]
},
{
title:'Əmək müqaviləsinə xitam',
refs:'68–70, 83, 84 və 144',
intro:'Əməkdaş rəhbərinə gələn həftə işdən ayrılmaq istədiyini deyir. HR hansı ardıcıllıqla hərəkət etməlidir?',
parts:[
['Təşəbbüsü müəyyən edin','İşçinin könüllü ayrılması ilə işəgötürənin təşəbbüsü fərqli hüquqi əsaslardır. İşçinin öz təşəbbüsü ilə ayrılmasına 69-cu maddə, işəgötürənin təşəbbüsü ilə müqavilənin ləğvi əsaslarına 70-ci maddə aiddir. İşçiyə iradəsinə zidd ərizə yazdırmaq olmaz.'],
['Ərizəni və tarixi tutuşdurun','İşçinin təşəbbüsü ilə xitamda ümumi qayda işəgötürənə bir təqvim ayı əvvəl yazılı ərizə ilə xəbər verməkdir. Ərizə kağızda və ya elektron informasiya sistemi vasitəsilə verilə bilər. Qanunda xüsusi hallar var. Daha erkən tarix istənirsə, həmin halın əsasını və sənədləri araşdırın.'],
['Sənədləşməni tamamlayın','Xitamın əsasını, müvafiq maddə və hissəni, tarixi və əsas sənədləri tutuşdurun. Xitamı tətbiq olunan qaydada əsaslandırılmış əmrlə rəsmiləşdirin. Son iş günü üzrə haqq-hesabda ödənilməli əməkhaqqını, kompensasiyaya uyğun istifadə edilməmiş məzuniyyəti və digər ödənişləri yoxlayın.']],
task:'Rəhbər ştat ixtisarı planlaşdırır və işçidən öz arzusu ilə ayrılmaq barədə ərizə tələb edir. Nəyi dəqiqləşdirərdiniz?',
solution:'Əsl təşəbbüs və hüquqi əsas müəyyən edilməlidir. İxtisar üçün ayrıca təminat və prosedurlar araşdırılır. İşçini ərizə yazmağa məcbur etmək olmaz.',
questions:[
['İşçinin öz təşəbbüsü ilə xitam üçün hansı maddəyə baxılır?',['69','89','114'],0,'69-cu maddə işçinin təşəbbüsünə aiddir.'],
['İstisna olmadıqda işçi nə qədər əvvəl yazılı xəbər verir?',['14 iş günü','Bir təqvim ayı','Həmişə 30 iş günü'],1,'Təqvim ayı sabit 30 iş günü demək deyil.'],
['İşçinin ayrılmaq istədiyini şifahi bildirməsindən sonra nəyi yoxlamaq lazımdır?',['Şifahi məlumatın saatını','Rəhbərin məzuniyyətini','Yazılı ərizəni və tələb olunan tarixi'],2,'Ümumi qaydada yazılı ərizə kağızda və ya elektron informasiya sistemi vasitəsilə verilir.'],
['İxtisar planında hansı addım düzgündür?',['İxtisarın əsasını və təminatları araşdırmaq','İşçini ərizə yazmağa məcbur etmək','İxtisarı avtomatik könüllü ayrılma saymaq'],0,'Faktiki əsas düzgün seçilməli və ona uyğun prosedur tətbiq olunmalıdır.'],
['Son haqq-hesab üçün hansı məlumatlar uyğundur?',['Yalnız son maaşın tarifi','Ödənilməli maaş, uyğun məzuniyyət kompensasiyası və digər ödənişlər','Yalnız işçinin stajı'],1,'Hər ödəniş üzrə işçinin hüququ və qalıq ayrıca yoxlanılır.']]
}];
const people=[
{
title:'İşə qəbul və namizəd seçimi',
intro:'Satış şöbəsi “ünsiyyətcil mütəxəssis” istəyir. İki namizədin ünsiyyət bacarığını eyni qaydada ölçmək üçün bu istəyi konkret iş davranışına çevirin.',
parts:[
['İş təhlili ilə başlayın','Rəhbərdən son həftədə komandanın gördüyü üç əsas işi soruşun. Məsələn, sorğunu dinləmək, ehtiyacı dəqiqləşdirmək və həll variantı təklif etmək. Hər işin uğurla tamamlandığını göstərən müşahidə edilə bilən əlamət yazın. İş təhlili elan və müsahibənin ortaq əsasını yaradır.'],
['Axtarış və ilkin seçimi ayırın','Namizəd axtarışında peşəkar şəbəkələr, daxili elanlar və tövsiyələr kimi kanallardan istifadə edin. İlkin seçimdə bütün CV-ləri əvvəlcədən razılaşdırılmış minimum tələblərlə tutuşdurun. İşə başladıqdan sonra öyrədilə bilən bacarıqları məcburi tələblərdən ayırın.'],
['Cavabları eyni meyarla ölçün','Davranış sualı keçmiş hadisəni araşdırır. Situativ sual ehtimal olunan hadisədə namizədin nə edəcəyini soruşur. Hər namizədə eyni əsas sualları verin. 1 bal üçün ümumi cavab, 3 bal üçün konkret addım, 5 bal üçün addım və yoxlanılan nəticə tələb edə bilərsiniz. Seçimdən sonra iş təklifində əsas şərtləri və başlama tarixini aydın göstərin.']],
task:'“Çətin müştəri ilə işləyə bilərsinizmi?” sualını davranış sualına çevirin.',
solution:'“Son dəfə narazı müştərinin problemini necə həll etdiniz? Şəxsən hansı addımı atdınız və nəticəni necə yoxladınız?” Bu sual konkret hadisə və müşahidə edilən nəticə tələb edir.'
},
{
title:'Yeni əməkdaşın işə uyğunlaşması',
intro:'Yeni əməkdaş ilk gün ofisə gəlir, lakin sistemə daxil ola bilmir. Rəhbəri görüşdədir, həmkarları isə ona hansı işi verməli olduqlarını bilmirlər. Bu gecikməni necə aradan qaldırmaq olar?',
parts:[
['İlk gündən əvvəl','İş yerini, kompüteri və yalnız vəzifəyə lazım olan girişləri hazırlayın. Hər işin məsul şəxsi və son tarixi olsun. Əməkdaşa gəliş vaxtını, ünvanı və onu qarşılayacaq şəxsi bildirin. İlk gün tanışlığında komandanı, əlaqə kanallarını və təhlükəsizlik qaydalarını izah edin.'],
['Rəhbər və dəstəkçi həmkar','Birbaşa rəhbər ilk ayın prioritetlərini, qərar sərhədlərini və uğur meyarlarını müəyyən edir. Dəstəkçi həmkar gündəlik qaydaları izah edir. Məsələn, sorğunun kimə yönləndirilməsi ilə bağlı praktik kömək göstərir. Hər ikisinin rolunu yeni əməkdaşa bildirin.'],
['Müşahidədən müstəqil işə','İlk həftə təcrübəli əməkdaş bir işi nümayiş etdirir. Sonra yeni işçi oxşar işi nəzarət altında özü görür və dərhal rəy alır. Bu, iş başında öyrənmədir. Ayın sonunda yekun uyğunlaşma görüşündə hansı işləri sərbəst yerinə yetirdiyini, hansı dəstəyə ehtiyac duyduğunu və növbəti hədəfi müzakirə edin.']],
task:'İlk 30 gündə müştəri sorğularına cavab verən əməkdaş üçün ölçülə bilən bir hədəf yazın.',
solution:'“30-cu günə qədər ardıcıl 10 standart sorğudan ən azı 9-nu təlimata uyğun və rəhbərin düzəlişi olmadan cavablandırmaq.” Hədəfdə vaxt, həcm və keyfiyyət meyarı var.'
},
{
title:'Fəaliyyətin qiymətləndirilməsi',
intro:'İki əməkdaş eyni sayda zəng edib. Birinin 20, digərinin 8 müştərisi müqavilə bağlayıb. Yalnız zəng sayına baxsaq, hansı məlumatı itiririk?',
parts:[
['Fəaliyyət və nəticə','Fəaliyyət göstəricisi görülən işi, məsələn, zənglərin sayını ölçür. Nəticə göstəricisi məqsədə nə qədər yaxınlaşdığınızı göstərir. Məqsəd yeni müştəri qazanmaqdırsa, bağlanmış müqavilələrin sayını izləyin. Əməkdaşları müqayisə etməzdən əvvəl müraciətlərin çətinliyini və imkanların bölgüsünü araşdırın.'],
['Keyfiyyət və vaxt','Sənədlərin 100-dən 92-si ilk təqdimatda qəbul edilibsə, düzəlişsiz qəbul payı 92%-dir. Bu, keyfiyyət göstəricisidir. Sorğu daxil olandan ilk cavaba qədər keçən dəqiqələr vaxt göstəricisidir. Sürət hədəfi ilə yanaşı keyfiyyəti də izləyin ki, tələsik cavablar uğur kimi görünməsin.'],
['Rəyi sübutla əlaqələndirin','Özünüqiymətləndirmədə əməkdaş öz nəticələrini meyarlarla müqayisə edir. Həmkar rəyində komanda üzvləri bir-birinin işindən nümunələr gətirir. Görüşdə konkret hadisəni, davranışı və təsiri açıqlayın. Sonra dəyişəcək addımı və yenidən baxılacaq tarixi razılaşdırın.']],
task:'Əməkdaş 80 sənəddən 72-ni düzəlişsiz təqdim edib. Keyfiyyət göstəricisini hesablayın və rəy üçün bir sual yazın.',
solution:'72 ÷ 80 × 100 = 90%. “Qalan səkkiz sənəddə hansı səhv təkrarlanıb və gələn ay onu hansı yoxlama ilə azalda bilərik?”'
},
{
title:'Peşəkar inkişaf və təlimin təsiri',
intro:'İştirakçılar Excel təliminə 5 üzərindən 4,9 bal veriblər. Rəhbər isə hesabatların daha tez hazırlandığını bilmək istəyir. Bu iki sual üçün fərqli sübutlar lazımdır.',
parts:[
['Ehtiyacı və üsulu seçin','Əvvəl gecikmənin səbəbini araşdırın. Əməkdaş formulu qurmağı bacarmırsa, praktik məşq faydalıdır. Fayla giriş icazəsi yoxdursa, əvvəl icazə problemini həll edin. Rotasiya əməkdaşa müxtəlif bölmələrdə işləmək imkanı verir. Mentorluqda təcrübəli həmkar qərar və karyera təcrübəsini paylaşır.'],
['Reaksiya və öyrənmə','Təlimdən sonrakı məmnunluq sorğusu iştirakçının reaksiyasını ölçür. Öyrənməni ölçmək üçün əvvəl və sonra eyni çətinlikdə tapşırıq verin. Məsələn, hər iki mərhələdə əməkdaşdan nümunə cədvəldə təkrarlanan məlumatları tapmağı istəyin. Düzgünlük və vaxtı qeyd edin.'],
['Davranış və təşkilati nəticə','Bir ay sonra əməkdaş yeni üsulu real hesabatda tətbiq edirsə, bu davranış dəyişikliyidir. Şöbənin hesabat hazırlama müddəti azalırsa, bu təşkilati nəticədir. İş həcmi və proqram təminatı da dəyişibsə, bütün fərqi təlimlə izah etməyin. Növbəti görüş üçün bir göstərici və tarix seçin.']],
task:'Hesabat əvvəllər 5 saat, indi 3 saat çəkir. Vaxt qənaətini hesablayın. Nəticəni şərh etmək üçün daha nəyi yoxlayarsınız?',
solution:'(5 − 3) ÷ 5 × 100 = 40%. Hər iki hesabatın həcmini, səhv sayını və həmin dövrdə başqa avtomatlaşdırma olub-olmadığını müqayisə edin.'
}];
const bankTopics=['İşə qəbul və seçim','İşə uyğunlaşma','Performansın idarə edilməsi','Təlim və inkişaf'];
people.forEach((m,i)=>m.questions=tests[window.hrBank.topics.indexOf(bankTopics[i])].slice(0,5));
const catalog=[
 ['emek','Əmək qanunvericiliyi','Labour Law of Azerbaijan',law],
 ['hr','İnsan resurslarının idarə edilməsi','Human Resource Management',people]
];
const root=document.querySelector('#courses'),params=new URLSearchParams(location.search);
const selected=catalog.find(c=>c[0]===params.get('kurs'));
const unit=Number(params.get('modul'))-1;
function add(tag,text,parent=root,cls=''){
 const n=document.createElement(tag);n.textContent=text;n.className=cls;parent.append(n);return n;
}
function url(c,i){return '/telimler.html?kurs='+c[0]+(i==null?'':'&modul='+(i+1))}
function link(text,href,parent,cls=''){const a=add('a',text,parent,cls);a.href=href;return a}
function button(text,fn,parent,cls=''){const b=add('button',text,parent,cls);b.type='button';b.onclick=fn;return b}
const key=c=>'hrCourse.v1.'+c[0];
const memory={};
function read(c){
 let data=memory[key(c)]||[];
 try{data=JSON.parse(localStorage.getItem(key(c)))||data}catch{}
 return c[3].map((_,i)=>[4,5].includes(data[i])?data[i]:0)
}
function count(a){return a.filter(Boolean).length}
function store(c,results){
 memory[key(c)]=results;
 try{localStorage.setItem(key(c),JSON.stringify(results));return true}catch{return false}
}
function focus(n){n.tabIndex=-1;n.focus({preventScroll:true});n.scrollIntoView({block:'start'})}
function intro(c,parent){
 const scores=read(c),n=count(scores);
 const status=add('div',n+' / 4 modul tamamlanıb',parent,'courseStatus');
 const bar=add('progress','',status);bar.max=4;bar.value=n;bar.setAttribute('aria-label','Tamamlanmış modullar');
 return scores
}
function actions(c,scores,parent){
 const first=scores.indexOf(0);
 link(first<0?'Sertifikatı al ↓':count(scores)?'Davam et →':'Təlimə başla →',first<0?url(c)+'#diplom':url(c,first),parent,'btn');
}
function certificate(c,scores,parent){
 if(count(scores)!==4)return;
 const d=add('div','',parent);d.id='diplom';
 offerCertificate(c[1],scores.reduce((a,b)=>a+b,0),20,d,c[2]);
}
function overview(){
 root.replaceChildren();
 add('h1','Təlimlər',root,'pageTitle');
 add('p','Hər təlim 4 moduldan ibarətdir. Hər modulun sonunda 5 sualdan ən azı 4-nə düzgün cavab verin. Dörd modulu keçdikdə həmin təlimin PDF sertifikatını ala bilərsiniz.');
 const grid=add('div','',root,'grid');
 catalog.forEach((c,i)=>{
  const box=add('div','',grid,'box program');
  add('small','Təlim 0'+(i+1)+' · 20 sual',box);
  add('h2',c[1],box);
  const scores=intro(c,box);
  c[3].forEach((m,j)=>link((scores[j]?'✓ ':'0'+(j+1)+'  ')+m.title+(scores[j]?' · '+scores[j]+'/5':''),url(c,j),box,'lessonLink'));
  actions(c,scores,box);
  link('Təlimin proqramı',url(c),box,'courseMore')
 });
}
function program(c){
 const scores=read(c);
 link('Bütün təlimlər','/telimler.html',root,'courseMore');
 add('h1',c[1]);intro(c,root);
 add('p','Hər modulun sonunda ən azı 4/5 bal toplayın. İstənilən modulu təkrar işləyə bilərsiniz. Ən yüksək keçid balınız saxlanılır.');
 c[3].forEach((m,i)=>link('0'+(i+1)+' · '+m.title+(scores[i]?' ✓ '+scores[i]+'/5':' →'),url(c,i),root,'lessonLink'));
 if(count(scores)<4)actions(c,scores,root);
 certificate(c,scores,root);
 button('Bu təlimin nəticələrini sıfırla',()=>{if(confirm('Bu təlimin bütün modul nəticələri silinsin?')){if(store(c,[0,0,0,0]))location.reload();else alert('Brauzer yaddaşına yazmaq mümkün olmadı.')}},root,'resetCourse')
}
function lesson(c,m){
 link('← '+c[1],url(c),root,'courseMore');
 const copy=add('div','',root,'courseCopy');
 add('small','Modul '+(unit+1)+' / 4',copy);
 add('h1',m.title,copy);add('p',m.intro,copy,'leadCourse');
 m.parts.forEach(([title,body])=>{add('h2',title,copy);add('p',body,copy)});
 const ex=add('div','',copy,'practiceCase');add('small','Özünüz yoxlayın',ex);add('p',m.task,ex);
 const hint=add('details','',ex);add('summary','Nümunə həlli göstər',hint);add('p',m.solution,hint);
 if(m.refs){
  link('Əmək Məcəlləsi · Maddələr '+m.refs,'https://e-qanun.az/framework/46943',copy,'courseMore');
  add('p','Nümunələr tədris üçündür. Konkret hal üzrə qərar verməzdən əvvəl qüvvədə olan redaksiyanı və istisnaları yoxlayın.',copy,'fine');
 }
 const quiz=add('div','',copy,'box moduleQuiz');quiz.id='moduleQuiz';
 add('h2','Modul testi',quiz);add('p','5 sual · Keçid balı 4/5. Hər cavabdan sonra izahı oxuya bilərsiniz.',quiz);
 button('Testə başla →',start,quiz,'primary');
 const previous=read(c);
 if(previous[unit]){add('p','Ən yaxşı nəticəniz '+previous[unit]+'/5',quiz);actions(c,previous,quiz)}
 function start(){
  const list=shuffled(m.questions);
  let step=0,score=0;
  function show(){
   quiz.replaceChildren();
   if(step===list.length){finish();return}
   const [q,options,k,why]=list[step];
   add('small','Sual '+(step+1)+' / 5',quiz);add('h3',q,quiz);
   const answers=add('div','',quiz,'answers');
   let locked=false;
   for(const i of shuffled(options.map((_,j)=>j))){
    const b=button(options[i],()=>{
     if(locked)return;
     locked=true;
     if(i===k)score++;
     for(const x of answers.children){x.disabled=true;if(+x.dataset.index===k)x.classList.add('correct')}
     if(i!==k)b.classList.add('incorrect');
     const feedback=add('p',(i===k?'Düzdür. ':'Düzgün cavab — '+options[k]+'. ')+why,quiz);
     feedback.setAttribute('role','status');
     button(step===4?'Nəticəni gör →':'Növbəti sual →',()=>{step++;show()},quiz,'primary');
    },answers,'option');b.dataset.index=i
   }
   focus(quiz)
  }
  function finish(){
   add('h2',score+' / 5 · '+(score>=4?'Modulu keçdiniz':'Yenidən cəhd edin'),quiz);
   const scores=read(c);
   if(score>=4){
    scores[unit]=Math.max(score,scores[unit]);
    if(!store(c,scores))add('p','Nəticəni saxlamaq mümkün olmadı. Davam etmək üçün brauzerdə sayt yaddaşını aktiv edin.',quiz);
   }else add('p','Keçid üçün 4 düzgün cavab lazımdır. Əvvəlki uğurlu nəticələriniz saxlanılır.',quiz);
   add('p',count(scores)+' / 4 modul tamamlanıb',quiz);
   if(count(scores)===4)certificate(c,scores,quiz);
   else if(score>=4)link('Növbəti modula keç →',url(c,scores.indexOf(0)),quiz,'btn');
   button('Testi təkrarla',start,quiz);
   link('Proqrama qayıt',url(c),quiz,'courseMore');
   focus(quiz)
  }
  show()
 }
}
function render(){
 root.replaceChildren();
 if(!selected)overview();
 else{
  const m=selected[3][unit];
  document.title=(m?m.title:selected[1])+' | HR Points';
  if(m)lesson(selected,m);else program(selected);
 }
 add('p','Tamamlanmış modullar bu brauzerdə saxlanılır. Sayt məlumatları silinsə, irəliləyiş də silinəcək. Ortaq cihazda yeni iştirakçı başlamazdan əvvəl proqram səhifəsində nəticələri sıfırlayın.',root,'fine');
 link('Təlimlə bağlı Instagram-da yazın ↗','https://www.instagram.com/hrpoints/',root,'courseMore');
 if(location.hash==='#diplom')document.querySelector('#diplom')?.scrollIntoView()
}
render();
window.addEventListener('pageshow',e=>{if(e.persisted&&(!selected?.[3][unit]||root.querySelector('#diplom')))render()});
})();
