(function(){
  var hdr=document.getElementById('hdr');
  if(hdr){
    var onScroll=function(){hdr.classList.toggle('scrolled',window.scrollY>8)};
    window.addEventListener('scroll',onScroll,{passive:true});onScroll();
  }
  var burger=document.getElementById('burger'),menu=document.getElementById('m-menu');
  if(burger&&menu){
    burger.addEventListener('click',function(){
      var open=menu.classList.toggle('open');
      burger.classList.toggle('open',open);
      burger.setAttribute('aria-expanded',open);
      document.body.style.overflow=open?'hidden':'';
    });
    menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
      menu.classList.remove('open');burger.classList.remove('open');
      burger.setAttribute('aria-expanded','false');document.body.style.overflow='';
    })});
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
    })},{threshold:.12});
    document.querySelectorAll('[data-reveal]').forEach(function(el,i){
      el.classList.add('reveal');
      el.style.transitionDelay=(i%4)*70+'ms';
      io.observe(el);
    });
  }else{
    document.querySelectorAll('[data-reveal]').forEach(function(el){el.classList.add('in')});
  }
  var f=document.getElementById('enquiry');
  if(f){
    f.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return}
      document.getElementById('form-ok').classList.add('show');
      f.querySelector('button[type=submit]').textContent='Enquiry Noted \u2713';
    });
  }
  var yr=document.getElementById('yr');
  if(yr){yr.textContent=new Date().getFullYear()}
})();
