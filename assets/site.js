(function(){
 var hdr=document.getElementById('hdr');
 function onScroll(){hdr.classList.toggle('solid',window.scrollY>24)}
 onScroll();window.addEventListener('scroll',onScroll,{passive:true});

 // solutions dropdown
 var dd=document.querySelector('.dd'),ddBtn=dd&&dd.querySelector('button');
 function setDD(open){if(!dd)return;dd.classList.toggle('open',open);hdr.classList.toggle('mega-open',open);ddBtn.setAttribute('aria-expanded',open?'true':'false')}
 if(dd){
  ddBtn.addEventListener('click',function(e){e.stopPropagation();setDD(!dd.classList.contains('open'))});
  var t;
  dd.addEventListener('mouseenter',function(){if(matchMedia('(hover:hover)').matches){clearTimeout(t);setDD(true)}});
  dd.addEventListener('mouseleave',function(){if(matchMedia('(hover:hover)').matches){t=setTimeout(function(){setDD(false)},160)}});
  dd.addEventListener('focusout',function(e){if(!dd.contains(e.relatedTarget))setDD(false)});
  document.addEventListener('click',function(e){if(!dd.contains(e.target))setDD(false)});
 }
 // mobile drawer
 var burger=document.getElementById('burger'),drawer=document.getElementById('drawer');
 if(burger&&drawer){
  burger.addEventListener('click',function(){
   var open=!drawer.classList.contains('open');
   drawer.classList.toggle('open',open);hdr.classList.toggle('open',open);
   burger.setAttribute('aria-expanded',open?'true':'false');
   document.body.style.overflow=open?'hidden':'';
  });
 }
 document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){setDD(false);if(drawer&&drawer.classList.contains('open')){burger.click();burger.focus()}}
 });
 // reveals
 var els=document.querySelectorAll('.rv');
 if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}})},{rootMargin:'0px 0px -10% 0px'});
  els.forEach(function(el){io.observe(el)});
 }else{els.forEach(function(el){el.classList.add('in')})}
 // form thank-you state
 var ok=document.getElementById('form-ok');
 if(ok&&new URLSearchParams(location.search).get('sent')==='1'){ok.classList.add('show');ok.scrollIntoView({block:'center'})}
 var yr=document.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
