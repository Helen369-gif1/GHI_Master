(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* counter: calm count-up once */
var c=document.querySelector('[data-count]');
if(c&&!rm&&'IntersectionObserver' in window){var end=+c.getAttribute('data-count'),done=false;
 var co=new IntersectionObserver(function(a){if(a[0].isIntersecting&&!done){done=true;var t0=performance.now(),d=2400;
  (function f(t){var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,4);c.textContent=Math.round(end*e).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)})(t0)}},{threshold:.5});co.observe(c)}
/* "Who we aim to help": click swaps the portrait */
var swapTok=0;var btns=[].slice.call(document.querySelectorAll('.g-list button')),img=document.getElementById('g-pic');
btns.forEach(function(b){b.addEventListener('click',function(){
 btns.forEach(function(x){x.classList.remove('active');x.setAttribute('aria-pressed','false')});
 b.classList.add('active');b.setAttribute('aria-pressed','true');
 var tok=++swapTok;img.style.opacity=0;
 var pre=new Image();pre.srcset=b.dataset.srcset;pre.sizes=img.sizes;pre.src=b.dataset.src;
 var go=function(){if(tok!==swapTok)return;img.srcset=b.dataset.srcset;img.src=b.dataset.src;img.width=b.dataset.w;img.height=b.dataset.h;img.style.objectPosition=b.dataset.pos;img.style.opacity=1};
 var t0=Date.now(),wait=rm?0:260;
 var fin=function(){setTimeout(go,Math.max(0,wait-(Date.now()-t0)))};
 if(pre.decode){pre.decode().then(fin,fin)}else{pre.onload=pre.onerror=fin}})});
})();
