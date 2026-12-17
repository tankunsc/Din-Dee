// Din-Dee app logic (uses GROUPS and DB from plants.js, and STR from lang.js)
{
const KEY='dindee.v1';

/* ---------- language ---------- */
let lang='en';try{lang=localStorage.getItem('dindee.lang')==='th'?'th':'en'}catch(e){}
// T('key') gives the text in the current language; T('key', x) fills in a name or number
const T=(k,...a)=>{const v=STR[lang][k]??STR.en[k];return typeof v==='function'?v(...a):v};
const TH=()=>lang==='th';
const loc=()=>TH()?'th-TH':'en-GB';
const gLabel=k=>TH()?GROUPS[k].labelTh:GROUPS[k].label;
const gDesc=k=>TH()?GROUPS[k].descTh:GROUPS[k].desc;
const pName=t=>TH()&&t.th?t.th:t.en;             // plant type name in the current language
const pLight=t=>TH()?t.lightTh:t.light;
const pTip=t=>TH()?t.tipTh:t.tip;

/* ---------- icons ---------- */
const ICONS={
 sprout:'<path d="M12 21v-9"/><path d="M12 12C7.5 12 5 9.5 5 5c4.5 0 7 2.5 7 7z"/><path d="M12 14c0-4 2.5-6.5 7-6.5 0 4.5-2.5 6.5-7 6.5z"/>',
 leaf:'<path d="M4.5 19.5C4.5 10 10 4 20 4c0 10-6 15.5-15.5 15.5z"/><path d="M4.5 19.5 14 10M9.5 14.5h4M12 12V8.5"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4 4 0 0 1 12 7.4a4 4 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z"/><path d="M12 20v-9"/>',
 cactus:'<path d="M10 21V5.5a2 2 0 0 1 4 0V21"/><path d="M14 13h2a2 2 0 0 0 2-2V8"/><path d="M10 11H8a2 2 0 0 1-2-2V7"/><path d="M5 21h14"/>',
 succulent:'<path d="M12 20c-4.5 0-7.5-3-7.5-6.5 3 0 5.5 1.2 7.5 3.5 2-2.3 4.5-3.5 7.5-3.5 0 3.5-3 6.5-7.5 6.5z"/><path d="M12 17c-2.2-2.3-3-5.5-1.8-9.5 1 .8 1.6 1.8 1.8 2.8.2-1 .8-2 1.8-2.8 1.2 4-.4 7.2-1.8 9.5z"/>',
 flower:'<circle cx="12" cy="7.5" r="2"/><path d="M12 5.5C10.5 2.5 13.5 2.5 12 5.5zM14 7.5c3-1.5 3 1.5 0 0zM10 7.5c-3-1.5-3 1.5 0 0zM12 9.5c1.5 3-1.5 3 0 0z"/><path d="M12 11v10M12 17.5c-1.5-2-3.5-2.5-5-1.5M12 15.5c1.5-2 3.5-2.5 5-1.5"/>',
 herb:'<path d="M12 21V7"/><path d="M12 10c-3 0-5-2-5-5 3 0 5 2 5 5zM12 14c3 0 5-2 5-5-3 0-5 2-5 5zM12 18c-3 0-5-2-5-5 3 0 5 2 5 5z"/>',
 fern:'<path d="M6 21C8 14 12 7.5 19 3"/><path d="M8.6 15.5 5.5 14.6M10.4 12.4 7.6 10.6M12.6 9.6 11 6.8M15 7l-.6-3M9.6 16.2l2.6 1.6M11.6 13l3.2.8M13.8 10.2l3.2-.2M16.2 7.6 19 6.4"/>',
 grass:'<path d="M12 20c-.5-6-3.5-10-8.5-11M12 20c.5-6 3.5-10 8.5-11M12 20V5"/><path d="M8 21h8"/>',
 tree:'<path d="M12 21v-7"/><path d="M12 14c-4 0-6.5-2.4-6.5-5.5S8 3 12 3s6.5 2.4 6.5 5.5S16 14 12 14z"/><path d="M12 14l-2.5-2.5M12 12l2.5-2.5"/>'
};
const DROP='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3s-6.5 7-6.5 11.2a6.5 6.5 0 0 0 13 0C18.5 10 12 3 12 3z"/></svg>';
// little potted plant drawn in the summary card
const ART='<svg class="art" viewBox="0 0 88 96" aria-hidden="true"><path d="M44 58V30" style="stroke:var(--green);stroke-width:3;stroke-linecap:round;fill:none"/><path d="M44 42c-12 0-20-7-20-19 12 0 20 7 20 19z" style="fill:var(--green)"/><path d="M44 48c0-11 8-18 21-18 0 11-8 18-21 18z" style="fill:var(--leaf)"/><path d="M24 58h40l-5 32H29z" style="fill:var(--card);stroke:var(--deep);stroke-width:2.5;stroke-linejoin:round"/><path d="M21 58h46" style="stroke:var(--deep);stroke-width:3;stroke-linecap:round"/><path d="M70 10s-5 6-5 9.5a5 5 0 0 0 10 0C75 16 70 10 70 10z" style="fill:var(--wet);opacity:.75"/></svg>';
const CHECK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
// water that fills a button while watering: the water layer, falling drops, and the icons on top
const FILL='<span class="liq" aria-hidden="true"><span class="lvl"></span></span><span class="drops" aria-hidden="true"><i></i><i></i><i></i></span>';
const svgIcon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]||ICONS.sprout}</svg>`;

/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const typeOf=id=>DB.find(t=>t.id===id);
const find=id=>plants.find(p=>p.id===id);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const uid=()=>Math.random().toString(36).slice(2,9);
const ago=t=>{if(!t)return T('never');const s=(Date.now()-t)/1000;if(s<60)return T('justNow');const m=s/60;if(m<60)return T('minAgo',Math.floor(m));const h=m/60;if(h<24)return T('hAgo',Math.floor(h));return T('dAgo',Math.floor(h/24))};
const avatar=(p,cls='av')=>`<span class="${cls}">${p.img?`<img src="${esc(p.img)}" alt="">`:svgIcon(p.icon)}</span>`;
const typeLine=t=>!t?T('custom'):!t.th?esc(t.en):TH()?esc(t.th)+' · '+esc(t.en):esc(t.en)+' · '+esc(t.th);
const status=p=>p.moisture<p.min?'dry':p.moisture>p.max?'wet':'ok';
const statusText=s=>T({dry:'thirsty',ok:'happy',wet:'tooWet'}[s]);
const greet=()=>{const hr=new Date().getHours();return T(hr<12?'greetM':hr<17?'greetA':'greetE')};

/* ---------- data ---------- */
const r1=v=>Math.round(v*10)/10;
const HOUR=36e5,DAY=864e5;
// Makes 30 days of believable sample history, working backwards from the current reading:
// soil dries faster in the afternoon, and every time it reaches the top of the range, that was a watering.
function makeHistory(p){
  const t0=typeOf(p.typeId),rate=GROUPS[t0?t0.g:'mod'].perHour;
  const hist=[],events=[];
  let t=Date.now(),m=p.moisture;
  hist.push({t,m:r1(m)});
  for(let i=0;i<720;i++){
    const prev=t-HOUR,h=new Date(prev).getHours();
    const sun=h>=10&&h<16?1.6:h>=7&&h<19?1:.45;
    let pm=m+rate*sun*(.7+Math.random()*.6);
    if(pm>p.max-2){
      events.push({t:Math.round(t-Math.random()*HOUR*.5),auto:p.auto||Math.random()<.25});
      pm=Math.max(0,p.min-Math.random()*(p.auto?2:6));
    }
    t=prev;m=clamp(pm,0,100);hist.push({t,m:r1(m)});
  }
  hist.reverse();events.reverse();
  return {hist,events,last:events.length?events[events.length-1].t:0};
}
// readings from a time until now, with the live reading added at the end
function series(p,from){const s=p.hist.filter(h=>h.t>=from);s.push({t:Date.now(),m:p.moisture});return s}
function seed(){
  return [
    {id:uid(),name:'Monty',typeId:'monstera',icon:'leaf',img:'',min:35,max:60,moisture:52,auto:false},
    {id:uid(),name:'Krapao',typeId:'holybasil',icon:'herb',img:'',min:40,max:65,moisture:36,auto:false},
    {id:uid(),name:'Spike',typeId:'snake',icon:'grass',img:'',min:15,max:40,moisture:24,auto:true},
    {id:uid(),name:'Lily',typeId:'peacelily',icon:'flower',img:'',min:45,max:75,moisture:63,auto:true}
  ].map(p=>Object.assign(p,makeHistory(p)));
}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(Array.isArray(d)&&d.length)return d}catch(e){}return seed()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(plants.map(({watering,_g,startM,targetM,doneAt,draining,...p})=>p)))}catch(e){}}
let plants=load();
plants.forEach(p=>{
  p.watering=false;
  // data saved by the older version kept history as plain numbers: rebuild it with dates
  if(!Array.isArray(p.hist)||typeof p.hist[0]!=='object')Object.assign(p,makeHistory(p));
  if(!Array.isArray(p.events))p.events=[];
});

/* ---------- plant list ---------- */
const C=2*Math.PI*26; // ring circumference
// 'a' = needs attention, 'b' = doing fine. A plant keeps its group while watering so rows don't jump.
function groupOf(p){if(!(p.watering||settling(p))||!p._g)p._g=status(p)==='ok'?'b':'a';return p._g}
const groupSig=()=>plants.map(p=>p.id+groupOf(p)).join();
let sig='';

function rowHTML(p){
  return `<li class="row" data-id="${p.id}">
    <button class="rowmain" data-act="open"><span class="ring"><svg class="arc" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26" class="trk"/><circle cx="30" cy="30" r="26" class="val" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}"/></svg>${avatar(p)}</span>
      <span class="txt"><b>${esc(p.name)}</b><small><span class="st"></span> · <span class="pc"></span><span class="au"></span></small></span></button>
    <button class="wbtn" data-act="water" aria-label="${esc(T('waterAria',p.name))}">${FILL}<span class="ic">${DROP}</span><span class="tick">${CHECK}</span></button></li>`;
}
function render(){
  sig=groupSig();
  const el=$('#list');
  if(!plants.length){
    el.innerHTML=`<div class="empty"><h2>${T('emptyH')}</h2><p>${T('emptyP')}</p><button class="btn" data-add>${T('addPlant')}</button></div>`;
  }else{
    const a=plants.filter(p=>p._g==='a'),b=plants.filter(p=>p._g==='b');
    el.innerHTML=(a.length?`<h2 class="sec">${T('needs')} <span class="n">${a.length}</span></h2><ul class="list">${a.map(rowHTML).join('')}</ul>`:'')
      +(b.length?`<h2 class="sec">${a.length?T('fine'):T('yours')}</h2><ul class="list">${b.map(rowHTML).join('')}</ul>`:'');
  }
  live();
}
// updates numbers in place every tick (no full redraw, so buttons keep focus)
function live(){
  if(groupSig()!==sig)return render();
  for(const p of plants){
    const r=document.querySelector(`.row[data-id="${p.id}"]`);if(!r)continue;
    const s=status(p);
    r.className='row '+s+fillClass(p);
    r.querySelector('.val').style.strokeDashoffset=(C*(1-clamp(p.moisture,0,100)/100)).toFixed(1);
    r.querySelector('.st').textContent=p.watering?T('watering'):statusText(s);
    r.querySelector('.pc').textContent=Math.round(p.moisture)+'%';
    r.querySelector('.au').textContent=p.auto?' · '+T('autoTag'):'';
    const wb=r.querySelector('.wbtn');wb.disabled=p.watering;wb.style.setProperty('--f',level(p)/100);
  }
  today();
  if(openId&&$('#detailDlg').open)liveDetail();
}

/* ---------- summary card ---------- */
let lastToday='';
function today(){
  const dry=plants.filter(p=>status(p)==='dry'&&!p.watering),wet=plants.filter(p=>status(p)==='wet'&&!p.watering);
  const autoN=plants.filter(p=>p.auto).length,busy=plants.some(p=>p.watering);
  let head,btn='';
  if(!plants.length)head=T('headFirst');
  else if(dry.length===1){head=T('headOneDry',dry[0].name);btn=T('btnWaterOne',dry[0].name)}
  else if(dry.length>1){head=T('headManyDry',dry.length);btn=T('btnWaterAll',dry.length)}
  else if(busy)head=T('wateringDots');
  else if(wet.length===1)head=T('headOneWet',wet[0].name);
  else if(wet.length>1)head=T('headManyWet',wet.length);
  else head=plants.length===1?T('headOneHappy'):T('headAllHappy',plants.length);
  const meta=plants.length?T('meta',plants.length,autoN):T('metaEmpty');
  const html=`<div><p class="hello">${greet()}</p><h1>${esc(head)}</h1><p class="meta">${meta}</p>${btn?`<button class="btn" id="waterAll">${DROP}${esc(btn)}</button>`:''}</div>${ART}`;
  if(html!==lastToday){$('#today').innerHTML=html;lastToday=html}
}
$('#today').addEventListener('click',e=>{if(e.target.closest('#waterAll'))plants.filter(p=>status(p)==='dry').forEach(p=>water(p,false))});

/* ---------- watering ---------- */
// how full the water button is (0-100%): rises with the soil moisture while watering,
// stays full for a moment with a tick when done, then drains away
function level(p){
  if(p.watering)return Math.round(14+86*clamp((p.moisture-p.startM)/Math.max(1,p.targetM-p.startM),0,1));
  return justDone(p)?100:0;
}
const justDone=p=>p.doneAt&&Date.now()-p.doneAt<1100;
const settling=p=>p.doneAt&&Date.now()-p.doneAt<1950; // still showing the animation, so the row stays where it is
const fillClass=p=>(p.watering?' busy':'')+(justDone(p)?' done':'')+(p.watering||settling(p)?' anim':'')+(level(p)>55?' deep':'');
function water(p,isAuto){
  if(p.watering)return;
  const target=Math.min(p.max-3,100);
  p.startM=p.moisture;p.targetM=target;p.doneAt=0;
  groupOf(p);p.watering=true;p.hist.push({t:Date.now(),m:r1(p.moisture)});live();
  const iv=setInterval(()=>{
    p.moisture=Math.min(target,p.moisture+1.2);
    if(p.moisture>=target){clearInterval(iv);p.watering=false;p.doneAt=Date.now();setTimeout(live,1110);setTimeout(live,2000);p.last=Date.now();p.hist.push({t:p.last,m:r1(p.moisture)});p.events.push({t:p.last,auto:!!isAuto});if(p.events.length>300)p.events.shift();save();toast(isAuto?T('toastAuto',p.name):T('toastWatered',p.name))}
    live();
  },110);
}

$('#list').addEventListener('click',e=>{
  const a=e.target.closest('[data-act]');if(!a)return;
  const p=find(a.closest('.row').dataset.id);if(!p)return;
  if(a.dataset.act==='water')water(p,false);
  if(a.dataset.act==='open')openDetail(p.id);
});

/* simulated sensor: soil dries a little every 2 seconds (the ESP32 replaces this later) */
let ticks=0;
setInterval(()=>{
  for(const p of plants){
    if(p.watering||p.draining)continue;
    const t=typeOf(p.typeId),rate=GROUPS[t?t.g:'mod'].rate;
    p.moisture=clamp(p.moisture-rate*(.7+Math.random()*.6),0,100);
    const now=Date.now(),lastH=p.hist[p.hist.length-1];
    if(!lastH||now-lastH.t>=10*60e3)p.hist.push({t:now,m:r1(p.moisture)});
    while(p.hist.length>1500||(p.hist.length&&p.hist[0].t<now-31*DAY))p.hist.shift();
    if(p.auto&&p.moisture<p.min)water(p,true);
  }
  live();if(++ticks%5===0)save();
},2000);

/* ---------- toasts ---------- */
function toast(msg){const t=document.createElement('div');t.className='toast';t.textContent=msg;$('#toasts').append(t);setTimeout(()=>t.remove(),2600)}

/* ---------- details sheet ---------- */
let openId=null;
function openDetail(id){
  const p=find(id);if(!p)return;openId=id;
  const t=typeOf(p.typeId);
  $('#detailBody').innerHTML=`
    <div class="dtop">${avatar(p)}<div><h2>${esc(p.name)}</h2><p>${typeLine(t)}</p><p id="dLast"></p></div></div>
    <div class="gauge">
      <div class="num"><b id="dPct"></b><span class="pill" id="dPill"></span></div>
      <div class="track" aria-hidden="true"><i class="band" style="left:${p.min}%;width:${p.max-p.min}%"></i><i class="fill" id="dFill"></i></div>
      <div class="scale"><span>${T('dry')}</span><span>${T('ideal',p.min,p.max)}</span><span>${T('wet')}</span></div>
    </div>
    <button class="btn wide wfill" id="dWater">${FILL}<span class="ic">${DROP}</span><span class="lbl">${T('waterNow')}</span></button>
    <label class="setting"><span><b>${T('autoWater')}</b><small>${T('autoBelow',p.min)}</small></span><input type="checkbox" id="dAuto" ${p.auto?'checked':''}><span class="sw"></span></label>
    <button class="chart" id="dChartBtn"><span class="cap"><span>${T('last24')}</span><span class="more">${T('seeHistory')}</span></span><span id="dChart"></span></button>
    ${t?`<div class="care"><h3>${T('care')}</h3><p><span class="k">${T('light')}</span> ${esc(pLight(t))}</p><p>${esc(pTip(t))}</p></div>`:''}
    <div class="two"><button class="btn ghost" id="editBtn">${T('edit')}</button><button class="btn danger" id="delBtn">${T('del')}</button></div>`;
  $('#dWater').onclick=()=>water(p,false);
  $('#dChartBtn').onclick=()=>openHistory(id);
  $('#dAuto').onchange=e=>{p.auto=e.target.checked;save();live();toast(p.auto?T('toastAutoOn',p.name):T('toastAutoOff',p.name))};
  $('#editBtn').onclick=()=>{$('#detailDlg').close();openForm(null,id)};
  let armed=false;
  $('#delBtn').onclick=()=>{
    if(!armed){armed=true;$('#delBtn').classList.add('sure');$('#delBtn').textContent=T('tapAgain');return}
    plants=plants.filter(x=>x.id!==id);save();$('#detailDlg').close();render();toast(T('toastRemoved',p.name));
  };
  liveDetail();
  $('#detailDlg').showModal();
}
function spark(p){
  const now=Date.now(),from=now-DAY,hs=series(p,from);if(hs.length<2)return'';
  const pts=hs.map(h=>`${((h.t-from)/DAY*300).toFixed(1)},${(100-h.m).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label="${T('recentAria')}"><rect x="0" y="${100-p.max}" width="300" height="${p.max-p.min}" style="fill:var(--band)"/><polyline points="${pts}" style="fill:none;stroke:var(--green);stroke-width:2.5;stroke-linejoin:round" vector-effect="non-scaling-stroke"/></svg>`;
}
function liveDetail(){
  const p=find(openId);if(!p)return;
  const s=p.watering?'busy':status(p);
  $('#dPct').textContent=Math.round(p.moisture)+'%';
  const pill=$('#dPill');pill.className='pill '+s;pill.textContent=p.watering?T('watering'):statusText(s);
  const f=$('#dFill');f.className='fill '+s;f.style.width=`calc(${clamp(p.moisture,0,100)}% - 6px)`;
  $('#dChart').innerHTML=spark(p);
  $('#dLast').textContent=T('wateredAgo',ago(p.last));
  if(histId===p.id&&$('#histDlg').open&&!scrubbing)drawBig();
  const b=$('#dWater');b.disabled=p.watering;b.className='btn wide wfill'+fillClass(p);b.style.setProperty('--f',level(p)/100);b.querySelector('.lbl').textContent=T(p.watering?'wateringDots':justDone(p)?'watered':'waterNow');
}
$('#detailDlg').addEventListener('close',()=>{openId=null});

/* ---------- history sheet (big graph with dates) ---------- */
let histId=null,range=1,scrubbing=false,sel=null;
const fmtDay=t=>new Date(t).toLocaleDateString(loc(),{weekday:'short',day:'numeric',month:'short'});
const fmtTime=t=>new Date(t).toLocaleTimeString(loc(),{hour:'2-digit',minute:'2-digit',hour12:false});
const fmtWhen=t=>Date.now()-t<60e3?T('now'):fmtDay(t)+', '+fmtTime(t);
function openHistory(id){
  histId=id;range=1;sel=null;
  const p=find(id);$('#hTitle').textContent=T('histTitle',p.name);
  segs();$('#histDlg').showModal();drawBig();
}
function segs(){document.querySelectorAll('#hSeg button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.r===range))}
$('#hSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;range=+b.dataset.r;sel=null;segs();drawBig()};
$('#histDlg').addEventListener('close',()=>{histId=null;sel=null});

function drawBig(){
  const p=find(histId);if(!p)return;
  const box=$('#hChart'),W=Math.max(260,box.clientWidth),H=230,L=36,R=12,TOP=10,B=34;
  const now=Date.now(),from=now-range*DAY,pts=series(p,from);
  const x=t=>L+(t-from)/(now-from)*(W-L-R),y=m=>TOP+(1-m/100)*(H-TOP-B);
  let s=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${T('chartAria',range)}">`;
  s+=`<rect x="${L}" y="${y(p.max)}" width="${W-L-R}" height="${y(p.min)-y(p.max)}" style="fill:var(--band)"/>`;
  for(const v of [0,25,50,75,100])s+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" style="stroke:var(--line)"/><text x="${L-6}" y="${y(v)+4}" text-anchor="end" class="ax">${v}%</text>`;
  // date / time labels along the bottom
  const ticks=[],d=new Date(from);
  if(range===1){d.setMinutes(0,0,0);d.setHours(Math.ceil(d.getHours()/6)*6);for(;d.getTime()<=now;d.setHours(d.getHours()+6))ticks.push([d.getTime(),fmtTime(d)])}
  else{d.setHours(0,0,0,0);d.setDate(d.getDate()+1);const step=range===7?1:7;for(;d.getTime()<=now;d.setDate(d.getDate()+step))ticks.push([d.getTime(),range===7?[d.toLocaleDateString(loc(),{weekday:TH()?'narrow':'short'}),d.getDate()]:[d.toLocaleDateString(loc(),{day:'numeric',month:'short'})]])}
  for(const [t,l] of ticks){const X=x(t);s+=`<line x1="${X}" x2="${X}" y1="${TOP}" y2="${H-B}" style="stroke:var(--line);stroke-dasharray:2 4"/>`;
    const lines=Array.isArray(l)?l:[l],an=X<L+22?'start':X>W-R-22?'end':'middle';s+=lines.map((w,i)=>`<text x="${X}" y="${H-B+15+i*13}" text-anchor="${an}" class="ax">${w}</text>`).join('')}
  const line=pts.map((h,i)=>`${i?'L':'M'}${x(h.t).toFixed(1)},${y(h.m).toFixed(1)}`).join('');
  s+=`<path d="${line}L${x(now).toFixed(1)},${y(0)}L${x(pts[0].t).toFixed(1)},${y(0)}Z" style="fill:var(--green);opacity:.1"/>`;
  s+=`<path d="${line}" style="fill:none;stroke:var(--green);stroke-width:2.2;stroke-linejoin:round"/>`;
  const evs=p.events.filter(e=>e.t>=from);
  for(const e of evs)s+=`<circle cx="${x(e.t)}" cy="${y(0)}" r="4" style="fill:var(--wet)"/>`;
  s+=`<g id="hMark" style="display:none"><line y1="${TOP}" y2="${H-B}" style="stroke:var(--ink);stroke-width:1.2"/><circle r="5.5" style="fill:var(--card);stroke:var(--ink);stroke-width:2.2"/></g></svg>`;
  box.innerHTML=s;
  const svg=box.firstChild;
  // touch or drag across the graph to read any point
  const show=ev=>{
    const r=svg.getBoundingClientRect(),px=(ev.clientX-r.left)*(W/r.width);
    const t=from+(clamp(px,L,W-R)-L)/(W-L-R)*(now-from);
    let best=pts[0];for(const h of pts)if(Math.abs(h.t-t)<Math.abs(best.t-t))best=h;
    sel=best;mark(best);readout(p,best);
  };
  const mark=h=>{const g=svg.querySelector('#hMark');g.style.display='';g.querySelector('line').setAttribute('x1',x(h.t));g.querySelector('line').setAttribute('x2',x(h.t));const c=g.querySelector('circle');c.setAttribute('cx',x(h.t));c.setAttribute('cy',y(h.m))};
  svg.addEventListener('pointerdown',ev=>{scrubbing=true;show(ev)});
  svg.addEventListener('pointermove',ev=>{if(scrubbing||ev.pointerType==='mouse')show(ev)});
  const stop=()=>{scrubbing=false};
  svg.addEventListener('pointerup',stop);svg.addEventListener('pointercancel',stop);
  if(sel&&sel.t>=from)mark(sel);
  readout(p,sel&&sel.t>=from?sel:pts[pts.length-1]);
  // numbers for this period
  const inside=pts.filter(h=>h.m>=p.min&&h.m<=p.max).length;
  const avg=pts.reduce((a,h)=>a+h.m,0)/pts.length;
  $('#hStats').innerHTML=`<div><b>${Math.round(avg)}%</b><span>${T('average')}</span></div><div><b>${Math.round(inside/pts.length*100)}%</b><span>${T('inRangePct')}</span></div><div><b>${evs.length}</b><span>${T('wateringsN',evs.length)}</span></div>`;
  $('#hLog').innerHTML=evs.length?evs.slice().reverse().slice(0,12).map(e=>`<li><span>${fmtDay(e.t)} · ${fmtTime(e.t)}</span><small>${e.auto?T('autoTag'):T('byYou')}</small></li>`).join(''):`<li><span>${T('noWater')}</span></li>`;
}
function readout(p,h){
  const s=T(h.m<p.min?'tooDry':h.m>p.max?'tooWetL':'inRange');
  $('#hVal').textContent=Math.round(h.m)+'%';
  $('#hWhen').textContent=`${fmtWhen(h.t)} · ${s}`;
}
const histRO=new ResizeObserver(()=>{if(histId&&$('#histDlg').open)drawBig()});
histRO.observe($('#hChart'));

/* ---------- add / edit sheet ---------- */
let editId=null,fType=null,fImg='',active=-1;
$('#fIcons').innerHTML=Object.keys(ICONS).map((k,i)=>`<label><input type="radio" name="icon" value="${k}" aria-label="${k}" ${i===0?'checked':''}>${svgIcon(k)}</label>`).join('');
const iconVal=()=>(document.querySelector('input[name=icon]:checked')||{}).value||'sprout';
function preview(){$('#fPreview').innerHTML=fImg?`<img src="${fImg}" alt="">`:svgIcon(iconVal());$('#fNoPhoto').hidden=!fImg}
$('#fIcons').addEventListener('change',preview);
$('#fPhoto').addEventListener('change',e=>{
  // shrink the photo to 240px so it fits in storage
  const f=e.target.files[0];if(!f)return;
  const r=new FileReader();
  r.onload=()=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),s=240,k=Math.max(s/im.width,s/im.height);c.width=c.height=s;c.getContext('2d').drawImage(im,(s-im.width*k)/2,(s-im.height*k)/2,im.width*k,im.height*k);fImg=c.toDataURL('image/jpeg',.82);preview()};im.src=r.result};
  r.readAsDataURL(f);e.target.value='';
});
$('#fNoPhoto').onclick=()=>{fImg='';preview()};

function setRange(min,max){$('#fMin').value=min;$('#fMax').value=max;outs()}
function outs(){$('#oMin').textContent=$('#fMin').value+'%';$('#oMax').textContent=$('#fMax').value+'%'}
function custom(){const on=$('#fCustom').checked;$('#rangeBox').hidden=!on;if(!on&&fType)setRange(fType.min,fType.max)}
$('#fMin').oninput=$('#fMax').oninput=outs;
$('#fCustom').onchange=custom;

function typeInfo(){
  const el=$('#typeInfo');if(!fType){el.hidden=true;return}
  el.hidden=false;el.innerHTML=`<b>${gLabel(fType.g)}</b> · ${T('typeInfo',fType.min,fType.max)}`;
}
function list(q){
  q=q.trim().toLowerCase();
  const res=DB.filter(t=>!q||(t.en+' '+t.th+' '+t.sci).toLowerCase().includes(q));
  active=-1;
  $('#typeList').innerHTML=res.map(t=>`<li role="option" id="opt-${t.id}" data-id="${t.id}"><span>${esc(pName(t))}${t.th?` <small>${esc(TH()?t.en:t.th)}</small>`:''}</span><small>${t.min}–${t.max}%</small></li>`).join('')
    +`<li role="option" id="opt-custom" data-id="custom"><span>${T('other')}</span><small>${T('setOwn')}</small></li>`;
  $('#typeList').hidden=false;$('#fType').setAttribute('aria-expanded','true');
}
function closeList(){$('#typeList').hidden=true;$('#fType').setAttribute('aria-expanded','false');$('#fType').removeAttribute('aria-activedescendant')}
function pick(id){
  if(id==='custom'){fType=null;$('#fType').value=T('other');$('#fCustom').checked=true;custom()}
  else{
    fType=typeOf(id);$('#fType').value=pName(fType);
    if(!$('#fCustom').checked)setRange(fType.min,fType.max);
    const r=document.querySelector(`input[name=icon][value="${fType.icon}"]`);if(r&&!editId){r.checked=true;preview()}
  }
  typeInfo();closeList();
}
$('#fType').addEventListener('focus',e=>list(fType&&e.target.value===pName(fType)?'':e.target.value));
$('#fType').addEventListener('input',e=>list(e.target.value));
$('#fType').addEventListener('keydown',e=>{
  const items=[...$('#typeList').children];if($('#typeList').hidden)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();active=clamp(active+(e.key==='ArrowDown'?1:-1),0,items.length-1);items.forEach((li,i)=>li.setAttribute('aria-selected',i===active));items[active].scrollIntoView({block:'nearest'});$('#fType').setAttribute('aria-activedescendant',items[active].id)}
  if(e.key==='Enter'&&active>=0){e.preventDefault();pick(items[active].dataset.id)}
  if(e.key==='Escape'){e.preventDefault();e.stopPropagation();closeList()}
});
$('#typeList').addEventListener('mousedown',e=>{const li=e.target.closest('li');if(li){e.preventDefault();pick(li.dataset.id)}});
$('#fType').addEventListener('blur',()=>setTimeout(closeList,150));

function openForm(typeId,id){
  editId=id||null;const p=id&&find(id);
  $('#formTitle').textContent=T(p?'editPlant':'addPlant');$('#fSave').textContent=T(p?'saveChanges':'addPlant');
  fType=typeOf(p?p.typeId:typeId)||null;fImg=p?p.img:'';
  $('#fName').value=p?p.name:'';
  $('#fType').value=fType?pName(fType):(p?T('other'):'');
  const ic=document.querySelector(`input[name=icon][value="${p?p.icon:(fType?fType.icon:'sprout')}"]`);if(ic)ic.checked=true;
  $('#fCustom').checked=p?(!fType||p.min!==fType.min||p.max!==fType.max):false;
  setRange(p?p.min:(fType?fType.min:35),p?p.max:(fType?fType.max:60));
  $('#fAuto').checked=p?p.auto:false;$('#fErr').hidden=true;
  custom();typeInfo();preview();closeList();
  $('#formDlg').showModal();
}
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#fName').value.trim(),min=+$('#fMin').value,max=+$('#fMax').value;
  let msg='';
  if(!name)msg=T('errName');
  else if(!fType&&$('#fType').value.trim()!==T('other'))msg=T('errType');
  else if(max-min<10)msg=T('errRange');
  if(msg){$('#fErr').textContent=msg;$('#fErr').hidden=false;return}
  const data={name,typeId:fType?fType.id:'custom',icon:iconVal(),img:fImg,min,max,auto:$('#fAuto').checked};
  if(editId){Object.assign(find(editId),data);toast(T('toastUpdated',name))}
  else{const m=Math.round((min+max)/2);plants.unshift({id:uid(),...data,moisture:m,last:0,hist:[{t:Date.now(),m}],events:[],watering:false});toast(T('toastAdded',name))}
  save();$('#formDlg').close();location.hash='plants';render();
});

/* close buttons, tap outside to close, and every "add" button */
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
document.addEventListener('click',e=>{if(e.target.closest('[data-add]'))openForm()});

/* ---------- plant guide ---------- */
let gFilter='all';
function guideTop(){
  $('#libChips').innerHTML=[['all',T('all')]].concat(Object.keys(GROUPS).map(k=>[k,gLabel(k)])).map(([k,l])=>`<button class="chip" data-g="${k}" aria-pressed="${k===gFilter}">${l}</button>`).join('');
  $('#groupKey').innerHTML=Object.keys(GROUPS).map(k=>{
    const ts=DB.filter(t=>t.g===k),mn=Math.min(...ts.map(t=>t.min)),mx=Math.max(...ts.map(t=>t.max));
    return `<div class="grp"><b>${gLabel(k)}</b> · ${mn}–${mx}%<div class="mini"><i style="left:${mn}%;width:${mx-mn}%"></i></div>${gDesc(k)}</div>`;
  }).join('');
}
function renderLib(){
  const q=$('#libSearch').value.trim().toLowerCase();
  const res=DB.filter(t=>(gFilter==='all'||t.g===gFilter)&&(!q||(t.en+' '+t.th+' '+t.sci).toLowerCase().includes(q)));
  $('#lib').innerHTML=res.length?res.map(t=>`<li><details class="trow"><summary><span class="av">${svgIcon(t.icon)}</span><span class="txt"><b>${esc(pName(t))}</b><small>${t.th?esc(TH()?t.en:t.th):`<i>${esc(t.sci)}</i>`}</small></span><span class="rng">${t.min}–${t.max}%</span></summary>
    <div class="tbody"><p><span class="k">${gLabel(t.g)} · ${T('light')}</span> ${esc(pLight(t))}</p><p>${esc(pTip(t))}</p><button class="btn" data-pick="${t.id}">${T('addToMine')}</button></div></details></li>`).join('')
    :`<li class="empty"><h2>${T('noMatchH')}</h2><p>${T('noMatchP')}</p></li>`;
}
$('#libSearch').oninput=renderLib;
$('#libChips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;gFilter=c.dataset.g;document.querySelectorAll('.chip').forEach(x=>x.setAttribute('aria-pressed',x===c));renderLib()};
$('#lib').onclick=e=>{const b=e.target.closest('[data-pick]');if(b)openForm(b.dataset.pick)};

/* ---------- pages ---------- */
function route(){
  const lib=location.hash==='#library';
  $('#viewPlants').hidden=lib;$('#viewLib').hidden=!lib;
  document.querySelectorAll('[data-nav]').forEach(a=>{if(a.dataset.nav===(lib?'library':'plants'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);

/* ---------- test buttons (bottom of the page) ---------- */
const root=document.documentElement;
function isDark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
function themeLabel(){$('#themeBtn').textContent=T(isDark()?'themeToLight':'themeToDark')}
$('#themeBtn').onclick=()=>{root.dataset.theme=isDark()?'light':'dark';themeLabel()};
$('#resetBtn').onclick=()=>{plants=seed();save();render();toast(T('toastReset'))};

/* ---------- secret demo controls (for presenting) ----------
   Keyboard:  D = a random plant WITHOUT auto watering quickly dries to 0%, so you can tap its water button
              A = a random plant WITH auto watering dries out, then waters itself
   Phone:     tap the greeting ("Good evening") 3 times = D
              tap the little plant picture 3 times       = A
   Nothing on screen shows these exist. */
function dropTo(p,to,done){
  p.draining=true;
  const iv=setInterval(()=>{
    p.moisture=Math.max(to,p.moisture-3);
    if(p.moisture<=to){clearInterval(iv);p.draining=false;p.hist.push({t:Date.now(),m:r1(p.moisture)});save();if(done)done()}
    live();
  },50);
}
const pickOne=list=>list[Math.floor(Math.random()*list.length)];
function demoDry(){
  const c=plants.filter(p=>!p.auto&&!p.watering&&!p.draining&&p.moisture>0);
  if(c.length)dropTo(pickOne(c),0);
}
function demoAuto(){
  const c=plants.filter(p=>p.auto&&!p.watering&&!p.draining);
  if(!c.length)return;
  const p=pickOne(c);
  dropTo(p,Math.max(0,p.min-10),()=>setTimeout(()=>water(p,true),700)); // short pause so people see it's thirsty first
}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;
  if(e.target.closest('input,textarea,select'))return; // don't trigger while typing a name
  const k=e.key.toLowerCase();
  if(k==='d')demoDry();
  if(k==='a')demoAuto();
});
let taps={el:null,n:0,t:0};
$('#today').addEventListener('click',e=>{
  const el=e.target.closest('.hello')?'hello':e.target.closest('.art')?'art':null;if(!el)return;
  const now=Date.now();
  taps=taps.el===el&&now-taps.t<600?{el,n:taps.n+1,t:now}:{el,n:1,t:now};
  if(taps.n===3){taps.n=0;if(el==='hello')demoDry();else demoAuto()}
});

// language button: switches every text on the page and remembers the choice
function applyLang(){
  root.lang=lang;
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=T(e.dataset.i));
  document.querySelectorAll('[data-iph]').forEach(e=>e.placeholder=T(e.dataset.iph));
  document.querySelectorAll('[data-ia]').forEach(e=>e.setAttribute('aria-label',T(e.dataset.ia)));
  $('#langBtn').textContent=T('langBtn');
  lastToday='';themeLabel();guideTop();renderLib();render();
}
$('#langBtn').onclick=()=>{
  lang=TH()?'en':'th';try{localStorage.setItem('dindee.lang',lang)}catch(e){}
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  applyLang();
};

applyLang();route();
}
