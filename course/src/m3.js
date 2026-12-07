initPage({
  'slow steaming':'Running ships well below their design speed, typically 14–18 knots instead of 22–25, to save fuel. Lines add ships to each loop to keep weekly departures.',
  'time charter':'A contract to hire a crewed ship for a period. The owner runs the ship; the charterer chooses where it goes and pays fuel and port costs.',
});

/* ---------- hook: size vs limits ---------- */
const DIM=[[1000,150,23,8.5],[2500,207,30,11],[4500,294,32.2,12],[6500,300,40,14],[8500,334,42.8,14.5],[10000,349,45.6,15],[14000,366,51,15.2],[18000,399,59,16],[20000,400,59,16],[24000,400,61.5,16.5]];
function dims(t){for(let i=1;i<DIM.length;i++)if(t<=DIM[i][0]){const a=DIM[i-1],b=DIM[i],f=(t-a[0])/(b[0]-a[0]);return [1,2,3].map(k=>a[k]+(b[k]-a[k])*f);}return DIM.at(-1).slice(1);}
const LIM=[
 {n:'Original Panama locks (1914)',L:294.1,B:32.3,T:12.04},
 {n:'Neopanamax locks (2016)',L:366,B:51.25,T:15.2},
 {n:'Suez Canal',L:1e9,B:77.5,T:20.1,note:'beam over 50 m allowed at reduced draft'},
 {n:'Port with a 14.5 m channel',L:1e9,B:1e9,T:14.5},
 {n:'Older quay crane, 18 rows outreach',rows:18},
 {n:'Megamax quay crane, 24–25 rows',rows:25},
];
let teu=14000;
const rowsOf=B=>Math.floor((B-1.5)/2.5);
function drawSize(){
  const [L,B,T]=dims(teu),rows=rowsOf(B);
  $('#o-teu').textContent=fmt(teu)+' TEU';
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),bad=css('--bad'),hull=css('--hull'),water=css('--water'),crane=css('--crane');
  const W=900,H=230,sx=560/410,ox=20,wl=130;
  let s=`<rect x="0" y="${wl}" width="${W}" height="${H-wl}" fill="${water}"/>`;
  // side view
  const len=L*sx,dr=T*4,fb=Math.max(10,T*2.6);
  s+=`<path d="M${ox} ${wl-fb} L${ox+len-14} ${wl-fb} Q${ox+len} ${wl-fb} ${ox+len} ${wl} L${ox+len-10} ${wl+dr} L${ox+12} ${wl+dr} L${ox} ${wl+dr*0.4} Z" fill="${hull}" opacity=".85"/>`;
  const tiers=Math.min(11,Math.max(3,Math.round(T/1.6)));
  for(let i=0;i<Math.floor(len/9)-4;i++){const x=ox+20+i*9;const h=tiers*4.2*(i<3?0.6:1);s+=`<rect x="${x}" y="${wl-fb-h}" width="8" height="${h}" fill="${sea}" opacity=".75"/>`;}
  const bx=ox+len*(teu>=10000?0.62:0.12);s+=`<rect x="${bx}" y="${wl-fb-tiers*4.2-24}" width="12" height="${tiers*4.2+24}" fill="${ink}"/>`;
  [[294.1,'Panamax 294 m'],[366,'Neopanamax 366 m']].forEach(([m,lab])=>{const x=ox+m*sx;const over=L>m+0.5;
    s+=`<line x1="${x}" y1="20" x2="${x}" y2="${H-10}" stroke="${over?bad:muted}" stroke-dasharray="4 4"/><text x="${x+4}" y="${H-12}" font-size="11" fill="${over?bad:muted}">${lab}</text>`;});
  s+=`<text x="${ox}" y="16" font-size="12" fill="${ink}">${fmt(L)} m long</text>`;
  // cross-section
  const cx=700,cw=180/62,dy=cw*1.6,cfb=fb*0.8;const bw=B*cw,c0=cx+(180-bw)/2;
  s+=`<text x="${cx}" y="16" font-size="12" fill="${ink}">Cross-section</text>`;
  s+=`<path d="M${c0} ${wl-cfb} L${c0+bw} ${wl-cfb} L${c0+bw} ${wl+T*dy-6} Q${c0+bw} ${wl+T*dy} ${c0+bw-6} ${wl+T*dy} L${c0+6} ${wl+T*dy} Q${c0} ${wl+T*dy} ${c0} ${wl+T*dy-6} Z" fill="${hull}" opacity=".85"/>`;
  const cwid=bw/rows;for(let r=0;r<rows;r++)for(let k=0;k<Math.min(tiers,9);k++)s+=`<rect x="${c0+r*cwid+.5}" y="${wl-cfb-(k+1)*5}" width="${cwid-1}" height="4.4" fill="${sea}" opacity=".75"/>`;
  s+=`<text x="${cx+90}" y="${wl-cfb-Math.min(tiers,9)*5-6}" text-anchor="middle" font-size="11" fill="${ink}">${rows} rows across</text>`;
  [[32.3,12.04,'Panamax'],[51.25,15.2,'Neopanamax']].forEach(([lb,lt,lab])=>{const w=lb*cw,x=cx+(180-w)/2,over=B>lb+0.05||T>lt+0.05;
    s+=`<rect x="${x}" y="${wl-cfb-12}" width="${w}" height="${cfb+12+lt*dy}" fill="none" stroke="${over?bad:muted}" stroke-width="1.5" stroke-dasharray="4 3"/>`;});
  s+=`<text x="${cx+90}" y="${H-4}" text-anchor="middle" font-size="10" fill="${muted}">dashed: Panamax and Neopanamax locks</text>`;
  $('#sizeSvg').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ship side view and cross-section against canal limits" style="min-width:640px">${s}</svg>`;
  const idx=Math.pow(teu/4500,-0.35)*100;
  $('#sizeOut').innerHTML=`<div><span>Length × beam</span><strong>${fmt(L)} × ${B.toFixed(1)} m</strong></div><div><span>Draft, fully loaded</span><strong>${T.toFixed(1)} m</strong></div>
   <div><span>Rows across on deck</span><strong>${rows}</strong></div><div><span>Cost per slot, Panamax = 100</span><strong class="big">${Math.round(idx)}</strong></div>`;
  const fit=l=>l.rows?rows<=l.rows:(L<=l.L+0.05&&B<=l.B+0.05&&T<=l.T+0.05);
  $('#fitTable').innerHTML=`<table class="t"><tbody>${LIM.map(l=>{const ok=fit(l);return `<tr><td>${l.n}</td><td style="text-align:right;color:var(${ok?'--good':'--bad'});font-weight:600">${ok?'Fits':'Too big'}</td></tr>`;}).join('')}</tbody></table>`;
  let note;
  if(teu<=4800)note='This is the old Panamax world. For forty years, the 32.3 m width of the 1914 locks capped container ships at about 13 rows across.';
  else if(teu<=14500)note='Too wide for the old Panama locks, but within the Neopanamax limit. The 2016 locks reshaped the Asia–US East Coast trade around ships of this size.';
  else note='Only Suez-route ships are this big. They need deep channels and the largest cranes, so they call at a short list of hub ports, mostly on Asia–Europe.';
  $('#sizeNote').textContent=note+' The cost index assumes daily ship costs grow with size to the power 0.65, a common rule of thumb.';
}
$('#teu').addEventListener('input',e=>{teu=+e.target.value;drawSize();});
drawSize();onTheme(drawSize);

/* ---------- lesson 1: anatomy ---------- */
const PARTS=[
 {k:'Bulbous bow',r:[835,170,60,45],t:'The bulb below the waterline creates a wave that partly cancels the bow wave, which saves fuel at the design speed. Many ships built for 24 knots now sail at 16, so some owners have reshaped or replaced their bulbs.'},
 {k:'Cargo holds',r:[160,112,640,85],t:'Below deck, boxes slide into vertical steel cell guides, like files in a cabinet. They stack without lashing, and a crane driver can drop a box into place without anyone on the deck.'},
 {k:'Hatch covers',r:[160,104,640,8],t:'Steel lids close the holds. Boxes on deck stand on them, so a crane must lift off the deck stack and then the hatch cover before it can reach the cargo below. This is one reason stowage order matters so much (Container 4).'},
 {k:'Deck stacks and lashing bridges',r:[160,40,640,64],t:'On deck, boxes are locked together with twistlocks at each corner and tied down with steel rods. Lashing bridges are raised walkways between bays that let lashers reach the higher tiers. Deck stacks of 9–11 tiers are common on the largest ships.'},
 {k:'Bridge and accommodation',r:[545,0,40,104],t:'On large ships, the bridge sits about a third of the way back from the bow. Placing it there gives the officers a clear view over the boxes ahead, and the space aft can hold more containers. The engine and funnel stay at the stern.'},
 {k:'Engine room and propeller',r:[20,112,140,100],t:'Most container ships have one large slow-speed two-stroke diesel engine that turns a single propeller directly. On the largest ships it can produce more than 50 MW, and the propeller is about 10 m across. Newer ships may also burn LNG or methanol.'},
 {k:'Ballast tanks',r:[160,197,640,14],t:'Tanks in the double bottom and sides take in or pump out seawater. The crew uses them to keep the ship upright, at the right trim and within its stress limits as cargo is loaded and discharged at each port.'},
 {k:'Reefer plugs',r:[60,60,95,44],t:'Refrigerated boxes plug into the ship’s power supply. A large ship may have well over a thousand sockets, mostly near the stern and in some holds, where the crew can reach them for checks.'},
];
let partI=1;
function drawAnat(){
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),hull=css('--hull'),water=css('--water'),crane=css('--crane'),hold=css('--hold');
  const W=900,H=240,wl=160;
  let s=`<rect x="0" y="${wl}" width="${W}" height="${H-wl}" fill="${water}"/>`;
  s+=`<path d="M20 104 L830 104 Q875 108 880 150 L880 170 Q900 182 892 196 Q880 212 850 205 L800 212 L60 212 Q30 205 20 170 Z" fill="${hull}" opacity=".9"/>`;
  s+=`<rect x="160" y="112" width="640" height="85" fill="${hold}"/>`;
  for(let i=0;i<40;i++){const x=163+i*16;for(let k=0;k<6;k++)s+=`<rect x="${x}" y="${116+k*13.5}" width="14" height="12" fill="${sea}" opacity=".55"/>`;}
  for(let h=0;h<8;h++)s+=`<line x1="${160+h*80}" y1="112" x2="${160+h*80}" y2="197" stroke="${hull}" stroke-width="3"/>`;
  s+=`<rect x="160" y="104" width="640" height="8" fill="${ink}" opacity=".35"/>`;
  for(let i=0;i<40;i++){const x=163+i*16;if(x>540&&x<590)continue;for(let k=0;k<5;k++)s+=`<rect x="${x}" y="${92-k*12.5}" width="14" height="11" fill="${sea}" opacity=".85"/>`;}
  for(let h=1;h<8;h++)s+=`<line x1="${160+h*80}" y1="104" x2="${160+h*80}" y2="72" stroke="${ink}" stroke-width="2.5"/>`;
  s+=`<rect x="545" y="10" width="40" height="94" fill="${css('--surface')}" stroke="${ink}"/><rect x="540" y="10" width="50" height="10" fill="${ink}"/>`;
  s+=`<rect x="90" y="40" width="30" height="64" fill="${ink}" opacity=".8"/>`;
  for(let k=0;k<3;k++)for(let i=0;i<2;i++)s+=`<rect x="${125+i*16}" y="${92-k*12.5}" width="14" height="11" fill="${crane}"/>`;
  s+=`<rect x="40" y="130" width="100" height="70" fill="${hold}" stroke="${muted}"/><rect x="65" y="145" width="50" height="40" fill="${muted}"/>`;
  s+=`<ellipse cx="14" cy="185" rx="4" ry="18" fill="${ink}"/><rect x="0" y="165" width="6" height="40" fill="${muted}"/>`;
  s+=`<rect x="160" y="197" width="640" height="14" fill="${css('--port3')}" opacity=".35"/>`;
  PARTS.forEach((p,i)=>{const [x,y,w,h]=p.r;const on=i===partI;
    s+=`<rect class="pt" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}" fill="${on?sea:'transparent'}" fill-opacity="${on?.18:0}" stroke="${on?ink:'transparent'}" stroke-width="2" rx="3" style="cursor:pointer" tabindex="0" role="button" aria-label="${p.k}"/>`;});
  $('#anat').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Side view of a container ship with clickable parts" style="min-width:620px">${s}</svg>`;
  $$('#anat .pt').forEach(r=>{const go=()=>{partI=+r.dataset.i;drawAnat();};r.addEventListener('click',go);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
  const tools=PARTS.map((p,i)=>`<button type="button" aria-pressed="${i===partI}">${p.k}</button>`).join('');
  $('#anatNote').innerHTML=`<strong>${PARTS[partI].k}.</strong> ${PARTS[partI].t}`;
  if(!$('#anatSeg')){const d=document.createElement('div');d.className='seg';d.id='anatSeg';d.setAttribute('role','group');d.setAttribute('aria-label','Ship part');$('#anat').before(d);}
  $('#anatSeg').innerHTML=tools;$$('#anatSeg button').forEach((b,i)=>b.addEventListener('click',()=>{partI=i;drawAnat();}));
}
drawAnat();onTheme(drawAnat);

/* ---------- lesson 2: speed and fuel ---------- */
const sp={v:16,fp:600},NM=11000,DESIGN=[22,220],AUX=6,CO2=3.15,PORT=21;
const fDay=v=>DESIGN[1]*Math.pow(v/DESIGN[0],3)+AUX;
const days=v=>NM/(v*24);
const voyage=v=>fDay(v)*days(v);
const ships=v=>Math.ceil((2*days(v)+PORT)/7);
function drawSpd(){
  $('#o-spd').textContent=sp.v+' kn';$('#o-fp').textContent=usd(sp.fp);
  const v=sp.v,f=voyage(v),ref=voyage(22);
  $('#spdOut').innerHTML=`<div><span>Fuel per day</span><strong>${fmt(fDay(v))} t</strong></div><div><span>Days at sea</span><strong>${days(v).toFixed(1)}</strong></div>
   <div><span>Fuel for the voyage</span><strong class="big">${fmt(Math.round(f/10)*10)} t</strong></div><div><span>Fuel bill</span><strong>${usd(Math.round(f*sp.fp/1000)*1000)}</strong></div>
   <div><span>CO₂ emitted</span><strong>${fmt(Math.round(f*CO2/10)*10)} t</strong></div><div><span>Ships for a weekly loop</span><strong>${ships(v)}</strong></div>`;
  const W=760,H=240,l=60,r=20,t=16,b=36,v0=12,v1=23,ymax=voyage(23)*1.05;
  const X=x=>l+(x-v0)/(v1-v0)*(W-l-r),Y=y=>t+(1-y/ymax)*(H-t-b);
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),crane=css('--crane');
  let s='';for(let y=0;y<=ymax;y+=1000){s+=`<line x1="${l}" x2="${W-r}" y1="${Y(y)}" y2="${Y(y)}" stroke="${line}"/><text x="${l-8}" y="${Y(y)+4}" text-anchor="end" font-size="11" fill="${muted}">${fmt(y)}</text>`;}
  for(let x=12;x<=23;x+=1)s+=`<text x="${X(x)}" y="${H-b+16}" text-anchor="middle" font-size="11" fill="${muted}">${x}</text>`;
  s+=`<text x="${W-r}" y="${H-4}" text-anchor="end" font-size="11" fill="${muted}">knots</text><text x="${l}" y="10" font-size="11" fill="${muted}">tonnes of fuel per voyage</text>`;
  let d='';for(let x=v0;x<=v1+1e-9;x+=0.25)d+=(d?'L':'M')+X(x).toFixed(1)+' '+Y(voyage(x)).toFixed(1);
  s+=`<path d="${d}" fill="none" stroke="${sea}" stroke-width="2.5"/>`;
  s+=`<line x1="${X(v)}" x2="${X(v)}" y1="${t}" y2="${H-b}" stroke="${muted}" stroke-dasharray="3 3"/><circle cx="${X(v)}" cy="${Y(f)}" r="5" fill="${crane}" stroke="${ink}"/>`;
  s+=`<text x="${X(v)+(v>20?-8:8)}" y="${Y(f)+22}" text-anchor="${v>20?'end':'start'}" font-size="12" fill="${ink}">${ships(v)} ships needed</text>`;
  $('#spdChart').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Fuel per voyage against speed" style="min-width:520px">${s}</svg>`;
  const saved=1-f/ref;
  $('#spdNote').textContent=v<22?`Compared with full speed (22 kn), this voyage burns ${Math.round(saved*100)}% less fuel, but the loop needs ${ships(v)-ships(22)} more ship${ships(v)-ships(22)===1?'':'s'} to keep a weekly departure. Slow steaming pays when fuel is expensive and spare ships are cheap.`
    :'At design speed the ship is fastest and the loop needs the fewest ships, but fuel per voyage is at its highest.';
}
['spd','fp'].forEach(id=>$('#'+id).addEventListener('input',e=>{sp[id==='spd'?'v':'fp']=+e.target.value;drawSpd();}));
drawSpd();onTheme(drawSpd);

/* ---------- lesson 3: own vs charter ---------- */
const ow={price:120,rate:6,opex:10000,hire:50000},LIFE=25;
function drawOwn(){
  $('#o-price').textContent='$'+ow.price+'m';$('#o-rate').textContent=ow.rate+'%';$('#o-opex').textContent=usd(ow.opex);$('#o-hire').textContent=usd(ow.hire);
  const r=ow.rate/100,cap=ow.price*1e6*r/(1-Math.pow(1+r,-LIFE))/365,own=cap+ow.opex,diff=ow.hire-own;
  $('#ownOut').innerHTML=`<div><span>Capital cost per day (25 yrs)</span><strong>${usd(cap)}</strong></div><div><span>Owning, all-in per day</span><strong class="big">${usd(own)}</strong></div>
   <div><span>Chartering per day</span><strong>${usd(ow.hire)}</strong></div><div><span>Charter premium a year</span><strong style="color:var(${diff>0?'--bad':'--good'})">${diff>=0?'+':''}${usd(diff*365)}</strong></div>`;
  const W=760,H=110,x0=110,max=Math.max(own,ow.hire)*1.1,sc=(W-x0-20)/max;
  const sea=css('--sea'),crane=css('--crane'),ink=css('--ink'),muted=css('--muted'),p3=css('--port3');
  $('#ownBar').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Daily cost of owning against chartering" style="min-width:460px">
   <text x="0" y="24" font-size="12" fill="${ink}">Own</text><rect x="${x0}" y="10" width="${cap*sc}" height="22" fill="${sea}"/><rect x="${x0+cap*sc}" y="10" width="${ow.opex*sc}" height="22" fill="${crane}"/>
   <text x="0" y="62" font-size="12" fill="${ink}">Charter</text><rect x="${x0}" y="48" width="${ow.hire*sc}" height="22" fill="${p3}"/>
   <rect x="${x0}" y="${H-22}" width="10" height="10" fill="${sea}"/><text x="${x0+16}" y="${H-13}" font-size="11" fill="${muted}">Capital</text>
   <rect x="${x0+90}" y="${H-22}" width="10" height="10" fill="${crane}"/><text x="${x0+106}" y="${H-13}" font-size="11" fill="${muted}">Running costs</text>
   <rect x="${x0+230}" y="${H-22}" width="10" height="10" fill="${p3}"/><text x="${x0+246}" y="${H-13}" font-size="11" fill="${muted}">Daily hire (includes the owner’s running costs and profit)</text></svg>`;
  $('#ownNote').textContent=diff>0?`At this hire rate, chartering costs ${usd(diff)} a day more than owning. Lines pay that premium for flexibility: in a downturn a chartered ship can be handed back, while an owned one keeps costing its capital charge.`
    :`Charter rates are below the cost of owning, which happens in weak markets. Owners then lose money, lines charter cheaply, and few new ships get ordered until the market turns.`;
}
['price','rate','opex','hire'].forEach(id=>$('#'+id).addEventListener('input',e=>{ow[id]=+e.target.value;drawOwn();}));
drawOwn();onTheme(drawOwn);
