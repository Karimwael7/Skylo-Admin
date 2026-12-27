// Small helpers shared by the shop and the admin
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LE=n=>'LE '+Math.round(+n||0).toLocaleString('en-US');
const slug=s=>String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'item';
const clone=o=>JSON.parse(JSON.stringify(o));
const hexOk=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#888888';
const imgOk=s=>typeof s==='string'&&/^data:image\/(png|jpeg|webp|gif);base64,[\w+/=]+$/.test(s)?s:'';
// A photo is {id,t}: t is a small copy kept with the product, id points to the full size in the images collection.
const th=m=>imgOk(m?.t),pic=(m,cls,alt='')=>`<img src="${th(m)}" data-fs="${esc(m.id)}" class="${cls}" alt="${esc(alt)}">`;
const full={};
function photo(id){return full[id]??=(async()=>{const r=FB.doc(db,'images',id);let d;try{d=await FB.getDocFromCache(r)}catch(e){d=await FB.getDoc(r)}return imgOk(d.data()?.src)})().catch(()=>{delete full[id];return ''})}
function hydrate(root=document){$$('[data-fs]',root).forEach(async e=>{const f=e.closest('figure');f?.classList.add('ld');const u=await photo(e.dataset.fs);if(u&&e.isConnected)e.src=u;f?.classList.remove('ld')});$$('[data-fsbg]',root).forEach(async e=>{const u=await photo(e.dataset.fsbg);if(u&&e.isConnected)e.style.backgroundImage=`url("${u}")`})}
let db;
function connect(){const app=FB.initializeApp(FIREBASE);db=FB.initializeFirestore(app,{ignoreUndefinedProperties:true,localCache:FB.persistentLocalCache({tabManager:FB.persistentMultipleTabManager()})});if(LOCAL)FB.connectFirestoreEmulator(db,'127.0.0.1',8080);return app}
async function sha(t){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
const trackId=(no,phone)=>sha(no+'|'+phone);
function normPhone(v){let d=String(v||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g,'');if(d.startsWith('0020'))d=d.slice(4);else if(d.startsWith('20')&&d.length===12)d=d.slice(2);if(d.length===10&&d[0]==='1')d='0'+d;return d}
const toMs=t=>t?.toMillis?t.toMillis():typeof t==='number'?t:Date.now();
const when=(t,o={day:'numeric',month:'short',year:'numeric'})=>new Date(t).toLocaleDateString('en-GB',o);
const lum=h=>{const v=[1,3,5].map(i=>{let c=parseInt(hexOk(h).slice(i,i+2),16)/255;return c<=.04?c/12.92:((c+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const inkOn=(bg,dark,light='#FFFFFF')=>{const c=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);return c(lum(bg),lum(dark))>=c(lum(bg),lum(light))?dark:light};
let toastT;function toast(m){const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(toastT);toastT=setTimeout(()=>t.className='',3200)}
const I=(p,s=22)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={moon:'<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 6.8 6.8 0 0 0 20 14.5Z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3 7 7M17 17l1.7 1.7M18.7 5.3 17 7M7 17l-1.7 1.7"/>',bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="m6 14 6-6 6 6"/>',down:'<path d="m6 10 6 6 6-6"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',edit:'<path d="m4 20 1-4L16 5l3 3L8 19l-4 1Z"/>',chart:'<path d="M5 20V11M12 20V4M19 20v-6"/>',box:'<path d="m4 8 8-4 8 4v8l-8 4-8-4V8Z"/><path d="m4 8 8 4 8-4M12 12v8"/>',shirt:'<path d="m8 4-5 4 2 4 2-1v9h10v-9l2 1 2-4-5-4c-1 2-7 2-8 0Z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1-5 15-5 16 0"/>',brush:'<path d="M14 4 20 10 11 15 9 13 14 4Z"/><path d="M9 13c-4 0-3 5-6 6 4 2 8 1 8-4"/>',tag:'<path d="M4 4h8l8 8-8 8-8-8V4Z"/><circle cx="8.5" cy="8.5" r="1"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15V4h11"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>'};
function logo(kind,dark,st){
  const s=st||S(),own=imgOk(dark?s.brand.logoDark||s.brand.logo:s.brand.logo||s.brand.logoDark);
  if(own)return `<img class="logo" src="${own}" alt="${esc(s.brand.name)}">`;
  if(slug(s.brand.name)!=='skylo'&&kind==='word')return `<b class="logo-text">${esc(s.brand.name)}</b>`;
  const l=LOGO[kind];return `<svg class="logo" viewBox="${l.box}" role="img" aria-label="${esc(s.brand.name)}"><path fill="var(${dark?'--sky':'--mid'})" fill-rule="evenodd" d="${l.a}"/><path fill="var(--aqua)" d="${l.b}"/></svg>`;
}
const codeValue=(c,sub)=>c&&c.on&&sub>=(+c.min||0)?Math.min(sub,c.kind==='percent'?Math.floor(sub*c.value/100):+c.value):0;
const stockOf=(p,c,s)=>+(p.stock[c+'|'+s]||0),totalStock=p=>p.colors.reduce((a,c)=>a+p.sizes.reduce((b,s)=>b+stockOf(p,c.name,s),0),0);
const FONTS={Archivo:'"Archivo"',Sora:'"Sora"',Outfit:'"Outfit"','Space Grotesk':'"Space Grotesk"',Anton:'"Anton"'};
// Dark mode. The shopper's own choice wins, then the owner's setting, then the device.
let DARK=false;
const Mode={get(){try{return localStorage.getItem('skylo-mode')}catch(e){}},set(v,k='skylo-mode'){try{localStorage.setItem(k,v)}catch(e){}},
  ask(s){const v=this.get()||(s?.look?.mode||'auto'),t=document.documentElement.dataset.theme;return v==='auto'?(t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches):v==='dark'}};
// The brand colours. zone says whether the header, main banner and footer are light or dark in light mode.
const SKYLO={sky:'#BEB1A1',midnight:'#000000',aqua:'#E11111',page:'#FFFFFF',zone:'light'},SKYLO_BLUE={sky:'#A9D6F5',midnight:'#0E1B3D',aqua:'#2DE8C4',page:'#FFFFFF',zone:'dark'};
// Settings saved before December 2026's change have no zone. If they still hold the old blue they take the new colours; colours the owner chose are kept.
function fresher(s){const l=s?.look;if(l&&!l.zone){const old=['sky','midnight','aqua','page'].every(k=>String(l[k]).toUpperCase()===SKYLO_BLUE[k]);Object.assign(l,old?SKYLO:{zone:'light'})}
  s?.sections?.forEach(x=>{if(x.type==='hero'&&(x.image||!x.images)){x.images=[...(x.image?[x.image]:[]),...(x.images||[]).filter(m=>m.id!==x.image?.id)];x.image=null}});return s} // the main banner's one photo became a list
const lit=s=>s.look.zone!=='dark';
function themeVars(s){
  const l=s.look,m=hexOk(l.midnight),f=FONTS[l.font]?l.font:'Archivo';
  if(f!=='Archivo'&&!$(`link[data-f="${f}"]`)){const k=document.createElement('link');k.rel='stylesheet';k.dataset.f=f;k.href='https://fonts.googleapis.com/css2?family='+f.replace(' ','+')+(f==='Anton'?'':':wght@400..700')+'&display=swap';document.head.append(k)}
  const z=`--c-dark:${m};--c-on-dark:${inkOn(m,'#111111')};--c-sand:${hexOk(l.sky)};--c-on-sand:${inkOn(l.sky,m)};--c-page:${hexOk(l.page)};--c-on-page:${inkOn(l.page,m)};`;
  if(DARK){const night=inkOn(m,'#111111','#FFFFFF');return z+`--night:${m};--on-night:${night};--sky-ink:${inkOn(l.sky,m)};--sky:${hexOk(l.sky)};--mid:${hexOk(l.sky)};--aqua:${hexOk(l.aqua)};--page:${m};--ink:${night};--on-mid:${inkOn(l.sky,m)};--on-aqua:${inkOn(l.aqua,m)};--on-sky:${night};--head:'${f}'`}
  return z+`--night:${m};--on-night:${inkOn(m,'#111111','#FFFFFF')};--sky-ink:${inkOn(l.sky,m)};--sky:${hexOk(l.sky)};--mid:${m};--aqua:${hexOk(l.aqua)};--page:${hexOk(l.page)};--ink:${inkOn(l.page,m)};--on-mid:${inkOn(m,'#111111')};--on-aqua:${inkOn(l.aqua,m)};--on-sky:${inkOn(l.sky,m)};--head:'${f}'`;
}
