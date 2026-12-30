// before the page is drawn: light or dark, and whether this is the first visit today in this tab
(()=>{const h=document.documentElement;let t='';try{t=localStorage.getItem('ghub.theme')||''}catch(e){}
h.dataset.theme=t==='dark'||t==='light'?t:matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
try{if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&!sessionStorage.getItem('ghub.been')){h.classList.add('first');setTimeout(()=>h.classList.remove('first'),2600)}}catch(e){}})();
