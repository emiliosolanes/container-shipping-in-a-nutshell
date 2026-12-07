initPage({
  'document of title':'A document that represents the goods themselves: transferring it (by endorsement and delivery) transfers the right to take delivery of the cargo.',
  'CII':'Carbon Intensity Indicator: attained CO₂ grams per deadweight tonne per nautical mile over a calendar year, rated A to E against a required value that tightens each year.',
});

/* ---------- hook: Incoterms ---------- */
const STG=['Export clearance','Loading at the seller','Truck or rail to the port','Origin terminal, loading on board','Ocean freight','Cargo insurance','Destination terminal','Import clearance and duties','Delivery to the buyer','Unloading at the buyer'];
// S = seller pays, B = buyer pays; risk = boundary index on the physical chain (insurance row excluded from position)
const IC={
 EXW:{p:'BBBBBBBBBB',risk:1,t:'Ex Works. The seller only makes the goods available at its own premises. The buyer arranges everything, even loading and export clearance, which can be hard for a foreign buyer to do. It suits domestic trade better than export.'},
 FCA:{p:'SSBBBBBBBB',risk:2,t:'Free Carrier. The seller clears the goods for export and hands them to the buyer’s carrier, here loaded onto the truck at the seller’s premises. This is the term ICC recommends for container cargo, because the seller loses control of the box as soon as the carrier takes it.'},
 FOB:{p:'SSSSBBBBBB',risk:4,t:'Free On Board. Risk passes when the goods are on board the ship. It was designed for cargo loaded straight onto a ship. With containers, the box is handed to the terminal days earlier, so the seller carries risk for a period it cannot control. It is still very widely used out of habit.'},
 CFR:{p:'SSSSSBBBBB',risk:4,t:'Cost and Freight. The seller pays the ocean freight to the destination port, but risk still passes on board at origin. Who pays and who bears the risk split at different points, which is the classic trap of the C terms.'},
 CIF:{p:'SSSSSSBBBB',risk:4,t:'Cost, Insurance and Freight. Like CFR, plus the seller must buy insurance for the buyer’s benefit, but only minimum cover (Institute Cargo Clauses C) unless the parties agree more.'},
 CPT:{p:'SSSSSBSBBB',risk:2,t:'Carriage Paid To. The seller pays carriage to the named place, here the destination terminal, but risk passes when the goods are handed to the first carrier. It is the container-friendly version of CFR.'},
 CIP:{p:'SSSSSSSBBB',risk:2,t:'Carriage and Insurance Paid To. Like CPT, with insurance paid by the seller. Since 2020 it requires broad all-risks cover (Institute Cargo Clauses A).'},
 DAP:{p:'SSSSSSSBSB',risk:8,t:'Delivered At Place. The seller carries cost and risk all the way to the buyer’s door, ready for unloading. The buyer clears the goods for import and pays the duties.'},
 DPU:{p:'SSSSSSSBSS',risk:9,t:'Delivered at Place Unloaded. Like DAP, but the seller also unloads. This is the only term that makes the seller responsible for unloading.'},
 DDP:{p:'SSSSSSSSSB',risk:8,t:'Delivered Duty Paid. The seller does everything, including import clearance and duties in the buyer’s country. That requires the seller to act as importer there, which is often impractical or impossible.'},
};
let icK='FCA';
function drawIC(){
  const c=IC[icK],ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),crane=css('--crane'),bad=css('--bad');
  const W=820,rowH=27,x0=250,bw=W-x0,H=STG.length*rowH+36;let s='';
  s+=`<text x="${x0+bw*0.25}" y="16" text-anchor="middle" font-size="12" fill="${sea}" font-weight="600">Seller pays</text><text x="${x0+bw*0.75}" y="16" text-anchor="middle" font-size="12" fill="${crane}" font-weight="600">Buyer pays</text>`;
  let phys=0,riskY=null;
  STG.forEach((g,i)=>{const y=28+i*rowH,who=c.p[i];
    if(g!=='Cargo insurance'){if(phys===c.risk&&riskY===null)riskY=y-2;phys++;}
    s+=`<text x="0" y="${y+16}" font-size="12" fill="${ink}">${g}</text><rect x="${x0}" y="${y+2}" width="${bw}" height="${rowH-6}" fill="${line}" opacity=".5"/>`;
    s+=`<rect x="${who==='S'?x0:x0+bw/2}" y="${y+2}" width="${bw/2}" height="${rowH-6}" fill="${who==='S'?sea:crane}" rx="3"/>`;});
  if(riskY===null)riskY=28+STG.length*rowH-2;
  s+=`<line x1="0" x2="${W}" y1="${riskY}" y2="${riskY}" stroke="${bad}" stroke-width="2.5" stroke-dasharray="6 4"/><text x="${W}" y="${riskY-5}" text-anchor="end" font-size="12" fill="${bad}" font-weight="600">risk passes to the buyer here</text>`;
  $('#icSvg').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Who pays each stage and where risk passes under ${icK}" style="min-width:600px">${s}</svg>`;
  $('#icNote').innerHTML=`<strong>${icK}.</strong> ${c.t}`;
}
$('#icSeg').innerHTML=Object.keys(IC).map(k=>`<button type="button" aria-pressed="${k===icK}">${k}</button>`).join('');
segGroup('#icSeg',b=>{icK=b.textContent;drawIC();});
drawIC();onTheme(drawIC);

/* ---------- lesson 1: paper vs eBL, animated with GSAP (static timeline if GSAP is missing) ----------
   One paused timeline per set of slider values; timeline time = days × spd seconds, so every tween sits on its real day. */
const bl={tt:7,cour:3,bank:2};
const NODES=[{x:150,l:'Seller'},{x:290,l:'Seller’s bank'},{x:470,l:'Buyer’s bank'},{x:610,l:'Buyer'},{x:720,l:'Carrier'}];
const LANES={paper:{y:148,lbl:'Paper B/L'},ebl:{y:208,lbl:'eBL'}};
const RW=880,RH=244,SHIP_Y=72,SHIP_X0=172,SHIP_X1=698;
function steps(e){
  const c=e?0.1:bl.cour,mv=e?'Sent on the eBL platform to ':'Courier van to ';
  const s=[
    {d:'Carrier issues the B/L to the seller',t:1,k:'check',n:0},
    {d:mv+'the seller’s bank',t:c,k:'move',n:1},
    {d:'Seller’s bank checks the documents',t:bl.bank,k:'check',n:1},
    {d:mv+'the buyer’s bank',t:c,k:'move',n:2},
    {d:'Buyer’s bank checks the documents',t:bl.bank,k:'check',n:2},
    {d:mv+'the buyer',t:c,k:'move',n:3},
    {d:e?'Buyer surrenders the eBL to the carrier':'Buyer takes the original B/L to the carrier',t:e?0.1:1,k:'move',n:4}];
  let at=0;s.forEach(x=>{x.s=at;at+=x.t;});s.end=at;return s;
}
let blSpd=.5,blMax=10,blArr=8,blP,blE,blEl={};
const fd=d=>(Math.abs(d-Math.round(d))<0.05?Math.round(d).toFixed(0):d.toFixed(1));
const blPlayer=makePlayer($('#blPlayer'));

function drawBlScene(){
  let s='';
  NODES.forEach(n=>s+=`<text x="${n.x}" y="118" text-anchor="middle" class="cap">${n.l}</text>`);
  s+=`<text x="815" y="118" text-anchor="middle" class="cap">On the quay</text>`;
  s+=`<text x="0" y="${SHIP_Y+4}" class="lane-lbl">Ship</text><rect x="150" y="56" width="570" height="26" rx="4" class="s-water"/>`;
  s+=`<rect x="122" y="52" width="28" height="30" rx="2" class="s-land"/><rect x="720" y="52" width="28" height="30" rx="2" class="s-land"/>`;
  s+=`<text x="150" y="98" class="cap" id="capShip"></text>`;
  s+=`<g id="blShip"><path d="M-40,-6 L40,-6 L33,7 L-35,7 Z" style="fill:var(--hull)"/><rect x="27" y="-24" width="9" height="18" rx="1" style="fill:var(--hull)"/>`
    +[-34,-23,-12,-1,10].map(x=>`<rect x="${x}" y="-12" width="10" height="6" rx="1" class="s-muted" opacity=".55"/>`).join('')
    +[-28,-17,4].map(x=>`<rect x="${x}" y="-18" width="10" height="6" rx="1" class="s-muted" opacity=".4"/>`).join('')
    +`<rect id="ourBox" x="-6" y="-18" width="10" height="6" rx="1" class="s-sea"/></g>`;
  for(const [k,L] of Object.entries(LANES)){
    s+=`<text x="0" y="${L.y+4}" class="lane-lbl">${L.lbl}</text><line x1="150" x2="720" y1="${L.y}" y2="${L.y}" class="st-line" stroke-width="2"/>`;
    NODES.forEach((n,i)=>{s+=`<circle cx="${n.x}" cy="${L.y}" r="13" class="ring ${k}" id="ring-${k}-${i}" transform="rotate(-90 ${n.x} ${L.y})" stroke-dasharray="81.7" stroke-dashoffset="81.7"/><circle cx="${n.x}" cy="${L.y}" r="7" class="node"/>`;});
    s+=`<g id="tick-${k}"><circle cx="720" cy="${L.y}" r="9" class="s-good"/><path d="M715.5,${L.y} l3,3 l6,-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`;
    s+=`<text x="150" y="${L.y+24}" class="cap" id="cap-${k}"></text>`;
    s+=`<g class="qbox" id="q-${k}"><rect x="800" y="${L.y-8}" width="30" height="16" rx="2"/><line x1="810" x2="810" y1="${L.y-6}" y2="${L.y+6}" stroke="#fff" opacity=".5"/><line x1="820" x2="820" y1="${L.y-6}" y2="${L.y+6}" stroke="#fff" opacity=".5"/><text x="815" y="${L.y+24}" text-anchor="middle" class="cnt"></text></g>`;
    s+=k==='paper'
      ?`<g id="doc-${k}"><path d="M-7,-9 h9 l5,5 v13 h-14 z" class="s-surface" style="stroke:var(--crane-ink)" stroke-width="1.5"/><path d="M-4,-2 h8 M-4,1.5 h8 M-4,5 h5" style="stroke:var(--crane-ink)" stroke-width="1.2"/></g>`
      :`<g id="doc-${k}"><circle r="8" class="s-p3"/><text y="3.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">e</text></g>`;
  }
  $('#blScene').innerHTML=`<svg viewBox="0 40 ${RW} ${RH-40}" role="img" aria-label="Animated race: the ship crosses the ocean while the bill of lading travels from seller to two banks, the buyer and the carrier, on paper and as an eBL" style="min-width:640px">${s}</svg>`;
}

function drawBL(){
  const x0=90,sc=(RW-x0-10)/blMax,GH=132,step=blMax>30?5:2;let s='';
  for(let d=0;d<=blMax;d+=step)s+=`<line x1="${x0+d*sc}" x2="${x0+d*sc}" y1="8" y2="${GH-26}" class="st-line"/><text x="${x0+d*sc}" y="${GH-10}" text-anchor="middle" font-size="10" class="s-muted">${d}</text>`;
  s+=`<text x="${x0}" y="${GH-28}" font-size="10" class="s-muted">days after loading</text>`;
  const row=(y,lab,arrS,alt)=>{let o=`<text x="0" y="${y+15}" font-size="12" class="s-ink">${lab}</text>`;
    arrS.forEach((st,i)=>o+=`<rect x="${x0+st.s*sc}" y="${y}" width="${Math.max(2,st.t*sc-2)}" height="22" class="${i%2?alt:'s-sea'}" opacity="${i%2?.9:.7}" rx="2"><title>${st.d}: ${fd(st.t)} d</title></rect>`);return o;};
  const bars=row(16,'Paper B/L',blP,'s-crane')+row(52,'eBL',blE,'s-p3'),ax=blArr*sc,far=ax>RW-x0-110;
  s+=HAS_GSAP?`<g opacity=".13">${bars}</g><clipPath id="gclip"><rect id="gclipR" x="0" y="0" width="${RW}" height="${GH}"/></clipPath><g clip-path="url(#gclip)">${bars}</g>`:bars;
  s+=`<line x1="${x0+ax}" x2="${x0+ax}" y1="8" y2="${GH-26}" class="st-bad" stroke-width="2"/><text x="${x0+ax+(far?-4:4)}" y="92" font-size="11" class="s-bad" text-anchor="${far?'end':'start'}">ship arrives</text>`;
  if(HAS_GSAP)s+=`<line id="gph" x1="${x0}" x2="${x0}" y1="6" y2="${GH-24}" class="st-muted" stroke-width="1.5" stroke-dasharray="3 3"/>`;
  $('#blSvg').innerHTML=`<svg viewBox="0 0 ${RW} ${GH}" role="img" aria-label="Timeline of document steps against ship arrival" style="min-width:600px">${s}</svg>`;
  blEl.gclip=$('#gclipR');blEl.gph=$('#gph');blEl.gx0=x0;blEl.gsc=sc;
}

function laneTweens(tl,k,S){
  const L=LANES[k],doc=$('#doc-'+k),e=k==='ebl';
  gsap.set(doc,{x:NODES[0].x,y:L.y,transformOrigin:'50% 50%'});
  tl.fromTo(doc,{autoAlpha:0,scale:.3},{autoAlpha:1,scale:1,duration:Math.min(.35,blSpd),ease:'back.out(2)'},0);
  S.forEach(st=>{const at=st.s*blSpd,dur=st.t*blSpd;
    if(st.k==='check'){
      tl.fromTo('#ring-'+k+'-'+st.n,{strokeDashoffset:81.7},{strokeDashoffset:0,duration:dur,ease:'none'},at);
      if(st.n>0)tl.to(doc,{scale:1.35,duration:.09,yoyo:true,repeat:1,ease:'power1.out'},Math.max(at,at+dur-.18));
    }else tl.to(doc,{x:NODES[st.n].x,duration:dur,ease:e?'expo.out':'power2.inOut'},at);});
  tl.to(doc,{autoAlpha:0,scale:.4,duration:.25},S.end*blSpd);
  tl.fromTo('#tick-'+k,{autoAlpha:0,scale:0,transformOrigin:'50% 50%'},{autoAlpha:1,scale:1,duration:.35,ease:'back.out(3)'},S.end*blSpd);
}
function blLane(k,S,day){
  const cur=S.find(st=>day>=st.s&&day<st.s+st.t);
  $('#cap-'+k).textContent=day>=S.end
    ?(S.end<blArr?`With the carrier on day ${fd(S.end)}, ${fd(blArr-S.end)} days before the ship arrives`:`With the carrier on day ${fd(S.end)}, cargo released`)
    :(cur?cur.d:'');
  const q=$('#q-'+k),t=q.querySelector('.cnt');
  if(day<blArr){q.classList.remove('wait','done');return;}
  const done=day>=S.end;q.classList.toggle('done',done);q.classList.toggle('wait',!done);
  t.textContent=done?`✓ waited ${fd(Math.max(0,S.end-blArr))} d`:`waiting ${(day-blArr).toFixed(1)} d`;
}
function blSync(time){
  const day=Math.max(0,Math.min(blMax,time/blSpd));
  blPlayer.clock('Day '+day.toFixed(1));
  $('#capShip').textContent=day<1?'Box loaded, ship about to sail':day<blArr?`At sea, arrives on day ${blArr}`:`Arrived on day ${blArr}`;
  blLane('paper',blP,day);blLane('ebl',blE,day);
  const gx=blEl.gx0+day*blEl.gsc;blEl.gclip.setAttribute('width',gx);blEl.gph.setAttribute('x1',gx);blEl.gph.setAttribute('x2',gx);
}
const blR={dp:0,de:0,wp:0,we:0};
function blReadout(){
  ['tt','cour','bank'].forEach(k=>$('#o-'+k).textContent=bl[k]);
  const tgt={dp:blP.end,de:blE.end,wp:Math.max(0,blP.end-blArr),we:Math.max(0,blE.end-blArr)};
  const paint=()=>{$('#blOut').innerHTML=`<div><span>Paper documents ready</span><strong>day ${blR.dp.toFixed(0)}</strong></div><div><span>eBL ready</span><strong>day ${blR.de.toFixed(1)}</strong></div>
    <div><span>Cargo waits for paper</span><strong class="big" style="color:var(${tgt.wp>0?'--bad':'--good'})">${blR.wp.toFixed(0)} days</strong></div><div><span>Cargo waits with eBL</span><strong>${blR.we.toFixed(1)} days</strong></div>`;};
  if(HAS_GSAP&&!RMOT)gsap.to(blR,{...tgt,duration:.5,ease:'power2.out',overwrite:true,onUpdate:paint});else Object.assign(blR,tgt);
  paint();
  $('#blNote').textContent=tgt.wp>0?`On this route the ship wins by ${fd(tgt.wp)} days. The box sits in the terminal running up storage and demurrage (Container 6), or the carrier releases it against a bank guarantee, which costs money and carries its own risk. The bank checks remain with an eBL; only the courier legs vanish.`
    :'On a long route the papers usually arrive in time, so paper looks good enough. The cost moves elsewhere: couriers, lost originals and the fraud risk of forged paper.';
}
function blBuild(first){
  const old=blPlayer&&blPlayer.tl?{day:blPlayer.tl.time()/blSpd,playing:blPlayer.playing(),done:blPlayer.tl.progress()===1}:null;
  blArr=bl.tt+1;blP=steps(false);blE=steps(true);
  blMax=Math.ceil(Math.max(blP.end,blArr)+1);blSpd=Math.min(.7,Math.max(.15,10/blMax));
  drawBL();blReadout();
  if(!blPlayer)return;
  $('#blScene').hidden=false;drawBlScene();
  const tl=gsap.timeline({paused:true});
  tl.set({},{},blMax*blSpd);
  const ship=$('#blShip');gsap.set(ship,{x:SHIP_X0,y:SHIP_Y});
  tl.to(ship,{x:SHIP_X1,duration:bl.tt*blSpd,ease:'power1.inOut'},blSpd);
  tl.to('#ourBox',{y:-30,autoAlpha:0,duration:Math.min(.5,blSpd*1.5),ease:'power2.out'},blArr*blSpd);
  tl.fromTo('#blScene .qbox',{autoAlpha:0,scale:.3,transformOrigin:'50% 50%'},{autoAlpha:1,scale:1,duration:.35,ease:'back.out(2)'},blArr*blSpd);
  laneTweens(tl,'paper',blP);laneTweens(tl,'ebl',blE);
  blPlayer.onUpdate=blSync;
  if(first||!old)blPlayer.load(tl);
  else if(old.done)blPlayer.load(tl,{at:'end'});
  else blPlayer.load(tl,{at:Math.min(old.day,blMax)*blSpd,play:old.playing});
}
['tt','cour','bank'].forEach(k=>$('#'+k).addEventListener('input',e=>{bl[k]=+e.target.value;blBuild();}));
blBuild(true);if(blPlayer)blPlayer.autoplay($('#blScene'));
onTheme(()=>{if(!blPlayer){drawBL();}});

/* ---------- lesson 2: CII ---------- */
const ci={teu:15000,kn:17,port:110,year:2026},Z={2023:5,2024:7,2025:9,2026:11},D=[0.83,0.94,1.07,1.19],CF=3.151;
const GR=['A','B','C','D','E'];
function ciiCalc(kn){
  const dwt=9.5*ci.teu+18000,f22=220*Math.pow(ci.teu/15000,0.65),sea=365-ci.port;
  const fuel=sea*(f22*Math.pow(kn/22,3)+6)+ci.port*6,dist=sea*24*kn;
  const att=fuel*CF*1e6/(dwt*dist),ref=1984*Math.pow(dwt,-0.489),req=ref*(1-Z[ci.year]/100),r=att/req;
  const g=r<D[0]?0:r<D[1]?1:r<D[2]?2:r<D[3]?3:4;return {dwt,fuel,dist,att,req,r,g};
}
function drawCII(){
  $('#o-cteu').textContent=fmt(ci.teu)+' TEU';$('#o-ckn').textContent=ci.kn+' kn';$('#o-cport').textContent=ci.port;$('#o-cyear').textContent=ci.year+' (−'+Z[ci.year]+'%)';
  const c=ciiCalc(ci.kn),cols=['#1a9850','#91cf60','#d9c53a','#fc8d59','#d73027'],ink=css('--ink'),muted=css('--muted');
  const W=760,H=110,x0=10,sc=(W-20)/0.8,lo=0.65,X=r=>x0+(Math.min(1.45,Math.max(lo,r))-lo)*sc;let s='';
  const bounds=[lo,...D,1.45];
  for(let i=0;i<5;i++)s+=`<rect x="${X(bounds[i])}" y="30" width="${X(bounds[i+1])-X(bounds[i])}" height="30" fill="${cols[i]}" opacity="${i===c.g?1:.35}"/><text x="${(X(bounds[i])+X(bounds[i+1]))/2}" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">${GR[i]}</text>`;
  s+=`<path d="M${X(c.r)} 26 l-7 -12 h14 z" fill="${ink}"/><text x="${X(c.r)}" y="10" text-anchor="middle" font-size="11" fill="${ink}">${(c.r*100).toFixed(0)}% of required</text>`;
  for(let k=12;k<=22;k+=2){const r=ciiCalc(k).r;s+=`<circle cx="${X(r)}" cy="78" r="3" fill="${muted}"/><text x="${Math.min(W-24,Math.max(24,X(r)))}" y="96" text-anchor="middle" font-size="10" fill="${muted}">${k} kn</text>`;}
  $('#ciiSvg').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="CII rating band with this ship's position" style="min-width:560px">${s}</svg>`;
  $('#ciiOut').innerHTML=`<div><span>Rating</span><strong class="big">${GR[c.g]}</strong></div><div><span>Attained CII</span><strong>${c.att.toFixed(2)} g/t·nm</strong></div>
    <div><span>Required for ${ci.year}</span><strong>${c.req.toFixed(2)}</strong></div><div><span>Fuel a year</span><strong>${fmt(Math.round(c.fuel/100)*100)} t</strong></div><div><span>CO₂ a year</span><strong>${fmt(Math.round(c.fuel*CF/1000))} kt</strong></div>`;
  let n;
  if(c.g>=3)n='A D or E grade. Slowing down is the fastest fix; the grey dots show where the same ship would land at other speeds.';
  else n='Within the acceptable range. Try a later year: the required value tightens every year, so the same ship slips toward D.';
  $('#ciiNote').textContent=n+' Time in port hurts the score too: the ship burns fuel for power but covers no distance, which is one reason shore power and shorter port stays matter.';
}
['cteu','ckn','cport','cyear'].forEach(id=>$('#'+id).addEventListener('input',e=>{const k={cteu:'teu',ckn:'kn',cport:'port',cyear:'year'}[id];ci[k]=+e.target.value;drawCII();}));
drawCII();onTheme(drawCII);
