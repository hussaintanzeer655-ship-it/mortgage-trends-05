(function(){
  const btn=document.getElementById('themeToggle');
  let dark=true; function apply(){
    document.documentElement.style.background=(dark? '#0e1016':'#f7f7fb');
    document.body.style.background=(dark? '#0e1016':'#f7f7fb');
    dark=!dark;
  }
  btn.addEventListener('click', ()=>{ apply(); document.documentElement.style.setProperty('--text', dark? '#e9eaf3':'#0b1020'); });
  // live feed simulation
  const feed=document.getElementById('feed');
  function add(){
    const t=new Date().toLocaleTimeString();
    const v=(4.5+Math.random()*2.5).toFixed(2);
    const li=document.createElement('li');
    li.textContent = 'Rate update at '+t+' — '+v+'% APR (simulated)';
    feed.insertBefore(li, feed.firstChild);
    if(feed.children.length>6) feed.removeChild(feed.lastChild);
  }
  setInterval(add, 1800);
  add();
})();