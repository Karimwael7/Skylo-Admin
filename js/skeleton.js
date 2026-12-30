// The opening animation and the grey placeholder shapes shown while things load. Used by both websites.
// It runs before the large Firebase file, so something appears straight away.
// In the clip the path is written out, not reused with <use>: Safari then ignores clip-rule and fills the holes of the letters.
const Splash={t0:performance.now(),
  start(){const e=document.getElementById('splash');if(!e)return;const m=LOGO.full,[q1,q2]=m.b.split(/(?=M)/);document.body.classList.add('splashing');
    e.firstElementChild.innerHTML=`<svg viewBox="${m.box}" aria-hidden="true"><defs><clipPath id="sp-c"><path clip-rule="evenodd" d="${m.a}"/></clipPath></defs><path class="s0" fill-rule="evenodd" d="${m.a}"/><g clip-path="url(#sp-c)"><rect class="s1" x="-100" y="-60" width="11000" height="3560"/><rect class="s2" x="0" y="-60" width="900" height="3560"/></g><path class="q q1" d="${q1}"/><path class="q q2" d="${q2}"/></svg>`;
    setTimeout(()=>this.done(),7000)}, // it stays until the page is ready. Only a very slow connection sees the placeholders
  done(){if(this.over)return;this.over=true;setTimeout(()=>{const e=document.getElementById('splash');document.body.classList.remove('splashing');if(!e)return;e.classList.add('out');setTimeout(()=>e.remove(),900)},Math.max(0,1350-(performance.now()-this.t0)))}};

const SK=(()=>{
  const b=(w,h,s='')=>`<i class="sk" style="width:${w};height:${h};${s}"></i>`,times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
  const seen=()=>{try{const n=localStorage.getItem('skylo-count');return n===null?4:+n}catch(e){return 4}};
  const zone=()=>{try{return localStorage.getItem('skylo-zone')==='light'?'lit':''}catch(e){return ''}};
  const still=()=>{try{return localStorage.getItem('skylo-still')!=='0'}catch(e){return true}};
  const words=()=>{try{return localStorage.getItem('skylo-words')!=='0'}catch(e){return true}};
  const lean=()=>{try{return {slanted:'transform:skewX(-20deg)',lean:'transform:skewX(-10deg)',rounded:'border-radius:99px',soft:'border-radius:10px'}[localStorage.getItem('skylo-btn')||'square']||''}catch(e){return ''}};
  const pair=()=>{try{return localStorage.getItem('skylo-pair')==='1'}catch(e){return false}};
  const card=()=>`<div class="card"><i class="sk pic"></i><div class="meta">${b('72%','18px','margin-top:4px')}${b('38%','16px','margin-top:6px')}</div></div>`;
  const grid=n=>n===1?`<div class="feat" style="--n:2"><i class="sk pic"></i><i class="sk pic"></i><div class="ft">${b('80%','36px')}${b('40%','18px','margin-top:14px')}${b('100%','50px','margin-top:30px;max-width:300px')}</div></div>`:n?`<div class="grid ${n===2?'bigduo':n<4?'few':''}">${times(n,card)}</div>`:'';
  const field=(c='')=>`<div class="${c}">${b('90px','14px','margin-bottom:9px')}${b('100%','48px')}</div>`;
  const line=()=>`<div class="sk-line">${b('56px','70px')}<div>${b('70%','15px')}${b('40%','13px','margin-top:8px')}</div>${b('60px','15px')}</div>`;
  const sum=()=>`${b('46%','26px','margin-bottom:18px')}${line()}${times(3,()=>`<div class="sk-row">${b('90px','15px')}${b('70px','15px')}</div>`)}`;
  const page={
    home:()=>`<div class="hs"><section class="hero ${pair()?'pair':''} ${still()?'still':''} ${words()?'words':''}">${words()?'':'<div class="panes"><i></i><i></i></div>'}${still()?'':`<div class="biglogo">${word()}</div>`}<div class="wrap">${words()?b('min(80%,520px)','clamp(80px,11cqi,170px)','margin-bottom:28px'):''}<div class="btns">${b('150px','50px',lean())}${b('150px','50px',lean())}</div></div></section></div>${seen()?`<section class="wrap sec">${b('180px','34px','margin-bottom:30px')}${grid(Math.min(4,seen()))}</section>`:''}`,
    shop:()=>`<section class="shead"><div class="wrap">${b('min(70%,420px)','clamp(34px,5cqi,62px)')}<div class="chips" style="padding-block:14px;gap:0 30px">${times(2,()=>b('56px','16px'))}</div></div></section><section class="wrap sec first">${seen()>3?`<div class="filters">${times(3,()=>`<div>${b('44px','13px','margin-bottom:8px')}${b('140px','48px')}</div>`)}</div>`:''}${grid(Math.min(8,seen()||4))}</section>`,
    product:()=>`<section class="stage"><div class="gal"></div><div class="pi">${b('70px','15px')}${b('80%','36px','margin:12px 0')}${b('110px','22px')}${b('120px','44px','margin-top:26px')}</div><div class="pb"><div class="sizes">${times(4,()=>b('56px','48px'))}</div>${b('100%','50px','margin-top:26px')}${b('100%','50px','margin-top:10px')}</div></section>`,
    checkout:()=>`<section class="wrap check"><div>${b('240px','46px','margin-bottom:30px')}<div class="sk-form">${field('w2')}${field()}${field()}${field()}${field()}${field('w2')}</div></div><aside class="sumbox"><div id="sum">${sum()}</div>${b('100%','74px','margin-top:26px')}${b('100%','58px','margin-top:18px')}</aside></section>`,
    order:()=>`<section class="done"><div class="wrap">${b('min(80%,460px)','clamp(36px,5cqi,68px)')}${b('min(90%,380px)','18px','margin-top:20px')}<div class="sk-steps">${times(4,()=>b('100%','12px','transform:skewX(-24deg)'))}</div></div></section><section class="wrap sec first two"><div class="obox">${sum()}</div><div>${b('160px','22px')}${b('70%','15px','margin-top:14px')}${b('60%','15px','margin-top:9px')}</div></section>`,
    text:()=>`<section class="wrap sec">${b('min(70%,420px)','clamp(34px,4.4cqi,54px)','margin-bottom:30px')}${times(5,i=>b(['92%','86%','95%','78%','50%'][i],'16px','margin-bottom:13px;max-width:640px'))}</section>`};
  const kind=h=>h===''||h==='home'?'home':h.startsWith('shop')?'shop':h.startsWith('product-')?'product':h==='checkout'?'checkout':'text';
  const word=()=>`<svg class="logo" viewBox="${LOGO.word.box}" aria-hidden="true"><path fill="var(--sky)" fill-rule="evenodd" d="${LOGO.word.a}"/><path fill="var(--sky)" d="${LOGO.word.b}"/></svg>`;
  const hide=x=>`<div class="skel" aria-hidden="true">${x}</div>`;
  const table=(n,img)=>`<section class="pn">${times(n,()=>`<div class="sk-tr">${img?b('46px','57px'):''}<div>${b('46%','15px')}${b('28%','12px','margin-top:7px')}</div>${b('70px','15px')}${b('74px','24px','border-radius:99px')}</div>`)}</section>`;
  const head=(n=1)=>`<div class="ah">${b('190px','32px')}<div>${times(n,()=>b('130px','44px'))}</div></div>`,form=n=>`<section class="pn">${b('150px','20px','margin-bottom:20px')}<div class="sk-form">${times(n,()=>field())}</div></section>`;
  return {order:()=>hide(page.order()),
    shop(h){const k=kind(h);return `<div class="shop skel ${zone()} ${k==='home'?'at-home':k==='product'?'at-piece':''}" aria-hidden="true"><header class="top"><div class="wrap"><span class="home">${word()}</span><nav>${times(2,()=>b('70px','15px'))}</nav><span class="tools" style="gap:18px;margin:0">${times(2,()=>b('24px','24px'))}</span></div></header><main>${k==='home'?'':'<div class="wrap backbar"></div>'}${page[k]()}</main></div>`},
    admin(h){
      if(h==='admin-customise')return hide(`<div class="cz"><div class="cpan">${b('150px','32px','margin-bottom:22px')}${times(7,()=>b('100%','48px','margin-bottom:12px'))}</div><div class="cprev">${b('220px','44px')}${b('100%','100%','flex:1')}</div></div>`);
      if(/^admin-(order|product|customer)-/.test(h))return hide(`${head()}<div class="duo"><div>${form(6)}</div><div>${form(3)}</div></div>`);
      if(h==='admin-settings'||h==='admin-discounts')return hide(head(0)+form(8));
      if(h==='admin-orders'||h==='admin-products'||h==='admin-customers')return hide(head()+`<div class="bar2">${b('340px','48px','max-width:100%')}</div>`+table(7,h==='admin-products'));
      return hide(head()+`<div class="kp">${times(4,()=>`<div>${b('70px','14px')}${b('110px','32px','margin-top:10px')}${b('130px','12px','margin-top:12px')}</div>`)}</div><section class="pn">${b('150px','20px','margin-bottom:22px')}<div class="sk-bars">${times(14,i=>b('100%',[38,62,48,80,56,34,70,92,60,44,76,52,84,66][i]+'%'))}</div></section>${table(4)}`)}}
})();
Splash.start();
// The shop asks for its settings and products straight away with two plain requests, while the large Firebase file is still loading.
// The live connection can take several seconds on a first visit; it takes over once it is up (main.js).
const Early=document.body.classList.contains('is-shop')&&!LOCAL?(()=>{
  const at=`https://firestore.googleapis.com/v1/projects/${FIREBASE.projectId}/databases/(default)/documents`;
  const val=v=>'mapValue' in v?map(v.mapValue.fields):'arrayValue' in v?(v.arrayValue.values||[]).map(val):'integerValue' in v?+v.integerValue:'doubleValue' in v?+v.doubleValue:'nullValue' in v?null:'timestampValue' in v?Date.parse(v.timestampValue):Object.values(v)[0];
  const map=f=>Object.fromEntries(Object.entries(f||{}).map(([k,v])=>[k,val(v)])),get=(u,o)=>fetch(at+u,o).then(r=>r.ok?r.json():Promise.reject(r.status));
  return Promise.all([get('/settings/store').then(d=>map(d.fields)),
    get(':runQuery',{method:'POST',headers:{'content-type':'text/plain'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'products'}],where:{fieldFilter:{field:{fieldPath:'visible'},op:'EQUAL',value:{booleanValue:true}}}}})})
      .then(a=>a.filter(x=>x.document).map(x=>({...map(x.document.fields),id:x.document.name.split('/').pop()})))]).catch(()=>null)})():null;
if(!document.body.classList.contains('is-admin'))document.getElementById('app').innerHTML=SK.shop(decodeURIComponent(location.hash.slice(1)));
