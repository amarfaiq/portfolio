// Logo intro: shows the wordmark large in the centre, then moves it to its place in the header.
// EDIT the three times below (milliseconds) to make it quicker or slower.
(function(){
  var root=document.documentElement, box=document.getElementById('preload');
  if(!box || !root.classList.contains('intro')) { if(box) box.remove(); return; }
  var APPEAR=450, HOLD=550, MOVE=850;
  var word=box.querySelector('.pword'), home=document.querySelector('.top .name'), done=false;
  function finish(){ if(done) return; done=true; root.classList.remove('intro'); box.remove(); window.dispatchEvent(new Event('introdone')); }
  box.addEventListener('click',finish);                    // tap or press a key to skip
  window.addEventListener('keydown',finish,{once:true});
  function start(){
    if(done || !root.classList.contains('intro')) return finish();
    window.scrollTo(0,0);
    var size=parseFloat(getComputedStyle(home).fontSize);
    var big=Math.min(96, Math.max(44, window.innerWidth*0.11));
    word.style.fontSize=big+'px';
    var w=word.getBoundingClientRect();
    var cx=(window.innerWidth-w.width)/2, cy=(window.innerHeight-w.height)/2;
    word.style.transform='translate('+cx+'px,'+(cy+14)+'px)';
    word.getBoundingClientRect();
    word.style.transition='opacity '+APPEAR+'ms ease, transform '+APPEAR+'ms cubic-bezier(.2,.7,.2,1)';
    box.classList.add('shown');
    word.style.transform='translate('+cx+'px,'+cy+'px)';
    setTimeout(function(){
      if(done) return;
      // Line the big wordmark up exactly with the small one in the header (same centre line, same left edge).
      var to=home.getBoundingClientRect(), k=size/big;
      var y=to.top+to.height/2 - w.height*k/2;
      word.style.transition='transform '+MOVE+'ms cubic-bezier(.7,0,.2,1)';
      word.style.transform='translate('+to.left+'px,'+y+'px) scale('+k+')';
      box.classList.add('leaving');
      setTimeout(finish, MOVE+30);
    }, APPEAR+HOLD);
  }
  // Wait briefly for the font so the wordmark does not change shape mid-animation.
  var waited=false; function go(){ if(!waited){ waited=true; start(); } }
  if(document.fonts && document.fonts.load) document.fonts.load('700 96px Archivo').then(go,go);
  setTimeout(go, document.fonts ? 900 : 0);
})();
