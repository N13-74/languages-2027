let qLang='en',qCur=null,qRight=0,qTotal=0,qDone=false;
function setQuizLang(l){
  qLang=l;
  document.getElementById('qbtn-en').classList.toggle('active',l==='en');
  document.getElementById('qbtn-ar').classList.toggle('active',l==='ar');
  nextQuiz();
}
function nextQuiz(){
  qDone=false;
  const pool=dictionary[qLang];
  qCur=pool[Math.floor(Math.random()*pool.length)];
  const wEl=document.getElementById('quiz-word');
  wEl.textContent=qCur.word;
  qLang==='ar'?wEl.classList.add('arabic'):wEl.classList.remove('arabic');
  document.getElementById('quiz-trans').textContent=qCur.trans;
  let opts=[qCur.meaning];
  while(opts.length<4&&opts.length<pool.length){
    const rnd=pool[Math.floor(Math.random()*pool.length)].meaning;
    if(!opts.includes(rnd))opts.push(rnd);
  }
  opts.sort(()=>Math.random()-0.5);
  const box=document.getElementById('quiz-options');box.innerHTML='';
  opts.forEach(opt=>{
    const btn=document.createElement('button');
    btn.type='button';btn.className='quiz-opt';btn.textContent=opt;
    btn.onclick=function(){
      if(qDone)return;qDone=true;qTotal++;
      if(opt===qCur.meaning){qRight++;btn.classList.add('correct')}
      else{
        btn.classList.add('wrong');
        Array.from(box.children).forEach(b=>{if(b.textContent===qCur.meaning)b.classList.add('correct')});
      }
      document.getElementById('quiz-score').textContent='Верных ответов: '+qRight+' из '+qTotal;
    };
    box.appendChild(btn);
  });
}
function speakQuiz(){if(qCur)speakAny(qCur.word,qLang)}
