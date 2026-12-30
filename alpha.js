const alphaEn=[
{c:"A a",n:"Эй",s:"A",t:"В открытом слоге [эй] (name), в закрытом [э] (cat)"},
{c:"B b",n:"Би",s:"B",t:"Звук [б]"},
{c:"C c",n:"Си",s:"C",t:"Перед e, i, y читается [с] (city), иначе [к] (contract)"},
{c:"D d",n:"Ди",s:"D",t:"Звук [д]"},
{c:"E e",n:"И",s:"E",t:"В открытом слоге [и] (he), в закрытом [э] (pen)"},
{c:"F f",n:"Эф",s:"F",t:"Звук [ф]"},
{c:"G g",n:"Джи",s:"G",t:"Перед e, i, y читается [дж] (page), иначе [г] (go)"},
{c:"H h",n:"Эйч",s:"H",t:"Лёгкий выдох [х] (hello)"},
{c:"I i",n:"Ай",s:"I",t:"В открытом слоге [ай] (sign), в закрытом [и] (in)"},
{c:"J j",n:"Джей",s:"J",t:"Звук [дж] (job)"},
{c:"K k",n:"Кей",s:"K",t:"Звук [к] (не читается перед n: know)"},
{c:"L l",n:"Эль",s:"L",t:"Звук [л] / [ль] (law)"},
{c:"M m",n:"Эм",s:"M",t:"Звук [м]"},
{c:"N n",n:"Эн",s:"N",t:"Звук [н]"},
{c:"O o",n:"Оу",s:"O",t:"В открытом слоге [оу] (no), в закрытом [о] (not)"},
{c:"P p",n:"Пи",s:"P",t:"Звук [п] (ph читается как [ф]: phone)"},
{c:"Q q",n:"Кью",s:"Q",t:"Почти всегда с буквой u: qu читается [кв] (question)"},
{c:"R r",n:"Ар",s:"R",t:"Мягкий английский звук [р] без вибрации"},
{c:"S s",n:"Эс",s:"S",t:"Звук [с], между гласными [з] (visa)"},
{c:"T t",n:"Ти",s:"T",t:"Звук [т] (сочетание th даёт межзубный звук)"},
{c:"U u",n:"Ю",s:"U",t:"В открытом слоге [ю] (use), в закрытом [а] (but)"},
{c:"V v",n:"Ви",s:"V",t:"Звонкий звук [в] (visa)"},
{c:"W w",n:"Дабл-ю",s:"W",t:"Округлый звук [у/в] губами (work)"},
{c:"X x",n:"Экс",s:"X",t:"Звук [кс] (tax)"},
{c:"Y y",n:"Уай",s:"Y",t:"В начале слова [й] (yes), в конце [и] (property)"},
{c:"Z z",n:"Зед / Зи",s:"Z",t:"Звонкий звук [з] (zone)"}
];
const alphaAr=[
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
let aLang='en',selIdx=0;
function setAlphaLang(l){
  aLang=l;selIdx=0;
  document.getElementById('abtn-en').classList.toggle('active',l==='en');
  document.getElementById('abtn-ar').classList.toggle('active',l==='ar');
  document.getElementById('ar-forms').classList.toggle('hidden',l!=='ar');
  initAlpha();
}
function initAlpha(){
  const g=document.getElementById('alpha-grid');if(!g)return;g.innerHTML='';
  g.style.direction=aLang==='ar'?'rtl':'ltr';
  const list=aLang==='ar'?alphaAr:alphaEn;
  list.forEach((item,idx)=>{
    const d=document.createElement('div');d.className='letter-tile'+(idx===0?' selected':'');
    d.innerHTML='<div class="tile-ar">'+item.c+'</div><div class="tile-ru">'+item.n+'</div>';
    d.onclick=function(){pickLetter(idx,true)};g.appendChild(d);
  });
  pickLetter(0,false);
}
function pickLetter(idx,play){
  selIdx=idx;const list=aLang==='ar'?alphaAr:alphaEn,item=list[idx];
  document.querySelectorAll('.letter-tile').forEach((el,i)=>el.classList.toggle('selected',i===idx));
  document.getElementById('alpha-title').textContent=item.n+' ('+item.c+')';
  document.getElementById('alpha-desc').textContent=item.t;
  if(aLang==='ar'){
    document.getElementById('f-iso').textContent=item.f[0];document.getElementById('f-ini').textContent=item.f[1];
    document.getElementById('f-mid').textContent=item.f[2];document.getElementById('f-fin').textContent=item.f[3];
  }
  if(play)speakAny(item.s,aLang);
}
function speakCurLetter(){const list=aLang==='ar'?alphaAr:alphaEn;speakAny(list[selIdx].s,aLang)}
function speakAny(txt,lang){
  window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt),v=window.speechSynthesis.getVoices();
  if(lang==='ar'){const ar=v.find(x=>x.lang.toLowerCase().startsWith('ar'));if(ar){u.voice=ar;u.lang=ar.lang}else{u.lang='ar-001'}u.rate=0.8}
  else{const en=v.find(x=>x.lang.toLowerCase().startsWith('en'));if(en){u.voice=en;u.lang=en.lang}else{u.lang='en-US'}}
  window.speechSynthesis.speak(u);
}
function switchTab(t){
  document.getElementById('tab-dict').classList.toggle('active',t==='dict');
  document.getElementById('tab-alpha').classList.toggle('active',t==='alpha');
  document.getElementById('view-dict').classList.toggle('hidden',t!=='dict');
  document.getElementById('view-alpha').classList.toggle('hidden',t!=='alpha');
}
setAlphaLang('en');

