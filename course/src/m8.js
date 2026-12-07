initPage({
  'VSA':'Vessel-sharing agreement: carriers jointly run a service, each supplying ships in proportion to the slots it takes. Customers contract with their own carrier.',
});

/* ---------- hook: merge and HHI ---------- */
const CAR=[['MSC',21.6],['Maersk',13.8],['CMA CGM',12.7],['COSCO',10.6],['Hapag-Lloyd',7.0],['ONE',6.3],['Evergreen',5.9],['HMM',3.1],['Yang Ming',2.2],['ZIM',2.1]];
const OTHERS=100-CAR.reduce((a,c)=>a+c[1],0);
let groups=CAR.map((c,i)=>[i]);let pick=null;
const gShare=g=>g.reduce((a,i)=>a+CAR[i][1],0);
const gName=g=>g.map(i=>CAR[i][0]).join(' + ');
const hhiOf=gs=>gs.reduce((a,g)=>a+gShare(g)**2,0)+OTHERS*0.5; // others: many small lines, each well under 1%
function drawM(){
  const sorted=[...groups].sort((a,b)=>gShare(b)-gShare(a));
  $('#mSeg').innerHTML=groups.map((g,k)=>`<button type="button" data-k="${k}" aria-pressed="${pick===k}">${gName(g)} · ${gShare(g).toFixed(1)}%</button>`).join('');
  $$('#mSeg button').forEach(b=>b.addEventListener('click',()=>{const k=+b.dataset.k;
    if(pick===null){pick=k;}else if(pick===k){pick=null;}else{const a=groups[pick],c=groups[k];groups=groups.filter((_,j)=>j!==pick&&j!==k);groups.push([...a,...c]);pick=null;}drawM();}));
  const cols=[css('--sea'),css('--crane'),css('--port3'),css('--good'),css('--bad'),css('--hull')];
  const W=760,H=74;let x=0,s='';const sc=W/100;
  sorted.forEach((g,i)=>{const w=gShare(g)*sc;s+=`<rect x="${x}" y="0" width="${w-1}" height="34" fill="${cols[i%cols.length]}" opacity="${g.length>1?1:.75}"/>`;if(w>48)s+=`<text x="${x+5}" y="21" font-size="11" fill="#fff">${g.length>1?'Merged':CAR[g[0]][0]}</text>`;x+=w;});
  s+=`<rect x="${x}" y="0" width="${W-x}" height="34" fill="${css('--line')}"/><text x="${x+5}" y="21" font-size="11" fill="${css('--muted')}">Others</text>`;
  const top4=sorted.slice(0,4).reduce((a,g)=>a+gShare(g),0);
  s+=`<line x1="${top4*sc}" x2="${top4*sc}" y1="0" y2="48" stroke="${css('--ink')}" stroke-width="2"/><text x="${top4*sc}" y="64" text-anchor="middle" font-size="11" fill="${css('--ink')}">top 4: ${top4.toFixed(1)}%</text>`;
  $('#shareBar').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Market share bar by operator" style="min-width:520px">${s}</svg>`;
  const base=hhiOf(CAR.map((c,i)=>[i])),h=hhiOf(groups),d=h-base;
  $('#hhiOut').innerHTML=`<div><span>HHI, global capacity</span><strong class="big">${fmt(h)}</strong></div><div><span>Change from mergers</span><strong style="color:var(${d>100?'--bad':'--ink'})">${d>0?'+':''}${fmt(d)}</strong></div>
    <div><span>Top 4 share</span><strong>${top4.toFixed(1)}%</strong></div><div><span>Largest operator</span><strong>${gShare(sorted[0]).toFixed(1)}%</strong></div>`;
  let n;
  if(pick!==null)n=`${gName(groups[pick])} selected. Now pick a second line to merge with it, or tap it again to cancel.`;
  else if(d===0)n='The HHI adds up the squared market shares of every firm. Shared out across ten equal firms it would be 1,000; with a single monopolist it would be 10,000. Tap two lines to merge them.';
  else n=`Under the US merger guidelines, a market above 1,800 counts as highly concentrated, and an increase of more than 100 points in such a market is presumed to harm competition. Globally the industry is ${h>1800?'now above':'still below'} that line. On a single trade lane, where only some lines compete, the same merger would score far higher.`;
  $('#hhiNote').textContent=n;
}
$('#mReset').addEventListener('click',()=>{groups=CAR.map((c,i)=>[i]);pick=null;drawM();});
drawM();onTheme(drawM);

/* ---------- lesson 1: alliances ---------- */
const AL=[
 {k:'Gemini Cooperation',m:['Maersk','Hapag-Lloyd'],t:'Started in February 2025. Instead of calling at many ports on each long loop, it runs fewer, faster mainline services between its own hub terminals and feeds smaller ports with shuttles. Its pitch to customers is reliability: it promised more than 90% of ships on time.'},
 {k:'Ocean Alliance',m:['CMA CGM','COSCO','Evergreen'],t:'Formed in 2017 and the largest grouping by capacity. Its members have extended it to 2032. It runs a classic multi-port network and is strongest on the transpacific and Asia–Europe.'},
 {k:'Premier Alliance',m:['ONE','HMM','Yang Ming'],t:'The successor of THE Alliance after Hapag-Lloyd left to join Maersk. With less capacity of its own, it buys and swaps slots with MSC on Asia–North Europe.'},
 {k:'MSC alone',m:['MSC'],t:'The 2M agreement with Maersk ended in January 2025. As the largest line, MSC now has enough ships to run its own network, adding slot deals where it lacks coverage.'},
];
let alI=0;
function drawAl(){
  const share=n=>CAR.find(c=>c[0]===n)[1];
  const tots=AL.map(a=>a.m.reduce((s,n)=>s+share(n),0)),rest=100-tots.reduce((a,b)=>a+b,0);
  const cols=[css('--sea'),css('--port3'),css('--crane'),css('--good')];
  const W=760,H=60,sc=W/100;let x=0,s='';
  AL.forEach((a,i)=>{const w=tots[i]*sc,on=i===alI;s+=`<rect x="${x}" y="4" width="${w-2}" height="30" fill="${cols[i]}" opacity="${on?1:.35}" stroke="${on?css('--ink'):'none'}" stroke-width="2"/><text x="${x+5}" y="24" font-size="11" fill="#fff">${tots[i].toFixed(1)}%</text><text x="${x+2}" y="52" font-size="11" fill="${on?css('--ink'):css('--muted')}">${a.k}</text>`;x+=w;});
  s+=`<rect x="${x}" y="4" width="${W-x}" height="30" fill="${css('--line')}"/><text x="${x+5}" y="24" font-size="11" fill="${css('--muted')}">${rest.toFixed(0)}% others</text>`;
  $('#alBar').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Share of world fleet by alliance" style="min-width:560px">${s}</svg>`;
  const a=AL[alI];$('#alNote').innerHTML=`<strong>${a.k}</strong> (${a.m.join(', ')}). ${a.t}`;
}
$('#alSeg').innerHTML=AL.map((a,i)=>`<button type="button" aria-pressed="${i===0}">${a.k}</button>`).join('');
segGroup('#alSeg',b=>{alI=$$('#alSeg button').indexOf(b);drawAl();});
drawAl();onTheme(drawAl);

const vs={np:1,vol:9000,use:'size'},LF=0.85,MAXS=24000,PER_LOOP=12;
function drawVSA(){
  $('#o-np').textContent=vs.np;$('#o-vol').textContent=fmt(vs.vol)+' TEU';
  const alone=Math.min(MAXS,vs.vol/LF);
  let loops,size;
  if(vs.use==='size'){const tot=vs.np*vs.vol/LF;loops=Math.ceil(tot/MAXS);size=tot/loops;}else{loops=vs.np;size=Math.min(MAXS,vs.vol/LF);}
  const idx=Math.pow(size/alone,-0.35)*100;
  $('#vsaOut').innerHTML=`<div><span>Weekly loops offered</span><strong>${loops}</strong></div><div><span>Ship size</span><strong>${fmt(Math.round(size/500)*500)} TEU</strong></div>
    <div><span>Ships each partner supplies</span><strong>${(loops*PER_LOOP/vs.np).toFixed(1)}</strong></div><div><span>Cost per slot, alone = 100</span><strong class="big">${Math.round(idx)}</strong></div>`;
  const W=760,H=50+loops*26,ink=css('--ink'),muted=css('--muted'),sea=css('--sea'),cols=[css('--sea'),css('--port3'),css('--crane'),css('--good')];
  const AS=['Shanghai','Ningbo','Busan','Xiamen','Shenzhen','Singapore','Tanjung Pelepas','Qingdao'],EU=['Rotterdam','Hamburg','Antwerp','Felixstowe','Le Havre','Gdańsk','Bremerhaven','Southampton'];
  let s=`<text x="0" y="14" font-size="11" fill="${muted}">Asia</text><text x="${W}" y="14" text-anchor="end" font-size="11" fill="${muted}">North Europe</text>`;
  for(let i=0;i<loops;i++){const y=44+i*26,c=cols[i%4];s+=`<line x1="10" x2="${W-10}" y1="${y}" y2="${y}" stroke="${c}" stroke-width="${2+size/6000}"/>`;
    for(let p=0;p<4;p++){const a=AS[(i*2+p)%8],e=EU[(i*3+p)%8];s+=`<circle cx="${30+p*80}" cy="${y}" r="4" fill="${ink}"/><circle cx="${W-270+p*80}" cy="${y}" r="4" fill="${ink}"/>`;if(loops<=2)s+=`<text x="${30+p*80}" y="${y-8}" text-anchor="middle" font-size="10" fill="${muted}">${a}</text><text x="${W-270+p*80}" y="${y-8}" text-anchor="middle" font-size="10" fill="${muted}">${e}</text>`;}}
  $('#vsaSvg').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weekly loops between Asia and North Europe" style="min-width:560px">${s}</svg>`;
  $('#vsaNote').textContent=vs.np===1?'Alone, the line fills one weekly loop with ships sized to its own cargo. Add partners.'
    :vs.use==='size'?`Pooling the cargo of ${vs.np} lines fills ships ${(size/alone).toFixed(1)} times bigger, which cuts the cost of each slot. That is the logic that drove ships past 20,000 TEU.`
    :`Each line keeps its ship size, but customers of every partner now get ${loops} weekly departures and a much wider set of port pairs. Lines compete on price and service, not on whose ship it is.`;
}
['np','vol'].forEach(k=>$('#'+k).addEventListener('input',e=>{vs[k]=+e.target.value;drawVSA();}));
segGroup('#useSeg',b=>{vs.use=b.dataset.u;drawVSA();});
drawVSA();onTheme(drawVSA);

/* ---------- lesson 2: integration matrix ---------- */
const SEGS=['Container shipping','Port terminals','Forwarding and logistics','Air cargo','Inland: rail, barge, trucking'];
const GRP=[
 {k:'MSC',v:[2,2,2,1,2],t:'Privately owned by the Aponte family. Terminals through Terminal Investment Ltd, African logistics through the former Bolloré Africa Logistics (now AGL), an air cargo arm and a large cruise business. It is the most diversified of the group, but kept separate from its shipping brand.'},
 {k:'Maersk',v:[2,2,2,1,2],t:'The most explicit strategy of turning a shipping line into an “integrated logistics” company. APM Terminals runs its ports, and its logistics arm provides warehousing, customs and air freight.'},
 {k:'CMA CGM',v:[2,2,2,1,1],t:'Bought CEVA Logistics and then Bolloré Logistics, which made it one of the world’s largest forwarders. It also owns terminals and an air cargo airline.'},
 {k:'COSCO',v:[2,2,1,0,1],t:'Chinese state-owned group that also owns OOCL. COSCO Shipping Ports is one of the largest terminal operators in the world, with stakes in ports from Piraeus to Chancay in Peru.'},
 {k:'Hapag-Lloyd',v:[2,1,0,0,1],t:'Stays close to pure shipping. It has built up a terminal business in recent years, but has not bought a large forwarder, partly so it does not compete with forwarders that are its own customers.'},
];
let gI=0;
function drawGrp(){
  const W=760,rowH=34,H=40+GRP.length*rowH,x0=120,cw=(W-x0)/SEGS.length;
  const ink=css('--ink'),muted=css('--muted'),sea=css('--sea'),line=css('--line');let s='';
  SEGS.forEach((g,j)=>{const words=g.split(' ');s+=`<text x="${x0+j*cw+cw/2}" y="14" text-anchor="middle" font-size="11" fill="${muted}">${words.slice(0,2).join(' ')}</text>`+(words.length>2?`<text x="${x0+j*cw+cw/2}" y="28" text-anchor="middle" font-size="11" fill="${muted}">${words.slice(2).join(' ')}</text>`:'');});
  GRP.forEach((g,i)=>{const y=40+i*rowH,on=i===gI;s+=`<text x="0" y="${y+16}" font-size="12" fill="${on?ink:muted}" font-weight="${on?600:400}">${g.k}</text>`;
    g.v.forEach((v,j)=>{const cx=x0+j*cw+cw/2;s+=v===2?`<circle cx="${cx}" cy="${y+12}" r="9" fill="${sea}" opacity="${on?1:.45}"/>`:v===1?`<circle cx="${cx}" cy="${y+12}" r="8" fill="none" stroke="${sea}" stroke-width="2.5" opacity="${on?1:.45}"/>`:`<line x1="${cx-6}" x2="${cx+6}" y1="${y+12}" y2="${y+12}" stroke="${line}" stroke-width="2"/>`;});
    s+=`<rect class="gr" data-i="${i}" x="0" y="${y-4}" width="${W}" height="${rowH-2}" fill="transparent" style="cursor:pointer"/>`;});
  $('#grpGrid').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Which businesses each shipping group is in" style="min-width:560px">${s}</svg>`;
  $$('#grpGrid .gr').forEach(r=>r.addEventListener('click',()=>{gI=+r.dataset.i;$$('#grpSeg button').forEach((b,j)=>b.setAttribute('aria-pressed',j===gI));drawGrp();}));
  $('#grpNote').innerHTML=`<strong>${GRP[gI].k}.</strong> ${GRP[gI].t} <span style="color:var(--muted)">Filled dot: a major business. Ring: a smaller or newer one.</span>`;
}
$('#grpSeg').innerHTML=GRP.map((g,i)=>`<button type="button" aria-pressed="${i===0}">${g.k}</button>`).join('');
segGroup('#grpSeg',b=>{gI=$$('#grpSeg button').indexOf(b);drawGrp();});
drawGrp();onTheme(drawGrp);
