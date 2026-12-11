'use strict';
const $=id=>document.getElementById(id), m=$('m');
const P={home:'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',lib:'M4 4v16M9 4v16M14 4v16M17 4.5l3.5 15',ai:'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v5M16.5 18.5h5',quiz:'M8 4h8v3H8zM8 5H5v16h14V5h-3M9 12h7M9 16h5',prog:'M4 20h16M7 16v-4M12 16V6M17 16V9',back:'M15 5l-7 7 7 7',star:'M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z',pencil:'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',moon:'M20 14.5A8.5 8.5 0 0 1 9.500 4 8.5 8.5 0 1 0 20 14.500z',book:'M2 5c3-1.3 7-1.3 10 1 3-2.3 7-2.3 10-1v14c-3-1-7-1-10 1-3-2-7-2-10-1zM12 6v14',sheet:'M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7',lec:'M3 4h18v12H3zM12 16v4M8 20h8',exam:'M6 3h9l4 4v14H6zM9 14l2.500 2.500L16 12',play:'M8 5l11 7-11 7z',topic:'M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5'};
const ic=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k]}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- content model ---------- */
const SOURCES=[
 {id:'books',name:'Books',ic:'book',items:[{n:'Initiative Book',a:'Obstetric protocols',d:BOOK},{n:"Tmbool's Notes",a:'ملزمة تمبول',d:TMB}]},
 {id:'sheets',name:'University Sheets',ic:'sheet',items:[]},
 {id:'lectures',name:'Lectures',ic:'lec',items:[]},
 {id:'exams',name:'Previous Exams',ic:'exam',items:[]}
];
const DOCS=SOURCES.flatMap(s=>s.items.map(d=>({...d,src:s.id})));
const ALL=[];
DOCS.forEach((d,di)=>d.d.forEach((c,ci)=>c.l.forEach((x,li)=>ALL.push({id:x.k||x.t,t:x.t,s:x.s,chap:c.c,di,ci,li,n:ALL.length}))));
const BY=Object.fromEntries(ALL.map(a=>[a.id,a]));

/* Topic -> lecture titles. A new lecture that is not listed here appears under "Other". */
const TOPICS={
 Obstetrics:[
  ['Antenatal care',[]],
  ['Hypertensive disorders',['Pre-Eclampsia and Eclampsia','Pregnancy-Induced Hypertension (PIH)','Pre-eclampsia','Eclampsia','Chronic Hypertension']],
  ['Antepartum haemorrhage',['Antepartum Haemorrhage (APH)','Antepartum Haemorrhage (Overview)','Placenta Praevia','Abruptio Placentae','Vasa Praevia']],
  ['Labour',['Natural Labour','Prolonged & Obstructed Labour','Induction of Labour','Syntocinon Therapy','Breech Presentation','Multiple Pregnancy','Malposition & Malpresentation']],
  ['Postpartum haemorrhage',['Primary Postpartum Haemorrhage (PPH)','Postpartum Haemorrhage','Retained Placenta With No Postpartum Haemorrhage','Massive Obstetric Haemorrhage','Morbidly Adherent Placenta']],
  ['Obstetric emergencies',['Cord Prolapse','Shoulder Dystocia','Ruptured Uterus','Uterine Rupture','Acute Inversion of the Uterus','Uterine Inversion','Amniotic Fluid Embolism','Postpartum Collapse','Neonatal Resuscitation']],
  ['Operative obstetrics',['Instrumental Vaginal Delivery','Caesarean Section','VBAC','Scarred Uterus','Anaesthesia for Caesarean Section','Third & Fourth Degree Perineal Tear']],
  ['Preterm labour & PROM',['Premature Rupture of Membranes (PROM)','Pre-Term Labour','Preterm Labour']],
  ['Medical disorders in pregnancy',['Gestational Diabetes Mellitus (GDM)','Diabetes in Pregnancy','Malaria in Pregnancy','HIV in Pregnancy','Epilepsy','Epilepsy in Pregnancy','Bronchial Asthma in Pregnancy','Anaemia in Pregnancy','DVT & Pulmonary Embolism in Pregnancy','DVT','Pulmonary Embolism','Antiphospholipid Syndrome','Heart Disease in Pregnancy','Cardiac Diseases','Rheumatic Heart Disease','Sickle Cell Disease','Obstetric Cholestasis','Acute Fatty Liver of Pregnancy']],
  ['Fetal conditions',['IUFD','IUGR']],
  ['Transfusion & fluids',['Blood Transfusion','Fluids and Electrolytes Therapy','Notes on Anti-D']]
 ],
 Gynaecology:[
  ['Menstrual disorders',['Menstrual Cycle','Abnormal Menstrual Cycle','Amenorrhoea','Dysmenorrhoea','Menorrhagia','PCOS']],
  ['Infertility',['Subfertility']],
  ['Endometriosis',[]],
  ['Gynaecological oncology',['Uterine Tumours','Cervical Tumours','Ovarian Tumours']],
  ['Early pregnancy problems',['Miscarriage','Ectopic Pregnancy','Gestational Trophoblastic Disease']],
  ['Contraception',['Contraception']],
  ['Genital infections',['Genital Infections']]
 ]
};
const TP=[];
for(const [branch,list] of Object.entries(TOPICS))for(const [name,titles] of list)TP.push({branch,name,l:ALL.filter(a=>titles.includes(a.t))});
const rest=ALL.filter(a=>!TP.some(t=>t.l.includes(a)));
if(rest.length)TP.push({branch:'Obstetrics',name:'Other',l:rest});
TP.forEach((t,i)=>t.l.forEach(a=>a.tp=i));

/* Questions: each stored once, linked to one lecture (topic and source follow from it). */
const PE='Pre-Eclampsia and Eclampsia',CS='Caesarean Section';
const QLINK=[PE,PE,PE,'Primary Postpartum Haemorrhage (PPH)','Anaesthesia for Caesarean Section',CS,CS,CS,PE,CS];
const QS=QUIZ.map((q,i)=>({i,q:q[0],o:q[1],a:q[2],e:q[3],lec:q[4]||QLINK[i]}));

/* ---------- state ---------- */
const BLANK=()=>({a:0,c:0,done:{},bm:{},know:{},hl:{},ink:{},pos:{},last:null,qs:{},log:[],theme:null});
let st=BLANK();
try{Object.assign(st,JSON.parse(localStorage.getItem('obg2'))||{})}catch(e){}
const save=()=>{try{localStorage.setItem('obg2',JSON.stringify(st))}catch(e){}};
let toastT;const toast=t=>{$('toast').textContent=t;$('toast').classList.add('s');clearTimeout(toastT);toastT=setTimeout(()=>$('toast').classList.remove('s'),2200)};
const theme=()=>{const d=st.theme?st.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light';document.querySelector('meta[name=theme-color]').content=d?'#0c1522':'#ffffff'};

/* ---------- router ---------- */
let hist=[],cur=null;
const TABS=[['home','Home','home'],['lib','Library','lib'],['ai','AI','ai'],['quiz','Questions','quiz'],['prog','Progress','prog']];
const tabOf=v=>({topic:'lib',group:'lib',doc:'lib',chap:'lib',read:'lib',cards:'lib'}[v]||v);
function keepPos(){if(cur&&cur[0]==='read'&&cur[1].tab!=='key'){st.pos[cur[1].id]=Math.round(scrollY);save()}}
function render(v,a){act.length=0;closeTools(v==='read');cur=[v,a];$('back').hidden=hist.length<2;$('star').hidden=v!=='read';$('bar').style.width=0;m.className='';
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===tabOf(v)));scrollTo(0,0);V[v](a||{})}
function go(v,a){keepPos();hist.push([v,a||{}]);history.pushState(hist.length,'');render(v,a||{})}
function swap(v,a){hist[hist.length-1]=[v,a];render(v,a)}
function tab(v){keepPos();hist=[[v,{}]];render(v,{})}
addEventListener('popstate',()=>{if(hist.length<2)return;keepPos();hist.pop();render(...hist[hist.length-1])});
addEventListener('pagehide',keepPos);
const title=t=>$('ttl').textContent=t;
const act=[];/* click handlers for the current view */
function paint(html){m.innerHTML=html}
const on=fn=>`data-a="${act.push(fn)-1}"`;
m.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(el&&act[el.dataset.a])act[el.dataset.a](el,e)});

const row=(label,right,fn,cls='',icon='')=>`<button class="row ${cls}" ${on(fn)}>${icon?ic(icon):''}<b>${label}</b><small>${right}</small></button>`;
const lecRow=(a,right)=>row(esc(a.t),right??esc(DOCS[a.di].n),()=>go('read',{id:a.id}),st.done[a.id]?'done':'');
const doneOf=l=>l.filter(a=>st.done[a.id]).length;
const qFor=ids=>QS.filter(q=>ids.includes(q.lec));

/* ---------- search ---------- */
const STOP=new Set('the a an of in on for to is are and or what how why when which with does do be this that it as at by from about not can should i me explain tell'.split(' '));
const words=s=>(s.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(w=>w.length>1&&!STOP.has(w)).map(w=>w.length>4?w.replace(/(ies|es|s)$/,''):w);
const PASS=[];ALL.forEach(a=>a.s.forEach(([h,lines],si)=>{for(let i=0;i<lines.length;i+=5){const ls=lines.slice(i,i+6);PASS.push({a,si,h,ls,body:ls.join(' ').toLowerCase(),head:(a.t+' '+h).toLowerCase()})}}));
function find(q,pool,n){const w=[...new Set(words(q))];if(!w.length)return[];
 const idf=Object.fromEntries(w.map(t=>[t,Math.log(1+PASS.length/(1+PASS.filter(p=>p.body.includes(t)||p.head.includes(t)).length))]));
 return pool.map(p=>{let s=0,hit=0;for(const t of w){const c=p.body.split(t).length-1,h=p.head.includes(t);if(c||h)hit++;s+=idf[t]*(Math.min(c,3)+(h?2:0))}return{p,s:s*(hit/w.length)**2,hit}})
  .filter(r=>r.hit>=Math.ceil(w.length/2)).sort((x,y)=>y.s-x.s).slice(0,n).map(r=>r.p)}

/* ---------- reader text ---------- */
const mark=s=>esc(s.replace(/[\uE000-\uF8FF]/g,'•')).replace(/\b(\d+(\.\d+)?\s?[-–]?\s?\d*\s?(mg|gm|g|IU|ml|microgram|mcg|units?|hours?|minutes?|weeks?|days?|%|mmHg))\b|\b(NEVER|DO NOT|AVOID|STOP|CONTRAINDICATED|EMERGENCY|IMMEDIATELY|urgent\w*)\b/gi,'<span class="red">$&</span>');
const isAlert=x=>x.length>8&&x===x.toUpperCase()&&/[A-Z]{4}/.test(x);
const BUL=/^\s*(?:[•▪▫◦●○■□➢➤➔→⇒✓✔❖◆\-–*]|[-]|o(?=\s))\s*/;
const cls=x=>{if(isAlert(x))return'alert';const t=x.replace(BUL,''),b=t!==x;if(t.length<70&&/:\s*$/.test(t))return'sub';return b?(/^\s*[o◦○\-–]/.test(x)?'li l2':'li'):''};
const txt=x=>mark(x.replace(BUL,''));
const isKey=x=>isAlert(x)||/\d\s?(mg|gm|g|IU|ml|mcg|microgram|units?|weeks?|%|mmHg)\b|\b(never|do not|avoid|contraindicat)/i.test(x);

/* ---------- views ---------- */
const V={};
V.home=()=>{title('ObGynity');const L=BY[st.last],d=doneOf(ALL),week=st.log.filter(l=>Date.now()-l.d<7*864e5),wa=week.reduce((n,l)=>n+l.n,0);
 const bms=ALL.filter(a=>st.bm[a.id]);
 paint(`<div class="hero"><img src="logo.jpg" alt="ObGynity"><b>ObGynity</b><span>Learn. Understand. Practice.</span></div>
 <button class="card cont" ${on(()=>L?go('read',{id:L.id}):tab('lib'))}><small>${L?'Continue learning':'Start studying'}</small><b>${L?esc(L.t):'Open the Study Library'}</b>${L?`<small>${esc(DOCS[L.di].n)}</small>`:''}</button>
 <div class="grid">
  <button class="card" ${on(()=>tab('lib'))}>${ic('lib')}<b>Study Library</b><small>By topic or by source</small></button>
  <button class="card" ${on(()=>run(shuffle(QS).slice(0,5),'study','Quick practice'))}>${ic('quiz')}<b>Quick Practice</b><small>5 questions</small></button>
  <button class="card" ${on(()=>tab('ai'))}>${ic('ai')}<b>Ask</b><small>Find answers in your sources</small></button>
  <button class="card" ${on(()=>tab('prog'))}>${ic('prog')}<b>This week</b><small>${wa} question${wa===1?'':'s'} answered<br>${d} of ${ALL.length} chapters done</small></button>
 </div>
 <h2>Bookmarks</h2>${bms.length?bms.map(a=>lecRow(a)).join(''):'<p class="mut">Tap the star while reading to save a chapter here.</p>'}`)};

V.lib=()=>{title('Study Library');const mode=st.libMode||'topic';
 let body='';
 if(mode==='topic'){body=['Obstetrics','Gynaecology'].map(b=>`<div class="${b==='Gynaecology'?'gyn':''}"><h2>${b}</h2>${TP.map((t,k)=>t.branch!==b?'':row(t.name,t.l.length?`${t.l.length} chapter${t.l.length>1?'s':''}`:'No material yet',()=>go('topic',{k}),t.l.length?'':'empty')).join('')}</div>`).join('')}
 else body=SOURCES.map(s=>row(s.name,s.items.length?`${s.items.length} source${s.items.length>1?'s':''}`:'Empty',()=>go('group',{id:s.id}),s.items.length?'':'empty',s.ic)).join('');
 paint(`<input type="search" id="q" placeholder="Search all materials..." aria-label="Search all materials">
 <div id="res"></div><div id="browse"><div class="seg" style="margin-top:14px">${['topic','source'].map(k=>`<button class="${mode===k?'on':''}" ${on(()=>{st.libMode=k;save();swap('lib',{})})}>By ${k==='topic'?'Topic':'Source'}</button>`).join('')}</div>${body}</div>`);
 const base=act.length;
 $('q').oninput=e=>{const q=e.target.value.trim();act.length=base;$('browse').hidden=q.length>2;
  if(q.length<3){$('res').innerHTML='';return}
  const l=q.toLowerCase(),o=ALL.filter(a=>a.t.toLowerCase().includes(l)||a.s.some(s=>s[1].some(t=>t.toLowerCase().includes(l))));
  o.sort((x,y)=>y.t.toLowerCase().includes(l)-x.t.toLowerCase().includes(l));
  $('res').innerHTML=o.length?o.map(a=>lecRow(a)).join(''):'<p class="mut">No match. Try a drug name or a condition.</p>'}};

function toolRow(ids,label,scope){const qs=qFor(ids);
 return `<div class="acts"><button class="btn p" ${on(()=>qs.length?run(qs,'study',label):toast('No questions for this yet'))}>Practice (${qs.length})</button><button class="btn" ${on(()=>go('cards',{ids,label}))}>Flashcards</button><button class="btn" ${on(()=>go('ai',scope))}>Ask</button></div>`}

V.topic=({k})=>{const t=TP[k],ids=t.l.map(a=>a.id);title(t.name);
 if(!t.l.length){paint(`<div class="card"><b>No material yet</b><p class="mut">Nothing in the current sources is filed under ${t.name}. Add material and list its title under this topic.</p></div>`);return}
 paint(toolRow(ids,t.name,{topic:k})+DOCS.map(d=>{const l=t.l.filter(a=>DOCS[a.di].n===d.n);return l.length?`<h2>${esc(d.n)}</h2>`+l.map(a=>lecRow(a,esc(a.chap))).join(''):''}).join(''))};

V.group=({id})=>{const s=SOURCES.find(x=>x.id===id);title(s.name);
 paint(s.items.length?DOCS.map((d,di)=>d.src!==id?'':row(esc(d.n),`${ALL.filter(a=>a.di===di).length} chapters`,()=>go('doc',{di}),'',s.ic)).join(''):`<div class="card"><b>Nothing here yet</b><p class="mut">${{exams:'Previous exam papers',sheets:'University sheets',lectures:'Your lectures'}[id]} will appear here once you add them.</p></div>`)};

V.doc=({di})=>{const d=DOCS[di],l=ALL.filter(a=>a.di===di);title(d.n);
 paint(`<p class="mut">${esc(d.a)} · ${doneOf(l)} of ${l.length} done</p>`+toolRow(l.map(a=>a.id),d.n,{doc:di})+d.d.map((c,ci)=>{const x=l.filter(a=>a.ci===ci);return row(esc(c.c),`${doneOf(x)}/${x.length}`,()=>go('chap',{di,ci}))}).join(''))};
V.chap=({di,ci})=>{title(DOCS[di].d[ci].c);paint(ALL.filter(a=>a.di===di&&a.ci===ci).map(a=>lecRow(a,st.done[a.id]?'✓ Done':'')).join(''))};

V.read=(p)=>{const a=BY[p.id],d=DOCS[a.di],key=p.tab==='key';title(a.t);st.last=a.id;save();m.className='reading';
 const star=$('star'),setStar=()=>{star.innerHTML=ic('star');star.classList.toggle('on',!!st.bm[a.id])};setStar();
 star.onclick=()=>{st.bm[a.id]?delete st.bm[a.id]:st.bm[a.id]=1;save();setStar();toast(st.bm[a.id]?'Bookmarked':'Bookmark removed')};
 const secs=a.s.map(([h,lines],si)=>({h,si,l:lines.map((x,i)=>({x,i})).filter(o=>!key||isKey(o.x))})).filter(s=>s.l.length);
 const hl=Array.isArray(st.hl[a.id])?Object.fromEntries(st.hl[a.id].map(k=>[k,'y'])):{...st.hl[a.id]},prev=ALL[a.n-1],next=ALL[a.n+1],near=b=>b&&b.di===a.di?b:null;
 const qs=qFor([a.id]);
 paint(`${secs.length>1?`<div class="chips">${secs.map(s=>`<button ${on(()=>$('s'+s.si).scrollIntoView({behavior:'smooth'}))}>${esc(s.h)}</button>`).join('')}</div>`:''}
 <div class="mut">${esc(d.n)} › ${esc(a.chap)}</div>
 <div class="seg" style="margin-top:8px"><button class="${key?'':'on'}" ${on(()=>swap('read',{id:a.id}))}>Full text</button><button class="${key?'on':''}" ${on(()=>{keepPos();swap('read',{id:a.id,tab:'key'})})}>Key lines</button></div>
 ${key?'<div class="note">Picked automatically: warnings, doses and numbers only. This is not a reviewed summary, so read the full text for context.</div>':''}
 <div class="acts"><button class="btn" ${on(()=>openTools())}>Pens & highlight</button><button class="btn" ${on(()=>go('ai',{lec:a.id}))}>Ask</button><button class="btn" ${on(()=>qs.length?run(qs,'study',a.t):toast('No questions for this page yet'))}>Practice (${qs.length})</button><button class="btn" ${on(()=>go('cards',{ids:[a.id],label:a.t}))}>Flashcards</button></div>
 <div id="page">${secs.length?secs.map(s=>`<section class="sec" id="s${s.si}"><h3>${esc(s.h)}</h3>${s.l.map(({x,i})=>{const k=s.si+'.'+i;return`<p data-k="${k}" class="${cls(x)}${hl[k]?' hl-'+hl[k]:''}" ${on(el=>paintLine(a.id,hl,k,el))}>${txt(x)}</p>`}).join('')}</section>`).join(''):'<p class="mut">No key lines found. Open the full text.</p>'}</div>
 <div class="acts"><button class="btn p" ${on(el=>{st.done[a.id]=1;save();el.textContent='✓ Done'})}>${st.done[a.id]?'✓ Done':'Mark as done'}</button></div>
 <div class="acts">${near(prev)?`<button class="btn" ${on(()=>{keepPos();swap('read',{id:prev.id})})}>‹ Previous</button>`:''}${near(next)?`<button class="btn" ${on(()=>{keepPos();swap('read',{id:next.id})})}>Next ›</button>`:''}</div>`);
 inkSetup(a.id,hl);
 if(!key&&st.pos[a.id]>200){const y=st.pos[a.id];requestAnimationFrame(()=>scrollTo(0,y))}};

/* ---------- pens and highlighter ---------- */
const COLORS={pen:['#14243a','#1565c0','#d32f2f','#1d8a58','#7b1fa2','#ef6c00'],marker:['#ffd600','#35d07f','#40b4ff','#ff6fa5','#ff9800'],hl:['y','g','b','p','o']};
const SW={y:'#ffd600',g:'#35d07f',b:'#40b4ff',p:'#ff6fa5',o:'#ff9800'};
const TOOLS=[['hl','Highlight'],['pen','Pen'],['marker','Marker'],['erase','Eraser']];
const T={open:false,tool:null,color:{hl:'y',pen:'#1565c0',marker:'#ffd600'},size:1,undo:[],doc:null,finger:true,rub:1,part:true,clear:null}
const RUB=[8,18,34];
function closeTools(reading){T.open=false;T.tool=null;T.undo=[];T.doc=null;$('tools').hidden=!reading;drawBar()}
function openTools(){T.open=true;T.tool=T.tool||'hl';drawBar();toast('Tap a line to highlight it')}
function drawBar(){const el=$('tools');el.className=T.open?'open':'';m.dataset.tool=T.tool||'';
 if(!T.open){el.innerHTML=`<button class="fab" data-t="open" aria-label="Pens and highlighter">${ic('pencil')}</button>`;return}
 const pal=COLORS[T.tool]||[],drawing=T.tool==='pen'||T.tool==='marker';
 el.innerHTML=`<div class="tr">${TOOLS.map(([k,n])=>`<button class="${T.tool===k?'on':''}" data-t="${k}">${n}</button>`).join('')}</div>
 <div class="tr">${pal.map(c=>`<button class="sw ${T.color[T.tool]===c?'on':''}" data-c="${c}" style="--c:${SW[c]||c}" aria-label="Colour"></button>`).join('')}
 ${T.tool==='erase'?RUB.map((v,i)=>`<button class="sz rub ${T.rub===i?'on':''}" data-r="${i}" aria-label="${['Small','Medium','Large'][i]} eraser"><i style="width:${8+i*7}px;height:${8+i*7}px"></i></button>`).join('')+`<button data-t="part">Erases: ${T.part?'part':'whole stroke'}</button><button data-t="clear">Clear page</button>`:''}
 ${drawing?[0,1,2].map(i=>`<button class="sz ${T.size===i?'on':''}" data-s="${i}" aria-label="${['Thin','Medium','Thick'][i]} line"><i style="width:${5+i*4}px;height:${5+i*4}px"></i></button>`).join(''):''}</div>
 ${drawing||T.tool==='erase'?`<div class="tr"><button data-t="finger">Finger: ${T.finger?'writes':'scrolls'}</button></div>`:''}
 <div class="tr"><button data-t="undo">Undo</button><button data-t="close">Done</button></div>`}
$('tools').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.c)T.color[T.tool]=d.c;else if(d.s)T.size=+d.s;else if(d.t==='open')return openTools();else if(d.t==='close'){T.open=false;T.tool=null}
 else if(d.t==='finger'){T.finger=!T.finger;toast(T.finger?'Pen and finger both write':'Pen writes, finger scrolls')}else if(d.r)T.rub=+d.r;else if(d.t==='part')T.part=!T.part;
 else if(d.t==='clear'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to clear';return}T.clear&&T.clear();toast('Page cleared. Undo brings it back')}
 else if(d.t==='undo'){const u=T.undo.pop();u?u():toast('Nothing to undo');return}else T.tool=d.t;
 drawBar()});
const setHl=(el,c)=>{el.classList.remove(...COLORS.hl.map(x=>'hl-'+x));if(c)el.classList.add('hl-'+c)};
function paintLine(id,hl,k,el){if(T.tool!=='hl'&&T.tool!=='erase')return;const old=hl[k],nu=T.tool==='erase'||old===T.color.hl?undefined:T.color.hl;if(old===nu)return;
 const set=c=>{c?hl[k]=c:delete hl[k];setHl(el,c);st.hl[id]={...hl};save()};set(nu);T.undo.push(()=>set(old))}

/* Freehand ink. Each stroke is anchored to the line where it starts, so it follows the text. */
let ro;
function inkSetup(id,hlNow){const page=$('page');if(!page)return;T.doc=id;
 const NS='http://www.w3.org/2000/svg',svg=document.createElementNS(NS,'svg');svg.id='ink';page.appendChild(svg);
 const lines=()=>[...page.querySelectorAll('p[data-k]')],list=()=>st.ink[id]||(st.ink[id]=[]);
 const abs=s=>{const p=page.querySelector(`p[data-k="${s.b}"]`);if(!p)return null;const W=page.clientWidth;return s.p.map(([x,y])=>[x*W,p.offsetTop+y])};
 const path=pts=>'M'+pts.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+(pts.length===1?'l.1 0':'');
 const shape=s=>{const e=document.createElementNS(NS,'path');e.setAttribute('stroke',s.c);e.setAttribute('stroke-width',s.w);if(s.t==='marker')e.setAttribute('opacity','.38');svg.appendChild(e);return e};
 const redraw=()=>{svg.textContent='';(st.ink[id]||[]).forEach(s=>{const pts=abs(s);if(pts)shape(s).setAttribute('d',path(pts))})};
 ro&&ro.disconnect();ro=new ResizeObserver(redraw);ro.observe(page);redraw();
 let pts=null,el=null,pid=null,scrollY0=null;
 const at=e=>{const r=page.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 const copyInk=()=>(st.ink[id]||[]).slice();
 const dot=()=>{let c=svg.querySelector('circle');if(!c){c=document.createElementNS(NS,'circle');c.setAttribute('class','rubber');svg.appendChild(c)}return c};
 /* part mode cuts only what the circle touches; stroke mode removes the whole line */
 const erase=([x,y])=>{const R=RUB[T.rub],W=page.clientWidth,out=[];let changed=false;
  for(const s of st.ink[id]||[]){const a=abs(s);if(!a){out.push(s);continue}
   const d=[a[0]];for(let i=1;i<a.length;i++){const p=a[i-1],q=a[i],n=Math.max(1,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/3));for(let k=1;k<=n;k++)d.push([p[0]+(q[0]-p[0])*k/n,p[1]+(q[1]-p[1])*k/n])}
   const keep=d.map(p=>Math.hypot(p[0]-x,p[1]-y)>R+s.w/2);
   if(keep.every(Boolean)){out.push(s);continue}
   changed=true;if(!T.part)continue;
   const top=page.querySelector(`p[data-k="${s.b}"]`).offsetTop;let run=[];
   const flush=()=>{if(run.length>1)out.push({...s,p:run.map(([px,py])=>[+(px/W).toFixed(4),+(py-top).toFixed(1)])});run=[]};
   d.forEach((p,i)=>keep[i]?run.push(p):flush());flush()}
  if(changed){st.ink[id]=out;redraw()}
  const c=dot();c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',R)};
 let before=null;
 const finishErase=()=>{svg.querySelector('circle')?.remove();if(!before)return;const old=before,now=st.ink[id]||[];before=null;
  if(old.length===now.length&&old.every((s,i)=>s===now[i]))return;save();T.undo.push(()=>{st.ink[id]=old.slice();save();redraw()})};
 T.clear=()=>{const ink=copyInk(),h={...st.hl[id]},els=lines();
  const apply=(i,hh)=>{st.ink[id]=i.slice();st.hl[id]={...hh};els.forEach(el=>setHl(el,hh[el.dataset.k]));Object.keys(hlNow).forEach(k=>delete hlNow[k]);Object.assign(hlNow,hh);save();redraw()};
  apply([],{});T.undo.push(()=>apply(ink,h))};
 svg.addEventListener('pointerdown',e=>{if(pid!==null&&e.pointerType!=='pen')return; /* a stylus takes over from a resting palm */
  if(pts){pts=null;redraw()}
  pid=e.pointerId;svg.setPointerCapture(pid);e.preventDefault();
  if(e.pointerType==='touch'&&!T.finger){scrollY0=e.clientY;return}
  scrollY0=null;
  if(T.tool==='erase'){pts=null;before=copyInk();erase(at(e));return}
  pts=[at(e)];el=shape({c:T.color[T.tool],w:width(),t:T.tool});el.setAttribute('d',path(pts))});
 const width=()=>(T.tool==='marker'?[10,16,24]:[1.5,3,5])[T.size];
 svg.addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;
  if(scrollY0!==null){scrollBy(0,scrollY0-e.clientY);scrollY0=e.clientY;return}
  if(T.tool==='erase'){erase(at(e));return}
  if(!pts)return;const p=at(e),l=pts[pts.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])<2)return;pts.push(p);el.setAttribute('d',path(pts))});
 const end=e=>{if(e.pointerId!==pid)return;pid=null;scrollY0=null;finishErase();if(!pts)return;
  const first=pts[0],all=lines();let anchor=all[0];for(const p of all){if(p.offsetTop<=first[1])anchor=p;else break}
  if(anchor){const W=page.clientWidth,s={b:anchor.dataset.k,t:T.tool,c:T.color[T.tool],w:width(),p:pts.map(([x,y])=>[+(x/W).toFixed(4),+(y-anchor.offsetTop).toFixed(1)])};
   list().push(s);save();T.undo.push(()=>{st.ink[id]=list().filter(x=>x!==s);save();redraw()})}
  pts=null;redraw()};
 svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end)}

/* ---------- flashcards ---------- */
V.cards=({ids,label})=>{title('Flashcards');const C=[];
 ids.forEach(id=>BY[id].s.forEach(([h,l],si)=>C.push({k:id+'|'+si,top:BY[id].t,q:h==='Overview'?BY[id].t:h,back:l.slice(0,8).map(x=>`<p class="${cls(x)}">${txt(x)}</p>`).join('')+(l.length>8?'<p class="mut">…more in the reader</p>':'')})));
 qFor(ids).forEach(q=>C.push({k:'q'+q.i,top:'High-yield question',q:q.q,back:`<p><b>${esc(q.o[q.a])}</b></p><p>${esc(q.e)}</p>`}));
 let D=shuffle(C.filter(c=>!st.know[c.k])),i=0;
 const draw=flip=>{if(!D.length){paint(`<div class="card"><b>All ${C.length} cards mastered</b></div><div class="acts"><button class="btn p" ${on(()=>{C.forEach(c=>delete st.know[c.k]);save();swap('cards',{ids,label})})}>Start again</button></div>`);return}
  const c=D[i%D.length];
  paint(`<p class="mut">${esc(label)} · ${D.length} cards left</p><button class="card flash ${flip?'back':''}" ${on(()=>draw(!flip))}>${flip?c.back:`<small class="mut">${esc(c.top)}</small><b>${esc(c.q)}</b><small class="mut">Tap to flip</small>`}</button>
  <div class="acts"><button class="btn" ${on(()=>{i++;draw(false)})}>Review again</button><button class="btn p" ${on(()=>{st.know[c.k]=1;save();D.splice(i%D.length,1);draw(false)})}>I know it</button></div>`)};
 draw(false)};

/* ---------- questions ---------- */
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function run(qs,mode,label){go('run',{qs:shuffle(qs),mode,label,i:0,ans:[]})}
function record(q,k){const ok=k===q.a,r=st.qs[q.i]||{n:0,c:0};r.n++;r.c+=ok;r.last=ok;st.qs[q.i]=r;st.a++;st.c+=ok;save()}
function logRun(label,mode,n,c){st.log.unshift({d:Date.now(),label,mode,n,c});st.log.length=Math.min(st.log.length,50);save()}

V.quiz=()=>{title('Question Bank');const mode=st.qmode||'study';
 const cnt=l=>`${l.length} question${l.length===1?'':'s'}`;
 const pick=(label,qs,icon)=>row(label,cnt(qs),()=>qs.length?run(qs,mode,label):toast('No questions here yet'),qs.length?'':'empty',icon);
 const last=BY[st.last],wrong=QS.filter(q=>st.qs[q.i]&&!st.qs[q.i].last);
 paint(`<div class="seg">${['study','exam'].map(k=>`<button class="${mode===k?'on':''}" ${on(()=>{st.qmode=k;save();swap('quiz',{})})}>${k==='study'?'Study Mode':'Exam Mode'}</button>`).join('')}</div>
 <p class="mut">${mode==='study'?'The answer and explanation show after each question.':'No feedback until the end, then review every question.'}</p>
 ${pick('Mixed Practice',QS,'play')}
 ${last?pick('From current page: '+esc(last.t),qFor([last.id]),'sheet'):''}
 ${pick('My mistakes',wrong,'quiz')}
 ${pick('Previous Exams',[],'exam')}
 <h2>By Topic</h2>${TP.map(t=>{const q=qFor(t.l.map(a=>a.id));return q.length?pick(t.name,q,'topic'):''}).join('')}
 <h2>By Source</h2>${DOCS.map((d,di)=>pick(esc(d.n),qFor(ALL.filter(a=>a.di===di).map(a=>a.id)),'book')).join('')}`)};

V.run=p=>{const {qs,mode,label,ans}=p;title(mode==='exam'?'Exam Mode':'Study Mode');
 if(p.i>=qs.length)return result(p);
 const q=qs[p.i],k=ans[p.i],shown=mode==='study'&&k!==undefined;
 paint(`<p class="mut">${esc(label)} · Question ${p.i+1} of ${qs.length}</p><div class="prog"><i style="width:${p.i/qs.length*100}%"></i></div><h2>${esc(q.q)}</h2>
 ${q.o.map((o,j)=>`<button class="opt ${shown?(j===q.a?'ok':j===k?'no':''):(j===k?'sel':'')}" ${on(()=>{if(shown)return;ans[p.i]=j;if(mode==='study')record(q,j);render('run',p)})}><b>${String.fromCharCode(65+j)}.</b><span>${esc(o)}</span></button>`).join('')}
 ${shown?`<div class="note"><b class="${k===q.a?'':'red'}">${k===q.a?'Correct':'Not quite'}</b><br>${esc(q.e)}<br><button class="btn" style="margin-top:8px" ${on(()=>go('read',{id:q.lec}))}>Open source: ${esc(q.lec)}</button></div>`:''}
 <div class="acts">${mode==='exam'&&p.i?`<button class="btn" ${on(()=>{p.i--;render('run',p)})}>Previous</button>`:''}${(shown||mode==='exam')?`<button class="btn p" ${on(()=>{if(ans[p.i]===undefined)return toast('Choose an answer first');p.i++;render('run',p)})}>${p.i+1===qs.length?'Finish':'Next'}</button>`:''}</div>`)};

function result(p){const {qs,mode,label,ans}=p,c=qs.filter((q,i)=>ans[i]===q.a).length;
 if(!p.saved){p.saved=true;if(mode==='exam')qs.forEach((q,i)=>record(q,ans[i]));logRun(label,mode,qs.length,c)}
 paint(`<div class="card" style="text-align:center"><b style="font-size:36px;color:var(--head)">${Math.round(c/qs.length*100)}%</b><br><span class="mut">${c} of ${qs.length} correct</span></div>
 <div class="acts"><button class="btn p" ${on(()=>swap('run',{qs:shuffle(qs),mode,label,i:0,ans:[]}))}>Try again</button><button class="btn" ${on(()=>tab('quiz'))}>Question Bank</button></div>
 <h2>Review</h2>${qs.map((q,i)=>`<div class="card"><b>${esc(q.q)}</b><p class="${ans[i]===q.a?'':'red'}">Your answer: ${esc(q.o[ans[i]]??'—')}</p>${ans[i]===q.a?'':`<p>Correct: <b>${esc(q.o[q.a])}</b></p>`}<p class="mut">${esc(q.e)}</p><button class="btn" ${on(()=>go('read',{id:q.lec}))}>Open source</button></div>`).join('')}`)}

/* ---------- ask (offline search over the sources) ---------- */
V.ai=p=>{title('Ask your sources');
 const lec=p.lec?BY[p.lec]:BY[st.last];
 const doc=p.doc??lec?.di, tp=p.topic??lec?.tp;
 const scopes=[];
 if(lec&&p.topic===undefined&&p.doc===undefined)scopes.push(['page','Current page',lec.t,x=>x.a===lec]);
 if(doc!==undefined&&p.topic===undefined)scopes.push(['source','Current source',DOCS[doc].n,x=>x.a.di===doc]);
 if(tp!==undefined&&p.doc===undefined)scopes.push(['topic','Current topic',TP[tp].name,x=>x.a.tp===tp]);
 scopes.push(['all','Entire library','All sources',()=>true]);
 if(!scopes.some(s=>s[0]===p.scope))p.scope=p.lec?'page':p.topic!==undefined?'topic':p.doc!==undefined?'source':'all';
 const sc=scopes.find(s=>s[0]===p.scope);
 paint(`<div class="note">This version searches your sources and quotes the matching passages with their reference. It does not write its own answers, so it is not an AI model yet. Ask in English.</div>
 <div class="seg">${scopes.map(s=>`<button class="${s===sc?'on':''}" ${on(()=>{p.scope=s[0];p.q=$('ask').value;render('ai',p)})}>${s[1]}</button>`).join('')}</div>
 <p class="mut">Searching: ${esc(sc[2])}</p>
 <textarea id="ask" placeholder="e.g. magnesium sulphate loading dose" aria-label="Your question">${esc(p.q||'')}</textarea>
 <div class="acts"><button class="btn p" ${on(()=>{p.q=$('ask').value;render('ai',p)})}>Search</button></div><div id="out"></div>`);
 if(p.q){const r=find(p.q,PASS.filter(sc[3]),4);
  $('out').innerHTML=r.length?r.map(x=>`<div class="card"><b>${esc(x.a.t)}</b><div class="mut">${esc(DOCS[x.a.di].n)} › ${esc(x.a.chap)} › ${esc(x.h)}</div><blockquote>${x.ls.map(l=>`<p class="${cls(l)}">${txt(l)}</p>`).join('')}</blockquote><button class="btn" ${on(()=>go('read',{id:x.a.id}))}>Open page</button></div>`).join(''):'<p class="mut">Nothing matching in this scope. Try other words or search the entire library.</p>'}};

/* ---------- progress ---------- */
V.prog=()=>{title('My Progress');const acc=st.a?Math.round(st.c/st.a*100):0;
 const per=TP.map(t=>{const q=qFor(t.l.map(a=>a.id)),n=q.reduce((s,x)=>s+(st.qs[x.i]?.n||0),0),c=q.reduce((s,x)=>s+(st.qs[x.i]?.c||0),0);return{t,n,c}});
 const weak=per.filter(x=>x.n>=3&&x.c/x.n<.7);
 paint(`<div class="stats"><div><b>${doneOf(ALL)}/${ALL.length}</b><small>Chapters done</small></div><div><b>${st.a}</b><small>Questions answered</small></div><div><b>${acc}%</b><small>Accuracy</small></div></div>
 <h2>Weak topics</h2>${weak.length?weak.map(x=>row(x.t.name,`${Math.round(x.c/x.n*100)}% correct`,()=>run(qFor(x.t.l.map(a=>a.id)),'study',x.t.name))).join(''):'<p class="mut">A topic shows here after at least 3 answers with under 70% correct.</p>'}
 <h2>Topic completion</h2>${TP.filter(t=>t.l.length).map(t=>`<div class="card"><b>${t.name}</b> <span class="mut">${doneOf(t.l)}/${t.l.length}</span><div class="prog"><i style="width:${doneOf(t.l)/t.l.length*100}%"></i></div></div>`).join('')}
 <h2>Practice history</h2>${st.log.length?st.log.slice(0,10).map(l=>`<div class="row"><b>${esc(l.label)}</b><small>${l.c}/${l.n} · ${l.mode} · ${new Date(l.d).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</small></div>`).join(''):'<p class="mut">Finished practice sets appear here.</p>'}
 <div class="acts"><button class="btn" ${on(el=>{if(!el.dataset.c){el.dataset.c=1;el.textContent='Tap again to erase progress, bookmarks and highlights';return}const t=st.theme;st=BLANK();st.theme=t;save();swap('prog',{});toast('Progress reset')})}>Reset progress</button></div>`)};

/* ---------- start ---------- */
const SIZES=[15,17,19,22,25];
const fontSize=()=>document.documentElement.style.setProperty('--fs',SIZES[st.fs??1]+'px');
$('font').onclick=()=>{$('fsize').hidden=!$('fsize').hidden};
$('fsize').onclick=e=>{const b=e.target.closest('button');if(!b)return;st.fs=Math.max(0,Math.min(SIZES.length-1,(st.fs??1)+ +b.dataset.d));save();fontSize();toast('Text size '+(st.fs+1)+' of '+SIZES.length)};
addEventListener('click',e=>{if(!e.target.closest('#font,#fsize'))$('fsize').hidden=true},true);
fontSize();
$('nav').innerHTML=TABS.map(([v,n,i])=>`<button data-v="${v}">${ic(i)}${n}</button>`).join('');
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>tab(b.dataset.v));
$('back').innerHTML=ic('back');$('back').onclick=()=>history.back();
$('theme').innerHTML=ic('moon');$('theme').onclick=()=>{st.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';save();theme()};
addEventListener('scroll',()=>{if(cur&&cur[0]==='read'){const h=document.documentElement;$('bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+'%'}});
theme();tab('home');
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

/* opening animation: closes on tap or after 6 seconds */
(()=>{const sp=$('sp');if(!sp)return;let gone=false;const out=()=>{if(gone)return;gone=true;sp.classList.add('out');setTimeout(()=>sp.remove(),800)};sp.onclick=out;setTimeout(out,6200)})();
