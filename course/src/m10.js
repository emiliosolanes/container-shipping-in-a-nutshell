initPage({});
/* ---------- model ---------- */
const SIZE=15000,DIST={suez:10510,cape:14040},CO2F=3.15,USD_EUR=1.08,TOLL=35,HANDLE=300,PERCALL=60000,CALL_D=1.2,PORTS=4,WAR=1.0e6,HIT=50e6,P_HIT=0.25;
const PROFIT_GOAL=300e6;
function voyage(rt,kn,extraPort){
  const oneWay=DIST[rt]+2*(PORTS-2)*300,sea=2*oneWay/(kn*24),port=2*PORTS*CALL_D+extraPort,canal=rt==='suez'?2:0,rtd=sea+port+canal+1;
  const f22=220,seaF=sea*(f22*Math.pow(kn/22,3)+6),portF=(port+canal)*5,fuel=seaF+portF;
  const ets=(seaF+portF)*CO2F*0.5;
  // CII (Container 9 method), annualised from this voyage pattern
  const dwt=9.5*SIZE+18000,att=fuel*CO2F*1e6/(dwt*2*oneWay),req=1984*Math.pow(dwt,-0.489)*0.89,r=att/req;
  const grade=r<0.83?0:r<0.94?1:r<1.07?2:r<1.19?3:4;
  return {rtd,need:Math.ceil(rtd/7),fuel,ets,grade,transit:oneWay/(kn*24)+2*(PORTS-1)*CALL_D+canal/2};
}
/* ---------- events ---------- */
const BASE={spot:1800,east:600,fuel:600,eua:75,hire:3.5,util:85,cong:0,rel:0};
const EV={
 calm:{t:'A quiet quarter',d:'Normal demand, normal costs. A good moment to set up the service the way you want it.',m:{}},
 redsea:{t:'Attacks in the Red Sea',d:'Ships near Bab el-Mandeb are being attacked. Most lines divert around the Cape, which soaks up ships, so spot rates and charter rates jump. Sailing through Suez is shorter, but risky and needs war-risk insurance.',m:{spot:4300,east:900,hire:5.2,util:92}},
 redsea2:{t:'The Red Sea stays dangerous',d:'No sign of a settlement. Rates stay high because so much of the world fleet is tied up on the long route.',m:{spot:3600,east:850,hire:5,util:90}},
 reopen:{t:'Suez is safe again',d:'Attacks have stopped and insurers are back. As lines return to Suez, the ships freed up flood the market and rates start to fall.',m:{spot:2100,east:650,hire:3.6,util:84}},
 fuel:{t:'Fuel price spike',d:'Conflict in the Gulf pushes bunker prices up by half. Every extra knot now costs a lot more.',m:{fuel:950,spot:2100}},
 cong:{t:'Congestion in North Europe',d:'Strikes and full yards at the European hubs. Ships wait days for a berth, so round trips stretch and schedules slip.',m:{cong:5,rel:-15,spot:2200}},
 glut:{t:'A wave of new ships',d:'Record deliveries from the shipyards. Capacity outruns demand, spot rates slide and charter owners cut their prices.',m:{spot:1250,east:450,hire:2.5,util:78}},
 peak:{t:'Importers rush cargo in',d:'A tariff deadline and an early peak season. Ships sail full and spot rates climb.',m:{spot:2900,util:96,east:650}},
 ets:{t:'Carbon gets dearer',d:'EU allowance prices climb sharply and stay there for the rest of the game.',m:{eua:120},sticky:{eua:120}},
};
function deal(){
  const rs=2+Math.floor(Math.random()*2); // red sea starts in Q2 or Q3 (0-based index 1 or 2)
  const seq=Array(8).fill(null);seq[0]='calm';seq[rs-1]='redsea';seq[rs]='redsea2';seq[rs+1]='redsea2';seq[rs+2]='reopen';
  const pool=['fuel','cong','glut','peak','ets'].sort(()=>Math.random()-0.5);
  for(let i=0;i<8;i++)if(!seq[i])seq[i]=pool.shift();
  return seq;
}
/* ---------- game state ---------- */
let G;
function newGame(){
  $('#result').hidden=true;
  G={q:0,seq:deal(),fleet:11,kn:16,rt:'suez',cs:50,contract:2000,cum:0,log:[],missed:false,hit:false,util:BASE.util,custLoss:0,sticky:{},spots:[],done:false};
  $('#kn').value=16;$('#cs').value=50;$$('#rtSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r==='suez'));
  render();
}
const market=()=>{const e=EV[G.seq[Math.min(G.q,7)]];return Object.assign({},BASE,G.sticky,e.m);};
const redSea=()=>['redsea','redsea2'].includes(G.seq[Math.min(G.q,7)]);
function quarter(simulateHit){
  const mk=market(),v=voyage(G.rt,G.kn,mk.cong),share=Math.min(1,G.fleet/v.need),s=13*share;
  const util=Math.max(50,Math.min(100,mk.util-G.custLoss))/100;
  const west=SIZE*util,east=SIZE*0.5,rate=(G.cs/100)*G.contract+(1-G.cs/100)*mk.spot;
  const rev=s*(west/2*rate+east/2*mk.east);
  const cost={ships:G.fleet*91*mk.hire*SIZE,fuel:s*v.fuel*mk.fuel,carbon:s*v.ets*mk.eua*USD_EUR,toll:G.rt==='suez'?s*2*TOLL*SIZE:0,war:G.rt==='suez'&&redSea()?s*2*WAR:0,ports:s*2*PORTS*PERCALL,handling:s*(west+east)*HANDLE};
  let total=Object.values(cost).reduce((a,b)=>a+b,0);
  let rel=88+mk.rel+(G.fleet>v.need?6:0)-(G.fleet<v.need?30:0)-(G.rt==='cape'?3:0);
  let hit=false;if(simulateHit&&G.rt==='suez'&&redSea()&&Math.random()<P_HIT){hit=true;total+=HIT;rel-=25;}
  rel=Math.max(20,Math.min(98,rel));
  return {v,s,rev,cost,total,profit:rev-total,rel,hit,missed:G.fleet<v.need,util,rate,mk};
}
/* ---------- objectives ---------- */
function objectives(){
  const n=G.log.length,avg=k=>n?G.log.reduce((a,r)=>a+r[k],0)/n:0;
  return [
   ['Earn at least $'+PROFIT_GOAL/1e6+'m over two years',G.cum>=PROFIT_GOAL,n?`${G.cum<0?'−':''}$${fmt(Math.abs(G.cum)/1e6)}m so far`:'—',G.done],
   ['Never miss a weekly sailing',!G.missed,G.missed?'missed sailings':'no misses yet',G.missed||G.done],
   ['Average schedule reliability of 75% or more',avg('rel')>=75,n?`${Math.round(avg('rel'))}% average`:'—',G.done],
   ["Average carbon grade B or better",n>0&&avg("grade")<=1.5,n?`average ${'ABCDE'[Math.round(avg('grade'))]}`:'—',G.done],
   ['No ship damaged in the Red Sea',!G.hit,G.hit?'a ship was hit':'so far so good',G.hit||G.done],
  ];
}
function drawObjs(){
  $('#objs').innerHTML=`<table class="t"><tbody>${objectives().map(([t,ok,v,final])=>{const st=final?(ok?'✓':'✗'):'○';const col=final?(ok?'--good':'--bad'):'--muted';
    return `<tr><td style="width:28px;font-size:1.1rem;color:var(${col})">${st}</td><td>${t}</td><td style="text-align:right;color:var(--muted);font-family:var(--f-mono);font-size:.8rem">${v}</td></tr>`;}).join('')}</tbody></table>`;
}
/* ---------- drawing ---------- */
let anim=null;
function drawMap(progress){
  const W=760,H=236,OY=36,ink=css('--ink'),muted=css('--muted'),sea=css('--sea'),bad=css('--bad'),water=css('--water'),land=css('--land'),crane=css('--crane'),hull=css('--hull');
  const A=[60,70],E=[700,70];
  const suez=`M${A[0]} ${A[1]} C 250 40, 520 40, ${E[0]} ${E[1]}`,cape=`M${A[0]} ${A[1]} C 220 230, 560 230, ${E[0]} ${E[1]}`;
  let s=`<rect width="${W}" height="${H}" fill="${water}" rx="6"/><g transform="translate(0 ${OY})">`;
  s+=`<path d="${suez}" fill="none" stroke="${G.rt==='suez'?sea:muted}" stroke-width="${G.rt==='suez'?4:1.5}" stroke-dasharray="${G.rt==='suez'?'':'5 5'}"/>`;
  s+=`<path d="${cape}" fill="none" stroke="${G.rt==='cape'?sea:muted}" stroke-width="${G.rt==='cape'?4:1.5}" stroke-dasharray="${G.rt==='cape'?'':'5 5'}"/>`;
  s+=`<text x="380" y="38" text-anchor="middle" font-size="11" fill="${muted}">Suez · ${fmt(DIST.suez)} nm</text><text x="380" y="190" text-anchor="middle" font-size="11" fill="${muted}">Cape of Good Hope · ${fmt(DIST.cape)} nm</text>`;
  if(redSea()&&!G.done)s+=`<circle cx="380" cy="47" r="13" fill="${bad}" opacity=".2"/><text x="380" y="52" text-anchor="middle" font-size="14" font-weight="700" fill="${bad}">!</text><text x="400" y="66" font-size="11" fill="${bad}">attacks</text>`;
  [[A,'Shanghai'],[E,'Rotterdam']].forEach(([p,n])=>{s+=`<circle cx="${p[0]}" cy="${p[1]}" r="7" fill="${ink}"/><text x="${p[0]}" y="${p[1]+24}" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}">${n}</text>`;});
  // fleet strip
  const v=voyage(G.rt,G.kn,market().cong);
  s+=`</g><text x="12" y="16" font-size="11" fill="${muted}">Ships: ${G.fleet} in the loop, ${v.need} needed</text>`;
  for(let i=0;i<Math.max(G.fleet,v.need);i++){const x=12+i*22,have=i<G.fleet,need=i<v.need;s+=`<path d="M${x} 22 h18 l-3 8 h-12 z" fill="${have?(need?hull:crane):'none'}" stroke="${have?'none':bad}" stroke-dasharray="2 2"/>`;}
  s+=`<path id="route" transform="translate(0 ${OY})" d="${G.rt==='suez'?suez:cape}" fill="none"/>`;
  $('#map').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Schematic route map with your fleet">${s}<g id="shipg"></g></svg>`;
  if(progress!=null){const p=$('#route'),L=p.getTotalLength(),pt=p.getPointAtLength(L*progress);$('#shipg').innerHTML=`<path d="M${pt.x-10} ${pt.y+OY-5} h20 l-4 10 h-12 z" fill="${crane}" stroke="${ink}"/>`;}
}
function drawLog(){
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),good=css('--good'),bad=css('--bad');
  const W=760,H=170,l=64,r=16,t=12,b=26;const vals=[0,...G.log.map(r=>r.cum)];
  const ymin=Math.min(0,...vals,-50e6),ymax=Math.max(PROFIT_GOAL*1.15,...vals);
  const X=i=>l+i/8*(W-l-r),Y=v=>t+(1-(v-ymin)/(ymax-ymin))*(H-t-b);
  let s='';const raw=(ymax-ymin)/4,mag=Math.pow(10,Math.floor(Math.log10(raw))),st=[1,2,5,10].map(k=>k*mag).find(v=>v>=raw);
  for(let v=Math.ceil(ymin/st)*st;v<=ymax;v+=st)s+=`<line x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${line}"/><text x="${l-6}" y="${Y(v)+4}" text-anchor="end" font-size="10" fill="${muted}">${v<0?'−':''}$${fmt(Math.abs(v)/1e6)}m</text>`;
  for(let i=1;i<=8;i++)s+=`<text x="${X(i)}" y="${H-8}" text-anchor="middle" font-size="10" fill="${muted}">Q${i}</text>`;
  s+=`<line x1="${l}" x2="${W-r}" y1="${Y(PROFIT_GOAL)}" y2="${Y(PROFIT_GOAL)}" stroke="${good}" stroke-dasharray="5 4"/><text x="${W-r}" y="${Y(PROFIT_GOAL)-5}" text-anchor="end" font-size="10" fill="${good}">goal</text>`;
  s+=`<line x1="${l}" x2="${W-r}" y1="${Y(0)}" y2="${Y(0)}" stroke="${ink}"/>`;
  if(G.log.length)s+=`<path d="${vals.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('')}" fill="none" stroke="${sea}" stroke-width="2.5"/>`+vals.slice(1).map((v,i)=>`<circle cx="${X(i+1)}" cy="${Y(v)}" r="4" fill="${G.log[i].profit>=0?good:bad}"/>`).join('');
  $('#cum').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Cumulative profit by quarter" style="min-width:520px">${s}</svg>`;
  $('#log').innerHTML=G.log.length?`<table class="t" style="min-width:600px"><thead><tr><th>Q</th><th>Event</th><th>Route</th><th>Speed</th><th>Ships</th><th>Sailings</th><th>Reliability</th><th>CII</th><th style="text-align:right">Profit</th></tr></thead><tbody>${G.log.map((r,i)=>`<tr><td>${i+1}</td><td>${EV[r.ev].t}${r.hit?' <span style="color:var(--bad)">· ship hit</span>':''}</td><td>${r.rt==='suez'?'Suez':'Cape'}</td><td>${r.kn} kn</td><td>${r.fleet}/${r.need}</td><td>${r.s.toFixed(0)}/13</td><td>${Math.round(r.rel)}%</td><td>${'ABCDE'[r.grade]}</td><td class="n" style="color:var(${r.profit>=0?'--good':'--bad'})">${r.profit<0?'−':''}$${fmt(Math.abs(r.profit)/1e6)}m</td></tr>`).join('')}</tbody></table>`:'<p class="fine">Your quarters will appear here.</p>';
}
function render(){
  drawObjs();drawLog();
  if(G.done){$('#qTitle').textContent='Two years done';$('#decide').hidden=true;
    const met=objectives().filter(o=>o[1]).length,rank=['Deckhand','Junior planner','Network planner','Trade director','Head of network','Chief executive'][met];
    $('#event').innerHTML=`<strong>${met} of 5 objectives met: ${rank}</strong><p>Total profit ${G.cum<0?'−':''}$${fmt(Math.abs(G.cum)/1e6)}m. Each new game deals the events in a different order. Try a different strategy: fewer contracts before a boom, more ships before a crisis, or slower steaming when fuel spikes.</p><div class="tools" style="margin-top:10px"><button type="button" class="btn primary" id="again">Play again</button></div>`;
    $('#again').addEventListener('click',newGame);$('#qHint').textContent='';drawMap(null);return;}
  $('#decide').hidden=false;
  const e=EV[G.seq[G.q]];$('#qTitle').textContent=`Quarter ${G.q+1} of 8`;$('#qHint').textContent=`Year ${G.q<4?1:2} · contract rate ${usd(G.contract)} per FEU`;
  $('#event').innerHTML=`<strong>${e.t}</strong><p>${e.d}</p>`;
  const canContract=G.q===0||G.q===4;$('#cs').disabled=!canContract;
  $('#o-cs').textContent=G.cs+'%'+(canContract?'':' · locked until renewal');$('#o-kn').textContent=G.kn+' kn';$('#o-fleet').textContent=G.fleet;
  const p=quarter(false),mk=p.mk;
  $('#preview').innerHTML=`<div><span>Ships needed</span><strong style="color:var(${p.missed?'--bad':'--ink'})">${p.v.need}${p.missed?' · short':''}</strong></div>
    <div><span>Spot rate westbound</span><strong>${usd(mk.spot)}</strong></div><div><span>Fuel per tonne</span><strong>${usd(mk.fuel)}</strong></div>
    <div><span>Expected profit this quarter</span><strong class="big" style="color:var(${p.profit>=0?'--good':'--bad'})">${p.profit<0?'−':''}$${fmt(Math.abs(p.profit)/1e6)}m</strong></div>
    <div><span>Expected reliability</span><strong>${Math.round(p.rel)}%</strong></div><div><span>Carbon grade</span><strong>${'ABCDE'[p.v.grade]}</strong></div>`;
  drawMap(null);
}
function sail(){
  if(anim)return;$('#sail').disabled=true;const t0=performance.now();
  const step=t=>{const k=Math.min(1,(t-t0)/1400);drawMap(k);if(k<1)anim=requestAnimationFrame(step);else{anim=null;finish();}};anim=requestAnimationFrame(step);
}
function finish(){
  const r=quarter(true);G.cum+=r.profit;
  if(r.missed)G.missed=true;if(r.hit)G.hit=true;
  G.log.push({ev:G.seq[G.q],rt:G.rt,kn:G.kn,fleet:G.fleet,need:r.v.need,s:r.s,rel:r.rel,grade:r.v.grade,profit:r.profit,cum:G.cum,hit:r.hit});
  G.spots.push(r.mk.spot);
  if(EV[G.seq[G.q]].sticky)Object.assign(G.sticky,EV[G.seq[G.q]].sticky);
  G.custLoss=(r.missed||r.rel<60)?Math.min(20,G.custLoss+6):Math.max(0,G.custLoss-3);
  let msg=`Quarter ${G.q+1}: ${r.s.toFixed(0)} of 13 sailings, profit ${r.profit<0?'−':''}$${fmt(Math.abs(r.profit)/1e6)}m.`;
  if(r.hit)msg+=` One of your ships was hit in the Red Sea: repairs, delays and claims cost $${HIT/1e6}m.`;
  if(r.missed)msg+=' You did not have enough ships for a weekly service, so cargo went to competitors and some customers will not come back soon.';
  G.q++;
  if(G.q===4){G.contract=Math.round((G.spots.reduce((a,b)=>a+b,0)/G.spots.length*0.85+300)/50)*50;msg+=` Contracts renew: next year’s rate is ${usd(G.contract)} per FEU, based on this year’s spot market.`;}
  if(G.q>=8)G.done=true;
  $('#result').textContent=msg;$('#result').hidden=false;$('#sail').disabled=false;render();
}
/* ---------- controls ---------- */
segGroup('#rtSeg',b=>{G.rt=b.dataset.r;render();});
$('#kn').addEventListener('input',e=>{G.kn=+e.target.value;render();});
$('#cs').addEventListener('input',e=>{G.cs=+e.target.value;render();});
$('#fPlus').addEventListener('click',()=>{if(G.fleet<18){G.fleet++;render();}});
$('#fMinus').addEventListener('click',()=>{if(G.fleet>6){G.fleet--;render();}});
$('#sail').addEventListener('click',sail);
onTheme(()=>{if(!anim)render();});
newGame();
