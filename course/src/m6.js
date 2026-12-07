initPage({
  'dwell time':'How long a box stays in the terminal between arriving and leaving. Import boxes usually dwell longer than export boxes, which arrive shortly before their ship.',
});

/* ---------- hook: berth queue ---------- */
const qPlayer=makePlayer($('#qPlayer'));
const q={calls:16,berths:4,moves:3000,cranes:4,mph:27},FIX=4,CA2=1,CS2=0.3;
function svc(){return q.moves/(q.cranes*q.mph)+FIX;}
function waitH(rho,c,S){if(rho>=1)return Infinity;return S*((CA2+CS2)/2)*Math.pow(rho,Math.sqrt(2*(c+1))-1)/(c*(1-rho));}
function drawQ(){
  ['calls','berths','moves','cranes','mph'].forEach(k=>$('#o-'+k).textContent=fmt(q[k]));
  const S=svc(),rho=q.calls*S/(q.berths*168),W=waitH(rho,q.berths,S),lam=q.calls/168,Lq=W===Infinity?Infinity:lam*W;
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),bad=css('--bad'),crane=css('--crane'),water=css('--water'),hull=css('--hull'),land=css('--land');
  // berth picture
  const BW=760,BH=150,bw=Math.min(150,(BW-260)/q.berths);let s=`<rect width="${BW}" height="${BH}" fill="${water}"/><rect x="0" y="0" width="${BW}" height="34" fill="${land}"/>`;
  s+=`<text x="10" y="22" font-size="12" fill="${ink}">Quay · ${q.berths} berth${q.berths>1?'s':''}</text>`;
  const busy=Math.min(q.berths,Math.round(rho*q.berths));
  for(let i=0;i<q.berths;i++){const x=10+i*bw;s+=`<line x1="${x}" y1="34" x2="${x}" y2="44" stroke="${muted}"/>`;
    if(i<busy){s+=`<path d="M${x+6} 44 h${bw-16} l-8 26 h${-(bw-24)} z" fill="${hull}"/>`;for(let k=0;k<Math.floor((bw-24)/9);k++)s+=`<rect x="${x+12+k*9}" y="38" width="8" height="6" fill="${sea}"/>`;}}
  const wx=30+q.berths*bw,per=Math.max(1,Math.floor((BW-wx-10)/62)),shown=Math.min(per*2,Lq===Infinity?99:Math.round(Lq));
  s+=`<text x="${BW-10}" y="${BH-12}" text-anchor="end" font-size="12" fill="${Lq>=1?bad:muted}">Anchorage: ${Lq===Infinity?'queue keeps growing':Lq<0.05?'empty':'about '+Lq.toFixed(Lq<10?1:0)+' ship'+(Lq>=1.05?'s':'')+' waiting'}</text>`;
  for(let i=0;i<shown;i++){const x=wx+(i%per)*62,y=56+Math.floor(i/per)*30;s+=`<path d="M${x} ${y} h52 l-6 16 h-40 z" fill="${hull}" opacity=".7"/>`;}
  if(!qPlayer)$('#berthSvg').innerHTML=`<svg viewBox="0 0 ${BW} ${BH}" role="img" aria-label="Berths and ships waiting at anchor" style="min-width:560px">${s}</svg>`;
  $('#qOut').innerHTML=`<div><span>Time at berth per call</span><strong>${S.toFixed(1)} h</strong></div><div><span>Berth utilisation</span><strong style="color:var(${rho>=0.85?'--bad':'--ink'})">${Math.round(rho*100)}%</strong></div>
    <div><span>Average wait for a berth</span><strong class="big">${W===Infinity?'∞':W<48?W.toFixed(1)+' h':(W/24).toFixed(1)+' days'}</strong></div><div><span>Ships waiting, on average</span><strong>${Lq===Infinity?'∞':Lq.toFixed(1)}</strong></div>`;
  // chart wait vs utilisation
  const CW=760,CH=220,l=60,r=20,t=14,b=34,xmax=0.98,ymax=Math.max(24,Math.min(400,Math.max((W===Infinity?0:W)*1.3,waitH(0.92,q.berths,S))));
  const X=v=>l+(v-0.3)/(xmax-0.3)*(CW-l-r),Y=v=>t+(1-Math.min(v,ymax)/ymax)*(CH-t-b);
  let c='';const step=ymax>200?100:ymax>80?24:ymax>30?12:6;
  for(let y=0;y<=ymax;y+=step)c+=`<line x1="${l}" x2="${CW-r}" y1="${Y(y)}" y2="${Y(y)}" stroke="${line}"/><text x="${l-8}" y="${Y(y)+4}" text-anchor="end" font-size="11" fill="${muted}">${y} h</text>`;
  for(let v=0.3;v<=0.9001;v+=0.1)c+=`<text x="${X(v)}" y="${CH-b+16}" text-anchor="middle" font-size="11" fill="${muted}">${Math.round(v*100)}%</text>`;
  c+=`<text x="${CW-r}" y="${CH-4}" text-anchor="end" font-size="11" fill="${muted}">berth utilisation</text>`;
  let d='';for(let v=0.3;v<=xmax;v+=0.005){const w=waitH(v,q.berths,S);if(w>ymax*1.02)break;d+=(d?'L':'M')+X(v).toFixed(1)+' '+Y(w).toFixed(1);}
  c+=`<path d="${d}" fill="none" stroke="${sea}" stroke-width="2.5"/>`;
  if(rho<xmax&&W<=ymax)c+=`<circle cx="${X(rho)}" cy="${Y(W)}" r="6" fill="${crane}" stroke="${ink}"/>`;
  else c+=`<text x="${CW-r}" y="${t+12}" text-anchor="end" font-size="12" fill="${bad}">you are off the chart: ${rho>=1?'demand exceeds capacity':'waits are extreme'}</text>`;
  $('#qChart').innerHTML=`<svg viewBox="0 0 ${CW} ${CH}" role="img" aria-label="Waiting time against berth utilisation" style="min-width:520px">${c}</svg>`;
  let n;
  if(rho>=1)n='Ships arrive faster than the berths can serve them, so the queue grows every week until something gives: ships skip the port, or lines cut calls.';
  else if(rho>0.85)n='Past about 85% utilisation, every extra call adds far more waiting than the one before. Terminals usually plan for 60–75% so they can absorb late ships.';
  else if(rho<0.4)n='Plenty of berth capacity. Ships almost never wait, but the terminal is paying for quay and cranes that stand idle.';
  else n='A healthy range. Try adding calls, or cutting cranes per ship, and watch the curve steepen.';
  $('#qNote').textContent=n+' Productivity is the cheapest capacity: more cranes per ship or more moves per hour shorten every call.';
}
/* animated fortnight: a seeded random simulation of arrivals and berth calls, played back with GSAP */
const QH=336,QBW=760,QBH=176;let qSeed=7,qSim=null,qSpd=18/QH,qBuildT=null;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function simulate(){
  const r=rng(qSeed),S=svc(),gap=168/q.calls,ships=[],free=Array(q.berths).fill(0);
  for(let a=-Math.log(1-r())*gap;a<QH;a+=-Math.log(1-r())*gap){
    const sv=S*(-Math.log(1-r())-Math.log(1-r())-Math.log(1-r()))/3;
    let j=0;for(let i=1;i<free.length;i++)if(free[i]<free[j])j=i;
    const b=Math.max(a,free[j]),e=b+sv;free[j]=e;ships.push({a,b,e,j,k:-1});}
  const slotEnd=[];ships.forEach(sh=>{if(sh.b-sh.a<0.01)return;let k=0;while(slotEnd[k]!==undefined&&slotEnd[k]>sh.a)k++;slotEnd[k]=sh.b;sh.k=k;});
  return ships;
}
function qLayout(){const bw=Math.min(150,(QBW-260)/q.berths),wx=30+q.berths*bw,per=Math.max(1,Math.floor((QBW-wx-10)/62));
  return {bw,wx,per,max:per*3,berth:j=>[10+j*bw+bw/2,60],slot:k=>[wx+31+(k%per)*62,62+Math.floor(k/per)*36]};}
function qBuild(o={}){
  if(!qPlayer)return;
  const old=qPlayer.tl&&o.keep?{t:qPlayer.tl.time(),playing:qPlayer.playing(),done:qPlayer.tl.progress()===1}:null;
  qSim=simulate();const L=qLayout();
  let s=`<rect width="${QBW}" height="${QBH}" class="q-water"/><rect width="${QBW}" height="34" class="q-land"/><text x="10" y="22" font-size="12" class="q-ink">Quay · ${q.berths} berth${q.berths>1?'s':''}</text>`;
  s+=`<text x="${L.wx}" y="22" font-size="12" class="q-muted">Anchorage</text>`;
  for(let j=0;j<=q.berths;j++)s+=`<line x1="${10+j*L.bw}" y1="34" x2="${10+j*L.bw}" y2="46" class="q-tick"/>`;
  for(let k=0;k<L.max;k++){const [x,y]=L.slot(k);s+=`<rect x="${x-27}" y="${y-8}" width="54" height="18" rx="3" class="q-slot"/>`;}
  s+=`<text x="${QBW-10}" y="${QBH-10}" text-anchor="end" font-size="12" class="q-bad" id="qOver"></text>`;
  qSim.forEach((sh,i)=>s+=`<g id="qs${i}"><path class="h" d="M-26,-6 h52 l-6,14 h-40 z"/>${[-20,-10,0,10].map(x=>`<rect class="dk" x="${x}" y="-12" width="9" height="6"/>`).join('')}<rect class="bar" x="-20" y="11" width="40" height="3"/></g>`);
  $('#berthSvg').innerHTML=`<svg viewBox="0 0 ${QBW} ${QBH}" role="img" aria-label="Two weeks of ship arrivals: ships take a free berth or wait at anchor" style="min-width:560px">${s}</svg>`;
  const tl=gsap.timeline({paused:true});tl.set({},{},QH*qSpd);
  qSim.forEach((sh,i)=>{
    const g=$('#qs'+i),hull=g.querySelector('.h'),bar=g.querySelector('.bar'),wait=sh.k>=0,hidden=sh.k>=L.max;
    const [bx,by]=L.berth(sh.j),[tx,ty]=wait?L.slot(Math.min(sh.k,L.max-1)):[bx,by];
    gsap.set(g,{x:QBW+40,y:150,autoAlpha:0});gsap.set(bar,{scaleX:0,transformOrigin:'0% 50%'});
    const st=Math.max(0,sh.a-5);
    if(!hidden){tl.set(g,{autoAlpha:1},st*qSpd);tl.to(g,{x:tx,y:ty,duration:Math.max(.5,sh.a-st)*qSpd,ease:'power1.out'},st*qSpd);}
    else{tl.set(g,{x:tx,y:ty},st*qSpd);}
    if(wait){
      tl.set(hull,{attr:{class:'h w'}},sh.a*qSpd);
      if(sh.b<QH){if(hidden)tl.set(g,{autoAlpha:1},sh.b*qSpd);
        tl.to(g,{x:bx,y:by,duration:2*qSpd,ease:'power1.inOut'},sh.b*qSpd);tl.set(hull,{attr:{class:'h'}},sh.b*qSpd);}
    }
    if(sh.b<QH)tl.to(bar,{scaleX:1,duration:(sh.e-sh.b)*qSpd,ease:'none'},sh.b*qSpd);
    if(sh.e<QH)tl.to(g,{y:QBH+20,autoAlpha:0,duration:3*qSpd,ease:'power1.in'},sh.e*qSpd);
  });
  $('#qLive').hidden=false;$('#qFine').hidden=false;
  qPlayer.onUpdate=qSync;
  if(!old)qPlayer.load(tl,o.play?{at:'start',play:true}:{});
  else if(old.done)qPlayer.load(tl,{at:'end'});
  else qPlayer.load(tl,{at:old.t,play:old.playing});
}
function qSync(time){
  const h=Math.min(QH,time/qSpd),d=Math.floor(h/24),hh=Math.floor(h%24);
  qPlayer.clock(`Day ${d+1} ${String(hh).padStart(2,'0')}:00`);
  let now=0,waited=0,arrived=0,longest=0;
  qSim.forEach(sh=>{if(sh.a>h)return;arrived++;const w=Math.min(h,sh.b)-sh.a;if(sh.b>sh.a+0.01)waited++;if(h<sh.b)now++;longest=Math.max(longest,w);});
  const L=qLayout(),over=now-Math.min(now,L.max);
  $('#qOver').textContent=over>0?`+${over} more at anchor`:'';
  const hrs=v=>v<48?v.toFixed(0)+' h':(v/24).toFixed(1)+' days';
  $('#qLive').innerHTML=`<div><span>Waiting at anchor now</span><strong style="color:var(${now?'--crane-ink':'--ink'})">${now}</strong></div><div><span>Ships so far that had to wait</span><strong>${waited} of ${arrived}</strong></div><div><span>Longest wait so far</span><strong>${hrs(longest)}</strong></div>`;
}
if(qPlayer){const b=document.createElement('button');b.type='button';b.className='btn';b.textContent='New random fortnight';
  b.addEventListener('click',()=>{qSeed++;qBuild({play:true});});$('#qPlayer').append(b);}
['calls','berths','moves','cranes','mph'].forEach(k=>$('#'+k).addEventListener('input',e=>{q[k]=+e.target.value;drawQ();qBuild({keep:true});}));
drawQ();onTheme(drawQ);qBuild();if(qPlayer)qPlayer.autoplay($('#berthSvg'));

/* ---------- lesson 1: terminal plan ---------- */
const AREAS=[
 {k:'Quay cranes',r:[60,10,560,70],t:'Ship-to-shore gantry cranes load and discharge the ship. The largest reach across 24–25 rows of boxes. A big ship may have six or more cranes working at once, each managing roughly 25–35 moves an hour.'},
 {k:'Apron and horizontal transport',r:[60,80,560,36],t:'The strip behind the cranes, where boxes move between quay and yard. Depending on the terminal, they are carried by trucks, straddle carriers or driverless vehicles (AGVs).'},
 {k:'Container yard',r:[60,124,560,150],t:'Stacks in blocks, with exports grouped by ship and destination port and imports by expected pick-up. Yard cranes (RTGs, RMGs or automated stacking cranes) or straddle carriers do the moving. The terminal operating system decides where every box goes.'},
 {k:'Reefer stacks',r:[640,124,110,80],t:'Racks with power sockets and access walkways. Staff check temperatures several times a day and log every reading.'},
 {k:'Empty depot',r:[640,212,230,62],t:'Empties are stacked high and handled by reach stackers or empty handlers. Lines keep a buffer here so they can release boxes to exporters.'},
 {k:'Rail yard',r:[60,290,560,44],t:'On-dock rail lets trains load directly in the terminal. A single train can carry 80–100 or more TEU and removes as many trucks from the roads.'},
 {k:'Scanning and inspection',r:[640,290,110,70],t:'Customs selects boxes for X-ray scanning or physical inspection, often based on risk scores from advance cargo data. Selected boxes go to a separate area, which adds time and cost.'},
 {k:'Gate',r:[760,290,110,70],t:'Truck gates check the truck’s appointment, the container number and the seal. Many gates use cameras and character recognition. Lines on both sides of the gate are a sign the yard or the booking system is struggling.'},
];
let areaI=2;
function drawPlan(){
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),water=css('--water'),land=css('--land'),crane=css('--crane'),p3=css('--port3'),hull=css('--hull'),surface=css('--surface');
  const W=880,H=370;let s=`<rect width="${W}" height="${H}" fill="${land}"/><rect width="${W}" height="40" fill="${water}"/>`;
  s+=`<path d="M90 8 h460 l-10 28 h-440 z" fill="${hull}"/>`;for(let i=0;i<40;i++)s+=`<rect x="${104+i*11}" y="4" width="10" height="8" fill="${sea}"/>`;
  for(let i=0;i<6;i++){const x=110+i*75;s+=`<rect x="${x}" y="22" width="6" height="70" fill="${crane}"/><rect x="${x+30}" y="22" width="6" height="70" fill="${crane}"/><rect x="${x-14}" y="18" width="60" height="6" fill="${crane}"/>`;}
  s+=`<line x1="0" y1="40" x2="${W}" y2="40" stroke="${ink}" stroke-width="2"/>`;
  for(let i=0;i<10;i++)s+=`<rect x="${80+i*52}" y="${94+(i%2)*8}" width="22" height="9" fill="${muted}"/>`;
  for(let b=0;b<4;b++)for(let r=0;r<2;r++){const y=130+b*36+r*14;for(let i=0;i<46;i++)s+=`<rect x="${66+i*12}" y="${y}" width="11" height="12" fill="${sea}" opacity="${0.4+((i*7+b*3+r)%5)/10}"/>`;}
  for(let r=0;r<4;r++)for(let i=0;i<8;i++)s+=`<rect x="${646+i*12}" y="${130+r*17}" width="11" height="14" fill="${surface}" stroke="${sea}"/>`;
  for(let r=0;r<3;r++)for(let i=0;i<18;i++)s+=`<rect x="${646+i*12}" y="${218+r*17}" width="11" height="14" fill="${hull}"/>`;
  for(let r=0;r<3;r++)s+=`<line x1="60" x2="620" y1="${298+r*13}" y2="${298+r*13}" stroke="${muted}" stroke-width="2" stroke-dasharray="2 2"/>`;
  for(let i=0;i<20;i++)s+=`<rect x="${70+i*26}" y="${292}" width="22" height="9" fill="${p3}" opacity=".8"/>`;
  s+=`<rect x="650" y="300" width="90" height="50" fill="none" stroke="${muted}" stroke-dasharray="4 3"/><text x="695" y="330" text-anchor="middle" font-size="11" fill="${muted}">X-ray</text>`;
  for(let i=0;i<4;i++)s+=`<rect x="${770+i*24}" y="300" width="14" height="50" fill="${surface}" stroke="${ink}"/>`;
  s+=`<text x="${W-10}" y="${H-6}" text-anchor="end" font-size="11" fill="${muted}">to the road →</text>`;
  AREAS.forEach((a,i)=>{const [x,y,w,h]=a.r,on=i===areaI;s+=`<rect class="ar" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${on?crane:'transparent'}" fill-opacity="${on?.12:0}" stroke="${on?ink:'transparent'}" stroke-width="2" style="cursor:pointer" tabindex="0" role="button" aria-label="${a.k}"/>`;});
  $('#plan').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Plan view of a container terminal" style="min-width:620px">${s}</svg>`;
  $$('#plan .ar').forEach(r=>{const go=()=>{areaI=+r.dataset.i;drawPlan();};r.addEventListener('click',go);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
  if(!$('#planSeg')){const d=document.createElement('div');d.className='seg';d.id='planSeg';d.setAttribute('role','group');d.setAttribute('aria-label','Terminal area');$('#plan').before(d);}
  $('#planSeg').innerHTML=AREAS.map((a,i)=>`<button type="button" aria-pressed="${i===areaI}">${a.k}</button>`).join('');
  $$('#planSeg button').forEach((b,i)=>b.addEventListener('click',()=>{areaI=i;drawPlan();}));
  $('#planNote').innerHTML=`<strong>${AREAS[areaI].k}.</strong> ${AREAS[areaI].t}`;
}
drawPlan();onTheme(drawPlan);

/* ---------- lesson 2: yard capacity ---------- */
const EQ=[['Straddle carriers',200,2.3],['Rubber-tyred gantries',260,3.5],['Automated stacking cranes',300,4]];
const y={eq:1,ha:60,dwell:5,util:70};
const cap=(dw)=>{const [,gs,h]=EQ[y.eq];return y.ha*gs*h*(365/dw)*(y.util/100);};
function drawY(){
  $('#o-ha').textContent=y.ha;$('#o-dwell').textContent=y.dwell;$('#o-util').textContent=y.util+'%';
  const [n,gs,h]=EQ[y.eq],c=cap(y.dwell),base=cap(5);
  $('#yOut').innerHTML=`<div><span>Ground slots</span><strong>${fmt(y.ha*gs)} TEU</strong></div><div><span>Average stack height</span><strong>${h}</strong></div>
    <div><span>Yearly capacity</span><strong class="big">${(c/1e6).toFixed(2)}m TEU</strong></div><div><span>Weekly calls it can serve, 4,000 TEU each</span><strong>${(c/52/4000).toFixed(1)}</strong></div>`;
  const W=760,H=200,l=70,r=20,t=14,b=34,ymax=cap(2)*1.05;
  const X=d=>l+(d-2)/13*(W-l-r),Y=v=>t+(1-v/ymax)*(H-t-b);
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),crane=css('--crane');
  let s='';const st=ymax>8e6?2e6:ymax>3e6?1e6:5e5;
  for(let v=0;v<=ymax;v+=st)s+=`<line x1="${l}" x2="${W-r}" y1="${Y(v)}" y2="${Y(v)}" stroke="${line}"/><text x="${l-8}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="${muted}">${(v/1e6).toFixed(1)}m</text>`;
  for(let d=2;d<=15;d++)s+=`<text x="${X(d)}" y="${H-b+16}" text-anchor="middle" font-size="11" fill="${muted}">${d}</text>`;
  s+=`<text x="${W-r}" y="${H-4}" text-anchor="end" font-size="11" fill="${muted}">dwell days</text>`;
  let d='';for(let x=2;x<=15;x+=0.1)d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(cap(x)).toFixed(1);
  s+=`<path d="${d}" fill="none" stroke="${sea}" stroke-width="2.5"/><circle cx="${X(y.dwell)}" cy="${Y(c)}" r="6" fill="${crane}" stroke="${ink}"/>`;
  $('#yChart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Yearly yard capacity against dwell time" style="min-width:520px">${s}</svg>`;
  $('#yNote').textContent=y.dwell>5?`Dwell of ${y.dwell} days instead of 5 cuts yearly capacity by ${Math.round((1-c/base)*100)}%, with the same land and the same machines.`
    :`Short dwell keeps the yard turning. ${n} stack about ${h} high on average, which is why denser equipment gets more out of the same land.`;
}
$('#eqSeg').innerHTML=EQ.map((e,i)=>`<button type="button" aria-pressed="${i===y.eq}">${e[0]}</button>`).join('');
segGroup('#eqSeg',b=>{y.eq=$$('#eqSeg button').indexOf(b);drawY();});
['ha','dwell','util'].forEach(k=>$('#'+k).addEventListener('input',e=>{y[k]=+e.target.value;drawY();}));
drawY();onTheme(drawY);

/* ---------- lesson 3: demurrage and detention ---------- */
const dd={dT:7,fT:4,dC:9,fC:5},ddPlayer=makePlayer($('#ddPlayer'));let ddGeo={},ddSpd=.3;
const DEM=[[4,120],[4,200],[Infinity,300]],DET=[[4,90],[4,150],[Infinity,220]];
function tier(days,tab){let left=days,sum=0;const rows=[];for(const [n,rate] of tab){const d=Math.min(left,n);if(d<=0)break;sum+=d*rate;rows.push([d,rate]);left-=d;}return {sum,rows};}
function drawDD(){
  ['dT','fT','dC','fC'].forEach(k=>$('#o-'+k).textContent=dd[k]);
  const dem=tier(Math.max(0,dd.dT-dd.fT),DEM),det=tier(Math.max(0,dd.dC-dd.fC),DET);
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),bad=css('--bad'),crane=css('--crane'),good=css('--good');
  const total=dd.dT+dd.dC,W=760,H=ddPlayer?146:120,l=10,sc=(W-20)/Math.max(30,total);let s='';
  const seg=(x0,days,free,label,col)=>{let o=`<rect x="${l+x0*sc}" y="30" width="${Math.min(days,free)*sc}" height="26" fill="${good}" opacity=".35"/>`;
    if(days>free)o+=`<rect x="${l+(x0+free)*sc}" y="30" width="${(days-free)*sc}" height="26" fill="${col}"/>`;
    o+=`<text x="${l+x0*sc}" y="22" font-size="11" fill="${ink}">${label}</text>`;return o;};
  const bars=seg(0,dd.dT,dd.fT,'In the terminal (full)',crane)+seg(dd.dT,dd.dC,dd.fC,'At the importer, then back empty',css('--port3'));
  s+=ddPlayer?`<g opacity=".15">${bars}</g><clipPath id="ddClip"><rect x="0" y="0" width="${W}" height="27"/><rect id="ddClipR" x="0" y="0" width="${W}" height="64"/></clipPath><g clip-path="url(#ddClip)">${bars}</g>`:bars;
  s+=`<line x1="${l+dd.dT*sc}" y1="26" x2="${l+dd.dT*sc}" y2="62" stroke="${ink}" stroke-width="2"/><text x="${l+dd.dT*sc}" y="76" text-anchor="middle" font-size="11" fill="${muted}">gate out</text>`;
  s+=`<text x="${l}" y="76" font-size="11" fill="${muted}">discharged</text><text x="${l+total*sc}" y="76" text-anchor="end" font-size="11" fill="${muted}">${total?'empty returned':''}</text>`;
  s+=`<rect x="${l}" y="${H-18}" width="10" height="10" fill="${good}" opacity=".35"/><text x="${l+16}" y="${H-9}" font-size="11" fill="${muted}">free time</text><rect x="${l+100}" y="${H-18}" width="10" height="10" fill="${crane}"/><text x="${l+116}" y="${H-9}" font-size="11" fill="${muted}">demurrage</text><rect x="${l+210}" y="${H-18}" width="10" height="10" fill="${css('--port3')}"/><text x="${l+226}" y="${H-9}" font-size="11" fill="${muted}">detention</text>`;
  if(ddPlayer)s+=`<line id="ddHead" x1="${l}" x2="${l}" y1="26" y2="62" stroke="${ink}" stroke-width="2" stroke-dasharray="3 2"/><g id="ddBox"><rect x="-9" y="-6" width="18" height="10" rx="1.5" fill="${sea}"/></g><text id="ddMeter" x="${l}" y="102" font-size="12" fill="${ink}"></text>`;
  $('#ddSvg').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Timeline of an import container with free time and charges" style="min-width:520px">${s}</svg>`;
  ddGeo={l,sc,total};
  const tot=dem.sum+det.sum;
  $('#ddOut').innerHTML=`<div><span>Demurrage</span><strong>${usd(dem.sum)}</strong></div><div><span>Detention</span><strong>${usd(det.sum)}</strong></div><div><span>Total for this box</span><strong class="big">${usd(tot)}</strong></div>`;
  const fmtT=(t,rows)=>rows.map(([d,r])=>`${d} d × $${r}`).join(' + ');
  $('#ddNote').textContent=tot?`Charged as ${[dem.rows.length?'demurrage '+fmtT(0,dem.rows):'',det.rows.length?'detention '+fmtT(0,det.rows):''].filter(Boolean).join('; ')}. Multiply by a hundred boxes stuck in a congested port and the bill can exceed the freight itself.`
    :'All within free time: no charges. Free time is often negotiated in contracts, and large importers get more of it.';
}
/* animated: the box walks the timeline day by day while the bill runs */
function chargeAt(t){const dem=Math.max(0,Math.min(t,dd.dT)-dd.fT),det=Math.max(0,Math.min(t-dd.dT,dd.dC)-dd.fC);return {dem:tier(dem,DEM).sum,det:tier(det,DET).sum};}
function ddSync(time){
  const t=Math.min(ddGeo.total,time/ddSpd),x=ddGeo.l+t*ddGeo.sc,c=chargeAt(t),n=chargeAt(Math.min(ddGeo.total,t+0.01));
  const rate=Math.round((n.dem+n.det-c.dem-c.det)/0.01),inT=t<dd.dT,free=inT?Math.max(0,dd.fT-t):Math.max(0,dd.fC-(t-dd.dT));
  ddPlayer.clock('Day '+t.toFixed(1));
  $('#ddClipR').setAttribute('width',x);$('#ddHead').setAttribute('x1',x);$('#ddHead').setAttribute('x2',x);
  gsap.set('#ddBox',{x:x,y:inT?43:43});
  const where=t>=ddGeo.total&&ddGeo.total>0?'Empty back at the depot':inT?'Full box in the terminal':'Box at the importer';
  const m=$('#ddMeter');m.textContent=`${where} · ${free>0?fmt(free,free%1?1:0)+(free===1?' free day left':' free days left'):rate>0?'charging $'+rate+' a day':'no charge'} · bill so far ${usd(c.dem+c.det)}`;
  m.setAttribute('fill',css(rate>0?'--bad':'--ink'));
}
function ddBuild(o={}){
  drawDD();if(!ddPlayer)return;
  const old=ddPlayer.tl&&o.keep?{d:ddPlayer.tl.time()/ddSpd,playing:ddPlayer.playing(),done:ddPlayer.tl.progress()===1}:null;
  ddSpd=Math.min(.6,Math.max(.15,9/Math.max(1,ddGeo.total)));
  const tl=gsap.timeline({paused:true});tl.set({},{},Math.max(.5,ddGeo.total*ddSpd));
  tl.fromTo('#ddBox',{scale:1,transformOrigin:'50% 50%'},{scale:1.5,duration:.12,yoyo:true,repeat:1},dd.dT*ddSpd);
  ddPlayer.onUpdate=ddSync;
  if(!old)ddPlayer.load(tl);else if(old.done)ddPlayer.load(tl,{at:'end'});else ddPlayer.load(tl,{at:Math.min(old.d,ddGeo.total)*ddSpd,play:old.playing});
}
['dT','fT','dC','fC'].forEach(k=>$('#'+k).addEventListener('input',e=>{dd[k]=+e.target.value;ddBuild({keep:true});}));
ddBuild();onTheme(()=>ddBuild({keep:true}));if(ddPlayer)ddPlayer.autoplay($('#ddSvg'));
