const root=document.documentElement, theme=document.querySelector('#theme'), menu=document.querySelector('#menu'), links=document.querySelector('#links');
let saved; try{saved=localStorage.getItem('portfolio-theme')}catch(e){};
function setTheme(value){root.dataset.theme=value;theme.textContent=value==='dark'?'Light mode':'Dark mode';theme.setAttribute('aria-label',`Switch to ${value==='dark'?'light':'dark'} mode`);try{localStorage.setItem('portfolio-theme',value)}catch(e){}}
setTheme(saved==='light'||saved==='dark'?saved:'dark');
theme.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
function closeMenu(){links.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>{const open=links.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
