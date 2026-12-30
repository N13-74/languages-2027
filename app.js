```javascript
let saved=JSON.parse(localStorage.getItem('myLangDict2027_v6'));
if(!saved){
  const old=JSON.parse(localStorage.getItem('myLangDict2027_v5'))||JSON.parse(localStorage.getItem('myLangDict2027_v4'));
  saved=defaultData;
  if(old){['en','ar'].forEach(l=>{old[l].forEach(item=>{if(!saved[l].some(x=>x.word===item.word))saved[l].push(item)})})}
  localStorage.setItem('myLangDict2027_v6',JSON.stringify(saved));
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
  localStorage.setItem('myLangDict2027_v6',JSON.stringify(dictionary));
  document.getElementById('new-word').value="";
  document.getElementById('new-trans').value="";
  document.getElementById('new-meaning').value="";
  closeAddModal();
  currentIndex=getFilteredList().length-1;
  renderCard();
}
renderCard();
