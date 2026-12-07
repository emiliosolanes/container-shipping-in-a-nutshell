const MODS=[
 {part:'The system',n:1,t:'Why the Box Won',u:'m1.html',d:'From sacks and slings to the standard box, and what it did to the cost of trade.',k:['quay race','freight in shop prices','trade lanes']},
 {part:'The system',n:2,t:'Chokepoints',u:'m2.html',d:'Canals and straits, the shocks since 2020, and what a detour costs a shipper.',k:['route finder','disruption timeline','safety stock']},
 {part:'The hardware',n:3,t:'The Ship',u:'m3.html',d:'How big ships got, what limits them, and why speed is a fuel decision.',k:['size vs locks','hull explorer','own or charter']},
 {part:'The hardware',n:4,t:'Stow the Bay',u:'m4.html',d:'Bay, row and tier, and a stowage plan to fix before the ship sails.',k:['slot explorer','bay puzzle','planning messages']},
 {part:'The hardware',n:5,t:'The Box',u:'m5.html',d:'Markings and check digits, box types, verified weights and safe packing.',k:['check digit','weigh-out vs cube-out','VGM','floor loading']},
 {part:'The hardware',n:6,t:'Ports and Terminals',u:'m6.html',d:'Why berth queues explode, how a yard works, and who pays when boxes wait.',k:['berth queue','terminal plan','demurrage and detention']},
 {part:'The business',n:7,t:'The Price of a Box',u:'m7.html',d:'Where freight rates come from: costs, cycles, contracts and the spot market.',k:['voyage cost model','spot vs contract','Suez vs Cape']},
 {part:'The business',n:8,t:'Who Runs the Ships',u:'m8.html',d:'Concentration, the 2025 alliances, vessel sharing and the regulators.',k:['merger simulator','alliances','vessel sharing']},
 {part:'The business',n:9,t:'Paper and Carbon',u:'m9.html',d:'Incoterms, bills of lading going electronic, and the carbon rules.',k:['Incoterms','eBL race','CII rating']},
 {part:'Final game',n:10,t:'Run the Loop',u:'m10.html',d:'Run a Shanghai–Rotterdam service for eight quarters of shocks and try to hit five objectives.',k:['8 quarters','random events','5 objectives']},
];
const tagFor=n=>{const serial=String(n).padStart(2,'0')+'0000';return `XCSU ${serial}<b>${isoCheck('XCSU'+serial)}</b>`;};
const parts=[...new Set(MODS.map(m=>m.part))];
$('#mods').innerHTML=parts.map(p=>`<section class="part"><h2>${p}</h2><div class="grid">${MODS.filter(m=>m.part===p).map(m=>`
  <a class="mod${m.n===10?' cap':''}" href="${m.u}">
    <span class="tag"><span class="box">${tagFor(m.n)}</span><span>${m.n===10?'Final game':'Container '+m.n}</span></span>
    <h3>${m.t}</h3><p>${m.d}</p><ul>${m.k.map(k=>`<li>${k}</li>`).join('')}</ul></a>`).join('')}</div></section>`).join('');
$('#path').innerHTML=MODS.map(m=>`<a href="${m.u}">${m.n===10?'Final game':m.n+' · '+m.t}</a>`).join('');
