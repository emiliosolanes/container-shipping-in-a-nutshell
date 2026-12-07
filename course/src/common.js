/* shared helpers: $, css(), number format, ISO 6346 lesson tags, glossary popovers, theme redraw */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const fmt=(n,d=0)=>Number(n).toLocaleString('en-US',{maximumFractionDigits:d,minimumFractionDigits:d});
const usd=n=>(n<0?'−$':'$')+fmt(Math.abs(Math.round(n)));
const ISO_MAP={};(()=>{let v=10;for(const c of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'){if(v%11===0)v++;ISO_MAP[c]=v++;}})();
function isoCheck(s){let sum=0;for(let i=0;i<10;i++){const ch=s[i];sum+=(/[0-9]/.test(ch)?+ch:ISO_MAP[ch])*Math.pow(2,i);}return sum%11%10;}
function initPage(GL){
  const mod=(document.querySelector('[data-module]')||{dataset:{}}).dataset.module||'00';
  $$('[data-cn]').forEach(el=>{const serial=String(mod).padStart(2,'0')+'00'+String(el.dataset.cn).padStart(2,'0');
    el.innerHTML=`XCSU ${serial}<b>${isoCheck('XCSU'+serial)}</b>`;el.title='Written like a real container number (ISO 6346): owner code XCSU, serial = container and lesson, boxed check digit.';});
  const pop=document.createElement('div');pop.id='pop';pop.hidden=true;pop.setAttribute('role','tooltip');document.body.appendChild(pop);
  const G=GL||{};
  const show=b=>{const k=b.dataset.t;pop.innerHTML=`<b>${k}</b>${G[k]||''}`;pop.hidden=false;const r=b.getBoundingClientRect();const w=Math.min(300,innerWidth-32);pop.style.maxWidth=w+'px';
    let left=r.left+scrollX;left=Math.max(16,Math.min(left,scrollX+innerWidth-w-16));pop.style.left=left+'px';pop.style.top=(r.bottom+scrollY+8)+'px';};
  $$('.term').forEach(b=>{b.addEventListener('mouseenter',()=>show(b));b.addEventListener('mouseleave',()=>pop.hidden=true);b.addEventListener('focus',()=>show(b));b.addEventListener('blur',()=>pop.hidden=true);b.addEventListener('click',e=>{e.stopPropagation();show(b);});});
  document.addEventListener('click',e=>{if(!e.target.closest('.term'))pop.hidden=true;});
}
const REDRAW=[];
function onTheme(f){REDRAW.push(f);}
(function(){const run=()=>REDRAW.forEach(f=>f());const mq=matchMedia('(prefers-color-scheme: dark)');mq.addEventListener&&mq.addEventListener('change',run);
  new MutationObserver(run).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});})();
function segGroup(sel,cb){$$(sel+' button').forEach(b=>b.addEventListener('click',()=>{$$(sel+' button').forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b);}));}
/* motion: GSAP player (play/pause, replay, scrub, play once on first view). Falls back to static drawings when GSAP is missing. */
const HAS_GSAP=typeof gsap!=='undefined', RMOT=matchMedia('(prefers-reduced-motion: reduce)').matches;
function makePlayer(host){
  if(!HAS_GSAP){host.hidden=true;return null;}
  host.classList.add('player');
  host.innerHTML=`<button type="button" class="btn primary" data-a="pp">▶ Play</button><button type="button" class="btn" data-a="rp">↺ Replay</button><input type="range" min="0" max="1000" value="0" aria-label="Scrub through the animation"><span class="clock mono num"></span>`;
  const pp=host.querySelector('[data-a="pp"]'),rp=host.querySelector('[data-a="rp"]'),sc=host.querySelector('input'),ck=host.querySelector('.clock');
  const P={tl:null,onUpdate:null,
    btn(){const on=P.playing();pp.textContent=on?'❚❚ Pause':'▶ Play';pp.setAttribute('aria-label',on?'Pause':'Play');},
    clock(t){ck.textContent=t;},
    playing(){return !!P.tl&&!P.tl.paused()&&P.tl.progress()<1;},
    tick(){if(!P.tl)return;sc.value=Math.round(P.tl.progress()*1000);P.onUpdate&&P.onUpdate(P.tl.time());},
    load(tl,o={}){
      if(P.tl)P.tl.kill();P.tl=tl;tl.pause();
      tl.eventCallback('onUpdate',P.tick);tl.eventCallback('onComplete',P.btn);
      const at=o.at===undefined?(RMOT?'end':'start'):o.at;
      if(at==='end')tl.progress(1,true);else if(typeof at==='number')tl.seek(Math.min(at,tl.duration()),true);else tl.progress(0,true);
      P.tick();if(o.play&&!RMOT&&tl.progress()<1)tl.play();P.btn();},
    autoplay(target){if(RMOT||!('IntersectionObserver' in window))return;
      const io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){io.disconnect();if(P.tl&&P.tl.progress()===0){P.tl.play();P.btn();}}},{threshold:.4});io.observe(target);}};
  pp.addEventListener('click',()=>{const t=P.tl;if(!t)return;if(t.progress()===1)t.restart();else t.paused()?t.play():t.pause();P.btn();});
  rp.addEventListener('click',()=>{if(P.tl){P.tl.restart();P.btn();}});
  sc.addEventListener('input',()=>{const t=P.tl;if(!t)return;t.pause();t.progress(sc.value/1000);P.tick();P.btn();});
  return P;
}
