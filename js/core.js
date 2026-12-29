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
const when=(t,o={day:'numeric',month:'short',year:'numeric'})=>new Date(t).toLocaleDateString(typeof Lang!=='undefined'&&Lang.on?'ar-EG-u-nu-latn':'en-GB',o);
// The owner types a date and time as a clock in Cairo shows it, wherever the reader is
const cairo=t=>{const g=Date.parse(String(t||'').slice(0,16)+'Z');if(!g)return 0;const o=x=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric'}).formatToParts(x).map(q=>[q.type,+q.value]));return Date.UTC(p.year,p.month-1,p.day,p.hour,p.minute)-x};return g-o(g-o(g))};
const lum=h=>{const v=[1,3,5].map(i=>{let c=parseInt(hexOk(h).slice(i,i+2),16)/255;return c<=.04?c/12.92:((c+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const inkOn=(bg,dark,light='#FFFFFF')=>{const c=(a,b)=>(Math.max(a,b)+.05)/(Math.min(a,b)+.05);return c(lum(bg),lum(dark))>=c(lum(bg),lum(light))?dark:light};
let toastT;function toast(m,ms=3200){const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(toastT);toastT=setTimeout(()=>t.className='',ms)}
const I=(p,s=22)=>`<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={bag:'<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',x:'<path d="m6 6 12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="m6 14 6-6 6 6"/>',down:'<path d="m6 10 6 6 6-6"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',edit:'<path d="m4 20 1-4L16 5l3 3L8 19l-4 1Z"/>',chart:'<path d="M5 20V11M12 20V4M19 20v-6"/>',box:'<path d="m4 8 8-4 8 4v8l-8 4-8-4V8Z"/><path d="m4 8 8 4 8-4M12 12v8"/>',shirt:'<path d="m8 4-5 4 2 4 2-1v9h10v-9l2 1 2-4-5-4c-1 2-7 2-8 0Z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 20c1-5 15-5 16 0"/>',brush:'<path d="M14 4 20 10 11 15 9 13 14 4Z"/><path d="M9 13c-4 0-3 5-6 6 4 2 8 1 8-4"/>',tag:'<path d="M4 4h8l8 8-8 8-8-8V4Z"/><circle cx="8.5" cy="8.5" r="1"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>',copy:'<rect x="9" y="9" width="11" height="11" rx="1"/><path d="M5 15V4h11"/>',back:'<path d="M19 12H5M11 6l-6 6 6 6"/>'};
function logo(kind,dark,st){
  const s=st||S(),own=imgOk(dark?s.brand.logoDark||s.brand.logo:s.brand.logo||s.brand.logoDark);
  if(own)return `<img class="logo" src="${own}" alt="${esc(s.brand.name)}">`;
  if(slug(s.brand.name)!=='skylo')return `<b class="logo-text">${esc(s.brand.name)}</b>`;
  const l=LOGO[kind];return `<svg class="logo" viewBox="${l.box}" role="img" aria-label="${esc(s.brand.name)}"><path fill="var(${dark?'--sky':'--mid'})" fill-rule="evenodd" d="${l.a}"/><path fill="var(${dark?'--sky':'--mid'})" d="${l.b}"/></svg>`;
}
const codeValue=(c,sub)=>c&&c.on&&sub>=(+c.min||0)?Math.min(sub,c.kind==='percent'?Math.floor(sub*c.value/100):+c.value):0;
const stockOf=(p,c,s)=>+(p.stock[c+'|'+s]||0),totalStock=p=>p.colors.reduce((a,c)=>a+p.sizes.reduce((b,s)=>b+stockOf(p,c.name,s),0),0);
// Heading fonts the owner can choose. q: what to ask Google Fonts for; w and x: weight of headings and of the cover text; s: slanted or upright;
// t: space between letters; a: evens out fonts whose lowercase letters are much smaller or larger than the others; g: group in the picker.
const FONTS=(()=>{const it=(a,b)=>`ital,wght@0,${a}..${b};1,${a}..${b}`,m=(q,o)=>({q,w:800,x:900,s:'italic',t:'-.02em',a:'none',g:'Bold and modern',...o}),e=(q,o)=>m(q,{w:700,x:700,s:'normal',t:'-.01em',g:'Classy and elegant',...o});return {
  Archivo:m('ital,wdth,wght@0,100..125,400..900;1,100..125,400..900'),Montserrat:m(it(400,900)),'Red Hat Display':m(it(400,900)),Jost:m(it(400,900),{w:700,x:800}),Outfit:m('wght@400..900',{s:'normal'}),Sora:m('wght@400..800',{s:'normal',x:800}),Syne:m('wght@400..800',{s:'normal',x:800}),'Space Grotesk':m('wght@400..700',{s:'normal',w:700,x:700}),Anton:m('',{s:'normal',w:400,x:400,t:'0em'}),
  'Playfair Display':e(it(400,900)),'Bodoni Moda':e('ital,opsz,wght@0,6..96,400..900;1,6..96,400..900',{w:500,x:500,t:'-.015em'}),'DM Serif Display':e('ital@0;1',{w:400,x:400}),'Instrument Serif':e('ital@0;1',{s:'italic',w:400,x:400}),Cormorant:e(it(400,700),{s:'italic',a:'.46'}),Cinzel:e('wght@400..900',{t:'0em',a:'.45'}),Marcellus:e('',{w:400,x:400,t:'0em'})}})();
function loadFont(f){if($(`link[data-f="${f}"]`))return;const k=document.createElement('link'),q=FONTS[f].q;k.rel='stylesheet';k.dataset.f=f;k.href='https://fonts.googleapis.com/css2?family='+f.replaceAll(' ','+')+(q?':'+q:'')+'&display=swap';document.head.append(k)}
// The brand colours: the logo's cream and navy, and a soft gold for small accents. zone says whether the header, main banner and footer are light or dark.
const SKYLO={sky:'#ECDFC8',midnight:'#141A33',aqua:'#C8A878',page:'#FCFAF5',zone:'dark'};
// Settings saved before the Skylo Studios restyle have an older type, or none: they take the new colours and heading font once.
// Whatever the owner picks after that is kept.
const HEAD='Bodoni Moda',TYPE=3;
function fresher(s){const l=s?.look;if(l&&l.type!==TYPE)Object.assign(l,SKYLO,{font:HEAD,type:TYPE});
  s?.sections?.forEach(x=>{if(x.type==='hero'&&(x.image||!x.images)){x.images=[...(x.image?[x.image]:[]),...(x.images||[]).filter(m=>m.id!==x.image?.id)];x.image=null}}); // the main banner's one photo became a list
  // Once: the close-ups after the categories, the buying facts lower down, and the last cover photo, whole, beside the sign-up form
  if(s?.sections&&!s.more){s.more=1;const a=s.sections,at=t=>a.findIndex(x=>x.type===t),n=at('newsletter'),f=at('facts'),c=at('categories'),im=a.find(x=>x.type==='hero')?.images||[];
    if(n>=0&&!a[n].image&&im.length>1)a[n].image=im.at(-1);
    if(f>=0&&n>f){const [x]=a.splice(f,1);x.on=true;a.splice(at('newsletter'),0,x)}
    if(at('details')<0)a.splice((c<0?a.length-1:at('categories'))+1,0,{id:'details',type:'details',on:true,title:'Up close',product:'',items:CLOSE})}
  if(s?.announce){s.announce.move??=true;s.announce.speed??='normal'} // the offers strip slides, also with a single offer
  // Once: the first words of the free delivery offer. The owner edits all of them in the admin, under Free delivery offer.
  if(s?.sections&&!s.offer){const z=s.delivery?.zones?.length;s.offer={...OFFER,strip:!/free/i.test(s.announce?.text||'')};
    s.perks??=[s.payments?.cod&&{icon:'cash',title:'Cash on delivery',text:'Pay when your order arrives'},z&&(z>=27?{icon:'truck',title:'Delivery across Egypt',text:'To every governorate'}:{icon:'truck',title:'Delivery to your door',text:'Choose your governorate at checkout'})].filter(Boolean)}
  if(s&&!s.legal){s.legal=1;s.pages??=[];LEGAL.forEach(p=>{if(!s.pages.some(x=>x.id===p.id))s.pages.push({...p})})} // once: the terms and privacy pages
  if(s?.menu&&!s.tabs){s.tabs=1;s.menu=s.menu.filter(m=>m.to!=='shop-new'&&m.to!=='shop-sale')} // once: "New in" and "Sale" leave the menu. The owner can add them again in the admin
  if(s?.sections&&!s.homeclose){s.homeclose=1;s.sections.forEach(x=>{if(x.type==='details')x.on=false})} // once: the close-ups are on the product pages now, so the home page hides its own. The owner can show them again
  // Once: the "Old Cairo. New generation." identity: the cover words, the story band and its page, and the list of drops. The owner edits or removes all of it in the admin
  if(s?.sections&&!s.story){s.story=1;const a=s.sections,h=a.find(x=>x.type==='hero'),at=t=>a.findIndex(x=>x.type===t);
    if(h){h.kick??='Drop 01, The Living Room';if(/^\s*new drop/i.test(h.title||'')){h.title='Old Cairo.\nNew generation.';if(!h.text)h.text='The elegance of old Cairo, in the clothes we actually wear.'}}
    if(at('story')<0)a.splice((at('products')<0?at('hero'):at('products'))+1,0,{id:'story',type:'story',on:true,...clone(STORY)});
    if(at('drops')<0){const q=['questions','facts','newsletter'].map(at).filter(i=>i>=0);a.splice(q.length?Math.min(...q):a.length,0,{id:'drops',type:'drops',on:true,title:'The drops',items:DROPS})}
    s.pages??=[];if(!s.pages.some(p=>p.id==='story'))s.pages.unshift({id:'story',title:'Our story',body:STORYPAGE});
    if(s.menu&&!s.menu.some(m=>m.to==='page-story'))s.menu.push({label:'Our story',to:'page-story'});
    if(s.footer&&!s.footer.about)s.footer.about='Old Cairo. New generation.'}
  if(s?.sections){s.fit??=clone(FIT);s.close??={...CLOSEUP};s.card??=clone(CARD);s.payoff??={...PAYOFF};s.proof??={...PROOF};s.room??={...ROOM};s.drop??=clone(DROP);s.arabic??=clone(ARABIC);
    if(!s.album){s.album=1;const a=s.sections,n=a.findIndex(x=>x.type==='newsletter');a.splice(n<0?a.length:n,0,{id:'album',type:'album',on:false,title:'The family album',text:'You, in Skylo.',photos:[]})}} // once: the album, switched off until there are customers' photos
  return s}
// The first words of the story. A line of items is: then | now
const STORY={title:'They had the taste.\nWe have the hoodies.',text:'Our grandparents dressed up just to go out for coffee. We grew up in their living rooms, then we went out in hoodies. Skylo is where the two meet.',ar:'قاهرة زمان، على مقاسنا',then:'Then',now:'Now',items:'Pressed shirts | Heavy hoodies\nThe telephone in the hall | The phone in your pocket\nA portrait at the studio | A photo in the mirror\nCoffee downtown | Still coffee downtown',button:'Read our story',to:'page-story',image:null};
// A line of the drops is: number | name | when | where it goes, if anywhere
const DROPS='Drop 01 | The Living Room | Out now | shop\nDrop 02 | The Studio Portrait | Coming next\nDrop 03 | The Downtown Café | Later';
const STORYPAGE=`They had the taste. We have the hoodies.

Our grandparents dressed up to go out for coffee. Pressed shirts, polished shoes, a photo at the studio just because it was Thursday.

We grew up in their living rooms. The carpet, the green telephone, the cassette that always played the same side.

Then we went out in hoodies.

# Where the two meet

Skylo takes the colours of their homes and the elegance of their signatures, and cuts them big and heavy for the way we live now.

Same city. Same pride. Different fit.

# Drop 01, The Living Room

Our first drop starts where we did: on the carpet, next to the telephone, in the light of a late afternoon.`;
// Money off for paying with InstaPay. The owner edits all of it in the admin, under Settings, Payment. It starts off: the database rules must know it first.
const PAYOFF={on:false,percent:5,max:0,codes:true,badge:'{percent}% off',line:'InstaPay discount',hint:'Pay with InstaPay and save {amount}',noCode:'The InstaPay discount cannot be used together with a discount code.'};
// The photo of the transfer that an InstaPay order needs. The owner edits all of it in the admin, under Settings, Payment. It starts off: the database rules must know it first.
const PROOF={on:false,title:'Send your payment',text:'Transfer {amount} in the InstaPay app to:',then:'Then attach a screenshot of the transfer.',zone:'Choose your governorate first, so we can show the exact amount to transfer.',button:'Attach screenshot',done:'Screenshot attached',missing:'Attach the screenshot of your transfer',thanks:'We have your screenshot and will check the transfer.'};
const proofOn=s=>!!(s.proof?.on&&s.payments?.instapay);
const payoffOn=s=>!!(s.payoff?.on&&s.payments?.instapay&&+s.payoff.percent>0);
// The amount off for this order: a percent of the pieces, after a discount code, in whole pounds. Delivery is not included
const payoffOf=(s,sub,discount)=>{const p=s.payoff;if(!payoffOn(s)||discount&&!p.codes)return 0;const a=Math.floor((sub-discount)*p.percent/100+1e-9);return +p.max>0?Math.min(a,+p.max):a};
// The size calculator. The owner edits all of it in the admin, under Size calculator. {size} and {colour} are filled in by the shop.
// Each row holds the tallest (cm) and heaviest (kg) person that size is for. The first chart is for every category without its own.
const FIT={on:true,link:'Find your size',title:'Find your size',text:'Tell us your height and weight and we suggest the size to choose.',height:'Height',weight:'Weight',ask:true,question:'How do you like it to fit?',snug:'Snug',normal:'True to size',relaxed:'Relaxed',button:'Find my size',exact:'This should be your size',near:'This is the closest size we have for you',pick:'Choose size {size}',pickIn:'Choose {size} in {colour}',sold:'{size} is sold out in {colour} right now.',tabFit:'My size',tabChart:'Size chart',note:'We do not save your height or weight.',
  charts:[{categories:[],rows:[{size:'S',h:170,w:65},{size:'M',h:177,w:76},{size:'L',h:184,w:88},{size:'XL',h:192,w:102}]}]};
// The stamp card. The owner edits all of it in the admin, under Stamp card. It starts switched off, because the database rules must know it first.
// kind: delivery is taken off by itself at checkout, piece and gift wait for the owner's yes. max is the highest price of a free piece.
const CARD={on:false,goal:10,color:'navy',title:'Your Skylo card',count:'{n} of {goal}',wait:'On the way',nextOne:'1 more piece to reach: {reward}',next:'{left} more pieces to reach: {reward}',ready:'Ready for your next order: {rewards}',note:'A stamp counts once your order is delivered.',used:'{reward} from your Skylo card',claim:'Use my reward: {reward}',claimNote:'We confirm it when we call you.',claimPiece:'One piece in this order is free, up to {amount}. We confirm it when we call you.',
  rewards:[{id:'r1',at:3,kind:'delivery',name:'Free delivery',max:0},{id:'r2',at:6,kind:'gift',name:'Small gift',max:0},{id:'r3',at:10,kind:'piece',name:'Free piece',max:850}]};
// Close-ups on product pages: the words of the automatic ones
const CLOSEUP={on:true,title:'Up close',auto:true,front:'The front',back:'The back',pocket:'Pocket and cuffs'};
// {pieces}, {amount} and {left} are filled in by the shop. Words between * are bold.
// The invitation to the next drop, on its own page (#drop). at is Cairo time. It starts off, until the owner has a date.
const DROP={on:false,home:true,host:'Skylo Studios',ask:'requests the pleasure of your company at the opening of',ar:'يتشرف ستوديو سكايلو بدعوتكم',kick:'Drop 02',name:'The Studio Portrait',at:'',place:'Online, at our shop',soon:'Date to be announced',formText:'Leave your phone or email and we tell you when the doors open.',button:'Tell me first',done:'Your name is on the list.',openTitle:'The doors are open',openButton:'Come in',to:'shop-new',teaser:'You are invited',teaserButton:'Open the invitation',image:null};
// Shop the room: the words on the small cards that open from the dots on the home page photos
const ROOM={on:true,link:'See this piece',add:'Add to bag',sizes:'Sizes: {sizes}',sold:'Sold out for now'};
const OFFER={strip:true,byPieces:'Buy {pieces}, get free delivery',byAmount:'Free delivery from {amount}',box:true,boxText:'Applied automatically at checkout',boxIcon:'gift',boxColor:'soft',bag:true,bagOne:'Add {left} more piece to get *free delivery*',bagMany:'Add {left} more pieces to get *free delivery*',bagAmount:'Add {left} more to get *free delivery*',bagDone:'You unlocked *free delivery*'};
const CLOSE='Signature on the chest | Black 3 | chest\nCairo Atelier across the back | Grey 4 | back\nFront pocket and ribbed cuffs | Grey 3 | pocket';
const lit=s=>s.look.zone!=='dark';
function themeVars(s){
  const l=s.look,m=hexOk(l.midnight),f=FONTS[l.font]?l.font:HEAD;
  loadFont(f);const F=FONTS[f];
  const z=`--c-dark:${m};--c-on-dark:${inkOn(m,'#111111')};--c-sand:${hexOk(l.sky)};--c-on-sand:${inkOn(l.sky,m)};--c-page:${hexOk(l.page)};--c-on-page:${inkOn(l.page,m)};`;
  return z+`--night:${m};--on-night:${inkOn(m,'#111111','#FFFFFF')};--sky-ink:${inkOn(l.sky,m)};--sky:${hexOk(l.sky)};--mid:${m};--aqua:${hexOk(l.aqua)};--page:${hexOk(l.page)};--ink:${inkOn(l.page,m)};--on-mid:${inkOn(m,'#111111')};--on-aqua:${inkOn(l.aqua,m)};--on-sky:${inkOn(l.sky,m)};--head:'${f}';--hw:${F.w};--hx:${F.x};--hs:${F.s};--ht:${F.t};--ha:${F.a}`;
}
