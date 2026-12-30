function setGramLang(l){
  document.getElementById('gbtn-en').classList.toggle('active',l==='en');
  document.getElementById('gbtn-ar').classList.toggle('active',l==='ar');
  document.getElementById('gram-en').classList.toggle('hidden',l!=='en');
  document.getElementById('gram-ar').classList.toggle('hidden',l!=='ar');
}
function switchTab(t){
  ['dict','alpha','quiz','gram'].forEach(m=>{
    const tab=document.getElementById('tab-'+m);
    const view=document.getElementById('view-'+m);
    if(tab)tab.classList.toggle('active',m===t);
    if(view)view.classList.toggle('hidden',m!==t);
  });
  if(t==='quiz'&&typeof qCur!=='undefined'&&!qCur)nextQuiz();
}
