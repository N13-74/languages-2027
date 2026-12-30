```javascript
const alphabet=[
{c:"ا",n:"Алиф",s:"أَلِف",t:"Долгий [а], не соединяется слева",f:["ا","ا","ـا","ـا"]},
{c:"ب",n:"Ба",s:"بَاء",t:"Обычный звук [б]",f:["ب","بـ","ـبـ","ـب"]},
{c:"ت",n:"Та",s:"تَاء",t:"Мягкий звук [т]",f:["ت","تـ","ـتـ","ـت"]},
{c:"ث",n:"Са",s:"ثَاء",t:"Межзубный [с] (англ. th)",f:["ث","ثـ","ـثـ","ـث"]},
{c:"ج",n:"Джим",s:"جِيم",t:"Звук [дж] (джем)",f:["ج","جـ","ـجـ","ـج"]},
{c:"ح",n:"Ха",s:"حَاء",t:"Глубокий выдох [х] из горла",f:["ح","حـ","ـحـ","ـح"]},
{c:"خ",n:"Кха",s:"خَاء",t:"Твёрдый хриплый [х]",f:["خ","خـ","ـخـ","ـخ"]},
{c:"د",n:"Даль",s:"دَال",t:"Звук [д], не соединяется слева",f:["د","د","ـد","ـد"]},
{c:"ذ",n:"Заль",s:"ذَال",t:"Межзубный [з] (англ. this)",f:["ذ","ذ","ـذ","ـذ"]},
{c:"ر",n:"Ра",s:"رَاء",t:"Раскатистый [р], не соед. слева",f:["ر","ر","ـر","ـر"]},
{c:"ز",n:"Зай",s:"زَاي",t:"Звук [з], не соединяется слева",f:["ز","ز","ـز","ـز"]},
{c:"س",n:"Син",s:"سِين",t:"Свистящий звук [с]",f:["س","سـ","ـسـ","ـس"]},
{c:"ش",n:"Шин",s:"شِين",t:"Мягкий звук [ш]",f:["ش","شـ","ـشـ","ـش"]},
{c:"ص",n:"Сад",s:"صَاد",t:"Твёрдый звук [с]",f:["ص","صـ","ـصـ","ـص"]},
{c:"ض",n:"Дад",s:"ضَاد",t:"Твёрдый звук [д]",f:["ض","ضـ","ـضـ","ـض"]},
{c:"ط",n:"Та (тв.)",s:"طَاء",t:"Твёрдый звук [т]",f:["ط","طـ","ـطـ","ـط"]},
{c:"ظ",n:"За (тв.)",s:"ظَاء",t:"Твёрдый межзубный [з]",f:["ظ","ظـ","ـظـ","ـظ"]},
{c:"ع",n:"Айн",s:"عَيْن",t:"Гортанный звук (сжатие горла)",f:["ع","عـ","ـعـ","ـع"]},
{c:"غ",n:"Гайн",s:"غَيْن",t:"Гортанный [г] (грассирующий)",f:["غ","غـ","ـغـ","ـغ"]},
{c:"ف",n:"Фа",s:"فَاء",t:"Обычный звук [ф]",f:["ف","فـ","ـفـ","ـف"]},
{c:"ق",n:"Каф",s:"قَاف",t:"Глубокий заднеязычный [к]",f:["ق","قـ","ـقـ","ـق"]},
{c:"ك",n:"Кяф",s:"كَاف",t:"Мягкий звук [к]",f:["ك","كـ","ـكـ","ـك"]},
{c:"ل",n:"Лям",s:"لَام",t:"Мягкий звук [ль]",f:["ل","لـ","ـلـ","ـل"]},
{c:"م",n:"Мим",s:"مِيم",t:"Обычный звук [м]",f:["م","مـ","ـمـ","ـم"]},
{c:"ن",n:"Нун",s:"نُون",t:"Обычный звук [н]",f:["ن","نـ","ـنـ","ـن"]},
{c:"ه",n:"Ха (лёгк.)",s:"هَاء",t:"Лёгкий выдох [х] (англ. h)",f:["ه","هـ","ـهـ","ـه"]},
{c:"و",n:"Вав",s:"وَاو",t:"Звук [у] / [w], не соед. слева",f:["و","و","ـو","ـو"]},
{c:"ي",n:"Йа",s:"يَاء",t:"Звук [й] или долгий [и]",f:["ي","يـ","ـيـ","ـي"]}
];

const defaultData={
en:[
{word:"Hello",trans:"[хэлоу]",meaning:"Здравствуйте / Привет",topic:"База"},
{word:"Thank you",trans:"[сэнк ю]",meaning:"Спасибо",topic:"База"},
{word:"Please",trans:"[плиз]",meaning:"Пожалуйста",topic:"База"},
{word:"Yes / No",trans:"[йес / ноу]",meaning:"Да / Нет",topic:"База"},
{word:"Meeting",trans:"[митинг]",meaning:"Встреча",topic:"База"},
{word:"To sign",trans:"[ту сайн]",meaning:"Подписывать",topic:"База"},
{word:"Real estate",trans:"[риэл истэйт]",meaning:"Недвижимость",topic:"Недвижимость"},
{word:"Property developer",trans:"[пропэрти дивэлопэр]",meaning:"Застройщик",topic:"Недвижимость"},
{word:"Title Deed",trans:"[тайтл дид]",meaning:"Свидетельство о собственности",topic:"Недвижимость"},
{word:"Lease / Rent",trans:"[лиз / рэнт]",meaning:"Аренда",topic:"Недвижимость"},
{word:"Buyer",trans:"[байэр]",meaning:"Покупатель",topic:"Недвижимость"},
{word:"Seller",trans:"[сэлэр]",meaning:"Продавец",topic:"Недвижимость"},
{word:"Commission",trans:"[комишн]",meaning:"Комиссия / Вознаграждение",topic:"Недвижимость"},
{word:"Contract",trans:"[контрэкт]",meaning:"Договор / Контракт",topic:"Право"},
{word:"Ownership",trans:"[оунэршип]",meaning:"Право собственности",topic:"Право"},
{word:"Power of Attorney",trans:"[пауэр оф атёрни]",meaning:"Доверенность",topic:"Право"},
{word:"Escrow account",trans:"[эскроу аккаунт]",meaning:"Эскроу-счёт (безопасная сделка)",topic:"Право"},
{word:"Residency visa",trans:"[рэзидэнси виза]",meaning:"Резидентская виза",topic:"Право"},
{word:"Notary",trans:"[ноутари]",meaning:"Нотариус",topic:"Право"},
{word:"Law / Legal",trans:"[ло / лигал]",meaning:"Закон / Правовой",topic:"Право"}
],
ar:[
{word:"مَرْحَبًا",trans:"[мархабан]",meaning:"Здравствуйте / Привет",topic:"База"},
{word:"شُكْرًا",trans:"[шукран]",meaning:"Спасибо",topic:"База"},
{word:"مِنْ فَضْلِكَ",trans:"[мин фадлик]",meaning:"Пожалуйста",topic:"База"},
{word:"نَعَمْ / لَا",trans:"[наам / ля]",meaning:"Да / Нет",topic:"База"},
{word:"اِجْتِمَاع",trans:"[иджтима]",meaning:"Встреча",topic:"База"},
{word:"تَوْقِيع",trans:"[тавки]",meaning:"Подпись / Подписание",topic:"База"},
{word:"عَقَارَات",trans:"[акарат]",meaning:"Недвижимость",topic:"Недвижимость"},
{word:"مُطَوِّر عَقَارِي",trans:"[мутаввир акари]",meaning:"Застройщик",topic:"Недвижимость"},
{word:"سَنَد مِلْكِيَّة",trans:"[санад милькийя]",meaning:"Свидетельство о собственности",topic:"Недвижимость"},
{word:"إِيجَار",trans:"[иджар]",meaning:"Аренда",topic:"Недвижимость"},
{word:"مُشْتَرِي",trans:"[муштари]",meaning:"Покупатель",topic:"Недвижимость"},
{word:"بَائِع",trans:"[баи]",meaning:"Продавец",topic:"Недвижимость"},
{word:"عُمُولَة",trans:"[умуля]",meaning:"Комиссия",topic:"Недвижимость"},
{word:"عَقْد",trans:"[акд]",meaning:"Договор / Контракт",topic:"Право"},
{word:"مِلْكِيَّة",trans:"[милькийя]",meaning:"Право собственности",topic:"Право"},
{word:"تَوْكِيل رَسْمِي",trans:"[тавкиль расми]",meaning:"Официальная доверенность",topic:"Право"},
{word:"حِسَاب الضَّمَان",trans:"[хисаб ад-даман]",meaning:"Эскроу-счёт (счёт гарантии)",topic:"Право"},
{word:"تَأْشِيرَة إِقَامَة",trans:"[ташират икама]",meaning:"Резидентская виза",topic:"Право"},
{word:"كَاتِب العَدْل",trans:"[катиб аль-адль]",meaning:"Нотариус",topic:"Право"},
{word:"قَانُون",trans:"[канун]",meaning:"Закон / Право",topic:"Право"}
]
};

let saved=JSON.parse(localStorage.getItem('myLangDict2027_v2'));
if(!saved){
const old=JSON.parse(localStorage.getItem('myLangDict2027'));
saved=defaultData;
if(old){['en','ar'].forEach(l=>{old[l].forEach(item=>{if(!saved[l].some(x=>x.word===item.word))saved[l].push(item)})})}
localStorage.setItem('myLangDict2027_v2',JSON.stringify(saved));
}
let dictionary=saved,currentLang='en',currentTopic='all',currentIndex=0,selectedLetterIdx=0;
let quizLang='en',quizCurrent=null,quizRight=0,quizTotal=0,quizAnswered=false;

function switchMode(mode){
['dict','alpha','quiz','gram'].forEach(m=>{
document.getElementById('tab-'+m).classList.toggle('active',m===mode);
document.getElementById('view-'+m).classList.toggle('hidden',m!==mode);
});
if(mode==='quiz'&&!quizCurrent)nextQuiz();
}
function speakText(text,lang){
window.speechSynthesis.cancel();
const u=new SpeechSynthesisUtterance(text),v=window.speechSynthesis.getVoices();
if(lang==='ar'){
const ar=v.find(x=>x.lang.toLowerCase().startsWith('ar'));
if(ar){u.voice=ar;u.lang=ar.lang}else{u.lang='ar-001'}
u.rate=0.82;
}else{
const en=v.find(x=>x.lang.toLowerCase().startsWith('en'));
if(en){u.voice=en;u.lang=en.lang}else{u.lang='en-US'}
}
window.speechSynthesis.speak(u);
}
function initAlphabet(){
const grid=document.getElementById('alpha-grid');grid.innerHTML='';
alphabet.forEach((item,idx)=>{
const d=document.createElement('div');
d.className='letter-tile'+(idx===0?' selected':'');
d.innerHTML='<div class="tile-ar">'+item.c+'</div><div class="tile-ru">'+item.n+'</div>';
d.onclick=function(){selectLetter(idx,true)};
grid.appendChild(d);
});
selectLetter(0,false);
}
function selectLetter(idx,play){
selectedLetterIdx=idx;const item=alphabet[idx];
document.querySelectorAll('.letter-tile').forEach((el,i)=>el.classList.toggle('selected',i===idx));
document.getElementById('alpha-title').textContent=item.n+' ('+item.c+')';
document.getElementById('alpha-desc').textContent=item.t;
document.getElementById('f-iso').textContent=item.f;
document.getElementById('f-ini').textContent=item.f;
document.getElementById('f-mid').textContent=item.f;
document.getElementById('f-fin').textContent=item.f;
if(play)speakText(item.s,'ar');
}
function speakCurrentLetter(){speakText(alphabet[selectedLetterIdx].s,'ar')}
function getFilteredList(){const l=dictionary[currentLang];return currentTopic==='all'?l:l.filter(i=>i.topic===currentTopic)}
function renderCard(){
const l=getFilteredList(),w=document.getElementById('word-display'),t=document.getElementById('trans-display'),m=document.getElementById('meaning-display'),b=document.getElementById('badge'),cnt=document.getElementById('counter');
m.classList.add('hidden');
if(!l.length){w.textContent="Нет слов";w.classList.remove('arabic');t.textContent="Добавьте слово ниже";b.textContent=currentTopic;cnt.textContent="0 / 0";return}
if(currentIndex>=l.length)currentIndex=0;
const i=l[currentIndex];w.textContent=i.word;
currentLang==='ar'?w.classList.add('arabic'):w.classList.remove('arabic');
t.textContent=i.trans;m.textContent=i.meaning;b.textContent=i.topic;cnt.textContent=(currentIndex+1)+' / '+l.length;
}
function flipCard(){document.getElementById('meaning-display').classList.toggle('hidden')}
function nextCard(){const l=getFilteredList();if(l.length){currentIndex=(currentIndex+1)%l.length;renderCard()}}
function setLang(lang){currentLang=lang;currentIndex=0;document.getElementById('btn-en').classList.toggle('active',lang==='en');document.getElementById('btn-ar').classList.toggle('active',lang==='ar');renderCard()}
function filterTopic(){currentTopic=document.getElementById('topicSelect').value;currentIndex=0;renderCard()}
function speakWord(){const l=getFilteredList();if(l.length)speakText(l[currentIndex].word,currentLang)}
function setQuizLang(lang){
quizLang=lang;
document.getElementById('q-btn-en').classList.toggle('active',lang==='en');
document.getElementById('q-btn-ar').classList.toggle('active',lang==='ar');
nextQuiz();
}
function nextQuiz(){
quizAnswered=false;
const pool=dictionary[quizLang];
