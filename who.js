/* Whose progress is this? (Dillon, Jan 1, 2027). Loads before course.js.
   1. One person at a time: the course keeps progress under fixed names in the browser, so opening a candidate's link on a computer
      with somebody else's progress used to mix the two and save the mix on the candidate. Now, when the person changes, what was there
      is put aside (rf-aside:<who>) and the new person starts from what Homerun has. The last link opened decides who it is.
   2. The person's name on the landing page. A candidate's is read from Homerun with the link's own id (name only). Everybody else's is asked from the
      Homerun page that opened the course (frame or its own tab, {acadWho}); until it answers, or from a bookmark, it says it's their Homerun account. */
(function(){
  var ls=window.localStorage,OK=/^[A-Za-z0-9_-]{20,64}$/,qs=new URLSearchParams(location.search),c='',own=null,tok='';
  var KEYS=['rf-progress','rf-v2','rf-quiz-best','rf-pass-recorded','rf-pass','rf-pass-who','rf-miss','rf-calls'];
  try{
    c=qs.get('cand')||'';var t=qs.get('t')||'';if(!OK.test(c))c='';if(!OK.test(t))t='';
    var was=ls.getItem('rf-cand')||ls.getItem('rf-tech')||'';own=ls.getItem('rf-owner');
    if(c){ls.setItem('rf-cand',c);ls.removeItem('rf-tech')}else if(t){ls.setItem('rf-tech',t);ls.removeItem('rf-cand')}
    c=ls.getItem('rf-cand')||'';tok=c||ls.getItem('rf-tech')||'';
    if(own===null)own=was; /* first visit since this was added: what's here belongs to whoever was signed in */
    if(tok&&own!==tok&&(own||c)){ /* nobody's progress + a tech signing in: it's his, keep it */
      var o={};KEYS.forEach(function(k){var v=ls.getItem(k);if(v!==null)o[k]=v;ls.removeItem(k)});ls.setItem('rf-aside:'+(own||'nobody'),JSON.stringify(o));
      var b=JSON.parse(ls.getItem('rf-aside:'+tok)||'null');if(b)KEYS.slice(1).forEach(function(k){if(b[k]!=null&&k!=='rf-calls'&&k!=='rf-miss')ls.setItem(k,b[k])}); /* not progress, scores or misses: Homerun's copy is the good one */
    }else if(c&&ls.getItem('rf-owner')===null){var p=ls.getItem('rf-progress');if(p){ls.setItem('rf-aside:before',p);ls.setItem('rf-progress',JSON.stringify({done:{},last:(JSON.parse(p)||{}).last||''}))}} /* may already be a mix: start from Homerun's copy, once */
    /* Scores and misses kept here before who.js can be somebody else's (Dillon's 24 calls and 98 landed on a candidate on Jan 1): once per candidate and browser, drop them and take Homerun's */
    if(c&&!ls.getItem('rf-scores:'+c)){ls.removeItem('rf-calls');ls.removeItem('rf-miss');ls.setItem('rf-scores:'+c,'1')}
    if(tok)ls.setItem('rf-owner',tok);
  }catch(e){}
  if(!tok)return;
  var es=/^es/i.test(document.documentElement.lang),nm='',st='';
  function put(){var spots=[document.querySelector('#m-start .dk-sig'),document.getElementById('rf-prog-slot')];
    spots.forEach(function(s,i){if(!s)return;var w=s.parentNode.querySelector('.rf-who');if(!w){w=document.createElement('div');w.className='rf-who';w.innerHTML='<small></small><b></b>';if(i)s.parentNode.insertBefore(w,s);else s.insertBefore(w,s.firstChild)}
      w.firstChild.textContent=es?'Progreso de':'Progress for';w.lastChild.textContent=nm||st||'…'})}
  var css=document.createElement('style');css.textContent='.rf-who{color:#fff;line-height:1.3;position:relative;z-index:1}.rf-who small{display:block;font-size:13px;opacity:.85}.rf-who b{display:block;font-size:19px;font-weight:600;letter-spacing:-.01em;overflow-wrap:anywhere}#m-start .hero .rf-who{margin-top:18px}';document.head.appendChild(css);
  try{var k=JSON.parse(ls.getItem('rf-who')||'null');if(k&&k.t===tok)nm=k.n}catch(e){}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
  if(!c){
    st=es?'Tu cuenta de Homerun':'Your Homerun account';
    var from=[window.parent!==window?window.parent:null,window.opener];
    addEventListener('message',function(e){var d=e.data;if(!d||typeof d.acadName!=='string'||d.acadId!==tok||from.indexOf(e.source)<0)return;nm=d.acadName.trim().slice(0,80);try{ls.setItem('rf-who',JSON.stringify({t:tok,n:nm}))}catch(x){}put()});
    from.forEach(function(w){if(w)try{w.postMessage({acadWho:1},'*')}catch(e){}});
    return}
  fetch('https://firestore.googleapis.com/v1/projects/tech-info-d/databases/(default)/documents/candidates/'+encodeURIComponent(c)+'?mask.fieldPaths=fullName&mask.fieldPaths=name&key=AIzaSyDf490H0uuzxJ4GOyxT8HGhG0vqmvx6VoM')
    .then(function(r){if(r.status===404){nm='';st=es?'Este enlace ya no es de ningún candidato':'This link doesn’t belong to a candidate anymore';return null}if(!r.ok)throw 0;return r.json()})
    .then(function(d){if(d){var f=d.fields||{},g=function(x){return((f[x]||{}).stringValue||'').trim()};nm=g('fullName')||g('name');st=es?'Candidato sin nombre':'Candidate with no name yet';try{ls.setItem('rf-who',JSON.stringify({t:c,n:nm}))}catch(e){}}put()})
    .catch(function(){st=es?'Candidato (no cargó el nombre)':'Candidate (name didn’t load)';put()});
})();
