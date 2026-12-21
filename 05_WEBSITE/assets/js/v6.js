(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* counter: calm count-up once */
var c=document.querySelector('[data-count]');
if(c&&!rm&&'IntersectionObserver' in window){var end=+c.getAttribute('data-count'),done=false;
 var co=new IntersectionObserver(function(a){if(a[0].isIntersecting&&!done){done=true;var t0=performance.now(),d=2400;
  (function f(t){var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,4);c.textContent=Math.round(end*e).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)})(t0)}},{threshold:.5});co.observe(c)}
/* "Who we aim to help": click swaps the portrait */
var btns=[].slice.call(document.querySelectorAll('.g-list button')),img=document.getElementById('g-pic');
btns.forEach(function(b){b.addEventListener('click',function(){
 btns.forEach(function(x){x.classList.remove('active');x.setAttribute('aria-pressed','false')});
 b.classList.add('active');b.setAttribute('aria-pressed','true');
 img.style.opacity=0;setTimeout(function(){img.srcset=b.dataset.srcset;img.src=b.dataset.src;img.width=b.dataset.w;img.height=b.dataset.h;img.style.objectPosition=b.dataset.pos;img.style.opacity=1},rm?0:150)})});
})();
