/* verify.js — J03 demo only: opens the "Change email" field. Nothing is sent, saved or verified. */
(function(){
  var b=document.getElementById('v3-change'),f=document.getElementById('v3-change-form');
  if(!b||!f)return;
  b.addEventListener('click',function(){
    var open=b.getAttribute('aria-expanded')==='true';
    b.setAttribute('aria-expanded',open?'false':'true');
    f.hidden=open;
    if(!open){var i=document.getElementById('v3-email');if(i)i.focus();}
  });
})();
