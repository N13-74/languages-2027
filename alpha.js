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
let selIdx=0;
function initAlpha(){
  const g=document.getElementById('alpha-grid');if(!g)return;g.innerHTML='';
  alphabet.forEach((item,idx)=>{
    const d=document.createElement('div');d.className='letter-tile'+(idx===0?' selected':'');
    d.innerHTML='<div class="tile-ar">'+item.c+'</div><div class="tile-ru">'+item.n+'</div>';
    d.onclick=function(){pickLetter(idx,true)};g.appendChild(d);
  });
  pickLetter(0,false);
}
function pickLetter(idx,play){
  selIdx=idx;const item=alphabet[idx];
  document.querySelectorAll('.letter-tile').forEach((el,i)=>el.classList.toggle('selected',i===idx));
  document.getElementById('alpha-title').textContent=item.n+' ('+item.c+')';
  document.getElementById('alpha-desc').textContent=item.t;
  document.getElementById('f-iso').textContent=item.f[0];document.getElementById('f-ini').textContent=item.f[1];
  document.getElementById('f-mid').textContent=item.f[2];document.getElementById('f-fin').textContent=item.f[3];
  if(play)speakAny(item.s,'ar');
}
function speakCurLetter(){speakAny(alphabet[selIdx].s,'ar')}
function speakAny(txt,lang){
  window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt),v=window.speechSynthesis.getVoices();
  if(lang==='ar'){const ar=v.find(x=>x.lang.toLowerCase().startsWith('ar'));if(ar){u.voice=ar;u.lang=ar.lang}else{u.lang='ar-001'}u.rate=0.8}
  window.speechSynthesis.speak(u);
}
function switchTab(t){
  document.getElementById('tab-dict').classList.toggle('active',t==='dict');
  document.getElementById('tab-alpha').classList.toggle('active',t==='alpha');
  document.getElementById('view-dict').classList.toggle('hidden',t!=='dict');
  document.getElementById('view-alpha').classList.toggle('hidden',t!=='alpha');
}
initAlpha();
