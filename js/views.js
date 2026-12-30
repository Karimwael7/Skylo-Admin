// The storefront's look. The shop website shows it, and the admin website uses it for the live preview.
let SO=null; // the admin sets this while it draws a preview of unsaved changes
const S=()=>SO||Store.data.settings,PR=()=>Store.data.products.filter(p=>p.visible),byId=id=>Store.data.products.find(p=>p.id===id);
const link=t=>'#'+esc(/^[a-z0-9-]*$/i.test(t||'')?(t||'home'):'home');

/* ---------- pieces ---------- */
// A product photo without its background (cut.js). It stays invisible until it is ready, then fades in; showCuts() fills it.
const cutCls=g=>g?(g.raw?'raw':'cut')+(g.low?' low':''):'wait';
// Any drawing that adds one asks for showCuts itself, so no part of the page can forget it.
let cutSoon;
const cutImg=(m,cls='',big=0)=>{const g=Cut.get(m);if(!g){clearTimeout(cutSoon);cutSoon=setTimeout(()=>showCuts(),0)}return `<img src="${g?g.u:th(m)}" data-cut="${esc(m.id)}" ${big?'data-big="1"':''} class="${cls} ${cutCls(g)}" alt="" draggable="false">`};
async function showCuts(root=document){const all=new Map(Store.data.products.flatMap(p=>p.colors.flatMap(c=>c.imgs)).map(m=>[String(m.id),m]));
  const put=(e,m)=>{const g=Cut.get(m);if(!g||!e.isConnected)return;if(e.src!==g.u)e.src=g.u;e.classList.remove('wait','raw','cut','low');e.classList.add(...cutCls(g).split(' '))};
  const es=$$('img[data-cut]',root).map(e=>[e,all.get(e.dataset.cut)]).filter(x=>x[1]);
  setTimeout(()=>es.forEach(([e])=>e.classList.contains('wait')&&e.classList.replace('wait','raw')),2500); // too slow: show the photo as it is until then
  for(const [e,m] of es){if(!e.isConnected)continue;await Cut.small(m);put(e,m)}
  for(const [e,m] of es)if(e.dataset.big&&e.isConnected){await Cut.big(m);put(e,m)}}
function price(p){return p.was>p.price?`<span class="price"><b>${LE(p.price)}</b> <s>${LE(p.was)}</s></span>`:`<span class="price"><b>${LE(p.price)}</b></span>`}
function card(p,big=0){
  const out=!totalStock(p),c=p.colors[0]||{imgs:[]},[f,b]=c.imgs.filter(th);
  return `<article class="card${out?' out':''}"><a class="pic" href="#product-${esc(p.id)}" aria-label="${esc(p.name)}">${f?cutImg(f,b?'front':'',big):'<span class="noimg">No photo yet</span>'}${b?cutImg(b,'backv',big):''}
  ${out?'<span class="tag dark">Sold out</span>':p.was>p.price?`<span class="tag">Save ${LE(p.was-p.price)}</span>`:p.isNew?'<span class="tag light">New</span>':''}</a>
  ${out?'':`<button class="add" data-act="quick" data-id="${esc(p.id)}" aria-label="Add ${esc(p.name)} to bag">${I(IC.plus,20)}</button>`}
  <div class="meta"><a href="#product-${esc(p.id)}">${esc(p.name)}</a>${price(p)}<span class="dots">${p.colors.map((c,i)=>`<button data-act="swap" data-i="${i}" data-id="${esc(p.id)}" style="--c:${hexOk(c.hex)}" aria-label="Show ${esc(c.name)}" title="${esc(c.name)}" ${i?'':'aria-pressed="true"'}></button>`).join('')}</span></div></article>`}
// One product gets a wide layout of its own, so the page never looks half empty: two large photos with its name and buttons beside them
function feature(p){const c=p.colors.map(c=>c.imgs.filter(th)).filter(a=>a.length),ms=c[1]?[c[0][0],c[1][0]]:(c[0]||[]).slice(0,2),names=p.colors.map(c=>c.name).filter(Boolean),out=!totalStock(p);
  return `<div class="feat" style="--n:${ms.length||1}">${ms.map((m,i)=>`<a class="pic" href="#product-${esc(p.id)}" ${i?'tabindex="-1" aria-hidden="true"':`aria-label="${esc(p.name)}"`}>${cutImg(m,'',1)}</a>`).join('')||'<span class="pic"><span class="noimg">No photo yet</span></span>'}
  <div class="ft">${out?'<p class="eye">Sold out</p>':p.isNew?'<p class="eye">New</p>':''}<h3>${esc(p.name)}</h3>${price(p)}${p.desc?`<p class="fd">${esc(p.desc)}</p>`:''}${names.length?`<p class="fc">${names.length>1?`${names.length} colours: `:''}${esc(names.join(', '))}</p>`:''}<div class="fb"><a class="btn" href="#product-${esc(p.id)}"><span>View details</span></a>${out?'':`<button class="btn line" data-act="quick" data-id="${esc(p.id)}"><span>Quick add</span></button>`}</div></div></div>`}
// Two products share the whole row, with their full-size photos
const grid=a=>{const two=a.length===2;return `<div class="grid ${two?'bigduo':a.length<4?'few':''}">${a.map(p=>card(p,two)).join('')}</div>`};
// The menu always starts with Home, unless the owner has placed it somewhere else
const menuOf=s=>s.menu.some(m=>m.to==='home')?s.menu:[{label:'Home',to:'home'},...s.menu];
const btn=(t,to,k='')=>t?`<a class="btn ${k}" href="${link(to)}"><span>${esc(t)}</span></a>`:'';
const slashes='<i class="sl"></i><i class="sl"></i>';
const pimg=(id,back,ci=0)=>{const p=byId(id),c=p?.colors[ci]||(ci?null:p?.colors[0]),m=c?.imgs[back?1:0]||(ci?c?.imgs[0]:null);return th(m)?m:null};

const pairs=t=>String(t||'').split('\n').map(x=>{const i=x.indexOf('|');return i<0?[x.trim(),'']:[x.slice(0,i).trim(),x.slice(i+1).trim()]}).filter(x=>x[0]);
let seen=new Set(); // products already on the home page, so a row can skip them
// The main banner's product: its first colour from the front and its second colour from the back, cut out, on either side of the logo
const duoSets=p=>{const c=p.colors.map(c=>c.imgs.filter(th)).filter(a=>a.length);return c.length?[c[0],c[1]||c[0]]:[]};
const duoShots=p=>{const [a,b]=duoSets(p).map(Cut.sort);return a?[a[0],b[1]||b[0]].filter((m,i,l)=>l.indexOf(m)===i):[]};
const duoHTML=p=>duoSets(p).flat().every(Cut.get)?duoShots(p).map((m,i)=>`<a href="#product-${esc(p.id)}" aria-label="${esc(p.name)}" ${i?'tabindex="-1" aria-hidden="true"':''}><img src="${Cut.get(m).u}" alt="" class="${Cut.get(m).low?'low':''}" draggable="false"></a>`).join(''):'';
// One category: a magazine page. One large photo, and a row of every colour beside it, two at a time with arrows, exactly as they were taken.
const crewSets=c=>PR().filter(p=>p.category===c).sort((a,b)=>!totalStock(a)-!totalStock(b)).flatMap(p=>p.colors.map(k=>({p,name:k.name,imgs:k.imgs.filter(th)}))).filter(g=>g.imgs.length);
function crewHTML(c){const g=crewSets(c),ps=[...new Set(g.map(x=>x.p))],one=ps.length===1&&ps[0],k=g[1]||g[0],big=k&&(k.imgs[1]||k.imgs[0]); // the large one shows the back
  const small=g.length>1?g.map(x=>({...x,m:x.imgs[0]})):(k?.imgs||[]).filter(m=>m!==big).slice(0,2).map(m=>({...k,m})),names=g.map(x=>x.name.toLowerCase()),list=names.length>1?names.slice(0,-1).join(', ')+' or '+names.at(-1):names[0];
  return `<section class="wrap crew" aria-labelledby="crew-h"><div class="say"><h2 id="crew-h">${esc(c)}</h2>${one?`<p>${esc(one.name)}, in ${esc(list)}.</p>${price(one)}`:`<p>${ps.length} styles</p>`}</div><div class="go">${btn('Shop '+c.toLowerCase(),'shop-'+slug(c))}</div>
    ${big?`<a class="big" href="#product-${esc(k.p.id)}" aria-label="${esc(k.p.name)}, ${esc(k.name)}">${pic(big)}</a>`:''}${small.length?`<div class="side">${small.length>2?`<div class="ar"><button class="ib" data-act="crew" data-d="-1" aria-label="Previous" disabled>${I(IC.back)}</button><button class="ib" data-act="crew" data-d="1" aria-label="Next">${I(IC.back)}</button></div>`:''}<div class="small">${small.map(x=>`<a href="#product-${esc(x.p.id)}">${pic(x.m)}<span>${one?'':esc(x.p.name)+', '}${esc(one?x.name:x.name.toLowerCase())}</span></a>`).join('')}</div></div>`:''}</section>`}
// A photo of a piece by itself is nearly square: it is shown whole instead of cropped to the tall frame
function showCrew(root){$$('.crew img',root).forEach(e=>{const f=()=>e.classList.toggle('whole',e.naturalWidth>e.naturalHeight*.8);e.addEventListener('load',f);if(e.complete)f()});
  // The arrows go quiet at either end of the row
  $$('.crew .small',root).forEach(r=>{const [a,b]=$$('.ar button',r.parentNode);if(!a)return;const f=()=>{a.disabled=r.scrollLeft<4;b.disabled=r.scrollLeft>r.scrollWidth-r.clientWidth-4};r.addEventListener('scroll',f,{passive:true});f()})}
async function showDuo(root=document){showCuts(root);showCrew(root);for(const e of $$('.twin',root)){const p=byId(e.dataset.id);if(!p)continue;
  if(!e.children.length){await Promise.all(duoSets(p).flat().map(Cut.small));if(!e.isConnected)continue;e.innerHTML=duoHTML(p)}
  duoShots(p).forEach(async(m,i)=>{await Cut.big(m);const im=$$('img',e)[i];if(im&&im.src!==Cut.get(m).u)im.src=Cut.get(m).u})}}
// The main banner's photos, in order. Older settings had one, in image.
const covers=s=>(s.images||(s.image?[s.image]:[])).filter(th);
// Slides the main banner's photos. The next photo is fetched before it is needed, so a slow connection never shows a gap.
const Slides={at:{},start(root=document,first){$$('.slides[data-every]',root).forEach(e=>this.run(e,first))},
  run(el,first){const hero=el.closest('.hero'),nav=$('.cnav',hero),all=[...el.children],n=all.length,{id,anim,speed}=el.dataset,every=el.dataset.every*1000,ms={slow:1700,fast:650}[speed]||1100,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
    let i=Math.max(0,all.findIndex(e=>e.classList.contains('on'))),t,turn=0,moving=[],held=calm;
    const bg=k=>all[k].firstElementChild,sleep=d=>new Promise(r=>setTimeout(r,d));
    const load=async k=>{const b=bg(k),f=b.dataset.lazy;if(!f)return;const u=await photo(f);if(!u)return;const m=new Image();m.src=u;await m.decode().catch(()=>{});b.style.backgroundImage=`url("${u}")`;delete b.dataset.lazy};
    const drift=k=>{if(anim==='zoom'&&!calm)bg(k).animate([{scale:1},{scale:1.1}],{duration:every+ms*2,easing:'linear',fill:'forwards'})};
    const wait=(d=every)=>{clearTimeout(t);if(!held)t=setTimeout(()=>{if(!el.isConnected)return;if(document.hidden||hero.getBoundingClientRect().bottom<0||$('.pin[aria-expanded=true]',hero))return wait(1000);go((i+1)%n,1)},d)};
    const mark=()=>{if(!nav)return;$$('[data-k]',nav).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const h=$('.hold',nav);h.classList.toggle('off',held);h.setAttribute('aria-label',held?'Play the photos':'Pause the photos')};
    const go=async(k,dir)=>{if(k===i)return;clearTimeout(t);const my=++turn;await Promise.race([load(k),sleep(3000)]);if(my!==turn||!el.isConnected)return;
      moving.forEach(a=>a.finish());moving=[];const a=all[i],b=all[k];all.forEach(e=>e.classList.remove('on','was'));a.classList.add('was');b.classList.add('on');i=this.at[id]=k;mark();const pl=$('.pins',hero);if(pl)Pins.place(pl);
      if(!calm){const o={duration:ms,easing:anim==='slide'?'cubic-bezier(.65,0,.15,1)':'ease-in-out'};drift(k);
        moving=anim==='slide'?[b.animate([{transform:`translateX(${100*dir}%)`},{transform:'none'}],o),a.animate([{transform:'none'},{transform:`translateX(${-32*dir}%)`}],o)]:[b.animate([{opacity:0},{opacity:1}],o)];
        await Promise.all(moving.map(x=>x.finished)).catch(()=>{});if(my!==turn)return}
      a.classList.remove('was');wait();load((k+1)%n)};
    nav?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)go(+b.dataset.k,+b.dataset.k>i?1:-1);else{held=!held;mark();held?clearTimeout(t):wait()}});
    let x=0,y=0;hero.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
    hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)go((i+(dx<0?1:n-1))%n,dx<0?1:-1)},{passive:true});
    mark();drift(i);wait(first);load((i+1)%n)}};
// Where to look on a photo of a whole piece: across, down and how much of the width, from 0 to 1
const SPOT={chest:[.62,.38,.46],back:[.48,.4,.6],pocket:[.3,.72,.46],hood:[.48,.2,.6],whole:[.5,.5,.8]};
// One close-up: x and y are the middle of the part to show, w is how much of the photo's width it shows, r is the photo's height divided by its width
const cuHTML=(m,x,y,w,r=1)=>{const h=w*1.25/r;return `<span class="cu" style="--w:${(100/w).toFixed(1)}%;--x:${(-100*Math.min(1-w,Math.max(0,x-w/2))).toFixed(1)}%;--y:${(-100*Math.max(0,Math.min(1-h,y-h/2))).toFixed(1)}%">${pic(m)}</span>`};
// The close-ups of a product: the owner's own, or three made from its photos of the front and the back
const AUTO=[['front',0,.55,.34,.6],['back',1,.5,.42,.66],['pocket',0,.5,.72,.55]];
function closeAuto(p,c){const a=(c?.imgs||[]).filter(th),im=a.length>3?a.slice(2):a,w=S().close||CLOSEUP;return AUTO.map(([k,i,x,y,z])=>im[i]&&(w[k]||'').trim()&&{m:im[i],t:w[k],x,y,w:z}).filter(Boolean)}
// The owner picks a photo of one colour. For another colour the photo with the same number is shown, if there is one.
function closeOwn(p,c){return (p.close?.items||[]).map(i=>{const k=p.colors.find(k=>k.imgs.some(m=>m.id===i.id)),m=i.own||(k&&(c?.imgs[k.imgs.findIndex(m=>m.id===i.id)]||k.imgs.find(m=>m.id===i.id)));return th(m)&&{m,t:i.text,x:i.x/100,y:i.y/100,w:100/Math.max(100,+i.z||100),r:+i.r||1}}).filter(Boolean)}
function closeHTML(p,c){const s=S().close||CLOSEUP;if(!s.on||p.close?.on===false)return '';let a=closeOwn(p,c);if(!a.length&&s.auto)a=closeAuto(p,c);a=a.slice(0,4);
  return a.length?`<section class="close" aria-label="${esc(s.title||'Up close')}"><div class="wrap">${s.title?`<h2>${esc(s.title)}</h2>`:''}<div class="cus" style="--n:${Math.max(3,a.length)}">${a.map(o=>`<figure>${cuHTML(o.m,o.x,o.y,o.w,o.r)}${o.t?`<figcaption>${esc(o.t)}</figcaption>`:''}</figure>`).join('')}</div></div></section>`:''}
// The Arabic line has its own typeface, fetched only when there is one
function loadArabic(){if($('#ar-font'))return;const k=document.createElement('link');k.id='ar-font';k.rel='stylesheet';k.href='https://fonts.googleapis.com/css2?family=Amiri&display=swap';document.head.append(k)}
// Which part of a wide photo stays in view when the screen is narrower than the photo: 0 is its left edge, 100 its right edge
const fx=s=>`--fx:${Math.min(100,Math.max(0,+(s.focus??50)||0))}%`;
// Shop the room: dots on a home page photo. x and y are places on the photo itself, in percent, so a dot stays on its piece however the photo is cropped.
// A dot shows a product, or only words. With photo set, it belongs to that one cover photo.
const ROOMS=['hero','banner','story','newsletter'],roomPics=s=>s.type==='hero'?covers(s):[s.image].filter(th);
function pinsHTML(s){const r=S().room,ms=roomPics(s);if(!r?.on||!ms.length)return '';
  const h=(s.pins||[]).map((k,i)=>{const p=k.product?PR().find(p=>p.id===k.product):null;if(k.product?!p:!String(k.title||'').trim())return '';if(k.photo&&!ms.some(m=>m.id===k.photo))return '';
    const id=`pin-${esc(s.id)}-${i}`,c=p&&(p.colors.find(c=>c.name===k.color)||p.colors.find(c=>c.imgs.some(th))||p.colors[0]),m=c?.imgs.find(th),z=p?p.sizes.filter(z=>stockOf(p,c.name,z)>0):[],out=p&&!totalStock(p);
    return `<button class="pin" type="button" data-x="${+k.x||0}" data-y="${+k.y||0}" data-on="${esc(k.photo||'')}" aria-expanded="false" aria-controls="${id}" aria-label="${esc(p?p.name:k.title)}"></button><div class="pinc${p?'':' say'}" id="${id}" role="group" aria-label="${esc(p?p.name:k.title)}" hidden>${p?`${m?`<img src="${th(m)}" alt="">`:''}<div><b>${esc(p.name)}</b>${price(p)}${p.colors.length>1?`<span class="pcs">${p.colors.map(c=>`<i style="--c:${hexOk(c.hex)}" title="${esc(c.name)}"></i>`).join('')}<span>${esc(p.colors.map(c=>c.name).join(', '))}</span></span>`:''}${out?(r.sold?`<small>${esc(r.sold)}</small>`:''):z.length&&r.sizes?`<small>${esc(r.sizes.replaceAll('{sizes}',z.join(', ')))}</small>`:''}</div><div class="pgo">${!out&&r.add?`<button class="btn" data-act="quick" data-ci="${p.colors.indexOf(c)}" data-id="${esc(p.id)}"><span>${esc(r.add)}</span></button>`:''}<a class="plink" data-ci="${p.colors.indexOf(c)}" data-id="${esc(p.id)}" href="#product-${esc(p.id)}">${esc(r.link||ROOM.link)}</a></div>`:`<div><b>${esc(k.title)}</b>${k.text?`<p>${esc(k.text)}</p>`:''}</div>`}</div>`}).join('');
  return h?`<div class="pins">${h}</div>`:''}
const Pins={size:{},eye:null,
  start(root=document){this.eye?.disconnect();const a=$$('.pins',root);if(!a.length)return;this.eye=new ResizeObserver(es=>es.forEach(e=>{const l=$('.pins',e.target);if(l)this.place(l)}));a.forEach(l=>this.eye.observe(l.parentNode))},
  async place(l){const sec=l.parentNode,sl=$('.slide.on',sec),box=sl?$('.bg',sl):[...sec.children].find(e=>e.tagName==='IMG');if(!box)return;const id=sl?sl.dataset.m:box.dataset.fs;
    const n=this.size[id]??=await new Promise(r=>{const i=new Image();i.onload=()=>r([i.naturalWidth,i.naturalHeight]);i.onerror=()=>r(null);i.src=sl?box.style.backgroundImage.slice(5,-2):box.src});
    if(!n||!l.isConnected||(sl&&!sl.classList.contains('on')))return;
    const W=box.clientWidth,H=box.clientHeight,k=Math.max(W/n[0],H/n[1]),cs=getComputedStyle(box),[fx,fy]=(sl?cs.backgroundPosition:cs.objectPosition).split(' ').map(v=>parseFloat(v)/100);let X=(W-n[0]*k)*fx,Y=(H-n[1]*k)*fy,x0=0,y0=0;
    for(let e=box;e&&e!==sec;e=e.offsetParent){x0+=e.offsetLeft;y0+=e.offsetTop}
    $$('.pin',l).forEach(b=>{const x=x0+X+b.dataset.x/100*n[0]*k,y=y0+Y+b.dataset.y/100*n[1]*k,out=x<Math.max(0,x0)+16||x>Math.min(sec.clientWidth,x0+W)-16||y<Math.max(0,y0)+16||y>Math.min(sec.clientHeight,y0+H)-16||(b.dataset.on&&b.dataset.on!==id);
      b.style.left=x+'px';b.style.top=y+'px';b.hidden=!!out;if(b.ariaExpanded==='true')out?this.close():this.card(b)});l.classList.add('set')},
  card(b){const c=b.nextElementSibling,sec=b.closest('.pins').parentNode,W=sec.clientWidth,H=sec.clientHeight,x=parseFloat(b.style.left),y=parseFloat(b.style.top),w=c.offsetWidth,h=c.offsetHeight,g=26,top=sec.matches('.hs:first-child>.hero')?80:12;
    const side=x+g+w<W-12?x+g:x-g-w>12?x-g-w:null,l=side??Math.min(W-w-12,Math.max(12,x-w/2)),t=side===null?(y+g+h<H-12?y+g:y-g-h):y-h/2;c.style.left=l+'px';c.style.top=Math.max(top,Math.min(H-h-12,t))+'px'},
  close(){$$('.pin[aria-expanded=true]').forEach(b=>{b.setAttribute('aria-expanded','false');b.nextElementSibling.hidden=true})},
  open(b){this.close();b.setAttribute('aria-expanded','true');b.nextElementSibling.hidden=false;this.card(b)}};
document.addEventListener('click',e=>{const b=e.target.closest('.pin');if(b)return b.getAttribute('aria-expanded')==='true'?Pins.close():Pins.open(b);if(!e.target.closest('.pinc'))Pins.close()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape'||$('dialog[open]'))return;const b=$('.pin[aria-expanded=true]');if(b){Pins.close();b.focus()}});
const SEC={
  hero(s){seen.add(s.product);const im=covers(s),n=im.length,k=(Slides.at[s.id]||0)%(n||1),p=byId(s.product),words=!!s.words;let i=0;
    const line=l=>Lang.tr(l).split(/\s+/).filter(Boolean).map(w=>`<span class="w"><span style="--i:${i++}">${esc(w)}</span></span>`).join(' ');
    return `<section class="hero ${n?'photo':''} ${p?'pair':''} ${s.bigLogo===false||words?'still':''} ${words?'words':''}" style="--blur:${Math.min(100,Math.max(0,+s.blur||0))};${fx(s)}">${n?`<div class="slides" ${n>1?`data-id="${esc(s.id)}" data-every="${Math.min(15,Math.max(2,+s.every||5))}" data-anim="${esc(s.anim||'slide')}" data-speed="${esc(s.speed||'normal')}"`:''}>${im.map((m,j)=>`<div class="slide ${j===k?'on':''}" data-m="${esc(m.id)}"><div class="bg" style="background-image:url('${th(m)}')" ${j===k?'data-fsbg':'data-lazy'}="${esc(m.id)}"></div></div>`).join('')}</div>`:'<div class="bg"></div><div class="panes"><i></i><i></i></div>'}${p?`<div class="twin" data-id="${esc(p.id)}">${duoHTML(p)}</div>`:''}
    <div class="wrap">${words&&s.kick?`<span class="kick">${esc(s.kick)}</span>`:''}<h1>${String(s.title||'').split('\n').map(line).filter(Boolean).join(words?'<br>':' ')}</h1>${s.text?`<p>${esc(s.text)}</p>`:''}<div class="btns">${btn(s.button,s.to)}${btn(s.button2,s.to2,'line')}</div></div>${n>1&&s.dots!==false?`<div class="cnav" role="group" aria-label="Cover photos">${im.map((m,j)=>`<button type="button" data-k="${j}" aria-label="Photo ${j+1}" aria-pressed="${j===k}"></button>`).join('')}<button type="button" class="hold" aria-label="Pause the photos"></button></div>`:''}${pinsHTML(s)}</section>`},
  categories(s){const cs=S().categories.filter(c=>PR().some(p=>p.category===c));if(!cs.length)return '';
    if(cs.length===1)return crewHTML(cs[0]);
    return `<section class="wrap sec"><h2>${esc(s.title)}</h2><div class="cats" style="--n:${cs.length}">${cs.map((c,i)=>{const p=(PR().find(p=>p.category===c&&totalStock(p))||PR().find(p=>p.category===c)),n=PR().filter(p=>p.category===c).length,m=p?.colors[i%2&&p.colors[1]?1:0]?.imgs.find(th);return `<a class="cat k${i%4}" href="#shop-${slug(c)}"><span class="shape">${m?cutImg(m):''}</span><b>${esc(c)}</b><small>${n} ${n===1?'style':'styles'}</small></a>`}).join('')}</div></section>`},
  products(s){let a=PR();const src=s.source;a=src==='new'?a.filter(p=>p.isNew):src==='featured'?a.filter(p=>p.featured):src==='sale'?a.filter(p=>p.was>p.price):src==='all'?a:a.filter(p=>p.category===src);if(s.skip)a=a.filter(p=>!seen.has(p.id));a=a.slice(0,+s.count||4);a.forEach(p=>seen.add(p.id));
    if(!a.length)return '';if(a.length===1)return `<section class="wrap sec"><h2>${esc(s.title)}</h2>${feature(a[0])}</section>`;
    return `<section class="wrap sec"><div class="row"><h2>${esc(s.title)}</h2><a class="more" href="#shop${['featured','all'].includes(src)?'':'-'+slug(src)}">View all</a></div>${grid(a)}</section>`},
  banner(s){if(!s.title)return '';seen.add(s.product);const im=th(s.image),a=pimg(s.product),b=pimg(s.product,1);
    const day=im&&s.shade==='light';
    return `<section class="banner ${im?'photo':''} ${day?'day':''} ${s.side==='left'?'left':''}" style="${fx(s)}">${im?pic(s.image,'full'):`<div class="art">${slashes}${b?pic(b,'b2'):''}${a?pic(a,'b1',byId(s.product)?.name):''}</div>`}<div class="wrap"><div class="txt"><h2>${esc(s.title)}</h2>${s.text?`<p>${esc(s.text)}</p>`:''}${btn(s.button,s.to,day?'':'aqua')}</div></div>${pinsHTML(s)}</section>`},
  // The story: a few words, and what changed between then and now. With a photo, it stands beside them
  story(s){const im=th(s.image);if(s.ar)loadArabic();
    return `<section class="story ${im?'pho':''}">${im?pic(s.image):''}<div class="wrap"><div class="stx"><h2>${esc(s.title).replace(/\n/g,'<br>')}</h2>${s.text?`<p>${esc(s.text)}</p>`:''}${s.ar?`<p class="ar" lang="ar" dir="rtl">${esc(s.ar)}</p>`:''}${btn(s.button,s.to,'line')}</div>${/home|both/.test(s.at)?thenNow(s):''}</div>${pinsHTML(s)}</section>`},
  drops(s){const ok=t=>/^(home|shop|track|drop|(shop|product|page)-[^\s"<>]+)$/.test(t||'')?t:'',a=String(s.items||'').split('\n').map(l=>l.split('|').map(x=>x.trim())).filter(x=>x[0]&&x[1]);
    return a.length?`<section class="wrap sec"><h2>${esc(s.title)}</h2><ol class="drops">${a.map(([n,name,when='',to])=>{const t=ok(to)||(dropOn()&&n===S().drop.kick?'drop':''),in_=`<span>${esc(n)}</span><b>${esc(name)}</b><small>${esc(when)}</small>`;return `<li class="${t?'live':''}">${t?`<a href="#${esc(t)}">${in_}</a>`:`<div>${in_}</div>`}</li>`}).join('')}</ol>${dropOn()&&S().drop.home?teaserHTML():''}</section>`:dropOn()&&S().drop.home?`<section class="wrap sec">${teaserHTML()}</section>`:''},
  // The family album: customers in their own photos, on the dark pages of an old album. Hidden while it has no photos
  album(s){const a=(s.photos||[]).filter(p=>th(p.image));if(!a.length)return '';loadHand();
    return `<section class="album"><div class="wrap"><h2>${esc(s.title)}</h2>${s.text?`<p class="alt">${esc(s.text)}</p>`:''}<div class="alb" style="--n:${Math.min(4,a.length)}">${a.map(p=>{const q=p.product&&PR().find(x=>x.id===p.product),b=`<span class="aph">${pic(p.image,'',p.by)}</span>${p.by?`<span class="aby">${esc(p.by)}</span>`:''}${q?`<small>${esc(q.name)}</small>`:''}`;return q?`<a href="#product-${esc(q.id)}">${b}</a>`:`<figure>${b}</figure>`}).join('')}</div></div></section>`},
  // Close-ups cut from the product's own photos. A line is: words | colour and photo number | part of the photo
  details(s){const p=byId(s.product)||PR().find(p=>p.featured)||PR()[0];if(!p)return '';
    const a=String(s.items||'').split('\n').map(l=>{const [t,ph='',sp='']=l.split('|').map(x=>x.trim()),[,c,n]=ph.match(/^(.*?)\s*(\d+)$/)||[],m=p.colors.find(k=>k.name.toLowerCase()===c?.toLowerCase())?.imgs[n-1];return t&&th(m)&&{t,m,sp:SPOT[sp.toLowerCase()]||SPOT.whole}}).filter(Boolean).slice(0,4);
    return a.length?`<section class="close" aria-label="${esc(s.title||'Up close')}"><div class="wrap"><h2>${esc(s.title)}</h2><div class="cus" style="--n:${a.length}">${a.map(({t,m,sp:[x,y,w]})=>`<a href="#product-${esc(p.id)}">${cuHTML(m,x,y,w)}<span>${esc(t)}</span></a>`).join('')}</div></div></section>`:''},
  facts(s){const p=S().payments||{},zones=(S().delivery?.zones||[]).length,a=[],how=[p.cod&&'cash on delivery',p.card&&'card',p.instapay&&'InstaPay'].filter(Boolean);
    if(how.length)a.push([`Pay by ${how.join(', ').replace(/, ([^,]*)$/,' or $1')}`,how[1]?'Choose how at checkout.':p.cod?'Pay the courier when your order arrives.':'You get the details at checkout.']);
    if(zones)a.push(zones>=27?['Delivery across Egypt','To every governorate.']:['Delivery to your door','Choose your governorate at checkout.']); // no price here: the owner wants it only at checkout
    a.push(...pairs(s.items));const w=S().contact.whatsapp;if(w&&a.length<4)a.push(['Questions',`<a href="https://wa.me/${wa(w)}">Message us on WhatsApp</a>`,1]);return a.length?`<section aria-label="${esc(s.title||'Buying facts')}"><ul class="wrap facts" style="--n:${Math.min(a.length,4)}">${a.slice(0,4).map(([h,t,raw])=>`<li><b>${esc(h)}</b>${t?`<span>${raw?t:esc(t)}</span>`:''}</li>`).join('')}</ul></section>`:''},
  questions(s){const a=pairs(s.items).filter(x=>x[1]),w=S().contact.whatsapp;return a.length?`<section class="wrap sec qs"><div><h2>${esc(s.title)}</h2>${w?`<p class="ask">Something else? <a href="https://wa.me/${wa(w)}">Ask us on WhatsApp</a></p>`:''}</div><div>${a.map(([q,t])=>`<details><summary>${esc(q)}${I(IC.plus,20)}</summary><p>${esc(t)}</p></details>`).join('')}</div></section>`:''},
  promises(s){return `<section class="wrap sec"><h2>${esc(s.title)}</h2><div class="prom">${String(s.items||'').split('\n').filter(x=>x.trim()).map(x=>{const[a,b]=x.split('|');return `<div><h3>${esc((a||'').trim())}</h3><p>${esc((b||'').trim())}</p></div>`}).join('')}</div></section>`},
  text(s){return `<section class="wrap sec prose"><h2>${esc(s.title)}</h2>${paras(s.text)}${btn(s.button,s.to)}</section>`},
  newsletter(s){const im=th(s.image);return `<section class="news ${im?'pho':''}">${im?pic(s.image):''}<div class="wrap"><h2>${esc(s.title)}</h2>${s.text?`<p>${esc(s.text)}</p>`:''}<form data-form="news"><label class="vh" for="news-mail">Phone or email</label><input id="news-mail" required placeholder="Phone number or email" autocomplete="email"><button class="btn"><span>${esc(s.button||'Sign up')}</span></button></form></div>${pinsHTML(s)}</section>`}
};
/* ---------- the invitation to the next drop ---------- */
function loadHand(){if($('#hand-font'))return;const k=document.createElement('link');k.id='hand-font';k.rel='stylesheet';k.href='https://fonts.googleapis.com/css2?family=Caveat:wght@500&family=Aref+Ruqaa:wght@400&display=swap';document.head.append(k)}
const dropOn=()=>!!(S().drop?.on&&S().drop.name);
const dropAt=()=>cairo(S().drop?.at);
const dayOf=(t,o)=>new Date(t).toLocaleString(Lang.on?'ar-EG-u-nu-latn':'en-GB',{timeZone:'Africa/Cairo',...o});
const teaserHTML=()=>{const d=S().drop,t=dropAt(),open=t&&t<=Date.now();return `<a class="tease" href="#drop"><span><small>${esc(open?d.openTitle:d.teaser)}</small><b>${esc(d.name)}</b></span><em>${esc(open?d.openButton:t?dayOf(t,{day:'numeric',month:'long'}):d.soon)}</em><u>${esc(d.teaserButton)}</u></a>`};
const leftOf=t=>{const s=Math.max(0,Math.floor((t-Date.now())/1e3));return [Math.floor(s/86400),Math.floor(s/3600)%24,Math.floor(s/60)%60,s%60]};
function dropHTML(){const d=S().drop,t=dropAt(),open=t&&t<=Date.now();if(d.ar)loadArabic();
  return `<section class="invite ${th(d.image)?'pho':''}">${th(d.image)?pic(d.image,'ibg'):''}<div class="icard"><div class="iin">${d.ar?`<p class="iar" lang="ar" dir="rtl">${esc(d.ar)}</p>`:''}<p class="ihost">${esc(d.host)}</p><p class="iask">${esc(d.ask)}</p>${d.kick?`<p class="ikick">${esc(d.kick)}</p>`:''}<h1>${esc(d.name)}</h1>
  ${t?`<div class="idate"><span>${esc(dayOf(t,{weekday:'long'}))}</span><b>${esc(dayOf(t,{day:'numeric'}))}</b><span>${esc(dayOf(t,{month:'long'}))}</span></div><p class="iat">At ${esc(dayOf(t,{hour:'numeric',minute:'2-digit',hour12:true}))}, Cairo time</p>`:`<p class="isoon">${esc(d.soon)}</p>`}${d.place?`<p class="iat">${esc(d.place)}</p>`:''}
  ${open?`<div class="iopen"><h2>${esc(d.openTitle)}</h2>${btn(d.openButton,d.to)}</div>`:`${t?`<div class="icount" role="timer" data-until="${t}">${leftOf(t).map((n,i)=>`<span><b>${n}</b><small>${['Days','Hours','Minutes','Seconds'][i]}</small></span>`).join('')}</div>`:''}<form data-form="rsvp" class="irs">${d.formText?`<p>${esc(d.formText)}</p>`:''}<label class="vh" for="drop-mail">Phone or email</label><input id="drop-mail" required placeholder="Phone number or email" autocomplete="email"><button class="btn"><span>${esc(d.button)}</span></button></form>`}</div></div></section>`}
// The countdown. When it reaches the end the page draws itself again, with the doors open
setInterval(()=>$$('.icount').forEach(e=>{const t=+e.dataset.until;if(t<=Date.now()){e.remove();if($('#app .invite')&&!$('#pv'))render(true);return}leftOf(t).forEach((n,i)=>{const b=e.children[i]?.firstChild;if(b&&b.textContent!==String(n))b.textContent=n})}),1000);
// A paragraph that starts with "# " is a heading
// Then and now. The owner chooses where it shows: on the Our story page (the usual), on the home page, on both, or nowhere
const thenNow=s=>{const a=pairs(s?.items).filter(x=>x[0]&&x[1]);return a.length?`<table class="tn"><thead><tr><th scope="col">${esc(s.then||'Then')}</th><th scope="col">${esc(s.now||'Now')}</th></tr></thead><tbody>${a.map(([x,y])=>`<tr><td>${esc(x)}</td><td>${esc(y)}</td></tr>`).join('')}</tbody></table>`:''};
const paras=t=>String(t||'').split(/\n\s*\n/).map(p=>/^# /.test(p)?`<h2>${esc(p.slice(2))}</h2>`:`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('');

// An uploaded logo has a version for light and one for dark backgrounds. The Skylo logo takes its colour from the zone it sits in.
const zoneLogo=(kind='word')=>{const s=S();return logo(kind,lit(s)&&(s.brand.logo||s.brand.logoDark)?0:1)};
// Free delivery: from a number of pieces (freeQty), from an amount (freeOver), or whichever comes first. 0 switches one off.
// The strip, the box under the buy buttons and the bag all take the offer from here, so they never disagree with checkout.
// The database rules check the delivery fee of every order too: they must know freeQty before it is switched on.
const freeOf=()=>({qty:Math.floor(+S().delivery?.freeQty||0),over:+S().delivery?.freeOver||0});
const fill=(t,v)=>String(t||'').replace(/\{(\w+)\}/g,(m,k)=>v[k]??m).trim(),bold=t=>esc(t).replace(/\*([^*]+)\*/g,'<b>$1</b>');
// The offer in the owner's own words, one line for each kind that is switched on
const freeLines=()=>{const f=freeOf(),o=S().offer||OFFER,v={pieces:f.qty,amount:LE(f.over)};return [f.qty>0&&fill(o.byPieces,v),f.over>0&&fill(o.byAmount,v)].filter(Boolean).map(t=>t.replaceAll('*',''))};
// The box under the buy buttons: the offer, then the owner's own lines
function perksHTML(){const s=S(),o=s.offer||OFFER,free=freeLines(),a=(s.perks||[]).filter(p=>(p.title||p.text||'').trim());if(!o.box||!free.length&&!a.length)return '';
  const row=(i,h,t,c='')=>`<li class="${c}">${IC[i]?I(IC[i],20):''}<span>${h}${t?`<small>${esc(t)}</small>`:''}</span></li>`,b=t=>t?`<b>${esc(t)}</b>`:'';
  return `<ul class="perks c-${esc(o.boxColor||'soft')}">${free.length?row(o.boxIcon,free.map(b).join(''),o.boxText,'hot'):''}${a.map(p=>row(p.icon,b(p.title),p.text)).join('')}</ul>`}
// How far the bag is from free delivery. n is the number of pieces and money what counts towards the amount.
// With both kinds switched on, it follows the one that is closer.
function freeHTML(n,money,done){const f=freeOf(),o=S().offer||OFFER,q=f.qty>0?n/f.qty:-1,m=f.over>0?money/f.over:-1,left=f.qty-n;if(!o.bag||q<0&&m<0)return '';
  const t=done?o.bagDone:q>=m?fill(left===1?o.bagOne:o.bagMany,{left,pieces:f.qty}):fill(o.bagAmount,{left:LE(f.over-money),amount:LE(f.over)});
  return `<div class="free ${done?'got':''}">${t?`<p>${done?I(IC.check,18):''}<span>${bold(t)}</span></p>`:''}<div><i style="width:${done?100:Math.max(q,m)*100}%"></i></div></div>`}
Object.assign(IC,{cash:'<path d="M3 6.5h18v11H3z"/><circle cx="12" cy="12" r="2.6"/><path d="M6.2 9.6v.01M17.8 14.4v.01"/>',truck:'<path d="M2.5 6h12v10.5h-12zM14.5 9.5H19l2.5 3.5v3.5h-7z"/><circle cx="7" cy="17.5" r="1.9"/><circle cx="17.5" cy="17.5" r="1.9"/>',gift:'<path d="M4 11.5h16V20H4zM3 7.5h18v4H3zM12 7.5V20M12 7.5C8.5 7.5 7 6.300 7.500 4.800 8.200 3 11 3.700 12 7.500c1-3.800 3.800-4.500 4.500-2.700.5 1.500-1 2.700-4.500 2.700Z"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',swap:'<path d="M4 9h15l-3.500-3.500M20 15H5l3.500 3.500"/>',shield:'<path d="M12 3.500 19 6v5.500c0 4.300-2.900 7.300-7 9-4.100-1.700-7-4.700-7-9V6z"/><path d="m9 12 2.200 2.200L15.200 10"/>',ruler:'<path d="M3 8.500h18v7H3zM7 8.500v3M11 8.500v3M15 8.500v3M19 8.500v3"/>',chat:'<path d="M4 5h16v11H10l-4 3.500V16H4z"/>',clock:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>',star:'<path d="m12 4 2.400 5 5.600.700-4.100 3.800 1.100 5.500-5-2.700-5 2.700 1.100-5.500L4 9.700 9.600 9z"/>',heart:'<path d="M12 19.500S4 14.800 4 9.300A4.200 4.200 0 0 1 12 7.500a4.200 4.200 0 0 1 8 1.800c0 5.500-8 10.200-8 10.200Z"/>'});
function header(){const s=S(),n=(Store.data.cart||[]).reduce((a,i)=>a+i.qty,0),ann=s.announce.on?s.announce.text.split('\n').filter(x=>x.trim()):[];
  if(s.announce.on&&s.offer?.strip)ann.unshift(...freeLines().filter(t=>!ann.includes(t)));
  const moves=ann.length>1||ann.length===1&&s.announce.move,run=[...ann];while(moves&&run.join('').length<130)run.push(...ann);
  const an=s.announce,at=an.to?`a href="${link(an.to)}"`:'div',ac={dark:'a-dark',sand:'a-sand'}[an.color]||'';
  return `${ann.length?`<${at} class="ann ${ac}" style="--t:${run.join('').length*.14*({slow:1.7,fast:.55}[s.announce.speed]||1)+({slow:14,fast:4}[s.announce.speed]||8)}s">${moves?`<div class="tick">${[0,1].map(k=>`<div ${k?'aria-hidden="true"':''}>${run.map((a,i)=>`<span ${i>=ann.length?'aria-hidden="true"':''}>${esc(a)}</span>${slashes}`).join('')}</div>`).join('')}</div>`:`<span>${esc(ann[0])}</span>`}</${at[0]==='a'?'a':'div'}>`:''}
  <header class="top"><div class="wrap"><button class="ib burger" data-act="menu" aria-label="Menu">${I(IC.menu)}</button><a class="home" href="#home" aria-label="${esc(s.brand.name)} home">${zoneLogo()}</a><nav aria-label="Shop">${menuOf(s).map(m=>`<a href="${link(m.to)}">${esc(m.label)}</a>`).join('')}</nav><span class="tools"><button class="ib" data-act="search" aria-label="Search">${I(IC.search)}</button><button class="ib" data-act="bag" aria-label="Bag, ${n} items">${I(IC.bag)}${n?`<b class="n">${n}</b>`:''}</button></span></div></header>`}
const wa=n=>{let d=String(n||'').replace(/\D/g,'');return d.startsWith('0')?'2'+d:d};
function footer(){const s=S(),c=s.contact,so=[['instagram','Instagram','https://instagram.com/'],['tiktok','TikTok','https://tiktok.com/@'],['facebook','Facebook','https://facebook.com/']].filter(x=>c[x[0]]);
  // Shop repeats the header menu, then the categories, without doubles
  const shop=[...new Map([...s.menu.filter(m=>m.to!=='home').map(m=>[link(m.to),m.label]),...s.categories.filter(c=>PR().some(p=>p.category===c)).map(x=>['#shop-'+slug(x),x])]).entries()],law=p=>['terms','privacy'].includes(p.id),pg=p=>`<a href="#page-${esc(p.id)}">${esc(p.title)}</a>`;
  return `<footer class="foot">${s.footer.ask&&c.whatsapp?`<div class="wrap reach"><p>Questions about your size or your order?</p><a href="https://wa.me/${wa(c.whatsapp)}">Message us on WhatsApp</a></div>`:''}<div class="wrap cols"><div><a class="flogo" href="#home" aria-label="${esc(s.brand.name)} home">${zoneLogo('full')}</a>${s.footer.about?`<p class="about">${esc(s.footer.about)}</p>`:''}</div><div><h3>Shop</h3>${shop.map(([h,l])=>`<a href="${h}">${esc(l)}</a>`).join('')}</div><div><h3>Help</h3><a href="#track">Track your order</a>${s.pages.filter(p=>!law(p)).map(pg).join('')}${c.phone?`<a href="tel:${esc(c.phone.replace(/[^\d+]/g,''))}">Call ${esc(c.phone)}</a>`:''}${c.email?`<a href="mailto:${esc(c.email)}">Email us</a>`:''}${c.address?`<span>${esc(c.address)}</span>`:''}</div>${so.length?`<div><h3>Follow</h3>${so.map(x=>`<a href="${x[2]+encodeURIComponent(c[x[0]].replace(/^@/,''))}">${x[1]}</a>`).join('')}</div>`:''}</div><div class="wrap legal"><span>© ${new Date().getFullYear()} ${esc(s.brand.name)}</span><nav aria-label="Policies">${s.pages.filter(law).map(pg).join('')}</nav>${s.arabic?.on?`<button type="button" class="lang" data-act="lang" lang="${Lang.on?'en':'ar'}" dir="${Lang.on?'ltr':'rtl'}">${Lang.on?'English':esc(s.arabic.label||ARABIC.label)}</button>`:''}<button type="button" data-act="totop">Back to top</button></div></footer>`}
const homeHTML=()=>(seen=new Set(),S().sections).filter(s=>s.on&&SEC[s.type]).map(s=>`<div class="hs" data-sec="${esc(s.id)}">${SEC[s.type](s)}</div>`).join('');
// Puts the owner's colours on the page itself and on the browser's own bar
function paint(){document.body.style.cssText=themeVars(S());
  let m=$('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.append(m)}m.content=hexOk(lit(S())?S().look.page:S().look.midnight);Lift.size();Lift.draw(Lift.p)}
// The header logo starts large in the middle of the main banner. As the page scrolls it moves up with the banner while it
// shrinks, and lands in the middle of the header. p is 0 at the top of the page and 1 once it has landed.
const Lift={p:0,
  size(root=document){const h=$('.at-home .hs:first-child .hero:not(.still)',root),a=$('.home',root),l=a?.firstElementChild;this.on=!!(h&&l);if(!this.on){if(l)l.style.transform='';return}
    const W=h.clientWidth,bar=$('.top',root),pair=h.classList.contains('pair'),tall=W<=900; // with a product in the banner the logo is smaller, and on phones it sits above the product
    this.el=l;this.k=(pair?tall?W*.8:Math.min(W*.42,640):W<=700?W*.84:Math.min(W*.64,860))/(parseFloat(getComputedStyle(l).width)||116);this.d=h.clientHeight*(pair&&tall?.25:.5)-bar.clientHeight/2},
  draw(p){this.p=p;if(!this.on)return;const q=1-p;this.el.style.transform=p>=1?'':`translateY(${(this.d*q).toFixed(2)}px) scale(${(this.k**q).toFixed(4)})`;this.el.style.pointerEvents=p>=1?'':'none'}};
const frame=(b,cls='')=>`<div class="shop btn-${esc(S().look.buttons)} ${lit(S())?'lit':''} ${cls}" style="${themeVars(S())}"><button class="skip" data-act="skip">Skip to content</button>${header()}<main id="main" tabindex="-1">${b}</main>${footer()}</div>`;


/* ---------- orders, used by both websites ---------- */
const thumbOf=i=>{const p=byId(i.id);return th((p?.colors.find(c=>c.name===i.color)||p?.colors[0])?.imgs[0])};
const STEPS=[['new','Received'],['packed','Packed'],['shipped','On the way'],['delivered','Delivered']];
const stepsHTML=o=>o.status==='cancelled'?'<p class="err">This order was cancelled.</p>':`<ol class="steps">${STEPS.map(([k,l],i)=>`<li class="${i<=STEPS.findIndex(s=>s[0]===o.status)?'on':''}">${l}</li>`).join('')}</ol>`;
const orderBox=o=>`<div class="obox"><ul class="lines mini">${o.items.map(i=>`<li>${thumbOf(i)?`<img src="${thumbOf(i)}" alt="">`:'<span></span>'}<div>${esc(i.name)}<small>${esc(i.color)}, ${esc(i.size)} × ${esc(i.qty)}</small></div><b>${LE(i.price*i.qty)}</b></li>`).join('')}</ul><dl><dt>Subtotal</dt><dd>${LE(o.sub)}</dd>${o.discount?`<dt>Discount ${esc(o.code)}</dt><dd>−${LE(o.discount)}</dd>`:''}${o.payoff?`<dt>${esc(S().payoff?.line||PAYOFF.line)}</dt><dd>−${LE(o.payoff)}</dd>`:''}${o.gift?`<dt>${esc(o.gift.name)}</dt><dd>${o.gift.off?'−'+LE(o.gift.off):'Included'}</dd>`:''}<dt>Delivery</dt><dd>${o.fee?LE(o.fee):'Free'}</dd><dt class="tot">Total</dt><dd class="tot">${LE(o.total)}</dd></dl></div>`;
const guideTable=t=>{const r=t.split('\n').filter(Boolean).map(l=>l.split('|').map(x=>esc(x.trim())));return `<table><thead><tr>${r[0].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`};

/* ---------- dialogs ---------- */
/* ---------- stamp card ---------- */
// A card is saved under the phone number: n all stamps ever, p stamps on the current card, free unused free deliveries, gifts other unused rewards.
const rewardsOf=c=>(c.rewards||[]).filter(r=>r.name&&+r.at>0&&+r.at<=+c.goal).sort((a,b)=>a.at-b.at);
const piecesOf=o=>Math.max(0,o.items.reduce((a,i)=>a+i.qty,0)-(o.gift?.kind==='piece'?1:0)); // a free piece earns no stamp
// Adds q stamps one by one. After a full card the next stamp starts a new one. got remembers what was earned, so it can be undone.
function stampAdd(k,q,c){const w={n:+k?.n||0,p:+k?.p||0,free:+k?.free||0,gifts:[...(k?.gifts||[])]},got=[];
  for(let i=0;i<q;i++){w.n++;w.p=w.p>=+c.goal?1:w.p+1;rewardsOf(c).filter(r=>+r.at===w.p).forEach(r=>{if(r.kind==='delivery'){w.free++;got.push('free')}else{const id=r.id+'-'+w.n;w.gifts.push({id,name:r.name,kind:r.kind,max:+r.max||0});got.push(id)}})}
  return {card:w,done:{q,goal:+c.goal,got}}}
function stampTake(k,done){const w={n:+k?.n||0,p:+k?.p||0,free:+k?.free||0,gifts:[...(k?.gifts||[])]};
  for(let i=0;i<done.q&&w.n>0;i++){w.n--;w.p=w.p>1?w.p-1:w.n>0?done.goal:0}
  done.got.forEach(g=>{if(g==='free')w.free=Math.max(0,w.free-1);else w.gifts=w.gifts.filter(x=>x.id!==g)});return w}
const KICON={delivery:'truck',gift:'gift',piece:'shirt'};
const readyOf=(k,c)=>[...(+k?.free>0?[(rewardsOf(c).find(r=>r.kind==='delivery')?.name||'Free delivery')+(k.free>1?' × '+k.free:'')]:[]),...(k?.gifts||[]).map(g=>g.name)];
// wait: pieces ordered but not delivered yet
function cardHTML(k,wait,c){const g=Math.max(1,+c.goal||1),rs=rewardsOf(c),p=+k?.p||0,on=p>=g&&wait>0?0:Math.min(p,g),w=Math.min(wait,g-on),at=on+w,nx=rs.find(r=>+r.at>at),left=nx?nx.at-at:0,ready=readyOf(k,c);
  return `<div class="scard c-${esc(c.color||'navy')}"><div class="sch"><h2>${esc(c.title)}</h2><span>${esc(fill(c.count,{n:on,goal:g}))}</span></div><ol style="--n:${g<5?g:g%5&&g%4===0?4:5}">${Array.from({length:g},(_,i)=>{const n=i+1,r=rs.find(r=>+r.at===n),s=n<=on?'on':n<=at?'wait':'';
    return `<li class="${s} ${r?'gift':''}"><span>${r?I(IC[KICON[r.kind]]||IC.gift,20):s==='on'?I(IC.check,20):n}</span>${r||s==='wait'?`<small>${esc(r?r.name:c.wait)}</small>`:''}<i class="vh">${s==='on'?'Stamped':s==='wait'?c.wait:'Empty'}</i></li>`}).join('')}</ol>
  <div class="scf">${ready.length?`<p><b>${esc(fill(c.ready,{rewards:ready.join(', ')}))}</b></p>`:''}${nx?`<p>${esc(fill(left===1?c.nextOne:c.next,{left,reward:nx.name}))}</p>`:''}${c.note?`<p class="scn">${esc(c.note)}</p>`:''}</div></div>`}

/* ---------- size calculator ---------- */
const chartFor=c=>{const a=S().fit?.charts||[];return a.slice(1).find(g=>g.categories.includes(c))||a[0]};
const sameSize=(a,b)=>String(a).trim().toLowerCase()===String(b).trim().toLowerCase();
const fitRows=p=>S().fit?.on?(chartFor(p.category)?.rows||[]).filter(r=>String(r.size).trim()&&+r.h>0&&+r.w>0):[];
const canFit=p=>p.sizes.length>1&&fitRows(p).filter(r=>p.sizes.some(s=>sameSize(s,r.size))).length>1;
// Weight decides. A person who is tall for that size goes up, halfway to the size their height asks for.
// fit is -1 snug, 0 normal, 1 relaxed: one size down or up. near: it is not really their size, only the closest one we have.
function fitFind(p,h,w,fit=0){const a=fitRows(p),n=a.length-1,at=(k,v)=>{const i=a.findIndex(r=>v<=+r[k]);return i<0?n:i},x=at('h',h),y=at('w',w),j=(y>=x?y:Math.ceil((x+y)/2))+fit;
  const have=a.map((r,i)=>[i,p.sizes.find(s=>sameSize(s,r.size))]).filter(z=>z[1]);if(!have.length)return null;
  const [i,size]=have.reduce((b,z)=>Math.abs(z[0]-j)<=Math.abs(b[0]-j)?z:b);return {size,near:i!==j||h>+a[n].h||w>+a[n].w}}
// st: {h,w,fit,err,res} as typed. c is the chosen colour.
function fitHTML(p,st,c,guide){const f=S().fit,r=st.res,left=(k,s)=>stockOf(p,k.name,s)>0,here=r&&c&&left(c,r.size),v=k=>({size:r.size,colour:k?.name||''}),w=S().contact?.whatsapp;
  const box=(k,l,u,ph)=>`<div class="fld"><label for="fit-${k}">${esc(l)}</label><div class="un"><input id="fit-${k}" inputmode="decimal" autocomplete="off" maxlength="6" placeholder="${ph}" value="${esc(st[k]??'')}" ${st.err?.[k]?'aria-invalid="true" aria-describedby="fit-err"':''}><span>${u}</span></div></div>`;
  const act=(k,t)=>`<button class="btn wide" type="button" data-act="fitpick" data-id="${esc(p.id)}" data-s="${esc(r.size)}" data-i="${p.colors.indexOf(k)}"><span>${esc(t)}</span></button>`;
  return `<div class="dh"><h2 id="fit-t">${esc(f.title)}</h2><button class="ib" type="button" data-act="close" aria-label="Close">${I(IC.x)}</button></div>${guide?fitTabs(p,'fit'):''}
  <form class="fit" data-form="fit" data-id="${esc(p.id)}" novalidate>${f.text?`<p>${esc(f.text)}</p>`:''}<div class="fg">${box('h',f.height,'cm','175')}${box('w',f.weight,'kg','75')}</div>
  ${f.ask?`<div class="fw" role="radiogroup" aria-labelledby="fit-q"><p id="fit-q">${esc(f.question)}</p><div>${[[-1,f.snug],[0,f.normal],[1,f.relaxed]].map(([n,l])=>`<label><input type="radio" name="fit" value="${n}" ${n===(st.fit||0)?'checked':''}><span>${esc(l)}</span></label>`).join('')}</div></div>`:''}
  ${st.err?`<p class="err" id="fit-err" role="alert">${esc(Object.values(st.err).join(' '))}</p>`:''}<button class="btn wide ${r?'line':''}"><span>${esc(f.button)}</span></button></form>
  <div class="fr" aria-live="polite">${r?`<div class="fbig" tabindex="-1"><b>${esc(r.size)}</b><p>${esc(r.near?f.near:f.exact)}</p></div>${here?act(c,fill(f.pick,v(c))):`<p class="fsold">${esc(fill(f.sold,v(c)))}</p>${p.colors.filter(k=>k!==c&&left(k,r.size)).slice(0,3).map(k=>act(k,fill(f.pickIn,v(k)))).join('')}`}${w&&(r.near||!here)?`<p class="fask"><a href="https://wa.me/${wa(w)}">Ask us on WhatsApp</a></p>`:''}`:''}</div>${f.note?`<p class="fnote">${esc(f.note)}</p>`:''}`}
const fitTabs=(p,on)=>`<div class="ftabs">${[['fit',S().fit.tabFit],['guide',S().fit.tabChart]].map(([k,l])=>`<button type="button" data-act="${k}" data-id="${esc(p.id)}" aria-pressed="${k===on}">${esc(l)}</button>`).join('')}</div>`;
function openModal(html,cls=''){const d=$('#modal');d.style.cssText=S()?themeVars(S()):'';d.className='modal shopx btn-'+(S()?.look.buttons||'slanted')+' '+cls;d.innerHTML=html;if(!d.open)d.showModal()}
const closeAll=()=>$$('dialog').forEach(d=>d.open&&d.close());
