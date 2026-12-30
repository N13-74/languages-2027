const defaultData={
en:[
{word:"Hello",trans:"[həˈləʊ / хэлоу]",meaning:"Здравствуйте / Привет",topic:"Приветствие и прощание"},
{word:"Good morning",trans:"[ɡʊd ˈmɔːnɪŋ / гуд морнинг]",meaning:"Доброе утро",topic:"Приветствие и прощание"},
{word:"Good evening",trans:"[ɡʊd ˈiːvnɪŋ / гуд ивнинг]",meaning:"Добрый вечер",topic:"Приветствие и прощание"},
{word:"Goodbye",trans:"[ˌɡʊdˈbaɪ / гудбай]",meaning:"До свидания",topic:"Приветствие и прощание"},
{word:"See you soon",trans:"[siː juː suːn / си ю сун]",meaning:"До скорой встречи",topic:"Приветствие и прощание"},
{word:"Have a nice day",trans:"[hæv ə naɪs deɪ / хэв э найс дэй]",meaning:"Хорошего дня",topic:"Приветствие и прощание"},
{word:"Nice to meet you",trans:"[naɪs tuː miːt juː / найс ту мит ю]",meaning:"Приятно познакомиться",topic:"Знакомство и гости"},
{word:"Welcome",trans:"[ˈwelkəm / уэлком]",meaning:"Добро пожаловать",topic:"Знакомство и гости"},
{word:"My name is...",trans:"[maɪ neɪm ɪz / май нэйм из]",meaning:"Меня зовут...",topic:"Знакомство и гости"},
{word:"Please come in",trans:"[pliːz kʌm ɪn / плиз кам ин]",meaning:"Пожалуйста, проходите",topic:"Знакомство и гости"},
{word:"Have a seat",trans:"[hæv ə siːt / хэв э сит]",meaning:"Присаживайтесь",topic:"Знакомство и гости"},
{word:"Would you like coffee or tea?",trans:"[wʊd juː laɪk ˈkɒfi ɔː tiː / вуд ю лайк кофи ор ти]",meaning:"Желаете кофе или чай?",topic:"Знакомство и гости"},
{word:"Airport",trans:"[ˈeəpɔːt / эарпорт]",meaning:"Аэропорт",topic:"В аэропорту"},
{word:"Passport control",trans:"[ˈpɑːspɔːt kənˈtrəʊl / паспорт контрол]",meaning:"Паспортный контроль",topic:"В аэропорту"},
{word:"Boarding pass",trans:"[ˈbɔːdɪŋ pɑːs / бординг пасс]",meaning:"Посадочный талон",topic:"В аэропорту"},
{word:"Luggage / Baggage",trans:"[ˈlʌɡɪdʒ / лагидж]",meaning:"Багаж",topic:"В аэропорту"},
{word:"Departure / Arrival",trans:"[dɪˈpɑːtʃə / əˈraɪvl | дипарче / эррайвл]",meaning:"Вылет / Прилёт",topic:"В аэропорту"},
{word:"Customs",trans:"[ˈkʌstəmz / кастомс]",meaning:"Таможня",topic:"В аэропорту"},
{word:"Hotel",trans:"[həʊˈtel / хоутэл]",meaning:"Отель / Гостиница",topic:"В отеле"},
{word:"Reservation / Booking",trans:"[ˌrezəˈveɪʃn / рэзэрвэйшн]",meaning:"Бронирование",topic:"В отеле"},
{word:"Check-in / Check-out",trans:"[tʃek ɪn / tʃek aʊt | чек-ин / чек-аут]",meaning:"Заселение / Выезд",topic:"В отеле"},
{word:"Room key",trans:"[ruːm kiː / рум ки]",meaning:"Ключ от номера",topic:"В отеле"},
{word:"Reception",trans:"[rɪˈsepʃn / рисепшн]",meaning:"Стойка регистрации / Ресепшен",topic:"В отеле"},
{word:"Breakfast included",trans:"[ˈbrekfəst ɪnˈkluːdɪd / брэкфаст инклудид]",meaning:"Завтрак включён",topic:"В отеле"},
{word:"Menu",trans:"[ˈmenjuː / меню]",meaning:"Меню",topic:"В ресторане"},
{word:"The bill, please",trans:"[ðə bɪl pliːz / зэ бил плиз]",meaning:"Счёт, пожалуйста",topic:"В ресторане"},
{word:"A table for two",trans:"[ə ˈteɪbl fɔː tuː / э тэйбл фор ту]",meaning:"Столик на двоих",topic:"В ресторане"},
{word:"Water",trans:"[ˈwɔːtə / уотэр]",meaning:"Вода",topic:"В ресторане"},
{word:"Delicious",trans:"[dɪˈlɪʃəs / дилишес]",meaning:"Очень вкусно",topic:"В ресторане"},
{word:"Waiter",trans:"[ˈweɪtə / уэйтэр]",meaning:"Официант",topic:"В ресторане"},
{word:"To the right",trans:"[tuː ðə raɪt / ту зэ райт]",meaning:"Направо",topic:"Найти дорогу"},
{word:"To the left",trans:"[tuː ðə left / ту зэ лефт]",meaning:"Налево",topic:"Найти дорогу"},
{word:"Straight ahead",trans:"[streɪt əˈhed / стрэйт эхэд]",meaning:"Прямо вперёд",topic:"Найти дорогу"},
{word:"Around the corner",trans:"[əˈraʊnd ðə ˈkɔːnə / эраунд зэ корнэр]",meaning:"За углом",topic:"Найти дорогу"},
{word:"Crossroads / Intersection",trans:"[ˈkrɒsrəʊdz / кросроудз]",meaning:"Перекрёсток",topic:"Найти дорогу"},
{word:"How do I get to...?",trans:"[haʊ duː aɪ ɡet tuː / хау ду ай гет ту]",meaning:"Как мне добраться до...?",topic:"Найти дорогу"},
{word:"Above / At the top",trans:"[əˈbʌv / эбав]",meaning:"Вверху / Наверху",topic:"Расположение"},
{word:"Below / At the bottom",trans:"[bɪˈləʊ / билоу]",meaning:"Внизу",topic:"Расположение"},
{word:"On the side / Next to",trans:"[ɒn ðə saɪd / он зэ сайд]",meaning:"Сбоку / Рядом с",topic:"Расположение"},
{word:"Inside / Outside",trans:"[ˌɪnˈsaɪd / ˌaʊtˈsaɪd | инсайд / аутсайд]",meaning:"Внутри / Снаружи",topic:"Расположение"},
{word:"In front of / Behind",trans:"[ɪn frʌnt ɒv / bɪˈhaɪnd | ин франт оф / бихайнд]",meaning:"Спереди / Сзади",topic:"Расположение"},
{word:"Real estate",trans:"[ˈrɪəl ɪˌsteɪt / риэл истэйт]",meaning:"Недвижимость",topic:"Недвижимость"},
{word:"Property developer",trans:"[ˈprɒpəti dɪˈveləpə / пропэрти дивэлопэр]",meaning:"Застройщик",topic:"Недвижимость"},
{word:"Title Deed",trans:"[ˈtaɪtl diːd / тайтл дид]",meaning:"Свидетельство о собственности",topic:"Недвижимость"},
{word:"Lease / Rent",trans:"[liːs / rent | лиз / рэнт]",meaning:"Аренда",topic:"Недвижимость"},
{word:"Buyer / Seller",trans:"[ˈbaɪə / ˈselə | байэр / сэлэр]",meaning:"Покупатель / Продавец",topic:"Недвижимость"},
{word:"Apartment / Villa",trans:"[əˈpɑːtmənt / ˈvɪlə | апартмэнт / вила]",meaning:"Квартира / Вилла",topic:"Недвижимость"},
{word:"Off-plan property",trans:"[ɒf plæn ˈprɒpəti / оф-плэн пропэрти]",meaning:"Строящаяся недвижимость",topic:"Недвижимость"},
{word:"Down payment",trans:"[daʊn ˈpeɪmənt / даун пэймэнт]",meaning:"Первоначальный взнос",topic:"Недвижимость"},
{word:"Installment plan",trans:"[ɪnˈstɔːlmənt plæn / инстолмэнт плэн]",meaning:"План рассрочки",topic:"Недвижимость"},
{word:"Contract",trans:"[ˈkɒntrækt / контрэкт]",meaning:"Договор / Контракт",topic:"Юриспруденция"},
{word:"Ownership",trans:"[ˈəʊnəʃɪp / оунэршип]",meaning:"Право собственности",topic:"Юриспруденция"},
{word:"Power of Attorney",trans:"[ˈpaʊər əv əˈtɜːni / пауэр оф атёрни]",meaning:"Доверенность",topic:"Юриспруденция"},
{word:"Escrow account",trans:"[ˈeskrəʊ əˈkaʊnt / эскроу аккаунт]",meaning:"Эскроу-счёт (безопасная сделка)",topic:"Юриспруденция"},
{word:"Sale and Purchase Agreement",trans:"[seɪl ænd ˈpɜːtʃəs əˈɡriːmənt / сэйл энд пёрчес агримэнт]",meaning:"Договор купли-продажи (SPA)",topic:"Юриспруденция"},
{word:"Golden Visa",trans:"[ˈɡəʊldən ˈviːzə / голдэн виза]",meaning:"Золотая виза",topic:"Юриспруденция"},
{word:"Residence permit",trans:"[ˈrezɪdəns ˈpɜːmɪt / рэзидэнс пёрмит]",meaning:"Вид на жительство (ВНЖ)",topic:"Юриспруденция"},
{word:"Emirates ID",trans:"[ˈemɪrəts aɪ diː / эмирэтс ай-ди]",meaning:"Удостоверение резидента ОАЭ",topic:"Юриспруденция"},
{word:"Notary",trans:"[ˈnəʊtəri / ноутари]",meaning:"Нотариус",topic:"Юриспруденция"},
{word:"Due diligence",trans:"[djuː ˈdɪlɪdʒəns / дью дилидженс]",meaning:"Юридическая проверка сделки",topic:"Юриспруденция"}
],
ar:[
{word:"مَرْحَبًا",trans:"[marhaban / мархабан]",meaning:"Здравствуйте / Привет",topic:"Приветствие и прощание"},
{word:"صَبَاحُ الخَيْر",trans:"[sabah al-khayr / сабах аль-хайр]",meaning:"Доброе утро",topic:"Приветствие и прощание"},
{word:"مَسَاءُ الخَيْر",trans:"[masa al-khayr / маса аль-хайр]",meaning:"Добрый вечер",topic:"Приветствие и прощание"},
{word:"مَعَ السَّلَامَة",trans:"[ma'a as-salama / маа ас-саляма]",meaning:"До свидания",topic:"Приветствие и прощание"},
{word:"إِلَى اللِّقَاء",trans:"[ila al-liqa / иля аль-лика]",meaning:"До встречи",topic:"Приветствие и прощание"},
{word:"يَوْم سَعِيد",trans:"[yawm sa'id / йаум саид]",meaning:"Хорошего дня",topic:"Приветствие и прощание"},
{word:"تَشَرَّفْنَا",trans:"[tasharrafna / ташаррафна]",meaning:"Приятно познакомиться",topic:"Знакомство и гости"},
{word:"أَهْلًا وَسَهْلًا",trans:"[ahlan wa sahlan / ахлян уа сахлян]",meaning:"Добро пожаловать",topic:"Знакомство и гости"},
{word:"اِسْمِي...",trans:"[ismi / исми]",meaning:"Меня зовут...",topic:"Знакомство и гости"},
{word:"تَفَضَّلْ",trans:"[tafaddal / тафаддаль]",meaning:"Пожалуйста, проходите / угощайтесь",topic:"Знакомство и гости"},
{word:"تَفَضَّلْ بِالجُلُوس",trans:"[tafaddal bil-julus / тафаддаль биль-джулюс]",meaning:"Присаживайтесь, пожалуйста",topic:"Знакомство и гости"},
{word:"قَهْوَة أَمْ شَاي؟",trans:"[qahwa am shay / кахуа ам шай]",meaning:"Кофе или чай?",topic:"Знакомство и гости"},
{word:"مَطَار",trans:"[matar / матар]",meaning:"Аэропорт",topic:"В аэропорту"},
{word:"جَوَازَات السَّفَر",trans:"[jawazat as-safar / джавазат ас-сафар]",meaning:"Паспортный контроль",topic:"В аэропорту"},
{word:"بِطَاقَة الصُّعُود",trans:"[bitaqat as-su'ud / битакат ас-сууд]",meaning:"Посадочный талон",topic:"В аэропорту"},
{word:"أَمْتِعَة / حَقَائِب",trans:"[amti'a / haqa'ib | амтиа / хакаиб]",meaning:"Багаж / Чемоданы",topic:"В аэропорту"},
{word:"مُغَادَرَة / وُصُول",trans:"[mughadara / wusul | мугадара / вусуль]",meaning:"Вылет / Прилёт",topic:"В аэропорту"},
{word:"جَمَارِك",trans:"[jamarik / джамарик]",meaning:"Таможня",topic:"В аэропорту"},
{word:"فُنْدُق",trans:"[funduq / фундук]",meaning:"Отель / Гостиница",topic:"В отеле"},
{word:"حَجْز",trans:"[hajz / хаджз]",meaning:"Бронирование",topic:"В отеле"},
{word:"تَسْجِيل الدُّخُول",trans:"[tasjil ad-dukhul / тасджиль ад-духуль]",meaning:"Заселение (Check-in)",topic:"В отеле"},
{word:"مِفْتَاح الغُرْفَة",trans:"[miftah al-ghurfa / мифтах аль-гурфа]",meaning:"Ключ от номера",topic:"В отеле"},
{word:"اِسْتِقْبَال",trans:"[istiqbal / истикбаль]",meaning:"Ресепшен / Приёмная",topic:"В отеле"},
{word:"شَامِل الإِفْطَار",trans:"[shamil al-iftar / шамиль аль-ифтар]",meaning:"Завтрак включён",topic:"В отеле"},
{word:"قَائِمَة الطَّعَام",trans:"[qa'imat at-ta'am / каимат ат-таам]",meaning:"Меню",topic:"В ресторане"},
{word:"الحِسَاب مِنْ فَضْلِكَ",trans:"[al-hisab min fadlik / аль-хисаб мин фадлик]",meaning:"Счёт, пожалуйста",topic:"В ресторане"},
{word:"طَاوِلَة لِشَخْصَيْن",trans:"[tawila li-shakhsayn / тавиля ли-шахсайн]",meaning:"Столик на двоих",topic:"В ресторане"},
{word:"مَاء",trans:"[ma' / ма]",meaning:"Вода",topic:"В ресторане"},
{word:"لَذِيذ جِدًّا",trans:"[ladhidh jiddan / лязиз джиддан]",meaning:"Очень вкусно",topic:"В ресторане"},
let saved=JSON.parse(localStorage.getItem('myLangDict2027_v5'));
if(!saved){
  const old=JSON.parse(localStorage.getItem('myLangDict2027_v4'));
  saved=defaultData;
  if(old){['en','ar'].forEach(l=>{old[l].forEach(item=>{if(!saved[l].some(x=>x.word===item.word))saved[l].push(item)})})}
  localStorage.setItem('myLangDict2027_v5',JSON.stringify(saved));
}
let dictionary=saved,currentLang='en',currentTopic='all',currentIndex=0;

function getFilteredList(){
  const l=dictionary[currentLang];
  return currentTopic==='all'?l:l.filter(i=>i.topic===currentTopic);
}
function renderCard(){
  const l=getFilteredList(),w=document.getElementById('word-display'),t=document.getElementById('trans-display'),m=document.getElementById('meaning-display'),b=document.getElementById('badge'),cnt=document.getElementById('counter');
  m.classList.add('hidden');
  if(!l.length){w.textContent="Нет слов";w.classList.remove('arabic');t.textContent="Добавьте слово ниже";b.textContent=currentTopic;cnt.textContent="0 / 0";return;}
  if(currentIndex>=l.length)currentIndex=0;
  const i=l[currentIndex];w.textContent=i.word;
  currentLang==='ar'?w.classList.add('arabic'):w.classList.remove('arabic');
  t.textContent=i.trans;m.textContent=i.meaning;b.textContent=i.topic;cnt.textContent=(currentIndex+1)+' / '+l.length;
}
function flipCard(){document.getElementById('meaning-display').classList.toggle('hidden');}
function nextCard(){const l=getFilteredList();if(l.length){currentIndex=(currentIndex+1)%l.length;renderCard();}}
function setLang(lang){
  currentLang=lang;currentIndex=0;
  document.getElementById('btn-en').classList.toggle('active',lang==='en');
  document.getElementById('btn-ar').classList.toggle('active',lang==='ar');
  renderCard();
}
function filterTopic(){currentTopic=document.getElementById('topicSelect').value;currentIndex=0;renderCard();}
function speakWord(){
  const l=getFilteredList();if(!l.length)return;
  window.speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(l[currentIndex].word),v=window.speechSynthesis.getVoices();
  if(currentLang==='ar'){const ar=v.find(x=>x.lang.toLowerCase().startsWith('ar'));if(ar){u.voice=ar;u.lang=ar.lang}else{u.lang='ar-001'}u.rate=0.82}
  else{const en=v.find(x=>x.lang.toLowerCase().startsWith('en'));if(en){u.voice=en;u.lang=en.lang}else{u.lang='en-US'}}
  window.speechSynthesis.speak(u);
}
if(typeof speechSynthesis!=='undefined'){speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=function(){speechSynthesis.getVoices()}}
function openAddModal(){
  document.getElementById('modal-title').textContent=currentLang==='ar'?'Новое слово (العربية)':'Новое слово (English)';
  document.getElementById('add-modal').classList.remove('hidden');
}
function closeAddModal(){document.getElementById('add-modal').classList.add('hidden');}
function addNewWord(){
  const word=document.getElementById('new-word').value.trim();
  const trans=document.getElementById('new-trans').value.trim();
  const meaning=document.getElementById('new-meaning').value.trim();
  const topic=document.getElementById('new-topic').value;
  if(!word||!meaning){alert("Введите слово и перевод!");return;}
  dictionary[currentLang].push({word:word,trans:trans,meaning:meaning,topic:topic});
  localStorage.setItem('myLangDict2027_v5',JSON.stringify(dictionary));
  document.getElementById('new-word').value="";
  document.getElementById('new-trans').value="";
  document.getElementById('new-meaning').value="";
  closeAddModal();
  currentIndex=getFilteredList().length-1;
  renderCard();
}
renderCard();
