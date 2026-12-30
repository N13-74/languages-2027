function switchTab(t){
  ['dict','alpha','quiz','gram'].forEach(m=>{
    const tab=document.getElementById('tab-'+m);
    const view=document.getElementById('view-'+m);
    if(tab)tab.classList.toggle('active',m===t);
    if(view)view.classList.toggle('hidden',m!==t);
  });
  if(t==='quiz'&&typeof qCur!=='undefined'&&!qCur)nextQuiz();
}

