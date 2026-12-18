'use strict';
(()=>{
const board=document.querySelector('.board'),layer=board.querySelector('.layer');
const $=id=>document.getElementById(id),sleep=ms=>new Promise(r=>setTimeout(r,ms)),SP=1.7,wait=async ms=>{await sleep(ms/SP);while(hold())await sleep(300)},rnd=(a,b)=>a+Math.random()*(b-a);
let seen=true;const hold=()=>document.hidden||!seen||document.body.classList.contains('still');
new IntersectionObserver(es=>{seen=es[0].isIntersecting}).observe(board);
const TXT={logo:'MOA',navl:'가구 조명 도자기 이야기',h:'매일 쓰는 것을,\n오래 쓰게.',s:'손으로 만든 가구와 그릇을 한곳에 모았습니다.',bl:'새로 들어온 것 보기',t:'이번 주에 들어온 것',
  n1:'돔 테이블 램프',n2:'코발트 화병',n3:'오크 스툴',pt:'주문 내역',r1t:'코발트 화병',r2t:'돔 테이블 램프',r3t:'오크 스툴',pbl:'다시 주문하기',dl:'오늘 주문'};
// [누가, 동작, 대상, 단계]  d=디자인 v=개발
// [담당, 동작, 대상, 단계]  이름표와 하는 일을 맞춘다
const PLAN=[
 ['레이아웃','draw','web',0],['반응형','draw','phone',0],['API','draw','code',0],['통계','draw','dash',0],
 ['색','fill','web',1],['반응형','fill','phone',1],['API','fill','code',1],['통계','fill','dash',1],
 ['글꼴','type','logo',2],['배너','draw','ph',2],['반응형','draw','pi',2],['상세페이지','draw','c1',2],['상세페이지','draw','c2',2],['상세페이지','draw','c3',2],['API','type','l1',2],['DB','type','l2',2],['통계','type','dl',2],
 ['카피','type','navl',3],['배너','place','ph',3],['사진','place','pi',3],['사진','place','c1',3],['레이아웃','draw','r1',3],['레이아웃','draw','r2',3],['레이아웃','draw','r3',3],['DB','type','l3',3],['결제','type','l4',3],['통계','count','k',3],
 ['글꼴','type','h',4],['글꼴','type','pt',4],['사진','place','c2',4],['사진','place','c3',4],['색','fill','r1',4],['색','fill','r2',4],['색','fill','r3',4],['버튼','draw','b',4],['버튼','draw','pb',4],['DB','type','l5',4],['알림','type','l6',4],['통계','trace','line',4],
 ['카피','type','s',5],['글꼴','type','t',5],['버튼','fill','b',5],['버튼','fill','pb',5],['상세페이지','type','n1',5],['상세페이지','type','n2',5],['상세페이지','type','n3',5],['정산','type','l7',5],['API','type','l8',5],['자동화','data','ks',5],
 ['카피','type','bl',6],['카피','type','pbl',6],['반응형','type','r1t',6],['반응형','type','r2t',6],['반응형','type','r3t',6],['API','type','l9',6],['DB','data','p1',6],['DB','data','p2',6],['DB','data','p3',6],
 ['알림','data','r1s',7],['알림','data','r2s',7],['알림','data','r3s',7]];
const DES=['레이아웃','색','글꼴','카피','사진','버튼','배너','상세페이지','반응형','여백'];
const DEV=['API','DB','결제','알림','정산','통계','자동화','테스트'];
const arrow='<svg viewBox="0 0 22 22"><path d="M2 2l7 18 2.6-7.4L19 10z"/></svg>';
const curs=[...DES.map(n=>['d',n]),...DEV.map(n=>['v',n])].map(([k,n])=>{
  const c=document.createElement('div');c.className='cur '+k;c.innerHTML=arrow+'<span>'+n+'</span>';board.appendChild(c);
  const sel=document.createElement('div');sel.className='sel '+k;sel.innerHTML='<i></i><i></i><i></i><i></i><em></em>';board.appendChild(sel);
  return{el:c,sel,kind:k,name:n,x:0,y:0}});
const R=el=>{const a=board.getBoundingClientRect(),b=el.getBoundingClientRect();return{x:b.left-a.left,y:b.top-a.top,w:b.width,h:b.height}};
function mv(c,x,y,ms,ease){c.x=x;c.y=y;c.el.style.transition=`transform ${ms/SP}ms ${ease||'cubic-bezier(.45,0,.25,1)'},opacity .5s`;c.el.style.transform=`translate(${x}px,${y}px)`;return wait(ms)}
function hit(c){c.el.classList.remove('hit');void c.el.offsetWidth;c.el.classList.add('hit')}
const px=n=>Math.round(n*1440/(board.clientWidth||1440));

const ACT={
 // 끌어서 틀을 그린다
 async draw(c,el){const r=R(el),T=rnd(700,1100),s=c.sel.style;
   await mv(c,r.x,r.y,rnd(450,850));hit(c);
   s.transition='opacity .2s';s.left=r.x+'px';s.top=r.y+'px';s.width=s.height='0px';s.opacity=1;void c.sel.offsetWidth;
   s.transition=`width ${T/SP}ms cubic-bezier(.4,0,.2,1),height ${T/SP}ms cubic-bezier(.4,0,.2,1),opacity .25s`;s.width=r.w+'px';s.height=r.h+'px';
   c.sel.lastChild.textContent=px(r.w)+' × '+px(r.h);
   await mv(c,r.x+r.w,r.y+r.h,T,'cubic-bezier(.4,0,.2,1)');
   el.classList.add('on','wire');await wait(260);s.opacity=0},
 // 찍어서 색과 면을 입힌다
 async fill(c,el){const r=R(el);await mv(c,r.x+r.w*rnd(.3,.7),r.y+r.h*rnd(.3,.7),rnd(450,800));hit(c);el.classList.remove('wire');await wait(380)},
 // 한 자씩 친다
 async type(c,el){
   if(el.parentNode.classList.contains('ln')){   // 코드: 글자 단위로 드러나고 커서가 따라간다
     const r=R(el),n=el.textContent.length,T=n*rnd(34,50);
     await mv(c,r.x,r.y+r.h*.55,rnd(400,750));hit(c);
     el.style.transition=`clip-path ${T/SP}ms steps(${n})`;el.style.clipPath='inset(0 0 0 0)';
     await mv(c,r.x+r.w,r.y+r.h*.55,T,'linear');return}
   const str=TXT[el.id];el.textContent='';el.classList.add('on');
   let r=R(el.parentNode===layer?el:el.closest('.p.box,.nav,.n,.pr,.dash')||el);
   const r0=R(el);await mv(c,r0.x||r.x,(r0.y||r.y)+ (r0.h||r.h)*.5,rnd(400,750));hit(c);
   for(let i=1;i<=str.length;i++){
     el.innerHTML=str.slice(0,i).replace(/\n/g,'<br>')+'<span class="caret"></span>';
     if(i%2===0||i===str.length){const q=R(el.querySelector('.caret'));mv(c,q.x+q.w+2,q.y+q.h*.65,70,'linear')}
     await wait(rnd(38,72))}
   await wait(200);el.innerHTML=str.replace(/\n/g,'<br>')},
 // 사진을 밖에서 끌어다 놓는다
 async place(c,el){const r=R(el),img=el.querySelector('img'),W=board.clientWidth,H=board.clientHeight;
   const fromLeft=r.x+r.w/2<W/2;
   await mv(c,fromLeft?-40:W+10,rnd(.2,.8)*H,rnd(450,750));
   const th=new Image();th.src=img.src;th.className='carry';c.el.appendChild(th);
   const tx=r.x+r.w*rnd(.4,.6),ty=r.y+r.h*rnd(.4,.6);
   await mv(c,tx,ty,rnd(850,1250));hit(c);th.remove();
   img.style.clipPath=`circle(0% at ${(tx-r.x)/r.w*100}% ${(ty-r.y)/r.h*100}%)`;void img.offsetWidth;
   el.classList.remove('wire');el.classList.add('full');img.style.clipPath='';await wait(750)},
 // 값을 연결한다
 async data(c,el){const r=R(el.parentNode);const q=R(el);await mv(c,(q.x||r.x+r.w*.7)+4,(q.y||r.y)+ (q.h||r.h)*.6,rnd(450,800));hit(c);el.classList.add('on');await wait(420)},
 // 숫자가 올라간다
 async count(c,el){const r=R(el.parentNode);await mv(c,r.x+r.w*.2,r.y+r.h*.7,rnd(450,800));hit(c);el.classList.add('on');
   const n=el.querySelector('[data-n]'),N=+n.dataset.n,t0=performance.now();
   await new Promise(res=>(function f(t){const p=Math.max(0,Math.min(1,(t-t0)/(1400/SP)));n.textContent=Math.round(N*(1-Math.pow(1-p,3)));p<1?requestAnimationFrame(f):res()})(t0))},
 // 그래프 선을 따라 그린다
 async trace(c,path){const svg=path.ownerSVGElement,L=path.getTotalLength(),T=2000/SP;
   const at=d=>{const p=path.getPointAtLength(d),s=svg.getBoundingClientRect(),a=board.getBoundingClientRect();return[s.left+p.x/230*s.width-a.left,s.top+p.y/80*s.height-a.top]};
   let[x,y]=at(0);await mv(c,x,y,rnd(450,800));hit(c);c.el.style.transition='opacity .5s';
   const t0=performance.now();
   await new Promise(res=>(function f(t){const p=Math.max(0,Math.min(1,(t-t0)/T)),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;
     path.style.strokeDashoffset=1-e;[x,y]=at(L*e);c.x=x;c.y=y;c.el.style.transform=`translate(${x}px,${y}px)`;p<1?requestAnimationFrame(f):res()})(t0));
   $('dash').classList.add('go2')},
 // 할 일이 없을 때: 만든 것을 집어 크기를 재 본다
 // 테스트: 누를 수 있는 것을 하나씩 눌러 확인한다
 async test(c){const ids=['b','c1','c2','c3','r1','r2','r3','pb'];c.ti=(c.ti||0)%ids.length;const el=$(ids[c.ti++]),r=R(el),s=c.sel.style;
   await mv(c,r.x+r.w*.5,r.y+r.h*.55,rnd(600,900));hit(c);
   s.transition='opacity .2s';s.left=r.x+'px';s.top=r.y+'px';s.width=r.w+'px';s.height=r.h+'px';c.sel.lastChild.textContent='통과';s.opacity=1;
   await wait(650);s.opacity=0},
 async inspect(c){const done=[...layer.querySelectorAll('.p.box.on:not(.wire):not(.ab)')].filter(e=>!e._busy);
   if(!done.length){await mv(c,rnd(.05,.9)*board.clientWidth,rnd(.1,.85)*board.clientHeight,rnd(700,1100));return}
   const el=done[Math.floor(Math.random()*done.length)],r=R(el),s=c.sel.style;el._busy=1;setTimeout(()=>el._busy=0,2600);
   await mv(c,r.x+r.w*rnd(.2,.8),r.y+r.h*rnd(.2,.8),rnd(600,1000));hit(c);
   s.transition='opacity .2s';s.left=r.x+'px';s.top=r.y+'px';s.width=r.w+'px';s.height=r.h+'px';c.sel.lastChild.textContent=px(r.w)+' × '+px(r.h);s.opacity=1;
   await wait(rnd(700,1200));s.opacity=0}
};
const edge=c=>{const W=board.clientWidth,H=board.clientHeight,k=Math.floor(rnd(0,3));return k===0?[rnd(.1,.9)*W,H+30]:k===1?[-50,rnd(.2,.9)*H]:[W+20,rnd(.2,.9)*H]};
async function enter(c){const[x,y]=edge(c);await mv(c,x,y,0);void c.el.offsetWidth;c.el.style.opacity=1}
function leave(c){const[x,y]=edge(c);return mv(c,x,y,rnd(500,800))}
function reset(){
  layer.querySelectorAll('.p').forEach(e=>e.classList.remove('on','wire','full'));$('dash').classList.remove('go2');
  layer.querySelectorAll('.txt').forEach(e=>e.textContent='');
  layer.querySelectorAll('.ln span').forEach(e=>{e.style.transition='none';e.style.clipPath=''});
  $('line').style.strokeDashoffset=1;layer.querySelector('[data-n]').textContent='0';
  layer.querySelectorAll('.img img').forEach(i=>i.style.clipPath='')}
async function run(){
  for(;;){
    reset();layer.classList.remove('out');
    const W=board.clientWidth,H=board.clientHeight;
    curs.forEach(c=>{c.here=0;c.el.style.opacity=0;c.sel.style.opacity=0;mv(c,rnd(0,W),H+60,0)});
    await wait(250);
    await wait(300);
    const left={},q={};curs.forEach(c=>q[c.name]=[]);PLAN.forEach(([k,act,id,at])=>{q[k].push({act,el:$(id),at});left[at]=(left[at]||0)+1});
    const ready=at=>{for(const k in left)if(+k<at&&left[k]>0)return false;return true};
    await Promise.all(curs.map(async(c,ci)=>{await wait(ci*30);const mine=q[c.name];
      while(mine.length){const i=mine.findIndex(t=>ready(t.at));
        if(i<0){if(c.here){c.here=0;c.el.style.opacity=0;c.sel.style.opacity=0;await leave(c)}await wait(220);continue}
        const t=mine.splice(i,1)[0];if(!c.here){c.here=1;await enter(c)}await ACT[t.act](c,t.el);left[t.at]--;await wait(rnd(120,380))}
      if(c.here){c.here=0;c.el.style.opacity=0;c.sel.style.opacity=0;await leave(c)}}));
    // 다 만든 뒤: 여기저기 집어 보며 다듬는다
    const keep=curs.filter(c=>c.name==='여백'||c.name==='테스트'),t0=Date.now();
    await Promise.all(curs.map(async c=>{if(!keep.includes(c)){c.here=0;c.el.style.opacity=0;c.sel.style.opacity=0;return leave(c)}
      if(!c.here){c.here=1;await enter(c)}while(Date.now()-t0<5000){await ACT[c.name==='테스트'?'test':'inspect'](c);await wait(rnd(300,700))}}));
    curs.forEach(c=>{c.el.style.opacity=0;c.sel.style.opacity=0});layer.classList.add('out');await wait(750*SP);
  }}
function finish(){curs.forEach(c=>{c.el.style.opacity=0;c.sel.style.opacity=0});layer.classList.remove('out');layer.querySelectorAll('.p').forEach(e=>e.classList.add('on'));layer.querySelectorAll('.img').forEach(e=>e.classList.add('full'));
  Object.keys(TXT).forEach(id=>$(id).innerHTML=TXT[id].replace(/\n/g,'<br>'));layer.querySelectorAll('.ln span').forEach(e=>e.style.clipPath='inset(0)');
  $('line').style.strokeDashoffset=0;$('dash').classList.add('go2');layer.querySelector('[data-n]').textContent='128'}
const video=document.querySelector('.film video');
if(matchMedia('(prefers-reduced-motion:reduce)').matches){finish();video.removeAttribute('autoplay');video.pause()}
else setTimeout(()=>run().catch(finish),1400);
// 움직임 멈추기 버튼
const mb=document.getElementById('motion');mb.addEventListener('click',()=>{const on=document.body.classList.toggle('still');mb.setAttribute('aria-pressed',on);mb.textContent=on?'움직임 다시 재생':'움직임 멈추기';on?video.pause():video.play().catch(()=>{})});

})();

// 아래 구역
(()=>{
const hdr=document.getElementById('bar');
const solid=()=>hdr.classList.toggle('solid',scrollY>40);solid();addEventListener('scroll',solid,{passive:true});
const mbtn=document.getElementById('menu-btn'),shut=()=>{hdr.classList.remove('open');mbtn.setAttribute('aria-expanded','false');mbtn.setAttribute('aria-label','메뉴 열기')};
mbtn.addEventListener('click',e=>{const on=hdr.classList.toggle('open');mbtn.setAttribute('aria-expanded',on);mbtn.setAttribute('aria-label',on?'메뉴 닫기':'메뉴 열기');if(on&&e.detail===0)document.querySelector('#menu a').focus()});
document.getElementById('menu').addEventListener('click',e=>{if(e.target.closest('a'))shut()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&hdr.classList.contains('open')){shut();mbtn.focus()}});
const away=e=>{if(hdr.classList.contains('open')&&!hdr.contains(e.target))shut()};document.addEventListener('pointerdown',away);document.addEventListener('click',away);
matchMedia('(min-width:861px)').addEventListener('change',shut);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const n=+e.target.dataset.count,t0=performance.now();e.target.textContent='0';
  (function f(t){const p=Math.max(0,Math.min(1,(t-t0)/1400)),v=1-Math.pow(1-p,4);e.target.textContent=Math.round(n*v);if(p<1)requestAnimationFrame(f)})(t0)}),{threshold:.3});
document.querySelectorAll('[data-count]').forEach(el=>{if(!still)io.observe(el)});
// 만드는 것: 줄에 올리면 오른쪽 절반에 그 서비스 화면이 통째로 들어온다 (마우스가 있는 넓은 화면에서만)
const stage=document.querySelector('.stage'),rows=document.querySelector('.rows');
if(stage){
  const ok=matchMedia('(hover:hover) and (min-width:861px)'),calm2=matchMedia('(prefers-reduced-motion:reduce)');
  const shot=stage.querySelector('.sshot'),ct=stage.querySelector('.scap span'),cp=stage.querySelector('.scap b');let cur=null,over=null;
  const clear=()=>{const v=shot.querySelector('video');if(v){v.pause();v.removeAttribute('src');v.load()}shot.replaceChildren()};
  const hide=()=>{cur=null;stage.classList.remove('on');rows.classList.remove('show');const v=shot.querySelector('video');if(v)v.pause()};
  const show=r=>{if(!ok.matches||!r.dataset.img)return hide();if(cur===r)return;cur=r;
    clear();
    ct.textContent=r.querySelector('p').textContent;cp.textContent=r.querySelector('i').textContent;
    const a=stage.offsetParent.getBoundingClientRect(),b=rows.getBoundingClientRect();
    stage.style.top=(b.top-a.top)+'px';stage.style.height=b.height+'px';shot.style.setProperty('--mh',shot.clientHeight+'px');
    if(r.dataset.video){const v=document.createElement('video');v.muted=v.defaultMuted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.poster=r.dataset.img;v.src=r.dataset.video;shot.appendChild(v);
      if(!document.body.classList.contains('still')&&!calm2.matches)v.play().catch(()=>{})}
    else r.dataset.img.split(',').forEach(u=>{const i=new Image();i.alt='';i.src=u;shot.appendChild(i)});
    shot.classList.toggle('tall',r.dataset.img.includes(','));
    stage.classList.add('on');rows.classList.add('show')};
  // 마우스가 올라간 줄이 먼저, 없으면 키보드 초점이 있는 줄
  const pick=()=>{const f=document.activeElement,t=over||(f&&f.matches&&f.matches('.row:focus-visible')?f:null);t?show(t):hide()};
  document.querySelectorAll('.row').forEach(r=>{r.addEventListener('mouseenter',()=>{over=r;pick()});r.addEventListener('focus',pick)});
  rows.addEventListener('mouseleave',()=>{over=null;pick()});
  rows.addEventListener('focusout',e=>{if(!rows.contains(e.relatedTarget))setTimeout(pick,0)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){over=null;hide()}});
  addEventListener('resize',()=>{over=null;hide()});ok.addEventListener('change',hide);
  new IntersectionObserver(es=>{if(!es[es.length-1].isIntersecting){over=null;hide()}}).observe(rows)}
const dk=document.querySelector('.desk');new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){dk.classList.add('in');o.disconnect()}}),{threshold:.25}).observe(dk);
})();
