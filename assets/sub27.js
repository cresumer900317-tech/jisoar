// 안쪽 페이지 머리말: 폰 메뉴 열고 닫기
(()=>{
const hdr=document.getElementById('bar'),mbtn=document.getElementById('menu-btn'),menu=document.getElementById('menu');if(!hdr||!mbtn||!menu)return;
const shut=()=>{hdr.classList.remove('open');mbtn.setAttribute('aria-expanded','false');mbtn.setAttribute('aria-label','메뉴 열기')};
mbtn.addEventListener('click',e=>{const on=hdr.classList.toggle('open');mbtn.setAttribute('aria-expanded',on);mbtn.setAttribute('aria-label',on?'메뉴 닫기':'메뉴 열기');if(on&&e.detail===0)menu.querySelector('a')?.focus()});
menu.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&hdr.classList.contains('open')){shut();mbtn.focus()}});
const away=e=>{if(hdr.classList.contains('open')&&!hdr.contains(e.target))shut()};document.addEventListener('pointerdown',away);document.addEventListener('click',away);document.addEventListener('focusin',away);
matchMedia('(min-width:861px)').addEventListener('change',shut);
})();
