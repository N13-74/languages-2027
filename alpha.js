const alphaEn=[
{c:"A a",n:"eɪ / эй",s:"A",t:"В открытом слоге [eɪ / эй] (name), в закрытом [æ / э] (cat)"},
{c:"B b",n:"biː / би",s:"B",t:"Звук [b / б]"},
{c:"C c",n:"siː / си",s:"C",t:"Перед e, i, y читается [s / с] (city), иначе [k / к] (contract)"},
{c:"D d",n:"diː / ди",s:"D",t:"Звук [d / д]"},
{c:"E e",n:"iː / и",s:"E",t:"В открытом слоге [iː / и] (he), в закрытом [e / э] (pen)"},
{c:"F f",n:"ef / эф",s:"F",t:"Звук [f / ф]"},
{c:"G g",n:"dʒiː / джи",s:"G",t:"Перед e, i, y читается [dʒ / дж] (page), иначе [ɡ / г] (go)"},
{c:"H h",n:"eɪtʃ / эйч",s:"H",t:"Лёгкий выдох [h / х] (hello)"},
{c:"I i",n:"aɪ / ай",s:"I",t:"В открытом слоге [aɪ / ай] (sign), в закрытом [ɪ / и] (in)"},
{c:"J j",n:"dʒeɪ / джей",s:"J",t:"Звук [dʒ / дж] (job)"},
{c:"K k",n:"keɪ / кей",s:"K",t:"Звук [k / к] (не читается перед n: know)"},
{c:"L l",n:"el / эль",s:"L",t:"Звук [l / л-ль] (law)"},
{c:"M m",n:"em / эм",s:"M",t:"Звук [m / м]"},
{c:"N n",n:"en / эн",s:"N",t:"Звук [n / н]"},
{c:"O o",n:"əʊ / оу",s:"O",t:"В открытом слоге [əʊ / оу] (no), в закрытом [ɒ / о] (not)"},
{c:"P p",n:"piː / пи",s:"P",t:"Звук [p / п] (ph читается как [f / ф]: phone)"},
{c:"Q q",n:"kjuː / кью",s:"Q",t:"С буквой u: qu читается [kw / кв] (question)"},
{c:"R r",n:"ɑː / ар",s:"R",t:"Мягкий английский звук [r / р] без вибрации"},
{c:"S s",n:"es / эс",s:"S",t:"Звук [s / с], между гласными [z / з] (visa)"},
{c:"T t",n:"tiː / ти",s:"T",t:"Звук [t / т] (сочетание th даёт межзубный звук)"},
{c:"U u",n:"juː / ю",s:"U",t:"В открытом слоге [juː / ю] (use), в закрытом [ʌ / а] (but)"},
{c:"V v",n:"viː / ви",s:"V",t:"Звонкий звук [v / в] (visa)"},
{c:"W w",n:"ˈdʌbljuː / дабл-ю",s:"W",t:"Округлый звук [w / у-в] губами (work)"},
{c:"X x",n:"eks / экс",s:"X",t:"Звук [ks / кс] (tax)"},
{c:"Y y",n:"waɪ / уай",s:"Y",t:"В начале слова [j / й] (yes), в конце [i / и] (property)"},
{c:"Z z",n:"zed / зед",s:"Z",t:"Звонкий звук [z / з] (zone)"}
];
const alphaAr=[
{c:"ا",n:"alif / алиф",s:"أَلِف",t:"Долгий [aː / а], не соединяется слева",f:["ا","ا","ـا","ـا"]},
{c:"ب",n:"ba / ба",s:"بَاء",t:"Обычный звук [b / б]",f:["ب","بـ","ـبـ","ـب"]},
{c:"ت",n:"ta / та",s:"تَاء",t:"Мягкий звук [t / т]",f:["ت","تـ","ـتـ","ـت"]},
{c:"ث",n:"tha / са",s:"ثَاء",t:"Межзубный [θ / с] (англ. think)",f:["ث","ثـ","ـثـ","ـث"]},
{c:"ج",n:"jim / джим",s:"جِيم",t:"Звук [dʒ / дж] (джем)",f:["ج","جـ","ـجـ","ـج"]},
{c:"ح",n:"ha / ха",s:"حَاء",t:"Глубокий выдох [ħ / х] из горла",f:["ح","حـ","ـحـ","ـح"]},
{c:"خ",n:"kha / кха",s:"خَاء",t:"Твёрдый хриплый [x / кх]",f:["خ","خـ","ـخـ","ـخ"]},
{c:"د",n:"dal / даль",s:"دَال",t:"Звук [d / д], не соединяется слева",f:["د","د","ـد","ـد"]},
{c:"ذ",n:"dhal / заль",s:"ذَال",t:"Межзубный [ð / з] (англ. this)",f:["ذ","ذ","ـذ","ـذ"]},
{c:"ر",n:"ra / ра",s:"رَاء",t:"Раскатистый [r / р], не соед. слева",f:["ر","ر","ـر","ـر"]},
{c:"ز",n:"zay / зай",s:"زَاي",t:"Звук [z / з], не соединяется слева",f:["ز","ز","ـز","ـز"]},
{c:"س",n:"sin / син",s:"سِين",t:"Свистящий звук [s / с]",f:["س","سـ","ـسـ","ـس"]},
{c:"ش",n:"shin / шин",s:"شِين",t:"Мягкий звук [ʃ / ш]",f:["ش","شـ","ـشـ","ـش"]},
{c:"ص",n:"sad / сад",s:"صَاد",t:"Твёрдый звук [sˤ / с]",f:["ص","صـ","ـصـ","ـص"]},
{c:"ض",n:"dad / дад",s:"ضَاد",t:"Твёрдый звук [dˤ / д]",f:["ض","ضـ","ـضـ","ـض"]},
{c:"ط",n:"ta / та (тв.)",s:"طَاء",t:"Твёрдый звук [tˤ / т]",f:["ط","طـ","ـطـ","ـط"]},
{c:"ظ",n:"zha / за (тв.)",s:"ظَاء",t:"Твёрдый межзубный [ðˤ / з]",f:["ظ","ظـ","ـظـ","ـظ"]},
{c:"ع",n:"ayn / айн",s:"عَيْن",t:"Гортанный звук [ʕ] (сжатие горла)",f:["ع","عـ","ـعـ","ـع"]},
{c:"غ",n:"ghayn / гайн",s:"غَيْن",t:"Гортанный [ɣ / г] (грассирующий)",f:["غ","غـ","ـغـ","ـغ"]},
{c:"ف",n:"fa / фа",s:"فَاء",t:"Обычный звук [f / ф]",f:["ف","فـ","ـفـ","ـف"]},
{c:"ق",n:"qaf / каф",s:"قَاف",t:"Глубокий заднеязычный [q / к]",f:["ق","قـ","ـقـ","ـق"]},
{c:"ك",n:"kaf / кяф",s:"كَاف",t:"Мягкий звук [k / к]",f:["ك","كـ","ـكـ","ـك"]},
{c:"ل",n:"lam / лям",s:"لَام",t:"Мягкий звук [l / ль]",f:["ل","لـ","ـلـ","ـل"]},
{c:"م",n:"mim / мим",s:"مِيم",t:"Обычный звук [m / м]",f:["م","مـ","ـمـ","ـم"]},
{c:"ن",n:"nun / нун",s:"نُون",t:"Обычный звук [n / н]",f:["ن","نـ","ـنـ","ـن"]},
{c:"ه",n:"ha / ха (лёгк.)",s:"هَاء",t:"Лёгкий выдох [h / х] (англ. h)",f:["ه","هـ","ـهـ","ـه"]},
{c:"و",n:"waw / вав",s:"وَاو",t:"Звук [w / у-в], не соед. слева",f:["و","و","ـو","ـو"]},
{c:"ي",n:"ya / йа",s:"يَاء",t:"Звук [j / й] или долгий [iː / и]",f:["ي","يـ","ـيـ","ـي"]}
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
    d.innerHTML='<div class="tile-ar">'+item.c+'</div><div class="tile-ru">['+item.n+']</div>';
    d.onclick=function(){pickLetter(idx,true)};g.appendChild(d);
  });
  pickLetter(0,false);
}
function pickLetter(idx,play){
  selIdx=idx;const list=aLang==='ar'?alphaAr:alphaEn,item=list[idx];
  document.querySelectorAll('.letter-tile').forEach((el,i)=>el.classList.toggle('selected',i===idx));
  document.getElementById('alpha-title').textContent=item.c+'  ['+item.n+']';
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
setAlphaLang('en');
