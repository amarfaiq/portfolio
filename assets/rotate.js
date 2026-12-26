// Hero headline: plays the words once and stops on the last one (purpose).
// EDIT the words in index.html. EDIT the two times below (milliseconds) to make it quicker or slower.
(function(){
  var box=document.getElementById('rotator');
  if(!box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;   // purpose stays visible
  var words=box.querySelectorAll('.rw'), i=0, HOLD=1000, FIRST=900;
  function show(n){
    for(var k=0;k<words.length;k++){ words[k].classList.toggle('was-on',k===n-1); words[k].classList.toggle('is-on',k===n); }
  }
  show(0);
  function next(){
    box.classList.add('run'); show(++i);
    if(i<words.length-1) setTimeout(next,HOLD);
  }
  function start(){ setTimeout(next,FIRST); }
  // Wait for the logo intro to finish, if it is playing.
  if(document.documentElement.classList.contains('intro')){
    var began=false, go=function(){ if(!began){ began=true; start(); } };
    window.addEventListener('introdone',go); setTimeout(go,4600);
  } else start();
})();
