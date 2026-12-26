(function(){
 var seg=document.querySelectorAll('.i2-seg button');
 function show(v){seg.forEach(function(b){var on=b.getAttribute('data-view')===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on?'true':'false')});
  document.getElementById('i2-map').hidden=v!=='map';document.getElementById('i2-list').hidden=v!=='list';}
 seg.forEach(function(b){b.addEventListener('click',function(){show(b.getAttribute('data-view'))})});
})();
