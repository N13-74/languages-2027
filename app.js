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

let dictionary=JSON.parse(localStorage.getItem('myLangDict2027_v2'))||defaultData;
let currentLang='en',currentTopic='all',currentIndex=0;

function getFilteredList(){
  const l=dictionary[currentLang];
  return currentTopic==='all'?l:l.filter(i=>i.topic===currentTopic);
}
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
function speakWord(){
  const l=getFilteredList();if(!l.length)return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(l[currentIndex].word),v=window.speechSynthesis.getVoices();
  if(currentLang==='ar'){
    const ar=v.find(x=>x.lang.toLowerCase().startsWith('ar'));
    if(ar){u.voice=ar;u.lang=ar.lang}else{u.lang='ar-001'}
    u.rate=0.82;
  }else{
    const en=v.find(x=>x.lang.toLowerCase().startsWith('en'));
    if(en){u.voice=en;u.lang=en.lang}else{u.lang='en-US'}
  }
  window.speechSynthesis.speak(u);
}
if(typeof speechSynthesis!=='undefined'){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){speechSynthesis.getVoices()}}
function openAddModal(){document.getElementById('modal-title').textContent=currentLang==='ar'?'Новое слово (العربية)':'Новое слово (English)';document.getElementById('add-modal').classList.remove('hidden')}
function closeAddModal(){document.getElementById('add-modal').classList.add('hidden')}
function addNewWord(){
  const word=document.getElementById('new-word').value.trim(),trans=document.getElementById('new-trans').value.trim(),meaning=document.getElementById('new-meaning').value.trim(),topic=document.getElementById('new-topic').value;
  if(!word||!meaning){alert("Пожалуйста, введите хотя бы слово и перевод!");return}
  dictionary[currentLang].push({word:word,trans:trans?'['+trans.replace(/[\[\]]/g,'')+']':"",meaning:meaning,topic:topic});
  localStorage.setItem('myLangDict2027_v2',JSON.stringify(dictionary));
  document.getElementById('new-word').value='';document.getElementById('new-trans').value='';document.getElementById('new-meaning').value='';
  closeAddModal();currentIndex=getFilteredList().length-1;renderCard();
}
renderCard();
