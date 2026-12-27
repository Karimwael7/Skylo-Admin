// The storefront's look. The shop website shows it, and the admin website uses it for the live preview.
let SO=null; // the admin sets this while it draws a preview of unsaved changes
const S=()=>SO||Store.data.settings,PR=()=>Store.data.products.filter(p=>p.visible),byId=id=>Store.data.products.find(p=>p.id===id);
const link=t=>'#'+esc(/^[a-z0-9-]*$/i.test(t||'')?(t||'home'):'home');

/* ---------- pieces ---------- */
function price(p){return p.was>p.price?`<span class="price"><b>${LE(p.price)}</b> <s>${LE(p.was)}</s></span>`:`<span class="price"><b>${LE(p.price)}</b></span>`}
function card(p){
  const out=!totalStock(p),c=p.colors[0]||{imgs:[]},f=th(c.imgs[0]),b=th(c.imgs[1]);
  return `<article class="card${out?' out':''}"><a class="pic" href="#product-${esc(p.id)}" aria-label="${esc(p.name)}">${f?`<img src="${f}" alt="" loading="lazy" class="${b?'front':''}">`:'<span class="noimg">No photo yet</span>'}${b?`<img src="${b}" alt="" loading="lazy" class="backv">`:''}
  ${out?'<span class="tag dark">Sold out</span>':p.was>p.price?`<span class="tag">Save ${LE(p.was-p.price)}</span>`:p.isNew?'<span class="tag light">New</span>':''}</a>
  ${out?'':`<button class="add" data-act="quick" data-id="${esc(p.id)}" aria-label="Add ${esc(p.name)} to bag">${I(IC.plus,20)}</button>`}
  <div class="meta"><a href="#product-${esc(p.id)}">${esc(p.name)}</a>${price(p)}<span class="dots">${p.colors.map((c,i)=>`<button data-act="swap" data-i="${i}" data-id="${esc(p.id)}" style="--c:${hexOk(c.hex)}" aria-label="Show ${esc(c.name)}" title="${esc(c.name)}" ${i?'':'aria-pressed="true"'}></button>`).join('')}</span></div></article>`}
const grid=a=>`<div class="grid">${a.map(card).join('')}</div>`;
const btn=(t,to,k='')=>t?`<a class="btn ${k}" href="${link(to)}"><span>${esc(t)}</span></a>`:'';
const slashes='<i class="sl"></i><i class="sl"></i>';
const pimg=(id,back,ci=0)=>{const p=byId(id),c=p?.colors[ci]||(ci?null:p?.colors[0]),m=c?.imgs[back?1:0]||(ci?c?.imgs[0]:null);return th(m)?m:null};

const pairs=t=>String(t||'').split('\n').map(x=>{const i=x.indexOf('|');return i<0?[x.trim(),'']:[x.slice(0,i).trim(),x.slice(i+1).trim()]}).filter(x=>x[0]);
let seen=new Set(); // products already on the home page, so a row can skip them
// The main banner's product: its first colour from the front and its second colour from the back, cut out, on either side of the logo
const duoSets=p=>{const c=p.colors.map(c=>c.imgs.filter(th)).filter(a=>a.length);return c.length?[c[0],c[1]||c[0]]:[]};
const duoShots=p=>{const [a,b]=duoSets(p).map(Cut.sort);return a?[a[0],b[1]||b[0]].filter((m,i,l)=>l.indexOf(m)===i):[]};
const duoHTML=p=>duoSets(p).flat().every(Cut.get)?duoShots(p).map((m,i)=>`<a href="#product-${esc(p.id)}" aria-label="${esc(p.name)}" ${i?'tabindex="-1" aria-hidden="true"':''}><img src="${Cut.get(m).u}" alt="" class="${Cut.get(m).low?'low':''}" draggable="false"></a>`).join(''):'';
async function showDuo(root=document){for(const e of $$('.twin',root)){const p=byId(e.dataset.id);if(!p)continue;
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
    const wait=(d=every)=>{clearTimeout(t);if(!held)t=setTimeout(()=>{if(!el.isConnected)return;if(document.hidden||hero.getBoundingClientRect().bottom<0)return wait(1000);go((i+1)%n,1)},d)};
    const mark=()=>{if(!nav)return;$$('[data-k]',nav).forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const h=$('.hold',nav);h.classList.toggle('off',held);h.setAttribute('aria-label',held?'Play the photos':'Pause the photos')};
    const go=async(k,dir)=>{if(k===i)return;clearTimeout(t);const my=++turn;await Promise.race([load(k),sleep(3000)]);if(my!==turn||!el.isConnected)return;
      moving.forEach(a=>a.finish());moving=[];const a=all[i],b=all[k];all.forEach(e=>e.classList.remove('on','was'));a.classList.add('was');b.classList.add('on');i=this.at[id]=k;mark();
      if(!calm){const o={duration:ms,easing:anim==='slide'?'cubic-bezier(.65,0,.15,1)':'ease-in-out'};drift(k);
        moving=anim==='slide'?[b.animate([{transform:`translateX(${100*dir}%)`},{transform:'none'}],o),a.animate([{transform:'none'},{transform:`translateX(${-32*dir}%)`}],o)]:[b.animate([{opacity:0},{opacity:1}],o)];
        await Promise.all(moving.map(x=>x.finished)).catch(()=>{});if(my!==turn)return}
      a.classList.remove('was');wait();load((k+1)%n)};
    nav?.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k)go(+b.dataset.k,+b.dataset.k>i?1:-1);else{held=!held;mark();held?clearTimeout(t):wait()}});
    let x=0,y=0;hero.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
    hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)go((i+(dx<0?1:n-1))%n,dx<0?1:-1)},{passive:true});
    mark();drift(i);wait(first);load((i+1)%n)}};
const SEC={
  hero(s){seen.add(s.product);const im=covers(s),n=im.length,k=(Slides.at[s.id]||0)%(n||1),p=byId(s.product),words=!!s.words;let i=0;
    const line=l=>l.split(/\s+/).filter(Boolean).map(w=>`<span class="w"><span style="--i:${i++}">${esc(w)}</span></span>`).join(' ');
    return `<section class="hero ${n?'photo':''} ${p?'pair':''} ${s.bigLogo===false||words?'still':''} ${words?'words':''}" style="--blur:${Math.min(100,Math.max(0,+s.blur||0))}">${n?`<div class="slides" ${n>1?`data-id="${esc(s.id)}" data-every="${Math.min(15,Math.max(2,+s.every||5))}" data-anim="${esc(s.anim||'slide')}" data-speed="${esc(s.speed||'normal')}"`:''}>${im.map((m,j)=>`<div class="slide ${j===k?'on':''}"><div class="bg" style="background-image:url('${th(m)}')" ${j===k?'data-fsbg':'data-lazy'}="${esc(m.id)}"></div></div>`).join('')}</div>`:'<div class="bg"></div><div class="panes"><i></i><i></i></div>'}${p?`<div class="twin" data-id="${esc(p.id)}">${duoHTML(p)}</div>`:''}
    <div class="wrap"><h1>${String(s.title||'').split('\n').map(line).filter(Boolean).join(words?'<br>':' ')}</h1>${s.text?`<p>${esc(s.text)}</p>`:''}<div class="btns">${btn(s.button,s.to)}${btn(s.button2,s.to2,'line')}</div></div>${n>1&&s.dots!==false?`<div class="cnav" role="group" aria-label="Cover photos">${im.map((m,j)=>`<button type="button" data-k="${j}" aria-label="Photo ${j+1}" aria-pressed="${j===k}"></button>`).join('')}<button type="button" class="hold" aria-label="Pause the photos"></button></div>`:''}</section>`},
  categories(s){const cs=S().categories.filter(c=>PR().some(p=>p.category===c));if(!cs.length)return '';
    return `<section class="wrap sec"><h2>${esc(s.title)}</h2><div class="cats" style="--n:${cs.length}">${cs.map((c,i)=>{const p=(PR().find(p=>p.category===c&&totalStock(p))||PR().find(p=>p.category===c)),n=PR().filter(p=>p.category===c).length,m=p&&th(p.colors[i%2&&p.colors[1]?1:0]?.imgs[0]);return `<a class="cat k${i%4}" href="#shop-${slug(c)}"><span class="shape">${m?`<img src="${m}" alt="" loading="lazy">`:''}</span><b>${esc(c)}</b><small>${n} ${n===1?'style':'styles'}</small></a>`}).join('')}</div></section>`},
  products(s){let a=PR();const src=s.source;a=src==='new'?a.filter(p=>p.isNew):src==='featured'?a.filter(p=>p.featured):src==='sale'?a.filter(p=>p.was>p.price):src==='all'?a:a.filter(p=>p.category===src);if(s.skip)a=a.filter(p=>!seen.has(p.id));a=a.slice(0,+s.count||4);a.forEach(p=>seen.add(p.id));
    if(!a.length)return '';return `<section class="wrap sec"><div class="row"><h2>${esc(s.title)}</h2><a class="more" href="#shop${['featured','all'].includes(src)?'':'-'+slug(src)}">View all</a></div>${grid(a)}</section>`},
  banner(s){if(!s.title)return '';seen.add(s.product);const im=th(s.image),a=pimg(s.product),b=pimg(s.product,1);
    return `<section class="banner ${im?'photo':''}">${im?pic(s.image,'full'):`<div class="art">${slashes}${b?pic(b,'b2'):''}${a?pic(a,'b1',byId(s.product)?.name):''}</div>`}<div class="wrap"><div class="txt"><h2>${esc(s.title)}</h2><p>${esc(s.text)}</p>${btn(s.button,s.to,'aqua')}</div></div></section>`},
  facts(s){const p=S().payments||{},d=S().delivery||{},fees=(d.zones||[]).map(z=>+z.fee||0),lo=Math.min(...fees),a=[],how=[p.cod&&'cash on delivery',p.card&&'card',p.instapay&&'InstaPay'].filter(Boolean);
    if(how.length)a.push([`Pay by ${how.join(', ').replace(/, ([^,]*)$/,' or $1')}`,how[1]?'Choose how at checkout.':p.cod?'Pay the courier when your order arrives.':'You get the details at checkout.']);
    if(fees.length)a.push(Math.max(...fees)?[lo===Math.max(...fees)?`Delivery for ${LE(lo)}`:lo?`Delivery from ${LE(lo)}`:'Delivery to your door',+d.freeOver?`Free on orders of ${LE(d.freeOver)} or more.`:'The exact fee shows at checkout.']:['Free delivery','On every order.']);
    a.push(...pairs(s.items));return a.length?`<section aria-label="${esc(s.title||'Buying facts')}"><ul class="wrap facts" style="--n:${Math.min(a.length,4)}">${a.slice(0,4).map(([h,t])=>`<li><b>${esc(h)}</b>${t?`<span>${esc(t)}</span>`:''}</li>`).join('')}</ul></section>`:''},
  questions(s){const a=pairs(s.items).filter(x=>x[1]),w=S().contact.whatsapp;return a.length?`<section class="wrap sec qs"><div><h2>${esc(s.title)}</h2>${w?`<p class="ask">Something else? <a href="https://wa.me/${wa(w)}">Ask us on WhatsApp</a></p>`:''}</div><div>${a.map(([q,t])=>`<details><summary>${esc(q)}${I(IC.plus,20)}</summary><p>${esc(t)}</p></details>`).join('')}</div></section>`:''},
  promises(s){return `<section class="wrap sec"><h2>${esc(s.title)}</h2><div class="prom">${String(s.items||'').split('\n').filter(x=>x.trim()).map(x=>{const[a,b]=x.split('|');return `<div><h3>${esc((a||'').trim())}</h3><p>${esc((b||'').trim())}</p></div>`}).join('')}</div></section>`},
  text(s){return `<section class="wrap sec prose"><h2>${esc(s.title)}</h2>${paras(s.text)}${btn(s.button,s.to)}</section>`},
  newsletter(s){return `<section class="news"><div class="wrap"><h2>${esc(s.title)}</h2>${s.text?`<p>${esc(s.text)}</p>`:''}<form data-form="news"><label class="vh" for="news-mail">Phone or email</label><input id="news-mail" required placeholder="Phone number or email" autocomplete="email"><button class="btn"><span>${esc(s.button||'Sign up')}</span></button></form></div></section>`}
};
const paras=t=>String(t||'').split(/\n\s*\n/).map(p=>`<p>${esc(p).replace(/\n/g,'<br>')}</p>`).join('');

// An uploaded logo has a version for light and one for dark backgrounds. The Skylo logo takes its colour from the zone it sits in.
const zoneLogo=()=>{const s=S();return logo('word',lit(s)&&!DARK&&(s.brand.logo||s.brand.logoDark)?0:1)};
function header(){const s=S(),n=(Store.data.cart||[]).reduce((a,i)=>a+i.qty,0),ann=s.announce.on?s.announce.text.split('\n').filter(x=>x.trim()):[];
  const an=s.announce,at=an.to?`a href="${link(an.to)}"`:'div',ac={dark:'a-dark',sand:'a-sand'}[an.color]||'';
  return `${ann.length?`<${at} class="ann ${ac}" style="--t:${ann.join('').length*.28+8}s">${ann.length>1?`<div class="tick">${[0,1].map(k=>`<div ${k?'aria-hidden="true"':''}>${[...ann,...ann].map((a,i)=>`<span ${i>=ann.length?'aria-hidden="true"':''}>${esc(a)}</span>${slashes}`).join('')}</div>`).join('')}</div>`:`<span>${esc(ann[0])}</span>`}</${at[0]==='a'?'a':'div'}>`:''}
  <header class="top"><div class="wrap"><button class="ib burger" data-act="menu" aria-label="Menu">${I(IC.menu)}</button><a class="home" href="#home" aria-label="${esc(s.brand.name)} home">${zoneLogo()}</a><nav aria-label="Shop">${s.menu.map(m=>`<a href="${link(m.to)}">${esc(m.label)}</a>`).join('')}</nav><span class="tools"><button class="ib" data-act="mode" aria-label="${DARK?'Switch to light mode':'Switch to dark mode'}">${I(DARK?IC.sun:IC.moon)}</button><button class="ib" data-act="search" aria-label="Search">${I(IC.search)}</button><button class="ib" data-act="bag" aria-label="Bag, ${n} items">${I(IC.bag)}${n?`<b class="n">${n}</b>`:''}</button></span></div></header>`}
const wa=n=>{let d=String(n||'').replace(/\D/g,'');return d.startsWith('0')?'2'+d:d};
function footer(){const s=S(),c=s.contact,so=[['instagram','Instagram','https://instagram.com/'],['tiktok','TikTok','https://tiktok.com/@'],['facebook','Facebook','https://facebook.com/']].filter(x=>c[x[0]]);
  return `<footer class="foot"><div class="wrap cols"><div><p class="about">${esc(s.footer.about)}</p></div><div><h3>Shop</h3><a href="#shop">All products</a>${s.categories.filter(c=>PR().some(p=>p.category===c)).map(x=>`<a href="#shop-${slug(x)}">${esc(x)}</a>`).join('')}</div><div><h3>Help</h3><a href="#track">Track your order</a>${s.pages.map(p=>`<a href="#page-${esc(p.id)}">${esc(p.title)}</a>`).join('')}</div><div><h3>Contact</h3>${c.phone?`<a href="tel:${esc(c.phone.replace(/[^\d+]/g,''))}">${esc(c.phone)}</a>`:''}${c.whatsapp?`<a href="https://wa.me/${wa(c.whatsapp)}">WhatsApp</a>`:''}${c.email?`<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>`:''}${so.map(x=>`<a href="${x[2]+encodeURIComponent(c[x[0]].replace(/^@/,''))}">${x[1]}</a>`).join('')}${c.address?`<span>${esc(c.address)}</span>`:''}</div></div><div class="wrap big">${zoneLogo()}</div><div class="wrap legal"><span>© ${new Date().getFullYear()} ${esc(s.brand.name)}</span></div></footer>`}
const homeHTML=()=>(seen=new Set(),S().sections).filter(s=>s.on&&SEC[s.type]).map(s=>`<div class="hs" data-sec="${esc(s.id)}">${SEC[s.type](s)}</div>`).join('');
// Changes the colours in place, so nothing on the page is redrawn or lost
function paint(){const v=themeVars(S()),e=$('.shop'),d=document.documentElement;document.body.classList.toggle('dark',DARK);document.body.style.cssText=v;d.style.colorScheme=DARK?'dark':'light';Mode.set(DARK?'dark':'light','skylo-mode-last');
  let m=$('meta[name=theme-color]');if(!m){m=document.createElement('meta');m.name='theme-color';document.head.append(m)}m.content=hexOk(DARK||!lit(S())?S().look.midnight:S().look.page);
  if(!e)return;e.style.cssText=v;e.classList.toggle('dark',DARK);const b=$('.tools [data-act=mode]',e);b.setAttribute('aria-label',DARK?'Switch to light mode':'Switch to dark mode');b.innerHTML=I(DARK?IC.sun:IC.moon);if(S().brand.logo||S().brand.logoDark)$$('.home,.big',e).forEach(x=>x.innerHTML=zoneLogo());Lift.size();Lift.draw(Lift.p)}
// The header logo starts large in the middle of the main banner. As the page scrolls it moves up with the banner while it
// shrinks, and lands in the middle of the header. p is 0 at the top of the page and 1 once it has landed.
const Lift={p:0,
  size(root=document){const h=$('.at-home .hs:first-child .hero:not(.still)',root),a=$('.home',root),l=a?.firstElementChild;this.on=!!(h&&l);if(!this.on){if(l)l.style.transform='';return}
    const W=h.clientWidth,bar=$('.top',root),pair=h.classList.contains('pair'),tall=W<=900; // with a product in the banner the logo is smaller, and on phones it sits above the product
    this.el=l;this.k=(pair?tall?W*.8:Math.min(W*.42,640):W<=700?W*.84:Math.min(W*.64,860))/(parseFloat(getComputedStyle(l).width)||116);this.d=h.clientHeight*(pair&&tall?.25:.5)-bar.clientHeight/2},
  draw(p){this.p=p;if(!this.on)return;const q=1-p;this.el.style.transform=p>=1?'':`translateY(${(this.d*q).toFixed(2)}px) scale(${(this.k**q).toFixed(4)})`;this.el.style.pointerEvents=p>=1?'':'none'}};
const frame=(b,cls='')=>`<div class="shop btn-${esc(S().look.buttons)} ${lit(S())?'lit':''} ${cls} ${DARK?'dark':''}" style="${themeVars(S())}"><button class="skip" data-act="skip">Skip to content</button>${header()}<main id="main" tabindex="-1">${b}</main>${footer()}</div>`;


/* ---------- orders, used by both websites ---------- */
const thumbOf=i=>{const p=byId(i.id);return th((p?.colors.find(c=>c.name===i.color)||p?.colors[0])?.imgs[0])};
const STEPS=[['new','Received'],['packed','Packed'],['shipped','On the way'],['delivered','Delivered']];
const stepsHTML=o=>o.status==='cancelled'?'<p class="err">This order was cancelled.</p>':`<ol class="steps">${STEPS.map(([k,l],i)=>`<li class="${i<=STEPS.findIndex(s=>s[0]===o.status)?'on':''}">${l}</li>`).join('')}</ol>`;
const orderBox=o=>`<div class="obox"><ul class="lines mini">${o.items.map(i=>`<li>${thumbOf(i)?`<img src="${thumbOf(i)}" alt="">`:'<span></span>'}<div>${esc(i.name)}<small>${esc(i.color)}, ${esc(i.size)} × ${i.qty}</small></div><b>${LE(i.price*i.qty)}</b></li>`).join('')}</ul><dl><dt>Subtotal</dt><dd>${LE(o.sub)}</dd>${o.discount?`<dt>Discount ${esc(o.code)}</dt><dd>−${LE(o.discount)}</dd>`:''}<dt>Delivery</dt><dd>${o.fee?LE(o.fee):'Free'}</dd><dt class="tot">Total</dt><dd class="tot">${LE(o.total)}</dd></dl></div>`;
const guideTable=t=>{const r=t.split('\n').filter(Boolean).map(l=>l.split('|').map(x=>esc(x.trim())));return `<table><thead><tr>${r[0].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.slice(1).map(q=>`<tr>${q.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`};

/* ---------- dialogs ---------- */
function openModal(html,cls=''){const d=$('#modal');d.style.cssText=S()?themeVars(S()):'';d.className='modal shopx btn-'+(S()?.look.buttons||'slanted')+' '+cls;d.innerHTML=html;if(!d.open)d.showModal()}
const closeAll=()=>$$('dialog').forEach(d=>d.open&&d.close());
