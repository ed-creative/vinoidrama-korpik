/* Общие сценарии сайта: меню, плавающая шапка, нижняя панель на телефоне */
(function(){
  var body=document.body, menu=document.getElementById('menu');
  var openers=[].slice.call(document.querySelectorAll('[data-menu-open]'));
  var lastFocus=null;
  function setOpen(on){
    if(!menu) return;
    if(on){ lastFocus=document.activeElement; menu.hidden=false; requestAnimationFrame(function(){menu.classList.add('is-open')}); body.classList.add('menu-open');
      var f=menu.querySelector('a,button'); if(f) f.focus(); }
    else { menu.classList.remove('is-open'); body.classList.remove('menu-open');
      setTimeout(function(){menu.hidden=true},320); if(lastFocus) lastFocus.focus(); }
    openers.forEach(function(b){b.setAttribute('aria-expanded',on?'true':'false')});
  }
  openers.forEach(function(b){b.addEventListener('click',function(){setOpen(true)})});
  document.querySelectorAll('[data-menu-close]').forEach(function(b){b.addEventListener('click',function(){setOpen(false)})});
  if(menu){ menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setOpen(false)})}); }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&body.classList.contains('menu-open')) setOpen(false); });

  var dock=document.querySelector('.dock'), bar=document.querySelector('.mbar');
  var hero=document.querySelector('.stage,.phead');
  function onScroll(){
    var lim=hero?hero.offsetHeight-80:400, y=window.scrollY||window.pageYOffset;
    var show=y>lim;
    if(dock) dock.classList.toggle('show',show);
    if(bar){
      var end=document.getElementById('kassa'), nearEnd=false;
      if(end){ var r=end.getBoundingClientRect(); nearEnd=r.top<window.innerHeight*.9; }
      bar.classList.toggle('show',show&&!nearEnd);
    }
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
})();
