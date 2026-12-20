(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* reveal (movement only) */
var rv=[].slice.call(document.querySelectorAll('.w-top,.w-two,.w-row,.w-names li,.w-steps li,.w-met>div,.w-count,.w-foot,.wp-grid>*'));
rv.forEach(function(e){e.classList.add('rv')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(a){a.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});
/* counter */
var c=document.querySelector('[data-count]');
if(c&&!rm&&'IntersectionObserver' in window){var end=+c.getAttribute('data-count'),done=false;
 var co=new IntersectionObserver(function(a){if(a[0].isIntersecting&&!done){done=true;var t0=performance.now(),d=2400;
  (function f(t){var k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,4);c.textContent=Math.round(end*e).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)})(t0)}},{threshold:.5});co.observe(c)}
/* side nav */
var body=document.getElementById('w-body');var secs=[].slice.call(document.querySelectorAll('[data-nav]'));
if(secs.length&&body){var nav=document.createElement('nav');nav.className='w-side';nav.setAttribute('aria-label','Page sections');
 nav.innerHTML='<i></i>'+secs.map(function(s,i){return '<a href="#'+s.id+'" data-i="'+i+'"><span>'+s.getAttribute('data-nav')+'</span></a>'}).join('');document.body.appendChild(nav);
 var links=[].slice.call(nav.querySelectorAll('a')),bar=nav.querySelector('i');
 function upd(){var r=body.getBoundingClientRect(),vh=innerHeight;nav.classList.toggle('on',r.top<vh*.4&&r.bottom>vh*.6);
  var cur=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<vh*.5)cur=i});links.forEach(function(a,i){a.classList.toggle('cur',i===cur)});
  var total=nav.offsetHeight-28;bar.style.setProperty('--h',Math.max(0,Math.min(1,(-r.top)/(r.height-vh)))*total+'px');
  /* timeline fill */
  var st=document.getElementById('w-steps');if(st){var b=st.getBoundingClientRect();st.style.setProperty('--p',Math.max(0,Math.min(1,(vh*.6-b.top)/b.height)).toFixed(3))}
  /* parallax */
  if(!rm)[].forEach.call(document.querySelectorAll('.w-bleed'),function(f){var q=f.getBoundingClientRect();if(q.bottom<-50||q.top>vh+50)return;var k=(q.top+q.height/2-vh/2)/vh;f.firstElementChild.style.transform='translateY('+(k*-6).toFixed(2)+'%)'})}
 addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd()}
else{addEventListener('scroll',function(){if(rm)return;[].forEach.call(document.querySelectorAll('.w-bleed'),function(f){var q=f.getBoundingClientRect(),vh=innerHeight;if(q.bottom<-50||q.top>vh+50)return;f.firstElementChild.style.transform='translateY('+(((q.top+q.height/2-vh/2)/vh)*-6).toFixed(2)+'%)'})},{passive:true})}
})();
/* newsprint -> colour: photo turns from grey to colour as it rises towards the middle of the screen */
(function(){
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var els=[].slice.call(document.querySelectorAll('.w-bleed,.w-offset,.w-voice'));if(!els.length)return;
 function fx(){var vh=innerHeight;els.forEach(function(f){var r=f.getBoundingClientRect();if(r.bottom<0||r.top>vh){f.style.setProperty('--c',r.top>vh?0:1);return}
  var mid=(r.top+Math.min(r.height,vh)/2)/vh;var c=Math.max(0,Math.min(1,(1-mid)/0.5));f.style.setProperty('--c',c.toFixed(3))})}
 addEventListener('scroll',fx,{passive:true});addEventListener('resize',fx);fx();
})();
