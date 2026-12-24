const $=s=>document.querySelector(s);
const IMG={
 "9880": "assets/images/spaces/space-9880.jpg",
 "9850": "assets/images/spaces/space-9850.jpg",
 "9837": "assets/images/spaces/space-9837.jpg",
 "2463": "assets/images/spaces/space-2463.jpg",
 "2488": "assets/images/spaces/space-2488.jpg",
 "2491": "assets/images/spaces/space-2491.jpg",
 "2492": "assets/images/spaces/space-2492.jpg",
 "2493": "assets/images/spaces/space-2493.jpg",
 "2494": "assets/images/spaces/space-2494.jpg",
 "3230": "assets/images/spaces/space-3230.jpg",
 "3231": "assets/images/spaces/space-3231.jpg",
 "E3209": "assets/images/spaces/space-E3209.jpg",
 "3228": "assets/images/spaces/space-3228.jpg",
 "3218": "assets/images/spaces/space-3218.jpg",
 "3212": "assets/images/spaces/space-3212.jpg",
 "3210": "assets/images/spaces/space-3210.jpg"
};
const HERO={
 "9850": "assets/images/hero/hero-9850.jpg",
 "2493": "assets/images/hero/hero-2493.jpg",
 "E3209": "assets/images/hero/hero-E3209.jpg",
 "2488": "assets/images/hero/hero-2488.jpg"
};
const P=[{"t": "Dental Clinic", "s": "Clinic Interiors", "c": "Commercial", "loc": "Chennai", "cover": "9850", "d": "A calm, clinical-yet-warm dental suite: frosted glass partitions in a sage-green frame, textured wall finish, warm wood storage and a quiet reception corner with fluted timber and a backlit mirror.", "g": ["9850", "9880", "9837"], "f": ["Frosted glass partitions with sage-green framing", "Warm wood storage with concealed handles", "Fluted timber panel with backlit round mirror"]}, {"t": "Sage & Teak Residence", "s": "Kitchen, Living & Bedroom", "c": "Residences", "loc": "Chennai", "cover": "2492", "d": "A home built around sage-green laminate and teak finishes, with LED profile lighting, fluted glass shutters, a foldable breakfast counter and a window-seat wardrobe wall.", "g": ["2492", "2493", "2494", "2463", "2491", "2488"], "f": ["Sage and teak modular kitchen with under-cabinet LED lighting", "Fluted-glass display and crockery unit with warm backlight", "Floating TV unit against a textured wallpaper and slatted panel", "Window-seat bedroom wardrobe with storage drawers"]}, {"t": "Floral & Grey Residence", "s": "Bedroom, Living & Pooja", "c": "Residences", "loc": "Chennai", "cover": "E3209", "d": "A soft, light-filled home: a botanical mural TV wall with floating console, a fluted-glass pooja unit with a gold Om motif, floral-wallpaper bedroom with full-height wardrobe and dresser, and a fold-down dining table.", "g": ["E3209", "3212", "3230", "3231", "3228", "3218", "3210"], "f": ["Botanical mural TV wall with floating console and warm floor light", "Backlit pooja unit with fluted glass doors and storage drawers", "Full-height white wardrobe with integrated dresser mirror", "Wall-mounted fold-down dining table with slatted panel"]}];
const CI={
 "kb": "assets/images/projects/kitchen-before.jpg",
 "ka": "assets/images/projects/kitchen-after.jpg",
 "bed": "assets/images/projects/bedroom-window-seat.jpg",
 "td": "assets/images/projects/terrace-day.jpg",
 "tn": "assets/images/projects/terrace-night.jpg",
 "r1": "assets/images/projects/reception-1.jpg",
 "r2": "assets/images/projects/reception-2.jpg",
 "r3": "assets/images/projects/reception-3.jpg",
 "r4": "assets/images/projects/reception-frame.jpg",
 "dr": "assets/images/projects/door-wall.jpg",
 "c1": "assets/images/projects/cabin-1.jpg",
 "c2": "assets/images/projects/cabin-map-wall.jpg",
 "c3": "assets/images/projects/cabin-shelves.jpg",
 "c4": "assets/images/projects/cabin-corner.jpg",
 "ds": "assets/images/projects/design-desk.jpg"
};
const pic=(src,alt)=>`<div class="pic"><img src="${src}" alt="${alt}" loading="lazy" decoding="async"></div>`;
const S=[['Interior Design Consultation','Personalised guidance to understand your needs, lifestyle and vision.','c1'],['2D Planning & Space Design','Smart layouts, space planning and functional design solutions.','ds'],['3D Visualisation & Concept Development','Realistic 3D visualisations to help you experience your space before execution.','c2'],['Custom & Modular Furniture','Furniture solutions designed for your space, style and requirements.','bed'],['Material & Finish Selection','Carefully selected materials, textures, colours and finishes.','c4'],['Site Execution & Installation','Professional execution, coordination, installation and finishing.','kb']];
const T=[['Understand','Your needs, lifestyle and aspirations.'],['Explore','Concepts, references and possibilities.'],['Design','2D drawings and 3D visualisation.'],['Refine','Your feedback and our design enhancements.'],['Produce','Custom furniture and components.'],['Execute','On-site installation and coordination.']];
const pal=[['#e6dccb','#8c7865','#a8793e'],['#d8d0c5','#5b4b3d','#171717'],['#c8b9a3','#4a3f35','#8c7865'],['#efe8db','#6b5a4b','#c09a65'],['#bfb3a2','#2b2723','#a8793e'],['#cfc4b3','#3a332c','#c09a65']];
const im=(p,x='')=>`<div class="img" style="--a:${p[0]};--b:${p[1]};--c:${p[2]};${x}"></div>`;
// hero slideshow
let si=0,curHero=[];
function buildHero(list){curHero=list.slice();$('#slides').innerHTML=list.map((u,i)=>`<div class="slide${i?'':' on'}"><div class="pic"><img src="${u}" alt="ALBAUX INTERIORS project photo"${i?'':' fetchpriority="high"'}></div></div>`).join('');si=0}
buildHero(Object.values(HERO));
setInterval(()=>{const sl=document.querySelectorAll('#slides .slide');if(sl.length<2)return;sl[si%sl.length].classList.remove('on');si=(si+1)%sl.length;sl[si].classList.add('on')},5500);
// services
$('#svc').innerHTML=S.map((s,i)=>`<article class="svc zoom rv"><div style="overflow:hidden">${pic(CI[s[2]],s[0])}</div><h3>${s[0]}</h3><p>${s[1]}</p><button class="more" data-go="#connect">Learn more</button></article>`).join('');
$('#svc').addEventListener('click',e=>{if(e.target.dataset.go)location.hash=e.target.dataset.go});
// timeline
$('#tl').innerHTML=T.map((t,i)=>`<div class="step rv"><small>STEP 0${i+1}</small><h3>${t[0]}</h3><p>${t[1]}</p></div>`).join('');
// portfolio
const cats=['All','Residences','Commercial'];
$('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}" data-c="${c}" aria-pressed="${!i}">${c}</button>`).join('');
const dlg=$('#dlg');
function draw(c){$('#pg').innerHTML=P.map((p,i)=>(c==='All'||p.c===c)?`<button class="proj zoom" data-i="${i}"><div class="box">${pic(IMG[p.cover],p.t)}</div><h3>${p.t}</h3><p>${p.s} · ${p.loc}</p><span class="more">View project</span></button>`:'').join('')}
draw('All');
$('#filters').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#filters button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});draw(b.dataset.c)});
const lb=document.createElement('dialog');lb.className='lb';lb.innerHTML='<button aria-label="Close photo">×</button><img alt="">';document.body.appendChild(lb);
lb.onclick=()=>lb.close();
$('#pg').addEventListener('click',e=>{const b=e.target.closest('.proj');if(!b)return;const p=P[b.dataset.i];
 dlg.innerHTML=`<div class="m-top"><button aria-label="Close" id="x">×</button></div><div class="m-body"><div class="m-hero pic"><img src="${IMG[p.g[0]]}" alt="${p.t}"></div><span class="lab">${p.c} · ${p.loc}</span><h2 style="font-size:clamp(1.8rem,4vw,2.8rem)">${p.t}</h2><p class="lead">${p.d}</p>
 <h4>Gallery</h4><div class="m-g">${p.g.map(k=>`<div class="pic" data-k="${k}">${'<img src="'+IMG[k]+'" alt="'+p.t+' photo" loading="lazy">'}</div>`).join('')}</div>
 <h4>Highlights</h4><ul>${p.f.map(f=>`<li>${f}</li>`).join('')}</ul>
 <p style="margin-top:28px"><a class="btn" href="#connect" id="enq">Enquire about a similar space</a></p></div>`;
 dlg.showModal();$('#x').onclick=()=>dlg.close();$('#enq').onclick=()=>dlg.close();
 dlg.querySelector('.m-g').onclick=ev=>{const t=ev.target.closest('.pic');if(!t)return;lb.querySelector('img').src=IMG[t.dataset.k];lb.showModal()}});
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});

// our craft: featured projects
const C=[
{t:'Modular Kitchen Makeover',s:'Before & After',c:'Residential · Chennai',cover:'ka',k:['kb','ka'],ba:1,d:'A bare carcass kitchen transformed into a sage-green and teak modular kitchen with high-gloss shutters, mosaic backsplash, glass-front loft cabinets and warm under-cabinet LED lighting.',f:['Sage-green gloss shutters with teak wood-grain overhead units','Continuous LED profile lighting under the loft cabinets','Glass-front loft storage and an open ledge shelf','Soft-close drawers and a tall pull-out unit']},
{t:'Window-Seat Wardrobe Wall',s:'Bedroom',c:'Residential · Chennai',cover:'bed',k:['bed'],d:'A full-height grey wardrobe wall wrapped around a sunlit window seat, with storage drawers below, a wood-lined niche and concealed cove lighting.',f:['Floor-to-ceiling wardrobes with loft storage','Cushioned window seat with three storage drawers','Teak-finish niche with LED strip lighting','Linear wall lights for a soft evening glow']},
{t:'Terrace Jaali Garden',s:'Outdoor Landscape',c:'Residential · Chennai',cover:'td',k:['td','tn'],d:'A terracotta jaali screen wall, pebble bed and granite water channel turn a terrace into a calm, shaded retreat — beautiful by day and softly lit at night.',f:['Terracotta jaali screen with a pergola roof','Black granite water feature with white pebble bed','Planter wall with landscape up-lighting','Day and night lighting scheme']},
{t:'Office Reception',s:'Commercial Interiors',c:'Commercial · Chennai',cover:'r3',k:['r1','r2','r3','r4','dr'],d:'A marble-finish reception desk with a sculpted amber-lit inlay, fluted timber panelling with linear LED lines, a wavy pendant light and a textured feature wall leading to the cabins.',f:['Marble-finish reception counter with backlit wood inlay','Fluted wall panelling framed by linear LED strips','Layered wood and cove ceiling with a sculptural pendant','Geometric-pattern wall finish with a veneer door']},
{t:'Director’s Cabin',s:'Commercial Interiors',c:'Commercial · Chennai',cover:'c1',k:['c1','c2','c3','c4'],wide:1,d:'A refined cabin with a backlit brushed-gold world map on a textured wall, marble-finish L-shaped desk, display shelves with accent lighting and rich velvet seating.',f:['Backlit metallic world-map feature wall','Marble-finish executive desk with storage','Open display units with spot LED lighting','Fluted timber panel and textured wall finish']},
{t:'Design Studio Desk',s:'Studio & Workspace',c:'Commercial · Chennai',cover:'ds',k:['ds'],d:'Where plans take shape — 2D layouts and drawings prepared in CAD in a warm wood-and-fabric workspace with cove lighting.',f:['CAD drawings and working plans','Pleated curtain with concealed LED cove','Wood-panelled ceiling and wall detailing']}
];
let ALL=C.slice();function drawC(){$('#cpg').innerHTML=ALL.map((p,i)=>`<button class="proj zoom" data-ci="${i}"><div class="box">${pic(CI[p.cover],p.t)}</div><h3>${p.t}</h3><p>${p.s} · ${p.c.split(' · ')[1]}</p><span class="more">View project</span></button>`).join('')}
drawC();
$('#cpg').addEventListener('click',e=>{const b=e.target.closest('.proj');if(!b)return;const p=ALL[b.dataset.ci];
 const gal=p.ba?`<h4>Before &amp; After</h4><div class="ba">${p.k.map((k,j)=>`<div><em>${j?'After':'Before'}</em><div class="pic" data-k="${k}"><img src="${CI[k]}" alt="${p.t} ${j?'after':'before'}"></div></div>`).join('')}</div>`:`<h4>Gallery</h4><div class="m-g${p.wide||p.k.length===2?' wide':''}">${p.k.map(k=>`<div class="pic" data-k="${k}"><img src="${CI[k]}" alt="${p.t} photo" loading="lazy"></div>`).join('')}</div>`;
 dlg.innerHTML=`<div class="m-top"><button aria-label="Close" id="x">×</button></div><div class="m-body"><div class="m-hero pic"><img src="${CI[p.cover]}" alt="${p.t}"></div><span class="lab">${p.c}</span><h2 style="font-size:clamp(1.8rem,4vw,2.8rem)">${p.t}</h2><p class="lead">${p.d}</p>${gal}${p.f&&p.f.length?`<h4>Highlights</h4><ul>${p.f.map(f=>`<li>${f}</li>`).join('')}</ul>`:''}<p style="margin-top:28px"><a class="btn" href="#connect" id="enq">Enquire about a similar space</a></p></div>`;
 dlg.showModal();$('#x').onclick=()=>dlg.close();$('#enq').onclick=()=>dlg.close();
 dlg.querySelectorAll('.pic[data-k]').forEach(t=>t.onclick=()=>{lb.querySelector('img').src=CI[t.dataset.k];lb.showModal()})});

// ---- admin page: add / edit / delete projects ----
const ADATA=window.ALBAUX_DATA||{};
const EXTRA=ADATA.extra||[];
const PWH=ADATA.pw||3823706284;
let PWcur=PWH;
const Hs=t=>{let h=5381;for(const ch of t)h=((h<<5)+h+ch.charCodeAt(0))|0;return h>>>0};
const idb=()=>new Promise((res,rej)=>{try{const r=indexedDB.open('albaux',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});
const kvGet=async k=>{const d=await idb();return new Promise((res,rej)=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)})};
const kvSet=async(k,v)=>{const d=await idb();return new Promise((res,rej)=>{const q=d.transaction('kv','readwrite').objectStore('kv').put(v,k);q.onsuccess=()=>res();q.onerror=()=>rej(q.error)})};
let X=[],DEL=[],dirty=false,openId=null,authed=false;
let SITE=JSON.parse(JSON.stringify(ADATA.site||{}));
const DEFSTATS=[{n:18,p:'+',l:'Projects in design phase'},{n:9,p:'+',l:'Projects in execution phase'},{n:2,p:'',l:'Production partners'}];
const heroNow=()=>SITE.hero&&SITE.hero.length?SITE.hero.slice():Object.values(HERO);
function applySite(){const st=SITE.stats||DEFSTATS;
 document.querySelectorAll('.stats .stat').forEach((el,i)=>{const s=st[i]||DEFSTATS[i],b=el.querySelector('b');b.dataset.n=s.n;b.dataset.p=s.p||'';el.querySelector('span').textContent=s.l;if(b.dataset.done)b.textContent=String(s.n).padStart(2,'0')+(s.p||'')});
 const want=heroNow();if(JSON.stringify(want)!==JSON.stringify(curHero))buildHero(want)}
const esc=t=>String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function toP(x){const ks=x.k.map((u,n)=>{const key='x'+x.id+'_'+n;CI[key]=u;return key});return{t:esc(x.t),s:esc(x.s),c:esc(x.s)+' · '+esc(x.loc),cover:ks[0],k:ks,d:esc(x.d),f:[],wide:ks.length===2?1:0,x:1,id:x.id}}
function refresh(){ALL=C.concat(X.map(toP));drawC()}
async function loadX(){let loc=[];try{loc=(await kvGet('extra'))||[];DEL=(await kvGet('deleted'))||[];const pw=await kvGet('pwh');if(pw)PWcur=pw;const st=await kvGet('site');if(st)SITE=st}catch(e){}
 const mp=new Map(EXTRA.map(e=>[e.id,e]));loc.forEach(l=>mp.set(l.id,l));X=[...mp.values()].filter(x=>!DEL.includes(x.id));refresh();applySite()}
const saveX=async()=>{try{await kvSet('extra',X);await kvSet('deleted',DEL);return true}catch(e){return false}};
const ad=$('#adlg');
function shrink(f,MX=1400){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,MX/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);res(c.toDataURL('image/jpeg',.78))};im.src=r.result};r.readAsDataURL(f)})}
const head=(logged)=>`<div class="ahead"><b>ALBAUX · Admin</b><span style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn ghost" id="aback" type="button">← View website</button>${logged?'<button class="btn ghost" id="aout" type="button">Log out</button>':''}</span></div>`;
function wireHead(){$('#aback').onclick=()=>{location.hash='#craft'};const o=$('#aout');if(o)o.onclick=()=>{authed=false;login()}}
function login(){ad.innerHTML=head(false)+`<div class="abox" style="max-width:440px"><span class="lab">Admin</span><h2 style="font-size:2.2rem">Admin Login</h2><form id="alf" novalidate style="margin-top:20px"><div class="f"><label for="apw">Password</label><input id="apw" type="password" autocomplete="current-password"><span class="err" id="aer"></span></div><div><button class="btn" type="submit">Log in</button></div></form></div>`;
 wireHead();$('#alf').onsubmit=e=>{e.preventDefault();if(Hs($('#apw').value)===PWcur){authed=true;render()}else $('#aer').textContent='Incorrect password.'}}
function rowHTML(x){return `<details class="ap" data-id="${x.id}"${openId===x.id?' open':''}><summary>${esc(x.t)} <small>· ${esc(x.s)} · ${x.k.length} photo${x.k.length>1?'s':''}</small></summary><div class="ab">
<div class="f"><label>Project name</label><input data-f="t" value="${esc(x.t)}"></div>
<div class="f"><label>Type</label><select data-f="s">${['Residential','Commercial','Outdoor','Other'].map(o=>`<option${o===x.s?' selected':''}>${o}</option>`).join('')}</select></div>
<div class="f"><label>Location</label><input data-f="loc" value="${esc(x.loc)}"></div>
<div class="f"><label>Description</label><textarea data-f="d">${esc(x.d)}</textarea></div>
<div class="th big">${x.k.map((u,n)=>`<span class="tw"><img src="${u}" alt=""><button type="button" data-rm="${n}" aria-label="Remove photo">×</button></span>`).join('')}</div>
<div class="f"><label>Add more photos</label><input type="file" accept="image/*" multiple data-addp></div>
<div class="arow"><button class="btn" type="button" data-save>Save changes</button><button class="btn ghost" type="button" data-delp>Delete project</button></div></div></details>`}
function render(msg=''){const keep=ad.scrollTop;ad.innerHTML=head(true)+`<div class="abox">
 ${msg?`<p class="amsg">${esc(msg)}</p>`:''}
 <p class="am">${dirty?'<b style="color:#b5533a">You have changes that are only on this device.</b> ':''}Changes show on this device straight away. To make them live for every visitor, press <b>Download data.js</b>, replace <code>js/data.js</code> in your GitHub project with it, then commit and push.</p>
 <p><button class="btn" id="aex" type="button">Download data.js</button></p>
 <section><span class="lab">Home page</span><h2 style="font-size:1.9rem">Numbers Strip</h2>
 <p class="am">The three numbers shown under the first photo (Projects in design phase, Projects in execution, Production partners).</p>
 <form id="asf" novalidate style="margin-top:14px">${(SITE.stats||DEFSTATS).map((s,i)=>`<div class="arow3"><div class="f"><label>Number</label><input type="number" min="0" max="9999" data-sn="${i}" value="${esc(s.n)}"></div><div class="f"><label>After number (e.g. +)</label><input data-sp="${i}" maxlength="3" value="${esc(s.p||'')}"></div><div class="f" style="grid-column:1/-1"><label>Label</label><input data-sl="${i}" value="${esc(s.l)}"></div></div>`).join('')}
 <div class="arow"><button class="btn" type="submit">Save numbers</button><button class="btn ghost" type="button" id="asr">Reset to original</button></div></form></section>
 <section><span class="lab">Home page</span><h2 style="font-size:1.9rem">“Designed Around You” Photos</h2>
 <p class="am">The photos that fade in behind the main heading at the top of the website. Add as many as you like (wide, landscape photos look best). The first one shows first.</p>
 <div class="th big hpics">${heroNow().map((u,n)=>`<span class="hw"><span class="tw"><img src="${u}" alt=""><button type="button" data-hrm="${n}" aria-label="Remove photo">×</button></span><button type="button" class="mini" data-hfirst="${n}"${n?'':' disabled'}>${n?'Make first':'First'}</button></span>`).join('')}</div>
 <div class="f" style="margin-top:14px"><label>Add photos</label><input type="file" accept="image/*" multiple id="hadd"></div>
 <div class="arow" style="margin-top:12px"><button class="btn ghost" type="button" id="hrs">Reset to original photos</button></div></section>
 <section style="margin-top:40px"><span class="lab">New project</span><h2 style="font-size:1.9rem">Add a Project</h2>
 <form id="adf" novalidate style="margin-top:18px">
  <div class="f"><label for="at">Project / site name *</label><input id="at"></div>
  <div class="f"><label for="as">Type</label><select id="as"><option>Residential</option><option>Commercial</option><option>Outdoor</option><option>Other</option></select></div>
  <div class="f"><label for="al">Location</label><input id="al" value="Chennai"></div>
  <div class="f"><label for="ad">Short description</label><textarea id="ad"></textarea></div>
  <div class="f"><label for="ap">Photos * (select many; the first is the cover)</label><input id="ap" type="file" accept="image/*" multiple><div class="th" id="ath"></div></div>
  <div><button class="btn" type="submit">Add project</button></div></form></section>
 <section><span class="lab">Manage</span><h2 style="font-size:1.9rem">Your Added Projects (${X.length})</h2>
 ${X.length?X.map(rowHTML).join(''):'<p class="am">Nothing added yet. Projects you add appear in Our Craft.</p>'}</section>
 <section><span class="lab">Security</span><h2 style="font-size:1.6rem">Change Password</h2>
 <form id="apf" novalidate style="margin-top:14px"><div class="f"><label for="np">New password (6+ characters)</label><input id="np" type="password" autocomplete="new-password"></div><div><button class="btn" type="submit">Update password</button></div></form></section></div>`;
 wireHead();ad.scrollTop=keep;
 $('#aex').onclick=exportSite;
 $('#ap').onchange=async e=>{$('#ath').innerHTML='';for(const f of e.target.files){const u=await shrink(f);$('#ath').insertAdjacentHTML('beforeend','<img alt="" src="'+u+'">')}};
 $('#adf').onsubmit=async e=>{e.preventDefault();const t=$('#at').value.trim(),imgs=[...ad.querySelectorAll('#ath img')].map(i=>i.src);
  if(!t||!imgs.length)return render('Please enter a project name and choose at least one photo.');
  X.push({id:Date.now(),t,s:$('#as').value,loc:$('#al').value.trim()||'Chennai',d:$('#ad').value.trim(),k:imgs});openId=null;await commit('Project added. See it under Our Craft.')};
 $('#asf').onsubmit=async e=>{e.preventDefault();const st=[0,1,2].map(i=>({n:Math.max(0,Math.round(+ad.querySelector('[data-sn="'+i+'"]').value)||0),p:ad.querySelector('[data-sp="'+i+'"]').value.trim(),l:ad.querySelector('[data-sl="'+i+'"]').value.trim()||DEFSTATS[i].l}));SITE.stats=st;await commitSite('Numbers saved.')};
 $('#asr').onclick=async()=>{delete SITE.stats;await commitSite('Numbers reset to original.')};
 ad.querySelectorAll('[data-hrm]').forEach(b=>b.onclick=async()=>{const a=heroNow();if(a.length<2)return render('Keep at least one photo.');a.splice(+b.dataset.hrm,1);SITE.hero=a;await commitSite('Photo removed.')});
 ad.querySelectorAll('[data-hfirst]').forEach(b=>b.onclick=async()=>{const a=heroNow(),n=+b.dataset.hfirst;a.unshift(a.splice(n,1)[0]);SITE.hero=a;await commitSite('Photo moved to first.')});
 $('#hadd').onchange=async e=>{const a=heroNow();for(const f of e.target.files)a.push(await shrink(f,2000));SITE.hero=a;await commitSite('Photos added.')};
 $('#hrs').onclick=async()=>{delete SITE.hero;await commitSite('Original photos restored.')};
 $('#apf').onsubmit=async e=>{e.preventDefault();const v=$('#np').value;if(v.length<6)return render('Password must be at least 6 characters.');PWcur=Hs(v);try{await kvSet('pwh',PWcur)}catch(x){}dirty=true;render('Password updated. Download data.js and replace js/data.js to keep it.')};
 ad.querySelectorAll('details.ap').forEach(d=>{const id=+d.dataset.id,find=()=>X.find(x=>x.id===id),grab=x=>d.querySelectorAll('[data-f]').forEach(i=>x[i.dataset.f]=i.value.trim());
  d.addEventListener('toggle',()=>{if(d.open)openId=id});
  d.querySelector('[data-save]').onclick=async()=>{const x=find();grab(x);if(!x.t)x.t='Untitled';openId=id;await commit('Changes saved.')};
  d.querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{const x=find();grab(x);openId=id;if(x.k.length<2)return render('A project needs at least one photo. Delete the project instead.');x.k.splice(+b.dataset.rm,1);await commit('Photo removed.')});
  d.querySelector('[data-addp]').onchange=async e=>{const x=find();grab(x);for(const f of e.target.files)x.k.push(await shrink(f));openId=id;await commit('Photos added.')};
  d.querySelector('[data-delp]').onclick=async()=>{if(!confirm('Delete this project?'))return;X=X.filter(y=>y.id!==id);DEL.push(id);openId=null;await commit('Project deleted.')}})}
async function commitSite(msg){dirty=true;let ok=true;try{await kvSet('site',SITE)}catch(e){ok=false}applySite();render(ok?msg:msg+' (This browser could not store it for later, so download data.js now.)')}
async function commit(msg){dirty=true;const ok=await saveX();refresh();render(ok?msg:msg+' (This browser could not store it for later, so download data.js now.)')}
function exportSite(){const txt='/* ALBAUX INTERIORS - site data (projects added in the admin page). Replace js/data.js with this file, then commit and push. */\nwindow.ALBAUX_DATA='+JSON.stringify({pw:PWcur,extra:X,site:SITE})+';\n';
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/javascript'}));a.download='data.js';document.body.appendChild(a);a.click();a.remove();dirty=false;
 render('data.js downloaded. Put it in the js folder of your project (replace the old one), then commit and push to publish.')}
function route(){if(location.hash==='#admin'){ad.hidden=false;document.body.style.overflow='hidden';authed?render():login()}else{ad.hidden=true;document.body.style.overflow=''}}
addEventListener('hashchange',route);
loadX().then(route);
// nav
const nav=$('#nav'),bg=$('#burger'),lk=$('#links'),nbk=$('#navbk');
addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>60),{passive:true});
const setMenu=o=>{lk.classList.toggle('open',o);bg.classList.toggle('x',o);bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');nbk.classList.toggle('on',o);document.documentElement.style.overflow=o?'hidden':''};
bg.onclick=()=>setMenu(!lk.classList.contains('open'));
nbk.onclick=()=>setMenu(false);
lk.addEventListener('click',e=>{if(e.target.tagName==='A')setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>900)setMenu(false)});
// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const n=+e.target.dataset.n,p=e.target.dataset.p;let t0;const f=t=>{t0=t0||t;const k=Math.min((t-t0)/1400,1),v=Math.round(n*k);e.target.textContent=String(v).padStart(2,'0')+(k===1?p:'');if(k<1)requestAnimationFrame(f);else e.target.dataset.done=1};requestAnimationFrame(f)}),{threshold:.6});
document.querySelectorAll('[data-n]').forEach(el=>co.observe(el));
// form
const form=$('#form');
const rules={name:v=>v.trim().length>1||'Enter your name.',phone:v=>/^[+\d][\d\s-]{8,14}$/.test(v.trim())||'Enter a valid phone number.',email:v=>!v.trim()||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.trim())||'Enter a valid email address.',ptype:v=>!!v||'Choose a project type.',msg:v=>v.trim().length>9||'Tell us a little more (10+ characters).'};
form.addEventListener('submit',e=>{e.preventDefault();let bad=null;
 for(const k in rules){const el=$('#'+k),r=rules[k](el.value),er=el.parentNode.querySelector('.err');er.textContent=r===true?'':r;el.setAttribute('aria-invalid',r!==true);if(r!==true&&!bad)bad=el}
 if(bad)return bad.focus();
 const g=id=>($('#'+id).value||'').trim();
 const lines=['Hello ALBAUX INTERIORS, I would like to enquire about a project.','','*Name:* '+g('name'),'*Phone:* '+g('phone'),'*Project type:* '+g('ptype')];
 if(g('email'))lines.push('*Email:* '+g('email'));
 if(g('prop'))lines.push('*Property type:* '+g('prop'));if(g('loc'))lines.push('*Location:* '+g('loc'));if(g('bud'))lines.push('*Budget:* '+g('bud'));lines.push('*Message:* '+g('msg'));
 const url='https://wa.me/918124220222?text='+encodeURIComponent(lines.join('\n'));
 window.open(url,'_blank','noopener');
 const mailBody=lines.join('\n').replace(/\*/g,'');
 $('#em').href='mailto:albauxinteriors@gmail.com?subject='+encodeURIComponent('Website enquiry – ALBAUX INTERIORS')+'&body='+encodeURIComponent(mailBody);
 const fd={_subject:'New website enquiry – ALBAUX INTERIORS',_template:'table',_captcha:'false',Name:g('name'),Phone:g('phone'),'Project type':g('ptype'),'Property type':g('prop'),Location:g('loc'),Budget:g('bud'),Message:g('msg')};
 if(g('email'))fd.email=g('email');
 try{fetch('https://formsubmit.co/ajax/albauxinteriors@gmail.com',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(fd)}).then(r=>r.json()).then(j=>{$('#ems').textContent=(j&&(j.success===true||j.success==='true'))?'✓ A copy was also emailed to our team.':'We could not email automatically — please tap the link:'}).catch(()=>{$('#ems').textContent='We could not email automatically — please tap the link:'})}catch(e){}
 [...form.children].forEach(c=>{if(c.id!=='ok')c.style.display='none'});$('#wa').href=url;$('#ok').style.display='block';$('#ok').focus()});
