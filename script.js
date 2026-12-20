(()=>{
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* links from config */
$$('[data-link]').forEach(a=>{const k=a.dataset.link,v=CONFIG[k];if(!v)return;a.href=k==='email'?'mailto:'+v:v;a.hidden=false});

/* photo */
const input=$('#photoInput'),slot=$('#photo');
function setPhoto(url){
  slot.innerHTML='';
  if(url){const i=new Image();i.src=url;i.alt='Mahmoud Ayman';i.decoding='async';slot.appendChild(i)}
  else{const d=document.createElement('div');d.className='ph';d.innerHTML='<span>[MAHMOUD PHOTO]</span><button type="button" class="ph-add">Preview your photo</button>';d.querySelector('button').onclick=()=>input.click();slot.appendChild(d)}
}
setPhoto(CONFIG.photo);
input.addEventListener('change',()=>{const f=input.files[0];if(!f)return;const r=new FileReader();r.onload=()=>setPhoto(r.result);r.readAsDataURL(f)});
if(FINE&&!RM){
  const p=$('#pf'),inner=$('.pf-inner',p);
  p.addEventListener('mousemove',e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;inner.style.setProperty('--ry',x*10+'deg');inner.style.setProperty('--rx',-y*10+'deg')});
  p.addEventListener('mouseleave',()=>{inner.style.setProperty('--rx','0deg');inner.style.setProperty('--ry','0deg')});
}

/* reveal + timeline items */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv,.tl-i').forEach(el=>io.observe(el));

/* nav */
const nav=$('#nav'),ul=$('#navlinks'),burger=$('#burger');
addEventListener('scroll',()=>nav.classList.toggle('small',scrollY>40),{passive:true});
const links=$$('#navlinks a');
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
links.forEach(l=>{const s=$(l.getAttribute('href'));if(s)sio.observe(s)});
function setMenu(o){ul.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')}
burger.onclick=()=>setMenu(!ul.classList.contains('open'));
links.forEach(a=>a.onclick=()=>setMenu(false));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});

/* hero network: DATA -> AI -> AUTOMATION -> RESULT */
(()=>{
  const c=$('#net');let ctx,w,h,nodes,edges,pulses,run=false,mouse=null;
  const labels=['DATA','AI','AUTOMATION','RESULT'];
  function build(){
    const d=Math.min(devicePixelRatio||1,2),r=c.getBoundingClientRect();c.width=r.width*d;c.height=r.height*d;ctx=c.getContext('2d');ctx.setTransform(d,0,0,d,0,0);w=r.width;h=r.height;
    nodes=[];edges=[];pulses=[];const per=4;
    for(let col=0;col<4;col++)for(let i=0;i<per;i++)nodes.push({col,x:w*(.1+col*.27)+((i*37+col*23)%40-20),y:h*(.15+.65*(i+.5)/per)+((i*53+col*17)%30-15)});
    nodes.forEach((a,i)=>nodes.forEach((b,j)=>{if(b.col===a.col+1&&Math.abs(a.y-b.y)<h*.45)edges.push([i,j])}));
    for(let k=0;k<16;k++)pulses.push({e:Math.random()*edges.length|0,t:Math.random(),s:.003+Math.random()*.003});
  }
  function draw(){
    ctx.clearRect(0,0,w,h);ctx.lineWidth=1;
    edges.forEach(([i,j])=>{const a=nodes[i],b=nodes[j];ctx.strokeStyle='rgba(20,107,255,.12)';ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()});
    nodes.forEach(n=>{ctx.fillStyle=n.col%2?'rgba(255,43,43,.45)':'rgba(20,107,255,.45)';ctx.beginPath();ctx.arc(n.x,n.y,2.6,0,7);ctx.fill()});
    pulses.forEach(p=>{const [i,j]=edges[p.e],a=nodes[i],b=nodes[j];ctx.fillStyle=`hsla(${350-(a.col/3)*130},100%,55%,.8)`;ctx.beginPath();ctx.arc(a.x+(b.x-a.x)*p.t,a.y+(b.y-a.y)*p.t,2.2,0,7);ctx.fill();
      if(run){p.t+=p.s;if(p.t>1){p.t=0;const nx=edges.filter(e=>nodes[e[0]]===b);p.e=nx.length?edges.indexOf(nx[Math.random()*nx.length|0]):Math.random()*edges.length|0}}});
    if(mouse)nodes.forEach(n=>{const d=Math.hypot(n.x-mouse.x,n.y-mouse.y);if(d<170){ctx.strokeStyle=`rgba(255,43,43,${(1-d/170)*.55})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(mouse.x,mouse.y);ctx.lineTo(n.x,n.y);ctx.stroke();ctx.fillStyle='#FF2B2B';ctx.beginPath();ctx.arc(n.x,n.y,4,0,7);ctx.fill()}});
    ctx.font='11px "JetBrains Mono",monospace';ctx.fillStyle='rgba(120,130,150,.6)';ctx.textAlign='center';
    labels.forEach((l,i)=>ctx.fillText(l,w*(.1+i*.27),h-10));
  }
  build();draw();addEventListener('resize',()=>{build();draw()});
  const hero=$('#home');
  hero.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();mouse={x:e.clientX-r.left,y:e.clientY-r.top};hero.style.setProperty('--bx',(e.clientX/innerWidth-.5).toFixed(3));hero.style.setProperty('--by',(e.clientY/innerHeight-.5).toFixed(3))});
  hero.addEventListener('mouseleave',()=>mouse=null);
  if(!RM)new IntersectionObserver(es=>{run=es[0].isIntersecting;if(run)(function t(){if(!run)return;draw();requestAnimationFrame(t)})()}).observe(c);
})();

/* projects: filter (FLIP) + mini flow + modal */
(()=>{
  const grid=$('#pgrid'),cards=$$('.proj',grid);
  $$('#filters button').forEach(b=>b.onclick=()=>{
    $$('#filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
    const f=b.dataset.f,first=new Map(cards.map(c=>[c,c.getBoundingClientRect()]));
    cards.forEach(c=>c.classList.toggle('gone',!(f==='all'||c.dataset.tags.split(' ').includes(f))));
    if(RM)return;
    cards.forEach(c=>{if(c.classList.contains('gone'))return;const a=first.get(c),z=c.getBoundingClientRect();
      c.animate([{transform:`translate(${a.left-z.left}px,${a.top-z.top}px)`,opacity:a.width?1:0},{transform:'none',opacity:1}],{duration:450,easing:'cubic-bezier(.2,.8,.2,1)'})});
  });
  const NOTE=["A person sends a message or request.","The chatbot receives it and passes it on.","An AI model interprets what was asked.","The input is processed and structured.","The automation runs the matching workflow.","The result goes back as an action or a response."];
  $$('#mini button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();$$('#mini button').forEach(x=>x.classList.toggle('on',x===b));$('#mininote').textContent=NOTE[b.dataset.n]}));
  const dlg=$('#modal');
  function open(id){
    const p=PROJECTS[id];if(!p)return;
    $('#m-cat').textContent=p.cat;$('#m-title').textContent=p.title;
    let h=`<div><h4>Overview</h4><p class="muted">${esc(p.overview)}</p></div>`;
    if(p.facts)h+=`<div class="facts">${p.facts.map(f=>`<div><small>${esc(f[0])}</small><b>${esc(f[1])}</b></div>`).join('')}</div>`;
    [['problem','Problem'],['approach','Approach'],['learned','What I Learned'],['result','Result']].forEach(([k,l])=>{if(p[k])h+=`<div><h4>${l}</h4><p class="muted">${esc(p[k])}</p></div>`});
    if(p.tech&&p.tech.length)h+=`<div><h4>Technology</h4><div class="chips">${p.tech.map(t=>`<span class="chip">${esc(t)}</span>`).join('')}</div></div>`;
    if(p.images&&p.images.length)h+=`<div><h4>Workflow Screenshot</h4>${p.images.map(s=>`<img class="project-image" src="${esc(s)}" alt="${esc(p.title+' workflow image')}" loading="lazy" style="display:block;width:100%;height:auto;object-fit:contain;border-radius:12px;margin-bottom:.6rem;background:var(--panel, #111)" onerror="this.alt='Image not found: '+this.getAttribute('src');this.style.display='none';this.insertAdjacentHTML('afterend','<p class=\'muted\'>Workflow image could not be loaded. Check the file path and filename.</p>')">`).join('')}</div>`;
    if(p.video){h+=`<div class="video-demo"><h4>Project Video Demonstration</h4><video class="project-video" controls playsinline preload="metadata" style="display:block;width:100%;max-height:520px;border-radius:12px;background:#000" src="${esc(p.video)}"><source src="${esc(p.video)}" type="video/mp4">Your browser does not support embedded videos.</video><p class="muted">Video file: <code>${esc(p.video)}</code></p>${p.videoPicker?`<input id="projectVideoInput" type="file" accept="video/*" hidden><button class="btn" type="button" id="chooseProjectVideo">Choose a different video from files</button><p class="video-filename muted" id="projectVideoName" aria-live="polite">Or choose another video from your device.</p>`:''}</div>`;}
    else if(p.videoPicker)h+=`<div class="video-demo"><h4>Project Video Demonstration</h4><p class="muted">Choose a video file from your device to preview the project demo. The file stays on your device.</p><input id="projectVideoInput" type="file" accept="video/*" hidden><button class="btn primary" type="button" id="chooseProjectVideo">▶ Choose video from files</button><p class="video-filename muted" id="projectVideoName" aria-live="polite">No video selected yet.</p><video id="projectVideoPlayer" controls playsinline preload="metadata" hidden></video></div>`;
    if(p.downloads&&p.downloads.length)h+=`<div class="cta-row">${p.downloads.map(d=>`<a class="btn primary" href="${esc(d.file)}" download="${esc(d.filename||'')}">${esc(d.label||'Download File')} ↓</a>`).join('')}</div>`;
    if(p.github||p.demo)h+=`<div class="cta-row">${p.demo?`<a class="btn primary" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo ↗</a>`:''}${p.github?`<a class="btn" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>`:''}</div>`;
    $('#m-body').innerHTML=h;
    const videoInput=$('#projectVideoInput'),videoPlayer=$('#projectVideoPlayer'),videoName=$('#projectVideoName');
    const configuredVideo=$('.project-video',$('#m-body'));
    if(configuredVideo){
      configuredVideo.addEventListener('error',()=>{
        configuredVideo.hidden=true;
        if(videoName)videoName.textContent='Video file not found. Add it at '+(p.video||'media/projects/turtle-demo.mp4')+' or choose a video from your device.';
      },{once:true});
    }
    if(videoInput){$('#chooseProjectVideo').onclick=()=>videoInput.click();videoInput.onchange=()=>{const file=videoInput.files&&videoInput.files[0];if(!file)return;const player=$('.project-video',$('#m-body'))||videoPlayer;if(player.dataset.objectUrl)URL.revokeObjectURL(player.dataset.objectUrl);const url=URL.createObjectURL(file);player.dataset.objectUrl=url;player.src=url;player.hidden=false;player.load();if(videoName)videoName.textContent='Previewing: '+file.name;};}
    dlg.showModal();dlg.scrollTop=0;
  }
  cards.forEach(c=>{c.onclick=()=>open(c.dataset.p);c.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target===c){e.preventDefault();open(c.dataset.p)}}});
  $('#m-x').onclick=()=>dlg.close();
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
})();

/* skills */
(()=>{
  const SK={
    "AI":[["ChatGPT",1],["Gemini",1],["Modern AI models",1]],
    "Automation":[["AI-powered workflows",1],["Chatbot systems",1],["Automating repetitive tasks",1]],
    "Computer Vision":[["YOLOv11",1],["Object detection",1]],
    "Programming":[["Python",1]],
    "Data":[["Data within AI projects",1]],
    "Web":[["Website projects",1],["HTML / CSS / JS",1]],
    "Marketing":[["Marketing courses",1]],
    "Project Organization":[["Organizing tasks & workflows",1]]
  };
  const keys=Object.keys(SK),cats=$('#skcats'),panel=$('#skpanel');
  function show(k){
    $$('button',cats).forEach(b=>{const on=b.dataset.k===k;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
    panel.innerHTML=`<div class="sk-title"><b>${esc(k)}</b><span>${SK[k].length} ${SK[k].length===1?'skill':'skills'}</span></div>`+
      `<div class="chip-cloud">`+SK[k].map(([name],i)=>`<span class="chip" style="animation-delay:${i*.05}s">${esc(name)}</span>`).join('')+`</div>`;
  }
  keys.forEach((k,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.k=k;
    b.innerHTML=`<span>${k}</span><span aria-hidden="true">${SK[k].length}</span>`;b.onclick=()=>show(k);cats.appendChild(b)});
  cats.addEventListener('keydown',e=>{
    const keysNav={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1};
    const cur=keys.findIndex((k,i)=>cats.children[i].getAttribute('aria-selected')==='true');
    let next=null;
    if(e.key in keysNav)next=(cur+keysNav[e.key]+keys.length)%keys.length;
    else if(e.key==='Home')next=0;else if(e.key==='End')next=keys.length-1;
    if(next===null)return;e.preventDefault();show(keys[next]);cats.children[next].focus();
  });
  show("AI");
})();

/* journey line */
(()=>{const tl=$('#tl'),f=$('#tlfill');function u(){const r=tl.getBoundingClientRect();f.style.height=Math.min(1,Math.max(0,(innerHeight*.65-r.top)/r.height))*100+'%'}addEventListener('scroll',u,{passive:true});u()})();

/* achievements (text) + certificates (images) */
(()=>{
  const ach=CONFIG.achievements||[],ul=$('#achList');
  if(ach.length)ul.innerHTML=ach.map(i=>`<li><b>${esc(i.title||'')}</b>${(i.detail||i.year)?`<span>${esc([i.detail,i.year].filter(Boolean).join(' · '))}</span>`:''}</li>`).join('');
  else{ul.innerHTML='<li><span class="dash">[ACHIEVEMENT]</span></li><li><span class="dash">[ACHIEVEMENT]</span></li>';$('#achHint').hidden=false}

  const gal=$('#certGallery'),input=$('#certInput'),pick=$('#certPick'),hint=$('#certHint'),lb=$('#lightbox'),lbImg=$('#lbImg'),lbCap=$('#lbCap');
  const C=['#00C48C','#146BFF','#FFB400','#7C4DFF','#FF5C8A'];
  const configured=(CONFIG.certificates||[]).filter(c=>c.image);
  let certs=configured.slice(),visibleCerts=[],cur=0,activeCategory='ALL';
  const filterHost=document.createElement('div');
  filterHost.id='certFilters';filterHost.className='cert-filters rv';
  gal.parentNode.insertBefore(filterHost,gal);
  function render(){
    if(!certs.length){
      gal.innerHTML=[0,1,2].map(()=>'<div class="cert ph-cert"><span class="dash">[CERTIFICATE IMAGE]</span></div>').join('');
      filterHost.innerHTML='';hint.hidden=false;pick.hidden=false;return;
    }
    const categories=[...new Set(certs.map(c=>c.category||'OTHER').filter(Boolean))];
    if(!categories.includes(activeCategory)&&activeCategory!=='ALL')activeCategory='ALL';
    filterHost.innerHTML=[{name:'ALL',label:'All certificates',count:certs.length},...categories.map(name=>({name,label:name,count:certs.filter(c=>(c.category||'OTHER')===name).length}))].map((c,i)=>`<button type="button" class="cert-filter" data-category="${esc(c.name)}" aria-pressed="${activeCategory===c.name}" style="--filter-accent:${C[i%C.length]}"><span>${esc(c.label)}</span><b>${c.count}</b></button>`).join('');
    visibleCerts=activeCategory==='ALL'?certs.slice():certs.filter(c=>(c.category||'OTHER')===activeCategory);
    hint.hidden=true;pick.hidden=configured.length>0;
    gal.innerHTML=visibleCerts.map((c,i)=>`<button type="button" class="cert" data-i="${i}" style="--cc:${C[i%C.length]}" aria-label="View certificate${c.title?': '+esc(c.title):''}"><span class="cert-type">${esc(c.category||'OTHER')}</span><img src="${esc(c.image)}" alt="${esc(c.title||'Certificate')}" loading="lazy" onerror="this.closest('.cert').classList.add('cert-missing');this.alt='Certificate image not found'"><span class="cap"><b>${esc(c.title||'Certificate')}</b><small>Click to view full size ↗</small></span></button>`).join('');
    filterHost.querySelectorAll('.cert-filter').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;render()}));
  }
  function openAt(i){cur=(i+visibleCerts.length)%visibleCerts.length;const c=visibleCerts[cur];if(!c)return;lbImg.draggable=false;lbImg.src=c.image;lbImg.alt=c.title||'Certificate';lbCap.textContent=c.title||'';if(!lb.open)lb.showModal();$('#lbPrev').hidden=$('#lbNext').hidden=visibleCerts.length<2}
  gal.addEventListener('click',e=>{const b=e.target.closest('.cert[data-i]');if(b)openAt(+b.dataset.i)});
  $('#lbX').onclick=()=>lb.close();
  $('#lbPrev').onclick=()=>openAt(cur-1);$('#lbNext').onclick=()=>openAt(cur+1);
  /* swipe / drag on touch + pointer */
  let sx=null,sy=null,dragged=false;
  lb.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;dragged=false});
  lb.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=sy=null;if(Math.abs(dx)>12||Math.abs(dy)>12)dragged=true;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy))openAt(cur+(dx<0?1:-1))});
  lb.addEventListener('pointercancel',()=>{sx=sy=null});
  lb.addEventListener('click',e=>{if(dragged||window.__galDragged){dragged=false;window.__galDragged=false;return}if(e.target===lb)lb.close()});
  lb.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openAt(cur-1);if(e.key==='ArrowRight')openAt(cur+1)});
  pick.onclick=()=>input.click();
  input.addEventListener('change',()=>{const fs=[...input.files];if(!fs.length)return;certs=[];let n=0;
    fs.forEach((f,i)=>{const r=new FileReader();r.onload=()=>{certs[i]={image:r.result,title:f.name.replace(/\.[^.]+$/,''),category:'OTHER / PREVIEW'};if(++n===fs.length){certs=certs.filter(Boolean);activeCategory='ALL';render()}};r.readAsDataURL(f)})});
  render();
  /* tools -> jump to the matching skill */
  $$('.tool[data-k]').forEach(t=>t.addEventListener('click',()=>{
    $(`#skcats button[data-k="${t.dataset.k}"]`).click();
    const row=$$('#skpanel .chip').find(r=>r.textContent.includes(t.dataset.n));
    if(row){row.classList.add('flash');setTimeout(()=>row.classList.remove('flash'),1700)}
    $('#skpanel').scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'});
  }));
})();

/* contact form */
(()=>{
  const f=$('#form'),btn=$('#send'),bt=$('#send-t'),st=$('#status');
  if(!f||!btn||!bt){return;}
  const set=(s,t)=>{btn.dataset.state=s;bt.textContent=t};
  const bad=(id,eid,m)=>{$('#'+id).setAttribute('aria-invalid',!!m);$('#'+eid).textContent=m||'';return!m};
  f.addEventListener('submit',async e=>{
    e.preventDefault();st.textContent='';
    const n=$('#name').value.trim(),em=$('#email').value.trim(),m=$('#msg').value.trim();
    const ok=[bad('name','e-name',n?'':'Enter your name.'),bad('email','e-email',/^\S+@\S+\.\S+$/.test(em)?'':'Enter a valid email address.'),bad('msg','e-msg',m?'':'Write a message.')].every(Boolean);
    if(!ok)return;
    set('loading','SENDING…');await new Promise(r=>setTimeout(r,600));
    try{
      if(CONFIG.formEndpoint){
        const r=await fetch(CONFIG.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:n,email:em,message:m})});
        if(!r.ok)throw new Error('bad status');
        set('success','SENT ✓');st.textContent="Message sent. Thanks — I'll get back to you.";f.reset();
      }else if(CONFIG.email){
        location.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent('Message from '+n)}&body=${encodeURIComponent(m+'\n\n'+n+' ('+em+')')}`;
        set('success','EMAIL OPENED ✓');st.textContent='Your email app should open with the message ready to send.';
      }else throw new Error('not connected');
    }catch(err){
      set('error','COULD NOT SEND');
      st.textContent=CONFIG.formEndpoint||CONFIG.email?'Something went wrong. Try again in a moment.':"This form isn't connected yet. Add an email or form endpoint in config.js to enable sending.";
    }
    setTimeout(()=>set('default','SEND MESSAGE →'),4000);
  });
})();

/* ================= v3: wow layer ================= */
const PAL=['#FF2B2B','#146BFF','#FFB400','#00C48C','#7C4DFF'],TXT=['#fff','#fff','#080808','#080808','#fff'];

/* fx canvas: confetti + cursor trail */
const fx=$('#fx'),fctx=fx.getContext('2d');let parts=[],fxRun=false;
function fxSize(){const d=Math.min(devicePixelRatio||1,2);fx.width=innerWidth*d;fx.height=innerHeight*d;fctx.setTransform(d,0,0,d,0,0)}
fxSize();addEventListener('resize',fxSize);
function fxLoop(){
  fctx.clearRect(0,0,innerWidth,innerHeight);parts=parts.filter(p=>p.life>0);
  parts.forEach(p=>{p.life--;p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.rot+=p.vr;fctx.globalAlpha=Math.max(0,Math.min(1,p.life/p.max*1.5));fctx.fillStyle=p.c;
    if(p.shape==='r'){fctx.save();fctx.translate(p.x,p.y);fctx.rotate(p.rot);fctx.fillRect(-p.s/2,-p.s/3,p.s,p.s*.6);fctx.restore()}
    else{fctx.beginPath();fctx.arc(p.x,p.y,p.s,0,7);fctx.fill()}});
  fctx.globalAlpha=1;
  if(parts.length)requestAnimationFrame(fxLoop);else fxRun=false;
}
function kick(){if(!fxRun){fxRun=true;requestAnimationFrame(fxLoop)}}
function burst(x,y,n=44){if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=3+Math.random()*6,L=70+Math.random()*40;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-3,g:.18,life:L,max:L,c:PAL[i%5],s:5+Math.random()*5,rot:Math.random()*6,vr:(Math.random()-.5)*.4,shape:'r'})}kick()}
const at=e=>{if(e.clientX||e.clientY)return[e.clientX,e.clientY];const r=e.currentTarget.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
document.addEventListener('click',e=>{const t=e.target.closest('.btn,.pf,.theme');if(!t)return;const r=t.getBoundingClientRect(),x=e.clientX||r.left+r.width/2,y=e.clientY||r.top+r.height/2;burst(x,y,t.classList.contains('theme')?18:40)});

/* progress bar */
const pg=$('#progress');function prog(){const h=document.documentElement.scrollHeight-innerHeight;pg.style.width=(h>0?scrollY/h*100:0)+'%'}
addEventListener('scroll',prog,{passive:true});prog();

/* theme toggle */
const tb=$('#theme');
function applyTheme(t){document.documentElement.dataset.theme=t;tb.firstElementChild.textContent=t==='dark'?'☀':'☾';tb.setAttribute('aria-label',t==='dark'?'Switch to light mode':'Switch to dark mode')}
let savedTheme=null;try{savedTheme=localStorage.getItem('pf-theme')}catch(e){}
applyTheme(savedTheme==='dark'?'dark':'light');
tb.onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';applyTheme(next);try{localStorage.setItem('pf-theme',next)}catch(e){}};

/* name decode effect */
(()=>{const h=$('#h-name'),t='Mahmoud Ayman';h.innerHTML=`<span class="sr">${t}</span><span aria-hidden="true" id="scr">${t}</span>`;if(RM)return;
  const el=$('#scr'),ch='01<>/{}#$%AI',n=34;let f=0;const id=setInterval(()=>{f++;el.textContent=[...t].map((c,i)=>c===' '?' ':(i<f*t.length/n?c:ch[Math.random()*ch.length|0])).join('');if(f>=n){el.textContent=t;clearInterval(id)}},32)})();

/* typewriter */
(()=>{const el=$('#typed'),W=["AI automations","Computer Vision projects","AI-powered workflows","chatbot systems","web experiences"];
  if(RM){el.textContent=W[0];return}
  let w=0,i=0,del=false;(function tick(){const s=W[w];i+=del?-1:1;el.textContent=s.slice(0,i);let d=del?35:70;
    if(!del&&i===s.length){del=true;d=1400}else if(del&&i===0){del=false;w=(w+1)%W.length;d=350}setTimeout(tick,d)})()})();

/* marquee */
(()=>{const items=["AI Automation","Computer Vision","YOLOv11","Python","ChatGPT","Gemini","AI Engineering","Chatbots","Web","Data"];
  const h=items.map((t,i)=>`<span style="--cc:${PAL[i%5]}">${t}</span>`).join('');$('#track').innerHTML=h+h})();

/* card glow + tilt + stagger */
$$('.item,.proj,.box,.tool:not(.add)').forEach(el=>el.classList.add('glow'));
$$('.do .item,.learn .item').forEach((el,i)=>el.style.setProperty('--i',i%6));
$$('.do,.learn').forEach(el=>io.observe(el));
if(FINE&&!RM){
  $$('.glow').forEach(el=>{
    const tilt=el.matches('.proj,.item');
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      el.style.setProperty('--mx',x*100+'%');el.style.setProperty('--my',y*100+'%');
      if(tilt)el.style.transform=`perspective(800px) rotateX(${(.5-y)*7}deg) rotateY(${(x-.5)*7}deg) translateY(-4px)`});
    el.addEventListener('mouseleave',()=>{if(tilt)el.style.transform=''});
  });
  /* cursor ring + trail + magnetic buttons */
  document.body.classList.add('has-cursor');
  const ring=$('.cur-ring');let mx=0,my=0,rx=0,ry=0,last=0;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;const now=performance.now();
    if(now-last>28&&parts.length<90){last=now;parts.push({x:mx,y:my,vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8,g:0,life:28,max:28,c:PAL[Math.random()*5|0],s:2+Math.random()*3,rot:0,vr:0,shape:'c'});kick()}});
  (function loop(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop)})();
  document.addEventListener('mouseover',e=>ring.classList.toggle('big',!!e.target.closest('a,button,[role=button],input,textarea')));
  $$('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
}

/* YOLO: run detection */
(()=>{const vis=$('#yoloVis'),st=$('#stat');let tm=[];
  function run(){tm.forEach(clearTimeout);tm=[];vis.classList.remove('scanning','done');void vis.offsetWidth;st.textContent='> loading model...';
    if(RM){vis.classList.add('done');st.textContent='> detection complete';return}
    vis.classList.add('scanning');
    tm.push(setTimeout(()=>st.textContent='> detecting objects...',500),setTimeout(()=>{vis.classList.add('done');st.textContent='> detection complete'},1400))}
  $('#runYolo').addEventListener('click',e=>{e.stopPropagation();run()});
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){run();o.disconnect()}},{threshold:.6}).observe(vis)})();

/* chatbot: play flow */
(()=>{const btns=$$('#mini button');let t;
  function play(){clearInterval(t);let i=0;const step=()=>{btns[i].click();i++;if(i>=btns.length)clearInterval(t)};step();t=setInterval(step,900)}
  $('#runBot').addEventListener('click',e=>{e.stopPropagation();play()});
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){play();o.disconnect()}},{threshold:.6}).observe($('#botVis'))})();

/* filters + skills: color coding */
(()=>{const F={all:['--fg','var(--bg)'],ai:['--blue','#fff'],automation:['--violet','#fff'],cv:['--red','#fff'],web:['--mint','#080808'],research:['--amber','#080808']};
  $$('#filters button').forEach(b=>{const [c,t]=F[b.dataset.f];b.style.setProperty('--cc',`var(${c})`);b.style.setProperty('--cct',t)});
  const panel=$('#skpanel'),cats=$$('#skcats button');
  cats.forEach((b,i)=>{b.style.setProperty('--cc',PAL[i%5]);b.style.setProperty('--cct',TXT[i%5]);b.addEventListener('click',()=>panel.style.setProperty('--cc',PAL[i%5]))});
  panel.style.setProperty('--cc',PAL[0])})();

/* form success celebration */
if($('#form'))$('#form').addEventListener('submit',()=>setTimeout(()=>{if($('#send')&&$('#send').dataset.state==='success'){const r=$('#send').getBoundingClientRect();burst(r.left+r.width/2,r.top,90)}},1000));

/* ask widget (scripted answers from this page's content) */
(()=>{const btn=$('#askBtn'),panel=$('#askPanel'),log=$('#askLog'),chips=$('#askChips');
  const QA=[["What does he do?","Mahmoud works in AI Automation, studies AI Engineering, and experiments with Computer Vision and modern AI tools."],
    ["What has he built?","A YOLOv11 object-detection project, an AI automation chatbot, a website project, and an AI research experiment."],
    ["What is he learning?","AI Engineering (currently studying), German (currently learning), plus English and Marketing courses."],
    ["Which tools?","ChatGPT, Gemini, YOLOv11 and Python, with more to be added."],
    ["How can I reach him?",CONFIG.email?`By email at ${CONFIG.email}, or with the contact form at the bottom of the page.`:"Use the contact form at the bottom of this page."]];
  const bub=(c,t)=>{const d=document.createElement('div');d.className=c;d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight;return d};
  function type(el,t){if(RM){el.textContent=t;return}let i=0;const id=setInterval(()=>{i+=2;el.textContent=t.slice(0,i);log.scrollTop=log.scrollHeight;if(i>=t.length)clearInterval(id)},18)}
  bub('a','Hi! Pick a question. Answers come from what is on this page.');
  QA.forEach(([q,a],i)=>{const b=document.createElement('button');b.type='button';b.textContent=q;b.style.setProperty('--cc',PAL[i%5]);
    b.onclick=()=>{bub('u',q);const d=bub('a','');setTimeout(()=>type(d,a),250)};chips.appendChild(b)});
  function toggle(o){panel.hidden=!o;btn.setAttribute('aria-expanded',o);if(o)chips.firstChild.focus()}
  btn.onclick=()=>toggle(panel.hidden);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){toggle(false);btn.focus()}})})();
})();

/* keep the floating ask button off the portrait on phones */
(()=>{const ask=document.querySelector('.ask'),hero=document.getElementById('home');if(!ask)return;
  const upd=()=>{const hide=window.innerWidth<=760 && window.scrollY < (hero?hero.offsetHeight*0.72:380);ask.classList.toggle('is-hidden',hide)};
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();
