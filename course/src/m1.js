initPage({
  'TEU':'Twenty-foot equivalent unit. A 20-ft box is 1 TEU, a 40-ft box is 2 TEU. Ship sizes and port volumes are counted in TEU.',
});

/* ---------- hook: port call race ---------- */
const CARGO_T=10000, T_PER_BOX=14, BB_RATE=22, CR_RATE=26, BB_SHIFT=16;
let simH=0, playing=false, last=0;
const qs={gangs:5,cranes:2};
function bbDone(h){ // tonnes discharged by break-bulk after h hours, 16h shifts per day
  const days=Math.floor(h/24), rem=h%24; const worked=days*BB_SHIFT+Math.min(rem,BB_SHIFT);
  return Math.min(CARGO_T,worked*qs.gangs*BB_RATE);}
function ctDone(h){return Math.min(CARGO_T,h*qs.cranes*CR_RATE*T_PER_BOX);}
function bbTotal(){const perDay=BB_SHIFT*qs.gangs*BB_RATE;const full=Math.floor(CARGO_T/perDay);const left=CARGO_T-full*perDay;return full*24+left/(qs.gangs*BB_RATE);}
function ctTotal(){return CARGO_T/(qs.cranes*CR_RATE*T_PER_BOX);}
function drawQuay(){
  const W=760,H=300,ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),crane=css('--crane'),hull=css('--hull'),water=css('--water'),surface=css('--surface');
  const lane=(y0,label,done,total,kind)=>{
    let s=`<rect x="0" y="${y0}" width="${W}" height="120" fill="${water}"/>`;
    s+=`<rect x="${W-250}" y="${y0}" width="250" height="120" fill="${css('--land')}"/>`;
    s+=`<text x="12" y="${y0+18}" font-size="12" fill="${ink}" font-weight="500">${label}</text>`;
    // ship hull
    s+=`<path d="M40 ${y0+50} L440 ${y0+50} L430 ${y0+100} L60 ${y0+100} Z" fill="none" stroke="${hull}" stroke-width="2"/>`;
    // cargo cells: 100 cells, each 100 t
    const left=Math.round(100*(1-done/CARGO_T));
    for(let i=0;i<100;i++){const c=i%25,r=Math.floor(i/25);const x=70+c*14.4,y=y0+56+r*10;
      if(i<left)s+= kind==='bb'?`<circle cx="${x+6}" cy="${y+4}" r="3.6" fill="${crane}"/>`:`<rect x="${x}" y="${y}" width="12" height="8" fill="${sea}"/>`;}
    // quay stacks
    const out=100-left;for(let i=0;i<out;i++){const c=i%14,r=Math.floor(i/14);const x=W-235+c*16,y=y0+104-r*10;
      s+= kind==='bb'?`<circle cx="${x+6}" cy="${y}" r="3.6" fill="${crane}"/>`:`<rect x="${x}" y="${y-4}" width="13" height="8" fill="${sea}"/>`;}
    // workers / cranes
    const n=kind==='bb'?qs.gangs:qs.cranes;
    const idle=kind==='bb'&&(simH%24)>=BB_SHIFT&&done<CARGO_T;
    for(let g=0;g<n;g++){const ph=((simH*(kind==='bb'?0.9:3))+g/n)%1;const x0=150+g*(kind==='bb'?38:110),x1=W-230+g*12;
      const x=x0+(x1-x0)*ph, y=y0+40-Math.sin(ph*Math.PI)*(kind==='bb'?6:28);
      if(done>=CARGO_T||idle)continue;
      if(kind==='bb')s+=`<circle cx="${x}" cy="${y}" r="3" fill="${ink}"/>`;
      else{s+=`<line x1="${x0+40}" y1="${y0+8}" x2="${x0+40}" y2="${y0+46}" stroke="${muted}" stroke-width="2"/><line x1="${x0+40}" y1="${y0+8}" x2="${x1}" y2="${y0+8}" stroke="${muted}" stroke-width="2"/><rect x="${x-7}" y="${y-4}" width="14" height="8" fill="${sea}" stroke="${ink}" stroke-width=".5"/>`;}}
    const pct=Math.round(100*done/CARGO_T);
    s+=`<text x="${W-12}" y="${y0+18}" text-anchor="end" font-size="12" fill="${idle?css('--bad'):ink}">${idle?'night: no shift working · ':''}${pct}% ashore</text>`;
    return s;};
  const d=Math.floor(simH/24),h=Math.floor(simH%24);
  $('#quay').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Break-bulk and container ship discharging side by side" style="min-width:560px">
    ${lane(0,'Break-bulk ship · sacks, crates, drums',bbDone(simH),bbTotal(),'bb')}${lane(150,'Container ship · '+fmt(Math.round(CARGO_T/T_PER_BOX))+' TEU in boxes',ctDone(simH),ctTotal(),'ct')}
    <text x="12" y="${H-6}" font-size="12" fill="${muted}">Elapsed: day ${d+1}, ${String(h).padStart(2,'0')}:00</text></svg>`;
}
function quayOut(){
  const bb=bbTotal(),ct=ctTotal();
  $('#quayOut').innerHTML=`<div><span>Break-bulk time in port</span><strong>${(bb/24).toFixed(1)} days</strong></div><div><span>Container ship time</span><strong class="big">${ct.toFixed(1)} hours</strong></div>
    <div><span>Labour, break-bulk</span><strong>${fmt(Math.round(CARGO_T/(BB_RATE)*18/ (1)))} person-h</strong></div><div><span>Labour, container</span><strong>${fmt(Math.round(ct*qs.cranes*6))} person-h</strong></div>`;
}
function tick(t){if(!playing)return;const dt=Math.min(64,t-(last||t));last=t;simH+=dt/1000*(bbTotal()/7);
  if(simH>=bbTotal()){simH=bbTotal();playing=false;$('#play').textContent='Play';}drawQuay();if(playing)requestAnimationFrame(tick);}
$('#play').addEventListener('click',()=>{if(simH>=bbTotal())simH=0;playing=!playing;$('#play').textContent=playing?'Pause':'Play';last=0;if(playing)requestAnimationFrame(tick);});
$('#resetq').addEventListener('click',()=>{playing=false;simH=0;$('#play').textContent='Play';drawQuay();});
['gangs','cranes'].forEach(id=>$('#'+id).addEventListener('input',e=>{qs[id]=+e.target.value;$('#o-'+id).textContent=qs[id];quayOut();drawQuay();}));
$('#o-gangs').textContent=qs.gangs;$('#o-cranes').textContent=qs.cranes;
simH=10; // start mid-shift so the first frame shows work in progress
quayOut();drawQuay();onTheme(drawQuay);

/* ---------- lesson 1: freight in the shop price ---------- */
const PRODUCTS=[
  {k:'sneakers',l:'Sneakers',unit:'pair',per:4500,price:90},
  {k:'tv',l:'55-inch TV',unit:'TV',per:350,price:500},
  {k:'wine',l:'Wine',unit:'bottle',per:13000,price:9},
  {k:'tshirt',l:'T-shirts',unit:'shirt',per:20000,price:15},
  {k:'coffee',l:'Coffee machine',unit:'machine',per:1200,price:120},
  {k:'bananas',l:'Bananas',unit:'kg',per:20000,price:1.8,reefer:true},
];
let prod=PRODUCTS[0];
$('#prodSeg').innerHTML=PRODUCTS.map((p,i)=>`<button type="button" data-p="${p.k}" aria-pressed="${i===0}">${p.l}</button>`).join('');
segGroup('#prodSeg',b=>{prod=PRODUCTS.find(p=>p.k===b.dataset.p);drawProd();});
function drawProd(){
  const rate=+$('#rate').value;$('#o-rate').textContent=usd(rate);
  const per=rate/prod.per, share=per/prod.price;
  $('#prodOut').innerHTML=`<div><span>Units in one 40-ft box</span><strong>${fmt(prod.per)}</strong></div><div><span>Ocean freight per ${prod.unit}</span><strong class="big">$${per<1?per.toFixed(3):per.toFixed(2)}</strong></div><div><span>Shop price per ${prod.unit}</span><strong>$${prod.price.toFixed(2)}</strong></div><div><span>Freight share of price</span><strong>${(share*100).toFixed(share<0.01?2:1)}%</strong></div>`;
  const W=760,H=46,sea=css('--sea'),line=css('--sunk'),muted=css('--muted');const w=Math.max(2,Math.min(1,share)*(W-2));
  $('#prodBar').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Freight share of shop price"><rect x="0" y="6" width="${W}" height="22" rx="4" fill="${line}" stroke="${css('--line')}"/><rect x="0" y="6" width="${w}" height="22" rx="4" fill="${sea}"/><text x="0" y="44" font-size="11" fill="${muted}">ocean freight</text><text x="${W}" y="44" text-anchor="end" font-size="11" fill="${muted}">rest of the shop price: making it, duties, trucking, the retailer’s margin</text></svg>`;
  $('#prodNote').textContent=(prod.reefer?'Bananas travel in refrigerated boxes, which cost more to ship, but the logic is the same. ':'')+
    (share<0.02?`Even at ${usd(rate)} a box, ocean freight is a rounding error in the price of ${prod.l.toLowerCase()}. That is why goods with low value per kilo, not high-value electronics, feel freight spikes first.`:`At ${usd(rate)} a box, freight starts to matter for ${prod.l.toLowerCase()}. Low-value, bulky goods are where rate spikes hit hardest, as many importers found out in 2021.`);
}
$('#rate').addEventListener('input',drawProd);drawProd();onTheme(drawProd);

/* ---------- lesson 2: growth ---------- */
const SHIPS=[[1956,100,'Ideal-X, a converted tanker (58 boxes of 35 ft)'],[1969,1500,'First generation of purpose-built cellular ships'],[1972,3000,'Large fast ships for the Europe–Asia trade'],[1984,4300,'Last ships sized to fit the old Panama Canal locks'],[1996,6400,'First ships wider than the old Panama locks allowed'],[2006,15000,'Emma Maersk class'],[2013,18300,'Triple-E class'],[2017,21400,'OOCL Hong Kong class'],[2020,24000,'HMM Algeciras class'],[2023,24300,'MSC Irina class, still the size ceiling in 2026']];
const PORTS=[[1980,39],[1990,88],[2000,225],[2010,545],[2015,680],[2019,800],[2023,860],[2025,900]];
let gs='ship';
function drawGrow(){
  const data=gs==='ship'?SHIPS:PORTS;const W=760,H=290,L=64,R=20,T=20,B=34;
  const x0=1950,x1=2027,max=gs==='ship'?26000:1000;
  const x=v=>L+(v-x0)/(x1-x0)*(W-L-R),y=v=>T+(H-T-B)*(1-v/max);
  const line=css('--line'),sea=css('--sea'),ink=css('--ink'),surface=css('--surface');
  let g='';const step=gs==='ship'?5000:250;for(let v=0;v<=max;v+=step)g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="${line}"/><text x="${L-8}" y="${y(v)+4}" text-anchor="end">${fmt(v)}</text>`;
  for(let yr=1960;yr<=2020;yr+=10)g+=`<text x="${x(yr)}" y="${H-12}" text-anchor="middle">${yr}</text>`;
  const p=data.map((d,i)=>(i?'L':'M')+x(d[0])+' '+y(d[1])).join(' ');
  const pts=data.map((d,i)=>`<circle class="gp" data-i="${i}" cx="${x(d[0])}" cy="${y(d[1])}" r="5" fill="${surface}" stroke="${sea}" stroke-width="2" style="cursor:pointer"/>`).join('');
  $('#growChart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Growth chart">${g}<path d="${p}" fill="none" stroke="${sea}" stroke-width="2.5"/>${pts}</svg>`;
  $$('#growChart .gp').forEach(c=>c.addEventListener('click',()=>showGrow(+c.dataset.i)));
  showGrow(data.length-1);
}
function showGrow(i){const d=(gs==='ship'?SHIPS:PORTS)[i];
  $('#growNote').textContent=gs==='ship'?`${d[0]}: about ${fmt(d[1])} TEU. ${d[2]}.`:`${d[0]}: about ${fmt(d[1])} million TEU handled in the world’s ports (each box is counted every time it is lifted on or off a ship, including transhipment).`;}
segGroup('#growSeg',b=>{gs=b.dataset.s;drawGrow();});drawGrow();onTheme(drawGrow);

/* ---------- lesson 3: door-to-door chain ---------- */
const LEGS=[
  ['Stuffing','Factory, Chongqing','The shipper loads and seals the box at its own premises. The weight is verified (VGM) before it can be loaded on a ship.','1 day'],
  ['Barge','Yangtze River','Feeder barges carry boxes about 2,000 km to Shanghai. Trucks are faster but cost more.','5–7 days'],
  ['Export terminal','Shanghai','The box waits in the terminal yard for its ship, usually arriving a few days before the cut-off.','2–5 days'],
  ['Ocean','Shanghai → Rotterdam','A weekly mainline service, with several port calls on the way.','30–40 days'],
  ['Import terminal','Rotterdam','Discharged, cleared by customs and picked up. Long dwell times here cost demurrage.','2–4 days'],
  ['Rail','Rotterdam → Duisburg','A block train carries 80–90 TEU inland. One train replaces dozens of trucks.','1 day'],
  ['Last mile','Duisburg → warehouse','A truck delivers the box, the receiver unpacks it, and the empty box goes back to a depot.','1 day'],
];
let leg=3;
function drawChain(){
  const W=760,H=120,n=LEGS.length,gap=W/n,ink=css('--ink'),muted=css('--muted'),sea=css('--sea'),line=css('--line'),surface=css('--surface');
  let s=`<line x1="${gap/2}" x2="${W-gap/2}" y1="44" y2="44" stroke="${line}" stroke-width="3"/>`;
  LEGS.forEach((L,i)=>{const x=gap/2+i*gap,on=i===leg;
    s+=`<g class="lg" data-i="${i}" style="cursor:pointer" role="button" tabindex="0" aria-label="${L[0]}"><rect x="${x-26}" y="30" width="52" height="28" rx="6" fill="${on?sea:surface}" stroke="${on?sea:line}" stroke-width="1.5"/>
      <rect x="${x-12}" y="38" width="24" height="12" rx="1.5" fill="${on?surface:sea}"/>
      <text x="${x}" y="80" text-anchor="middle" font-size="12" fill="${ink}" font-weight="${on?600:400}">${L[0]}</text><text x="${x}" y="96" text-anchor="middle" font-size="10" fill="${muted}">${L[3]}</text></g>`;});
  $('#chain').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Door-to-door journey" style="min-width:600px">${s}</svg>`;
  $$('#chain .lg').forEach(g=>{const f=()=>{leg=+g.dataset.i;drawChain();};g.addEventListener('click',f);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f();}});});
  const L=LEGS[leg];$('#chainNote').innerHTML=`<strong>${L[0]} · ${L[1]}</strong> (${L[3]}). ${L[2]}`;
}
drawChain();onTheme(drawChain);

/* ---------- lesson 4: lanes ---------- */
const NODES={NA:[150,120,'North America'],LA:[230,285,'Latin America'],EU:[420,95,'Europe'],ME:[520,195,'Middle East & India'],AF:[420,270,'Africa'],AS:[650,135,'Asia'],OC:[690,295,'Oceania']};
const LANES=[
  ['AS','NA','Transpacific',24,6,'Asia’s biggest long-haul market. Eastbound boxes are full of consumer goods; westbound carry paper, farm products and empties.',1,-60],
  ['AS','EU','Asia–Europe',17,7,'Mostly via Suez, or around the Cape when the Red Sea is unsafe. The lane with the biggest ships.'],
  ['EU','NA','Transatlantic',5.5,3,'Shorter and more balanced, with high-value machinery, chemicals and food.'],
  ['AS','ME','Asia–Middle East & India',9,5,'Fast-growing, feeding Gulf hubs such as Jebel Ali and India’s booming ports.'],
  ['AS','LA','Asia–Latin America',7,3,'Manufactured goods south, with fruit, meat and other reefer cargo coming back north.',1,90],
  ['AS','AF','Asia–Africa',4.5,1.5,'Strongly unbalanced, with large flows of empty boxes going back to Asia.'],
  ['AS','OC','Asia–Oceania',3,1.5,'Consumer goods south, with farm produce and empties going back north.'],
  ['EU','ME','Europe–Middle East & India',3.5,2.5,'Connected with the Asia–Europe services through the same canals.'],
  ['EU','AF','Europe–Africa',3,2,'West and North Africa served from European hubs.'],
  ['EU','LA','Europe–Latin America',2.5,2.5,'Reefer-heavy: fruit and meat northbound.'],
  ['NA','LA','North–South Americas',3,2.5,'Growing with nearshoring to Mexico and Central America.'],
  ['AS','AS','Intra-Asia',65,0,'The largest container market by far: short, frequent services moving parts and goods between Asian factories and ports.'],
];
let laneSel=0;
function drawLanes(){
  const W=780,H=340,ink=css('--ink'),muted=css('--muted'),sea=css('--sea'),line=css('--line'),surface=css('--surface'),crane=css('--crane');
  let s=`<rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="${css('--water')}"/>`;
  LANES.forEach((l,i)=>{const [a,b]=[NODES[l[0]],NODES[l[1]]];const tot=l[3]+l[4];const w=Math.min(14,Math.max(2,Math.sqrt(tot)*2.6));const on=i===laneSel;
    if(l[0]===l[1]){s+=`<circle class="ln" data-i="${i}" cx="${a[0]}" cy="${a[1]}" r="20" fill="none" stroke="${on?crane:sea}" stroke-opacity="${on?1:.45}" stroke-width="${w}" style="cursor:pointer"/><text x="${a[0]+30}" y="${a[1]-24}" font-size="10" fill="${muted}">intra-Asia</text>`;return;}
    const st=`fill="none" stroke="${on?crane:sea}" stroke-opacity="${on?1:.45}" stroke-width="${w}" stroke-linecap="round" style="cursor:pointer"`;
    if(l[6]){ // crosses the Pacific: leave the map on the right, re-enter on the left
      s+=`<path class="ln" data-i="${i}" d="M${a[0]} ${a[1]} Q${(a[0]+W)/2} ${a[1]-10} ${W} ${a[1]+l[7]}" ${st} stroke-dasharray="0"/><path class="ln" data-i="${i}" d="M0 ${a[1]+l[7]} Q${b[0]/2} ${b[1]-10} ${b[0]} ${b[1]}" ${st}/>`;
      s+=`<text x="${W-6}" y="${a[1]+l[7]-w/2-4}" text-anchor="end" font-size="10" fill="${muted}">across the Pacific →</text>`;return;}
    const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2-Math.abs(a[0]-b[0])*0.12;
    s+=`<path class="ln" data-i="${i}" d="M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}" ${st}/>`;});
  Object.entries(NODES).forEach(([k,n])=>{s+=`<circle cx="${n[0]}" cy="${n[1]}" r="7" fill="${surface}" stroke="${ink}" stroke-width="1.5"/><text x="${n[0]}" y="${n[1]+(k==='AS'?28:22)}" text-anchor="middle" font-size="12" fill="${ink}">${n[2]}</text>`;});
  $('#lanes').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Schematic map of container trade lanes" style="min-width:600px">${s}</svg>`;
  $$('#lanes .ln').forEach(p=>p.addEventListener('click',()=>{laneSel=+p.dataset.i;drawLanes();}));
  const l=LANES[laneSel];const tot=l[3]+l[4];
  $('#laneOut').innerHTML=l[0]===l[1]?`<div><span>Lane</span><strong>${l[2]}</strong></div><div><span>Full boxes a year</span><strong class="big">~${l[3]}m TEU</strong></div>`:
    `<div><span>Lane</span><strong>${l[2]}</strong></div><div><span>Busy direction</span><strong class="big">~${l[3]}m TEU</strong></div><div><span>Return direction</span><strong>~${l[4]}m TEU</strong></div><div><span>Imbalance</span><strong>${(l[3]/l[4]).toFixed(1)} : 1</strong></div>`;
  $('#laneNote').textContent=l[5];
}
drawLanes();onTheme(drawLanes);
