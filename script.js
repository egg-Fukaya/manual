document.querySelector('.menu').addEventListener('click',()=>{const open=document.body.classList.toggle('nav-open');document.querySelector('.menu').setAttribute('aria-expanded',String(open))});
// Shared back-to-top button
(()=>{const button=document.createElement('button');button.type='button';button.className='back-to-top';button.textContent='↑';button.setAttribute('aria-label','ページの最上部へ戻る');button.title='ページの最上部へ戻る';button.hidden=true;document.body.appendChild(button);const update=()=>{button.hidden=window.scrollY<=120};window.addEventListener('scroll',update,{passive:true});window.addEventListener('pageshow',update);button.addEventListener('click',()=>{window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});update()})();

// The tool accordions in the sidebar stay open (only KAIHEN Studio for now)
document.querySelectorAll('nav details').forEach(d=>{d.open=true;const s=d.querySelector('summary');if(s)s.addEventListener('click',e=>e.preventDefault())});
