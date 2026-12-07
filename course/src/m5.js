initPage({
  'SOLAS':'The International Convention for the Safety of Life at Sea, the main IMO treaty on ship safety. Chapter VI covers cargo, including the container weight rule.',
  'VGM':'Verified gross mass: the total weight of a packed container, including its own tare weight, confirmed by the shipper before loading.',
  'CTU Code':'IMO/ILO/UNECE Code of Practice for Packing of Cargo Transport Units (2014). Not a treaty, but the reference that regulators, insurers and courts use.',
});

/* ---------- hook: door markings + check digit ---------- */
const SER='050001',CD=isoCheck('XCSU'+SER);
const MARKS=[
 {k:'owner',r:[272,22,66,28],t:'<strong>Owner code and category.</strong> Three letters registered with the BIC in Paris identify the owner. The fourth letter is the equipment category: U for a freight container, J for detachable equipment such as a generator set, and Z for a trailer or chassis.'},
 {k:'serial',r:[340,22,90,28],t:'<strong>Serial number.</strong> Six digits that the owner assigns. With the owner code, they give every box in the world a unique identity.'},
 {k:'check',r:[430,20,28,32],t:'<strong>Check digit.</strong> Calculated from the other ten characters. If anyone mistypes a letter or swaps two digits, the check digit almost always fails, so terminals and customs systems catch the error at once.'},
 {k:'type',r:[374,58,100,26],t:'<strong>Size and type code.</strong> 45G1 reads as: 4 = 40 feet long, 5 = 9 ft 6 in high (a high cube), G1 = general-purpose box with vents. A standard-height 20-footer is 22G1, and a 40-foot high-cube reefer is 45R1.'},
 {k:'weights',r:[34,160,170,78],t:'<strong>Weight ratings.</strong> Max gross is the most the loaded box may weigh, which is 30,480 kg for most modern boxes and higher for some. Tare is the empty box. Payload is the difference: the most cargo it can legally carry.'},
 {k:'csc',r:[34,300,120,72],t:'<strong>CSC safety approval plate.</strong> Under the 1972 Convention for Safe Containers, every box carries a plate showing its approval, date of manufacture and tested loads. It must also be examined periodically, either every 30 months or under a continuous examination programme.'},
 {k:'corner',r:[8,8,30,30],t:'<strong>Corner castings.</strong> The eight steel corner fittings are the only points a crane spreader, twistlock or chassis grips. Their size and spacing are standardised by ISO, which is what makes every box fit every crane and ship.'},
 {k:'bars',r:[192,94,138,322],t:'<strong>Locking bars and seal.</strong> The doors close with vertical bars that turn into the frame. After packing, the shipper adds a numbered high-security seal, and its number goes on the shipping documents.'},
];
let markI=2;
function drawDoor(){
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),surface=css('--surface'),crane=css('--crane');
  const W=520,H=440;let s=`<rect x="8" y="8" width="${W-16}" height="${H-16}" fill="${sea}" rx="4"/>`;
  for(let x=24;x<W-16;x+=14)s+=`<line x1="${x}" y1="12" x2="${x}" y2="${H-12}" stroke="#000" stroke-opacity=".08"/>`;
  s+=`<line x1="${W/2}" y1="8" x2="${W/2}" y2="${H-8}" stroke="#000" stroke-opacity=".35" stroke-width="2"/>`;
  [[8,8],[W-38,8],[8,H-38],[W-38,H-38]].forEach(([x,y])=>s+=`<rect x="${x}" y="${y}" width="30" height="30" fill="#000" fill-opacity=".35" rx="2"/>`);
  [206,236,286,316].forEach(x=>s+=`<rect x="${x-4}" y="100" width="8" height="${H-130}" fill="#fff" fill-opacity=".55" rx="3"/>`);
  const tx='#fff';
  s+=`<text x="278" y="44" font-size="22" font-weight="600" fill="${tx}">XCSU</text><text x="345" y="44" font-size="22" font-weight="600" fill="${tx}">${SER}</text>
    <rect x="433" y="22" width="22" height="28" fill="none" stroke="${tx}" stroke-width="2"/><text x="444" y="44" text-anchor="middle" font-size="22" font-weight="600" fill="${tx}">${CD}</text>
    <text x="380" y="78" font-size="20" font-weight="600" fill="${tx}">45G1</text>`;
  s+=`<g font-size="12" fill="${tx}"><text x="40" y="176">MAX GROSS  30,480 KG</text><text x="40" y="194">TARE        3,880 KG</text><text x="40" y="212">MAX PAYLOAD 26,600 KG</text><text x="40" y="230">CUBE        76.3 CU.M</text></g>`;
  s+=`<rect x="40" y="306" width="108" height="60" fill="#fff" fill-opacity=".8" rx="3"/><g font-size="8" fill="#333"><text x="46" y="320">CSC SAFETY APPROVAL</text><text x="46" y="334">MFD 03/2024</text><text x="46" y="348">ALLOW STACK 216,000 KG</text><text x="46" y="360">ACEP</text></g>`;
  MARKS.forEach((m,i)=>{const [x,y,w,h]=m.r,on=i===markI;s+=`<rect class="mk" data-i="${i}" x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="transparent" stroke="${on?crane:'transparent'}" stroke-width="3" style="cursor:pointer" tabindex="0" role="button" aria-label="${m.k}"/>`;});
  $('#door').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Container doors with markings">${s}</svg>`;
  $$('#door .mk').forEach(r=>{const go=()=>{markI=+r.dataset.i;drawDoor();};r.addEventListener('click',go);r.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
  $('#markNote').innerHTML=MARKS[markI].t;
}
const VAL=c=>/[0-9]/.test(c)?+c:ISO_MAP[c];
function checkCN(){
  const raw=$('#cn').value.toUpperCase().replace(/[^A-Z0-9]/g,'');
  const out=$('#cnOut'),steps=$('#cnSteps');
  if(!/^[A-Z]{3}[UJZ][0-9]{6}[0-9]?$/.test(raw)){out.innerHTML=`<div><span>Format</span><strong class="txt">Needs 3 letters, then U, J or Z, then 6 digits and the check digit</strong></div>`;steps.innerHTML='';return;}
  const base=raw.slice(0,10),want=isoCheck(base),given=raw.length===11?+raw[10]:null;
  const ok=given===null?null:given===want;
  out.innerHTML=`<div><span>Owner code + category</span><strong>${base.slice(0,3)} ${base[3]}</strong></div><div><span>Serial</span><strong>${base.slice(4)}</strong></div>
    <div><span>Check digit</span><strong style="color:${ok===null?'var(--ink)':ok?'var(--good)':'var(--bad)'}">${ok===null?want:ok?given+' ✓':given+' ✗ (should be '+want+')'}</strong></div>`;
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea');
  const cw=46,W=10*cw+10,H=118;let s='',sum=0;
  [...base].forEach((c,i)=>{const v=VAL(c),p=v*2**i;sum+=p;const x=5+i*cw;
    s+=`<rect x="${x}" y="2" width="${cw-4}" height="24" rx="3" fill="none" stroke="${line}"/><text x="${x+(cw-4)/2}" y="19" text-anchor="middle" font-size="14" fill="${ink}" font-weight="600">${c}</text>
      <text x="${x+(cw-4)/2}" y="44" text-anchor="middle" font-size="11" fill="${muted}">${v}×${2**i}</text><text x="${x+(cw-4)/2}" y="62" text-anchor="middle" font-size="12" fill="${ink}">${p}</text>`;});
  s+=`<text x="5" y="90" font-size="12" fill="${ink}">Sum ${fmt(sum)} · ÷ 11 leaves ${sum%11}${sum%11===10?' → 0':''} → check digit <tspan font-weight="700" fill="${sea}">${want}</tspan></text>
     <text x="5" y="110" font-size="11" fill="${muted}">Letters count 10–38, skipping multiples of 11.</text>`;
  steps.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Check digit calculation" style="min-width:420px">${s}</svg>`;
}
$('#cn').value=`XCSU ${SER} ${CD}`;
$('#cn').addEventListener('input',checkCN);
drawDoor();checkCN();onTheme(()=>{drawDoor();checkCN();});

/* ---------- lesson 1: weigh out vs cube out ---------- */
const BOX=[['20′ standard',5.90,2.35,2.39,2.2,30.48],['40′ standard',12.03,2.35,2.39,3.75,30.48],['40′ high cube',12.03,2.35,2.70,3.9,30.48],['45′ high cube',13.56,2.35,2.70,4.8,30.48],['40′ reefer high cube',11.58,2.29,2.55,4.6,34]];
const CARGO=[['Furniture',150],['Garments',250],['Plastic toys',180],['Paper reels',650],['Wine in cartons',700],['Ceramic tiles',1900]];
const fit={dens:300,eff:85,road:30};
function drawFit(){
  $('#o-dens').textContent=fmt(fit.dens);$('#o-eff').textContent=fit.eff+'%';$('#o-road').textContent=fit.road>=30?'none':fit.road+' t gross';
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),crane=css('--crane');
  const W=760,rowH=56,H=BOX.length*rowH+30,x0=170,bw=W-x0-140;let s='';
  const res=BOX.map(([n,l,w,h,tare,mg])=>{const vol=l*w*h,use=vol*fit.eff/100,cap=Math.min(mg,fit.road>=30?mg:fit.road)-tare;
    const byVol=use*fit.dens/1000,load=Math.min(byVol,cap);return {n,vol,use,cap,load,wPct:load/cap,vPct:load/(fit.dens/1000)/use,lim:byVol>cap?'weight':'space'};});
  res.forEach((r,i)=>{const y=10+i*rowH;
    s+=`<text x="0" y="${y+14}" font-size="12" fill="${ink}" font-weight="500">${r.n}</text><text x="0" y="${y+30}" font-size="11" fill="${muted}">${r.vol.toFixed(1)} m³ · ${r.cap.toFixed(1)} t max</text>`;
    s+=`<rect x="${x0}" y="${y}" width="${bw}" height="14" fill="${line}"/><rect x="${x0}" y="${y}" width="${bw*Math.min(1,r.wPct)}" height="14" fill="${crane}"/>`;
    s+=`<rect x="${x0}" y="${y+18}" width="${bw}" height="14" fill="${line}"/><rect x="${x0}" y="${y+18}" width="${bw*Math.min(1,r.vPct)}" height="14" fill="${sea}"/>`;
    s+=`<text x="${x0+bw+10}" y="${y+12}" font-size="12" fill="${ink}">${r.load.toFixed(1)} t</text><text x="${x0+bw+10}" y="${y+30}" font-size="11" fill="${r.lim==='weight'?crane:sea}">${r.lim==='weight'?'weighs out':'cubes out'}</text>`;});
  s+=`<rect x="${x0}" y="${H-14}" width="10" height="10" fill="${crane}"/><text x="${x0+16}" y="${H-5}" font-size="11" fill="${muted}">weight limit used</text><rect x="${x0+150}" y="${H-14}" width="10" height="10" fill="${sea}"/><text x="${x0+166}" y="${H-5}" font-size="11" fill="${muted}">space used</text>`;
  $('#fitBars').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight and space used in each box type" style="min-width:560px">${s}</svg>`;
  const r20=res[0],r40=res[2];const per=(r)=>r.load/(r.n.startsWith('20')?1:2);
  $('#fitNote').textContent=`At ${fmt(fit.dens)} kg/m³, ${r40.lim==='space'?'a 40′ high cube fills up before it gets heavy':'even a 40′ high cube hits its weight limit first'}. A 20′ box carries ${r20.load.toFixed(1)} t (${r20.load.toFixed(1)} t per TEU) and a 40′ high cube ${r40.load.toFixed(1)} t (${per(r40).toFixed(1)} t per TEU). `+
    (fit.dens>800?'Dense cargo goes in 20-footers: a 40-footer would carry hardly more weight and take twice the slot.':'Light cargo goes in high cubes: the extra 30 cm of height is pure payload.')+(fit.road<30?' The road limit lowers what every box can take, which is why inland weight rules shape how shippers load.':'');
}
$('#cargoSeg').innerHTML=CARGO.map(c=>`<button type="button" aria-pressed="${c[1]===300}">${c[0]} · ${c[1]} kg/m³</button>`).join('');
segGroup('#cargoSeg',b=>{const c=CARGO[$$('#cargoSeg button').indexOf(b)];fit.dens=c[1];$('#dens').value=c[1];drawFit();});
$('#dens').addEventListener('input',e=>{fit.dens=+e.target.value;$$('#cargoSeg button').forEach(x=>x.setAttribute('aria-pressed',false));drawFit();});
['eff','road'].forEach(id=>$('#'+id).addEventListener('input',e=>{fit[id]=+e.target.value;drawFit();}));
drawFit();onTheme(drawFit);

/* ---------- lesson 2: VGM method 2 ---------- */
const vg={ctn:720,ckg:18.5,pal:20,dun:120,decl:14,tol:5},TARE=3750;
function drawVGM(){
  $('#o-ctn').textContent=fmt(vg.ctn);$('#o-ckg').textContent=vg.ckg;$('#o-pal').textContent=vg.pal;$('#o-dun').textContent=vg.dun;$('#o-decl').textContent=vg.decl.toFixed(1)+' t';$('#o-tol').textContent='± '+vg.tol+'%';
  const parts=[['Cartons',vg.ctn*vg.ckg,css('--sea')],['Pallets',vg.pal*22,css('--crane')],['Dunnage',vg.dun,css('--port3')],['Box tare',TARE,css('--hull')]];
  const cargo=parts.slice(0,3).reduce((a,p)=>a+p[1],0),vgm=cargo+TARE,decl=vg.decl*1000,dev=(vgm-decl)/decl;
  const within=Math.abs(dev)<=vg.tol/100,over=vgm>30480;
  $('#vgmOut').innerHTML=`<div><span>Cargo and packing</span><strong>${fmt(cargo)} kg</strong></div><div><span>Box tare (40′ standard)</span><strong>${fmt(TARE)} kg</strong></div>
    <div><span>Verified gross mass</span><strong class="big">${fmt(vgm)} kg</strong></div><div><span>Difference from booking</span><strong style="color:var(${within?'--good':'--bad'})">${dev>=0?'+':''}${(dev*100).toFixed(1)}%</strong></div>`;
  const W=760,H=96,max=Math.max(vgm,decl*(1+vg.tol/100),30480)*1.04,sc=(W-20)/max;let x=10,s='';
  parts.forEach(([n,v,c])=>{s+=`<rect x="${x}" y="14" width="${v*sc}" height="26" fill="${c}"/>`;if(v*sc>60)s+=`<text x="${x+6}" y="31" font-size="11" fill="#fff">${n}</text>`;x+=v*sc;});
  const ink=css('--ink'),muted=css('--muted'),bad=css('--bad');
  const dl=10+decl*(1-vg.tol/100)*sc,dh=10+decl*(1+vg.tol/100)*sc;
  s+=`<rect x="${dl}" y="8" width="${dh-dl}" height="38" fill="${ink}" fill-opacity=".08" stroke="${ink}" stroke-dasharray="3 3"/><text x="${10+decl*sc}" y="62" text-anchor="middle" font-size="11" fill="${ink}">booked ${vg.decl.toFixed(1)} t ± ${vg.tol}%</text>`;
  s+=`<line x1="${10+30480*sc}" x2="${10+30480*sc}" y1="4" y2="${H-14}" stroke="${bad}"/><text x="${10+30480*sc-4}" y="${H-4}" text-anchor="end" font-size="11" fill="${bad}">max gross 30,480 kg</text>`;
  $('#vgmBar').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Verified gross mass build-up against the booked weight" style="min-width:520px">${s}</svg>`;
  let note;
  if(over)note='Over the box’s maximum gross mass. The terminal will refuse it, and some cargo has to come out.';
  else if(!within&&Math.abs(cargo-decl)<=decl*vg.tol/100)note='The booking figure matches the cargo alone. A very common mistake is to forget the box’s own tare weight, but the VGM must include it.';
  else if(!within)note='Outside the tolerance. The box will not be loaded until the shipper submits a corrected VGM, and it may miss its ship.';
  else note='Within tolerance. The shipper signs the VGM and sends it to the carrier and terminal before the cut-off, usually by electronic message.';
  $('#vgmNote').textContent=note+' SOLAS sets no tolerance itself; each national authority decides how to enforce it.';
}
['ctn','ckg','pal','dun','decl','tol'].forEach(id=>$('#'+id).addEventListener('input',e=>{vg[id]=+e.target.value;drawVGM();}));
drawVGM();onTheme(drawVGM);

/* ---------- lesson 3: floor loading ---------- */
const STEP=[0,1,2,4,6],N=10,SEC=1.2,PAY=26.7;
let floor=[2,2,2,2,2,2,2,2,2,2];
function drawFloor(){
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),sea=css('--sea'),bad=css('--bad'),good=css('--good'),crane=css('--crane');
  const W=760,H=170,x0=40,fw=W-80,sw=fw/N;
  const tot=floor.reduce((a,b)=>a+b,0),cog=tot?floor.reduce((a,w,i)=>a+w*(i+.5)*SEC,0)/tot:6,front=floor.slice(0,5).reduce((a,b)=>a+b,0),share=tot?Math.max(front,tot-front)/tot:0.5;
  let s=`<rect x="${x0}" y="30" width="${fw}" height="90" fill="none" stroke="${ink}" stroke-width="2"/><text x="${x0}" y="20" font-size="11" fill="${muted}">front wall</text><text x="${x0+fw}" y="20" text-anchor="end" font-size="11" fill="${muted}">doors</text>`;
  floor.forEach((w,i)=>{const x=x0+i*sw,h=w/6*86;s+=`<g class="sec" data-i="${i}" style="cursor:pointer" tabindex="0" role="button" aria-label="Section ${i+1}, ${w} tonnes"><rect x="${x+1}" y="31" width="${sw-2}" height="88" fill="transparent"/><rect x="${x+3}" y="${118-h}" width="${sw-6}" height="${h}" fill="${w>=6?crane:sea}" rx="2"/><text x="${x+sw/2}" y="138" text-anchor="middle" font-size="12" fill="${ink}">${w} t</text></g>`;});
  s+=`<line x1="${x0+fw/2}" x2="${x0+fw/2}" y1="26" y2="124" stroke="${muted}" stroke-dasharray="4 3"/>`;
  const cx=x0+cog/(N*SEC)*fw,col=share<=0.6?good:share<=0.7?crane:bad;
  s+=`<path d="M${cx} 150 l-8 14 h16 z" fill="${col}"/><text x="${cx+12}" y="164" font-size="11" fill="${col}">centre of gravity</text>`;
  $('#floor').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Floor of a 40-foot container with cargo weights per section" style="min-width:560px">${s}</svg>`;
  $$('#floor .sec').forEach(g=>{const go=()=>{const i=+g.dataset.i;floor[i]=STEP[(STEP.indexOf(floor[i])+1)%STEP.length];drawFloor();};g.addEventListener('click',go);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});});
  const off=cog-6;
  $('#floorOut').innerHTML=`<div><span>Cargo weight</span><strong style="color:var(${tot>PAY?'--bad':'--ink'})">${tot} t of ${PAY}</strong></div><div><span>Front half / door half</span><strong>${tot?Math.round(front/tot*100):0}% / ${tot?Math.round((tot-front)/tot*100):0}%</strong></div>
    <div><span>Centre of gravity</span><strong>${Math.abs(off)<0.05?'centred':(Math.abs(off).toFixed(1)+' m toward '+(off<0?'front':'doors'))}</strong></div>`;
  let n;
  if(tot>PAY)n='Over the payload. Take weight out before anything else.';
  else if(!tot)n='Empty. Tap sections to load them.';
  else if(share>0.7)n='Badly off-centre. On a chassis this overloads one end, and a spreader lifting the box will tilt. Repack or move heavy items toward the middle.';
  else if(share>0.6)n='Borderline. Shift some weight toward the middle of the box.';
  else n='Well balanced. The box will lift level and spread its weight evenly over the trailer axles.';
  if(floor.some(w=>w>=6))n+=' A 6 t load on 1.2 m of floor is a heavy point load: spread it on timber beams and check the box’s floor rating.';
  $('#floorNote').textContent=n;
}
$('#pk-even').addEventListener('click',()=>{floor=Array(N).fill(2);drawFloor();});
$('#pk-door').addEventListener('click',()=>{floor=[0,0,1,1,1,2,4,4,6,6];drawFloor();});
$('#pk-clear').addEventListener('click',()=>{floor=Array(N).fill(0);drawFloor();});
drawFloor();onTheme(drawFloor);
