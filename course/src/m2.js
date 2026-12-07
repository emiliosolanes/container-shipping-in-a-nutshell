initPage({});

/* ---------- geography: coarse outlines (lon,lat), schematic only ---------- */
const LAND=[
 [[-168,66],[-140,70],[-110,72],[-80,72],[-62,60],[-55,50],[-66,45],[-70,41],[-76,37],[-80,32],[-81,26],[-80,25.5],[-82,28],[-84,30],[-90,30],[-97,27],[-97,22],[-94,18.5],[-91,19],[-87,21.5],[-88,16],[-84,15],[-83,10],[-79.5,9.3],[-77.5,8],[-79,7.3],[-81,7.5],[-85,10],[-87,13],[-92,14.5],[-96,16],[-105,20],[-106,23],[-112,29],[-114.5,31],[-112,25],[-110,23],[-112,24.5],[-117,32.5],[-120,34.5],[-124,40],[-124,48],[-130,55],[-140,60],[-152,59],[-165,55],[-160,59],[-166,62]],
 [[-77.5,8],[-72,12],[-63,10.5],[-60,8],[-52,5],[-50,0],[-44,-2.5],[-35,-5],[-35,-9],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-38],[-65,-41],[-68,-50],[-69,-55],[-74,-52],[-75,-45],[-73,-37],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0],[-77,4]],
 [[-6,35.8],[-2,35.2],[3,36.8],[10,37],[11,33],[20,31],[25,32],[30,31.5],[32.3,31.3],[32.5,29.9],[33.5,27.8],[35,24],[37,21],[39,16],[42.5,12.6],[43.3,11.5],[51,12],[51,10.5],[47,4],[41,-2],[40,-10],[40.5,-15],[35,-22],[33,-26],[32,-29],[28,-33],[20,-34.8],[18,-33],[15,-27],[12,-17],[13.5,-12],[12,-5],[9,-1],[9.5,4],[4,6.3],[-2,4.8],[-8,4.5],[-13,8],[-17,14.7],[-16,20],[-13,27],[-10,30],[-9.5,32]],
 [[-5.6,36],[-9,37],[-9,43],[-2,43.5],[-1.5,46.5],[-4.5,48],[-1.5,49.5],[2,51],[4,52],[5,53.4],[8.5,54],[8,57],[10.5,57.7],[10,55],[12,54.3],[14,54],[19,54.5],[21,57],[24,59.5],[30,60],[23,61],[21,63],[25,65.5],[22,65.8],[17,62],[18,59.5],[16,56],[13,55.5],[11,58],[7,58],[5,62],[14,68],[25,71],[40,67],[60,69],[80,73],[110,76],[140,72],[170,70],[190,66],[180,62],[163,60],[156,51],[156,57],[142,59],[135,54],[141,52],[140,48],[133,43],[129,41],[129.5,36],[126.5,34.5],[126,37.5],[124.5,39.8],[121.5,40.8],[122,37],[119,37],[120.5,34],[122,31],[121,28],[119.5,25.5],[116.5,23],[114,22.2],[110.5,21],[110,20.5],[106.5,20.5],[106,18],[108.5,15],[109,12],[107,10.5],[105,8.6],[104.8,10.3],[103,10.5],[101,13],[100,12],[99.3,9.5],[100.3,7],[101,6.8],[103.4,4],[104.2,1.4],[103.5,1.3],[101,2.8],[100.4,4.5],[98.3,8],[98.6,13],[97.6,16.5],[94.5,16],[94,19],[92,21],[89,22],[87,21.5],[85,19.5],[80.3,15.5],[80,10],[77.5,8],[76.3,9.5],[73,17],[72.8,21],[70,22.5],[68.5,23.5],[66.8,25],[61.5,25.1],[57.3,25.8],[56.6,27.1],[54,26.7],[51.5,27.9],[50,30],[48,30],[49,27.5],[50.5,25.5],[51.6,25.9],[51.7,24.3],[54,24.1],[56,26.1],[56.3,25.6],[56.4,25],[57.8,23.6],[59.8,22.5],[58.5,20.5],[57.7,18.9],[55,17],[52,16],[48,14],[45,12.8],[43.5,12.7],[42.8,15],[42,17.5],[39,21.5],[38,24],[35,28],[34.4,28],[33.6,28],[32.6,29.9],[32.4,31.2],[34.2,31.3],[35,33],[36,36],[32,36.2],[30,36.3],[27.5,37],[26.5,39.5],[23,40],[22.5,37],[21.5,38.5],[19.5,40.5],[19,42],[13.5,45.6],[12.3,44.5],[16,41.5],[18.5,40.2],[16.5,38],[15.6,38],[16,39.5],[14,41],[12,42],[10.5,43],[8.8,44.4],[6,43],[3.5,43.3],[3,42],[0.5,40.5],[-0.5,38.5],[-2.1,36.7],[-4.5,36.6]],
 [[-5.7,50],[1.4,51],[1.7,52.7],[0,53.5],[-2,55.8],[-1.8,57.6],[-3,58.6],[-5,58.6],[-6,56.5],[-4.8,54.8],[-3,53.4],[-4.5,52.8],[-5.3,51.8],[-3,51.2]],
 [[-6,52.2],[-6,54],[-7.5,55.3],[-10,54],[-10,51.6]],
 [[130,31],[131.5,31.5],[132,33.5],[135,33.5],[140,35],[141,38],[142,40],[141,41.5],[140,40.5],[139.8,38],[137,37],[135.5,35.5],[132,35],[130,33.5]],
 [[140,41.8],[143.5,42],[145.5,43.3],[141.5,45.5],[140,43]],
 [[120.2,22.5],[121.9,25],[121.5,25.3],[120.1,23.5]],
 [[95.3,5.6],[98,4],[100.5,2],[103.7,-1],[106,-3],[105.6,-5.8],[104.5,-5.9],[102,-4],[100.3,-1],[98.5,1.8]],
 [[105.9,-6.7],[106.2,-5.9],[108.5,-6.4],[111,-6.4],[114.5,-7.7],[114.4,-8.7],[110,-8.2],[106,-7.4]],
 [[109,1.5],[110,-1.5],[111,-3],[114.5,-4],[116.5,-2],[118,1],[119,5],[117,7],[115.5,5],[113,3],[111,1.7]],
 [[120,18.5],[122.5,18.5],[124,13],[126,9.5],[126,7],[124,6.5],[122,7],[123,10],[120,14.5]],
 [[131,-1],[141,-2.6],[147.5,-6],[150,-10.5],[143.5,-9],[138,-8],[137,-5],[132,-4]],
 [[113.5,-22],[114,-26],[115,-34],[118,-35],[124,-33.8],[131,-31.5],[135.5,-35],[138,-35.5],[140,-38],[146,-39],[150,-37.5],[153.5,-28],[153,-25],[146,-19],[145.4,-14.8],[142.5,-10.7],[141.6,-12.7],[141.5,-17],[139,-17.3],[136,-15],[137,-12],[132,-11.3],[130,-13],[129,-15],[126,-14],[122,-17.5],[121,-19.5],[117,-20.7]],
 [[49.3,-12],[50.5,-15.5],[47,-25],[45,-25.4],[43.5,-21.5],[44.5,-16]],
 [[79.8,9.8],[81.9,7.3],[81,6],[80,6.2]],
 [[-85,21.8],[-80,23.2],[-74.2,20.2],[-77.5,19.9]],
 [[-45,60],[-20,70],[-20,80],[-60,80],[-73,77],[-55,68]],
];

/* ---------- route legs ---------- */
const LEG={
 SCS:[[122.2,31],[121.5,28.5],[120,25],[118.5,22.5],[114,19],[110,12],[107.5,7.5]],
 P1_SIN:[[107.5,7.5],[105,3],[103.85,1.2]],
 MAL:[[103.85,1.2],[102,2.3],[100,3.8],[98,5.8],[95,6.4],[86,6],[80.5,5.2]],
 SUN_P1:[[107.5,7.5],[108,1],[106.4,-4.5],[105.9,-6.2],[103,-7.8]],
 SUN_SIN:[[103.85,1.2],[104.8,-1],[106.4,-4.5],[105.9,-6.2],[103,-7.8]],
 SU_SL:[[103,-7.8],[90,0],[80.5,5.2]],
 SU_CAPE:[[103,-7.8],[75,-20],[45,-31]],
 SL_BAB:[[80.5,5.2],[65,12],[52,12.5],[45,12],[43.4,12.6]],
 SL_CAPE:[[80.5,5.2],[60,-15],[45,-31]],
 RED:[[43.4,12.6],[41.5,15],[38.5,20],[36,24.5],[34,27.5],[32.6,29.8],[32.35,31.4],[26,33.8],[15.5,36],[11.5,37.6],[8,38],[1,37.5],[-2,36.2],[-5.6,35.95],[-9.5,36.5]],
 G_RTM:[[-9.5,36.5],[-10,43.5],[-5.5,48.5],[-1.5,50.1],[2,51.2],[4,52]],
 G_NY:[[-9.5,36.5],[-30,39],[-55,40.5],[-73.9,40.4]],
 CAPE:[[45,-31],[32,-36],[20,-36.5],[12,-30],[0,-10],[-19,10],[-21,20],[-15,30],[-11,40]],
 CW_RTM:[[-11,40],[-10,43.5],[-5.5,48.5],[-1.5,50.1],[2,51.2],[4,52]],
 CAPE_NY:[[45,-31],[32,-36],[20,-36.5],[12,-30],[-10,-15],[-35,0],[-50,15],[-65,30],[-73.9,40.4]],
 PAN:[[122.2,31],[128,30],[131.5,30.5],[140,33.5],[180,30],[-150,22],[-110,12],[-85,7],[-79.5,8.8],[-79.9,9.4],[-78,14],[-74.5,20.3],[-73.5,24],[-73,33],[-73.9,40.4]],
 PAC:[[122.2,31],[128,30],[131.5,30.5],[140,34],[160,40],[180,44],[-150,43],[-125,36],[-118.3,33.6]],
 JEA_HOR:[[55,25.1],[56.4,26.5],[57.5,25],[61,22]],
 KF_OUT:[[56.4,25.3],[57.5,25],[61,22]],
 H_BAB:[[61,22],[58,16],[52,12.5],[45,12],[43.4,12.6]],
 H_CAPE:[[61,22],[58,0],[45,-31]],
};
const CP={
 suez:{name:'Red Sea and Suez',short:'Red Sea',at:[34,25]},
 panama:{name:'Panama Canal',short:'Panama',at:[-79.7,9.1]},
 malacca:{name:'Strait of Malacca',short:'Malacca',at:[100.3,3.6]},
 hormuz:{name:'Strait of Hormuz',short:'Hormuz',at:[56.4,26.4]},
};
const PAIRS=[
 {id:'sha-rtm',name:'Shanghai → Rotterdam',from:[122.2,31,'Shanghai'],to:[4,52,'Rotterdam'],routes:[
   {legs:['SCS','P1_SIN','MAL','SL_BAB','RED','G_RTM'],via:'Malacca and Suez',cp:['malacca','suez']},
   {legs:['SCS','SUN_P1','SU_SL','SL_BAB','RED','G_RTM'],via:'Sunda Strait and Suez',cp:['suez']},
   {legs:['SCS','P1_SIN','MAL','SL_CAPE','CAPE','CW_RTM'],via:'Malacca and the Cape of Good Hope',cp:['malacca']},
   {legs:['SCS','SUN_P1','SU_CAPE','CAPE','CW_RTM'],via:'Sunda Strait and the Cape',cp:[]}]},
 {id:'sin-rtm',name:'Singapore → Rotterdam',from:[103.85,1.2,'Singapore'],to:[4,52,'Rotterdam'],routes:[
   {legs:['MAL','SL_BAB','RED','G_RTM'],via:'Malacca and Suez',cp:['malacca','suez']},
   {legs:['SUN_SIN','SU_SL','SL_BAB','RED','G_RTM'],via:'Sunda Strait and Suez',cp:['suez']},
   {legs:['MAL','SL_CAPE','CAPE','CW_RTM'],via:'Malacca and the Cape',cp:['malacca']},
   {legs:['SUN_SIN','SU_CAPE','CAPE','CW_RTM'],via:'Sunda Strait and the Cape',cp:[]}]},
 {id:'sha-ny',name:'Shanghai → New York',from:[122.2,31,'Shanghai'],to:[-73.9,40.4,'New York'],routes:[
   {legs:['PAN'],via:'the Pacific and Panama',cp:['panama']},
   {legs:['SCS','P1_SIN','MAL','SL_BAB','RED','G_NY'],via:'Malacca and Suez',cp:['malacca','suez']},
   {legs:['SCS','SUN_P1','SU_SL','SL_BAB','RED','G_NY'],via:'Sunda Strait and Suez',cp:['suez']},
   {legs:['SCS','P1_SIN','MAL','SL_CAPE','CAPE_NY'],via:'Malacca and the Cape',cp:['malacca']},
   {legs:['SCS','SUN_P1','SU_CAPE','CAPE_NY'],via:'Sunda Strait and the Cape',cp:[]}]},
 {id:'sha-la',name:'Shanghai → Los Angeles',from:[122.2,31,'Shanghai'],to:[-118.3,33.6,'Los Angeles'],routes:[
   {legs:['PAC'],via:'the open Pacific',cp:[]}]},
 {id:'jea-rtm',name:'Jebel Ali → Rotterdam',from:[55,25.1,'Jebel Ali'],to:[4,52,'Rotterdam'],routes:[
   {legs:['JEA_HOR','H_BAB','RED','G_RTM'],via:'Hormuz and Suez',cp:['hormuz','suez']},
   {legs:['JEA_HOR','H_CAPE','CAPE','CW_RTM'],via:'Hormuz and the Cape',cp:['hormuz']},
   {legs:['KF_OUT','H_BAB','RED','G_RTM'],via:'Suez, loading at Khor Fakkan',cp:['suez'],truck:true},
   {legs:['KF_OUT','H_CAPE','CAPE','CW_RTM'],via:'the Cape, loading at Khor Fakkan',cp:[],truck:true}]},
];
const R=3440.065; // earth radius, nautical miles
function hav(a,b){const t=Math.PI/180;const dLa=(b[1]-a[1])*t,dLo=(b[0]-a[0])*t;const h=Math.sin(dLa/2)**2+Math.cos(a[1]*t)*Math.cos(b[1]*t)*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
const pts=r=>r.legs.flatMap(k=>LEG[k]);
const dist=r=>{const p=pts(r);let s=0;for(let i=1;i<p.length;i++)s+=hav(p[i-1],p[i]);return s;};
PAIRS.forEach(p=>p.routes.forEach(r=>r.nm=dist(r)));

const closed=new Set();let pairI=0;
const routeState={kn:16};
const PORT_DAYS=21, FUEL16=85; // ~10 port calls per round trip; t/day at 16 kn for a ~15,000 TEU ship
function best(p,cl){
  const open=p.routes.filter(r=>!r.cp.some(c=>cl.has(c)));
  if(!open.length)return null;
  const noTruck=open.filter(r=>!r.truck);
  const pool=noTruck.length?noTruck:open;
  return pool.reduce((a,b)=>a.nm<=b.nm?a:b);
}
const lonN=l=>l<-130?l+360:l;
const X0=-130,X1=230,Y0=72,Y1=-45,W=960,H=Math.round(W*(Y0-Y1)/(X1-X0));
const px=([lo,la])=>[(lonN(lo)-X0)/(X1-X0)*W,(Y0-la)/(Y0-Y1)*H];
function pathD(p){ // breaks and wraps segments crossing the map edge
  let d='';const q=p.map(([a,b])=>[lonN(a),b]);
  for(let i=0;i<q.length;i++){
    if(i===0){d+=`M${px(q[0]).map(v=>v.toFixed(1)).join(' ')}`;continue;}
    const a=q[i-1],b=q[i];
    if(Math.abs(b[0]-a[0])>180){const s=b[0]<a[0]?360:-360;
      d+=`L${px([b[0]+s,b[1]]).map(v=>v.toFixed(1)).join(' ')}M${px([a[0]-s,a[1]]).map(v=>v.toFixed(1)).join(' ')}`;}
    d+=`L${px(b).map(v=>v.toFixed(1)).join(' ')}`;}
  return d;
}
function landSvg(){return LAND.map(poly=>`<path d="${poly.map((p,i)=>(i?'L':'M')+px(p).map(v=>v.toFixed(1)).join(' ')).join('')}Z"/>`).join('');}

function closeTools(){
  $('#closeTools').innerHTML='<span class="lbl" style="align-self:center;font-size:.8rem;color:var(--muted)">Close:</span>'+Object.entries(CP).map(([k,c])=>`<button type="button" class="btn${closed.has(k)?' primary':''}" data-cp="${k}" aria-pressed="${closed.has(k)}">${c.short}${closed.has(k)?' · closed':''}</button>`).join('');
  $$('#closeTools [data-cp]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.cp;closed.has(k)?closed.delete(k):closed.add(k);closeTools();drawRoute('replay');}));
}
function pairSeg(){
  $('#pairSeg').innerHTML=PAIRS.map((p,i)=>`<button type="button" aria-pressed="${i===pairI}">${p.name}</button>`).join('');
  $$('#pairSeg button').forEach((b,i)=>b.addEventListener('click',()=>{pairI=i;$$('#pairSeg button').forEach((x,j)=>x.setAttribute('aria-pressed',j===i));drawRoute('replay');}));
}
function drawRoute(mode){
  const p=PAIRS[pairI],cur=best(p,closed),base=best(p,new Set());
  const ink=css('--ink'),muted=css('--muted'),sea=css('--sea'),bad=css('--bad'),land=css('--land'),water=css('--water'),line=css('--line'),crane=css('--crane');
  let s=`<rect width="${W}" height="${H}" fill="${water}"/><g fill="${land}" stroke="${line}" stroke-width=".8">${landSvg()}</g>`;
  p.routes.forEach(r=>{if(r!==cur)s+=`<path d="${pathD(pts(r))}" fill="none" stroke="${muted}" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="4 4"/>`;});
  if(cur)s+=`<path d="${pathD(pts(cur))}" fill="none" stroke="${sea}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`;
  Object.entries(CP).forEach(([k,c])=>{const [x,y]=px(c.at);const off=closed.has(k);
    s+=off?`<g stroke="${bad}" stroke-width="3" stroke-linecap="round"><line x1="${x-7}" y1="${y-7}" x2="${x+7}" y2="${y+7}"/><line x1="${x-7}" y1="${y+7}" x2="${x+7}" y2="${y-7}"/></g>`
      :`<circle cx="${x}" cy="${y}" r="5" fill="${crane}" stroke="${ink}" stroke-width="1"/>`;
    s+=`<text x="${x+9}" y="${y+4}" font-size="12" fill="${off?bad:ink}" font-weight="500" paint-order="stroke" stroke="${water}" stroke-width="3">${c.short}</text>`;});
  [p.from,p.to].forEach(pt=>{const [x,y]=px(pt);s+=`<circle cx="${x}" cy="${y}" r="5" fill="${ink}"/><text x="${x}" y="${y-9}" text-anchor="middle" font-size="12" font-weight="600" fill="${ink}" paint-order="stroke" stroke="${water}" stroke-width="3">${pt[2]}</text>`;});
  if(cur&&cur.truck){const [x,y]=px([56.4,25.3]);s+=`<circle cx="${x}" cy="${y}" r="4" fill="${sea}"/><text x="${x+8}" y="${y+14}" font-size="11" fill="${ink}">Khor Fakkan</text>`;}
  $('#map').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="World map with the selected route" style="min-width:600px">${s}</svg>`;
  routeAnim(mode);
  const kn=routeState.kn;$('#o-kn').textContent=kn+' kn';
  if(!cur){$('#routeOut').innerHTML=`<div><span>Route</span><strong class="txt">None by sea</strong></div>`;$('#routeNote').textContent='No sea route is open with these closures.';return;}
  const days=nm=>nm/(kn*24), ships=nm=>Math.ceil((2*days(nm)+PORT_DAYS)/7), fuel=nm=>2*days(nm)*FUEL16*Math.pow(kn/16,3);
  const dd=cur.nm-base.nm, dShips=ships(cur.nm)-ships(base.nm);
  $('#routeOut').innerHTML=`<div><span>Route</span><strong class="txt">Via ${cur.via}</strong></div>
   <div><span>Sea distance</span><strong class="big">${fmt(Math.round(cur.nm/10)*10)} nm</strong></div>
   <div><span>Days at sea, one way</span><strong>${days(cur.nm).toFixed(1)}${dd>1?` <small style="color:var(--bad)">+${(days(cur.nm)-days(base.nm)).toFixed(1)}</small>`:''}</strong></div>
   <div><span>Ships for a weekly service</span><strong>${ships(cur.nm)}${dShips>0?` <small style="color:var(--bad)">+${dShips}</small>`:''}</strong></div>
   <div><span>Fuel per round trip, one large ship</span><strong>${fmt(Math.round(fuel(cur.nm)/100)*100)} t</strong></div>`;
  let note;
  if(p.id==='sha-la')note='No chokepoint on this lane. That is why some US importers switch cargo to West Coast ports and move it inland by rail when Panama or the Red Sea is disrupted.';
  else if(cur.truck)note='With Hormuz closed, boxes from Jebel Ali go about 130 km by road to Khor Fakkan or Fujairah on the Gulf of Oman, outside the strait. That adds trucking cost and quickly fills those smaller terminals.';
  else if(dd<1)note='All passages on the shortest route are open. Close one to see where ships go instead.';
  else note=`The detour adds ${fmt(Math.round(dd/10)*10)} nm each way. To keep a weekly departure, the line has to add ${dShips} ship${dShips===1?'':'s'} to the loop, ships that are then missing from the rest of the market.`;
  $('#routeNote').textContent=note;
}
$('#kn').addEventListener('input',e=>{routeState.kn=+e.target.value;drawRoute();});
/* animated voyage: one ship per route (the usual one and the detour), timed by days at sea */
const rPlayer=makePlayer($('#routePlayer'));let rSpd=.25,rRuns=[];
function routeAnim(mode){
  if(!rPlayer)return;
  const old=rPlayer.tl&&mode!=='replay'&&rPlayer.tl.duration()>0.2?{d:rPlayer.tl.time()/rSpd,playing:rPlayer.playing(),done:rPlayer.tl.progress()===1}:null;
  const p=PAIRS[pairI],cur=best(p,closed),base=best(p,new Set()),svg=$('#map svg'),kn=routeState.kn;
  const tl=gsap.timeline({paused:true});
  if(!cur){rRuns=[];tl.set({},{},.1);rPlayer.onUpdate=()=>rPlayer.clock('');rPlayer.load(tl,{at:'end'});return;}
  const ink=css('--ink'),sea=css('--sea'),muted=css('--muted'),water=css('--water'),surface=css('--surface'),line=css('--line');
  rRuns=[{r:cur,col:sea,lab:base===cur?'This route':'Detour'}];
  if(base!==cur)rRuns.push({r:base,col:muted,lab:'Usual route'});
  rRuns.forEach(u=>u.d=u.r.nm/(kn*24));
  const maxD=Math.max(...rRuns.map(u=>u.d));rSpd=Math.min(.4,Math.max(.12,9/maxD));
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');svg.appendChild(g);
  const n=rRuns.length;
  let s=`<rect x="${W-318}" y="${H-14-n*20}" width="310" height="${n*20+8}" rx="6" fill="${surface}" fill-opacity=".92" stroke="${line}"/>`;
  rRuns.forEach((u,i)=>{const y=H-22-(n-1-i)*20;
    s+=`<path id="rp${i}" d="${pathD(pts(u.r))}" fill="none" stroke="none"/>`;
    s+=`<circle cx="${W-304}" cy="${y}" r="5" fill="${u.col}"/><text id="rt${i}" x="${W-292}" y="${y+4}" font-size="12" fill="${ink}"></text>`;
    s+=`<g id="rm${i}"><circle r="7" fill="${u.col}" stroke="${water}" stroke-width="2.5"/></g>`;});
  g.innerHTML=s;
  // draw the usual ship underneath the detour ship
  if(n>1)g.insertBefore($('#rm1'),$('#rm0'));
  rRuns.forEach((u,i)=>{const path=$('#rp'+i),len=path.getTotalLength(),m=$('#rm'+i);
    u.pos=f=>{const pt=path.getPointAtLength(f*len);gsap.set(m,{x:pt.x,y:pt.y});};u.pos(0);
    tl.fromTo(m,{scale:1,transformOrigin:'50% 50%'},{scale:1.8,duration:.15,yoyo:true,repeat:1},u.d*rSpd);});
  tl.set({},{},maxD*rSpd+.3);
  rPlayer.onUpdate=t=>{const d=Math.min(maxD,t/rSpd);rPlayer.clock('Day '+d.toFixed(1));
    rRuns.forEach((u,i)=>{u.pos(Math.min(1,d/u.d));const done=d>=u.d,extra=i===0&&n>1?` (+${(u.d-rRuns[1].d).toFixed(1)})`:'';
      $('#rt'+i).textContent=`${u.lab}: ${done?'arrived on day '+u.d.toFixed(1)+extra:'at sea, day '+d.toFixed(1)}`;});};
  if(!old)rPlayer.load(tl,mode==='replay'?{at:'start',play:true}:{});
  else if(old.done)rPlayer.load(tl,{at:'end'});
  else rPlayer.load(tl,{at:Math.min(old.d,maxD)*rSpd,play:old.playing});
}
pairSeg();closeTools();drawRoute();onTheme(()=>drawRoute());if(rPlayer)rPlayer.autoplay($('#map'));


/* ---------- lesson 1: profiles ---------- */
const PROF=[
 {k:'Suez Canal',text:[
   'Opened in 1869, the canal links the Mediterranean with the Red Sea along about 193 km of desert. It has no locks, because the two seas sit at almost the same level, so it can take the biggest container ships afloat.',
   'Before late 2023 it was the default route between Asia and Europe, and a common one between Asia and the US East Coast. The canal has two main weak points. One ship aground can block it, as the <em>Ever Given</em> did in 2021. And it only works if the Red Sea approach to the south is safe to sail.',
   'Tolls depend on ship size and are set by the Suez Canal Authority. For a very large container ship they are often several hundred thousand dollars per transit. Discounts are used to win traffic back after a crisis.'],
  f:[['Type','Sea-level canal'],['Length','~193 km'],['Opened','1869, widened 2015'],['Size limit','Very large ships fit; draft ~20 m'],['Main risk','Blockage, regional conflict']]},
 {k:'Bab el-Mandeb',text:[
   'The “Gate of Tears” is the southern entrance to the Red Sea, between Yemen and Djibouti. It is about 29 km wide at the narrowest point. Every ship using Suez to or from the Indian Ocean passes through it.',
   'From November 2023, attacks on merchant ships from the Yemeni coast made most container lines avoid it. Suez traffic fell by more than half, and Asia–Europe services went around the Cape of Good Hope. Carriers began a gradual return in 2026, service by service.',
   'This is the important lesson: the canal itself never closed. The risk was 2,000 km away, so the security of the whole route matters, not just the canal.'],
  f:[['Type','Natural strait'],['Width','~29 km'],['Links','Red Sea and Gulf of Aden'],['Bypass','Cape of Good Hope'],['Main risk','Armed attacks on ships']]},
 {k:'Panama Canal',text:[
   'Opened in 1914, the canal lifts ships about 26 metres up to Gatun Lake and back down with locks. The original locks limited container ships to about 5,000 TEU (“Panamax”). Since 2016, a third, larger set of locks takes “Neopanamax” ships of around 14,000–15,000 TEU.',
   'Every lockage uses fresh water from the lake. In 2023–24 a severe drought forced the canal authority to cut daily transits and limit drafts. Some services moved to Suez, and some cargo moved to US West Coast ports plus rail.',
   'For container shipping, its main role is linking Asia with the US East and Gulf Coasts, and the west coast of South America with the Atlantic.'],
  f:[['Type','Lock canal'],['Length','~82 km'],['Opened','1914, new locks 2016'],['Size limit','~366 m long, ~51 m beam'],['Main risk','Drought and water supply']]},
 {k:'Strait of Malacca',text:[
   'Between Sumatra and the Malay Peninsula, Malacca is the main sea route between the Indian Ocean and the Pacific, and among the busiest waterways in the world. It narrows to under 3 km in the Singapore Strait at its southern end.',
   'Nearly all Asia–Europe container services pass through it, often calling at Singapore, Port Klang or Tanjung Pelepas on the way. The risks are mostly about traffic: congestion, collisions, and occasional piracy and armed robbery.',
   'If it ever closed, ships could detour via the Sunda or Lombok straits in Indonesia. That costs one to three days, which is a nuisance rather than a crisis.'],
  f:[['Type','Natural strait'],['Length','~900 km'],['Narrowest','<3 km (Singapore Strait)'],['Bypass','Sunda or Lombok Strait'],['Main risk','Congestion, collisions']]},
 {k:'Strait of Hormuz',text:[
   'Hormuz is the only sea exit from the Persian Gulf. About a fifth of the world’s oil passes through it, which is why it matters so much for shipping costs: when the strait is threatened, fuel prices jump for every ship, everywhere.',
   'For containers, the strait matters for the Gulf’s own ports, such as Jebel Ali (Dubai), Dammam, Hamad and Shuwaikh. In 2026, conflict in the region disrupted traffic through it and pushed bunker prices sharply higher for some months.',
   'There is a partial bypass. The UAE has container terminals at Khor Fakkan and Fujairah on the Gulf of Oman, linked by road to Dubai.'],
  f:[['Type','Natural strait'],['Width','~33 km'],['Carries','~20% of world oil'],['Bypass','Gulf of Oman ports + road'],['Main risk','War, fuel price spikes']]},
];
let cpI=0;
function drawProf(){const p=PROF[cpI];$('#cpText').innerHTML=p.text.map(t=>`<p>${t}</p>`).join('');
  $('#cpFacts').innerHTML=p.f.map(([a,b])=>`<div><span>${a}</span><strong class="txt">${b}</strong></div>`).join('');}
$('#cpSeg').innerHTML=PROF.map((p,i)=>`<button type="button" aria-pressed="${i===0}">${p.k}</button>`).join('');
segGroup('#cpSeg',b=>{cpI=$$('#cpSeg button').indexOf(b);drawProf();});
$('#cpFacts').style.gridTemplateColumns='1fr';
drawProf();

/* ---------- lesson 2: timeline ---------- */
const ROWS=['Canals and straits','Ports','Demand and policy'];
const EV=[
 [2,2020.2,2020.45,'Lockdowns','Factories and ports in China shut in early 2020, and lines cancelled sailings to match falling demand. Within months, demand for goods surged instead, and the industry was short of ships and boxes.'],
 [1,2020.8,2022.4,'Port congestion','Imports outran port and warehouse capacity, especially in North America. At the peak in early 2022, around a hundred ships waited off Los Angeles and Long Beach. Waiting ships are ships out of service, so effective capacity fell sharply.'],
 [0,2021.22,2021.25,'Ever Given','On 23 March 2021 a 20,000 TEU ship ran aground across the Suez Canal in high wind. It was refloated six days later. Hundreds of ships queued at both ends, and the delays spread through European ports for weeks.'],
 [1,2021.4,2021.5,'Yantian','A COVID outbreak in May–June 2021 cut operations at Yantian, one of Shenzhen’s main terminals, for about a month. The backlog was larger than Ever Given’s.'],
 [1,2022.25,2022.42,'Shanghai lockdown','In April–May 2022 Shanghai locked down. The port stayed open, but trucks and factories largely stopped, so export volumes fell and boxes piled up.'],
 [0,2023.5,2024.6,'Panama drought','Low water in Gatun Lake led the canal authority to cut daily transits and limit drafts from mid-2023. Slots were auctioned at record prices. The restrictions were eased through 2024 as rain returned.'],
 [0,2023.9,2026.5,'Red Sea diversions','After attacks on ships began in November 2023, most container lines stopped using Suez and sailed around Africa. Asia–Europe round trips grew by 2–3 weeks, which absorbed a large share of the world fleet and kept rates high.'],
 [1,2024.23,2024.45,'Baltimore bridge','On 26 March 2024 a container ship lost power and hit the Francis Scott Key Bridge, which collapsed. The port’s main channel was closed for about eleven weeks, and cargo moved to other East Coast ports.'],
 [1,2024.75,2024.79,'US port strike','East and Gulf Coast dockworkers struck for three days in October 2024. It was short, but shippers had rushed cargo in ahead of it, adding to the peak.'],
 [2,2025.1,2025.8,'Tariff swings','Rapid US tariff changes in 2025 made importers rush cargo in before deadlines and then stop. Transpacific bookings swung sharply from month to month.'],
 [0,2026.2,2026.55,'Hormuz crisis','Conflict around the Strait of Hormuz in 2026 disrupted Gulf traffic and pushed bunker prices up sharply. Every line’s costs rose, not just those serving the Gulf.'],
 [0,2026.5,2026.9,'Suez return','As the Red Sea situation eased, lines began moving services back through Suez one by one. Shorter routes free up ships, so supply increases just as many new ships are being delivered.'],
];
let evI=6;
function drawTL(){
  const W=900,top=30,rowH=66,H=top+ROWS.length*rowH+30,x0=150,x1=W-20,t0=2020,t1=2027;
  const X=t=>x0+(t-t0)/(t1-t0)*(x1-x0);
  const ink=css('--ink'),muted=css('--muted'),line=css('--line'),cols=[css('--sea'),css('--crane'),css('--port3')];
  let s='';
  for(let y=t0;y<=t1;y++){s+=`<line x1="${X(y)}" y1="${top-8}" x2="${X(y)}" y2="${H-24}" stroke="${line}"/>`;s+=`<text x="${X(y)}" y="${H-8}" text-anchor="middle" font-size="12" fill="${muted}">${y}</text>`;}
  ROWS.forEach((r,i)=>{s+=`<text x="0" y="${top+i*rowH+rowH/2+4}" font-size="12" fill="${muted}">${r}</text>`;});
  const lastEnd=[[],[],[]];
  EV.forEach((e,i)=>{const [row,a,b,lab]=e;const xa=X(a),xb=Math.max(X(b),xa+6);
    let sub=0;while(lastEnd[row][sub]!==undefined&&lastEnd[row][sub]>xa-2)sub++;lastEnd[row][sub]=xb+Math.max(0,lab.length*6.4-(xb-xa));
    const y=top+row*rowH+4+sub*31,on=i===evI;
    s+=`<g class="ev" data-i="${i}" style="cursor:pointer" tabindex="0" role="button" aria-label="${lab}"><rect x="${xa}" y="${y}" width="${xb-xa}" height="14" rx="3" fill="${cols[row]}" opacity="${on?1:.55}" stroke="${on?ink:'none'}" stroke-width="1.5"/>
      <text x="${xa}" y="${y+27}" font-size="11" fill="${on?ink:muted}" font-weight="${on?600:400}">${lab}</text></g>`;});
  $('#timeline').innerHTML=`<svg viewBox="0 0 ${W} ${H+20}" role="img" aria-label="Timeline of shipping disruptions 2020 to 2026" style="min-width:640px">${s}</svg>`;
  $$('#timeline .ev').forEach(g=>{const go=()=>{evI=+g.dataset.i;drawTL();};g.addEventListener('click',go);g.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();go();}});});
  const e=EV[evI];$('#evNote').innerHTML=`<strong>${e[3]}.</strong> ${e[4]}`;
}
drawTL();onTheme(drawTL);

/* ---------- lesson 3: safety stock ---------- */
const ss={dem:10,lt:35,sd:3,val:80000,z:1.65};
const PRESET=[['Normal Suez service',35,3],['Diverted via the Cape',45,8],['Congested 2021-style',50,12]];
const tools=document.createElement('div');tools.className='tools';tools.id='ssPre';
tools.innerHTML=PRESET.map((p,i)=>`<button type="button" class="btn" data-i="${i}">${p[0]} (${p[1]} ± ${p[2]} d)</button>`).join('');
$('#ssOut').before(tools);
$$('#ssPre button').forEach(b=>b.addEventListener('click',()=>{const p=PRESET[+b.dataset.i];ss.lt=p[1];ss.sd=p[2];$('#lt').value=p[1];$('#sd').value=p[2];drawSS();}));
const calc=(lt,sd)=>{const perDay=ss.dem/7;return {pipe:perDay*lt,safe:ss.z*perDay*sd};};
function drawSS(){
  ['dem','lt','sd','val'].forEach(k=>$('#o-'+k).textContent=k==='val'?usd(ss[k]):k==='sd'?'± '+ss[k]:ss[k]);
  const c=calc(ss.lt,ss.sd),b=calc(35,3);
  const v=n=>n*ss.val;
  $('#ssOut').innerHTML=`<div><span>Boxes on the water</span><strong>${c.pipe.toFixed(1)}</strong></div>
   <div><span>Safety stock, boxes</span><strong>${c.safe.toFixed(1)}</strong></div>
   <div><span>Cash tied up</span><strong class="big">${usd(v(c.pipe+c.safe))}</strong></div>
   <div><span>vs normal Suez (35 ± 3 d)</span>${(()=>{const d=Math.round(v(c.pipe+c.safe-b.pipe-b.safe));return d===0?'<strong>same</strong>':`<strong style="color:var(${d>0?'--bad':'--good'})">${d>0?'+':''}${usd(d)}</strong>`;})()}</div>`;
  const W=760,H=120,max=Math.max(v(c.pipe+c.safe),v(b.pipe+b.safe))*1.08,x0=130,sc=(W-x0-10)/max;
  const sea=css('--sea'),crane=css('--crane'),ink=css('--ink'),muted=css('--muted');
  const bar=(y,lab,o)=>`<text x="0" y="${y+15}" font-size="12" fill="${ink}">${lab}</text><rect x="${x0}" y="${y}" width="${v(o.pipe)*sc}" height="22" fill="${sea}"/><rect x="${x0+v(o.pipe)*sc}" y="${y}" width="${v(o.safe)*sc}" height="22" fill="${crane}"/>`;
  $('#ssBar').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Inventory value compared with normal service" style="min-width:480px">
    ${bar(8,'Normal Suez',b)}${bar(46,'Your settings',c)}
    <rect x="${x0}" y="${H-24}" width="10" height="10" fill="${sea}"/><text x="${x0+16}" y="${H-15}" font-size="11" fill="${muted}">Stock on the water</text>
    <rect x="${x0+150}" y="${H-24}" width="10" height="10" fill="${crane}"/><text x="${x0+166}" y="${H-15}" font-size="11" fill="${muted}">Safety stock in the warehouse</text></svg>`;
  const ratio=c.safe/b.safe;
  $('#ssNote').textContent=`Safety stock = service factor ${ss.z} × daily sales ${(ss.dem/7).toFixed(2)} boxes × ${ss.sd} days of variability. `+
    (ratio>1.05?`Variability is ${ratio.toFixed(1)}× the normal level, so the warehouse buffer grows ${ratio.toFixed(1)}×, even though the average delay is only ${ss.lt-35>0?ss.lt-35+' days':'unchanged'}. Unreliable arrival times cost more than slower ones.`
      :'Stock on the water belongs to the importer if it buys FOB, so a longer route alone ties up more cash.');
}
['dem','lt','sd','val'].forEach(k=>$('#'+k).addEventListener('input',e=>{ss[k]=+e.target.value;drawSS();}));
segGroup('#slSeg',b=>{ss.z=+b.dataset.z;drawSS();});
drawSS();onTheme(drawSS);
