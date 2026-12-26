// Sign-in, first-time setup, live data, routing and events for the admin website.
let last='',ready=false,stops=[];
const gate=(b,w='')=>{Splash.done();$('#app').innerHTML=`<div class="gate ${w}">${b}</div>`};
const GOV=['Cairo','Giza','Alexandria','Qalyubia','Sharqia','Dakahlia','Gharbia','Monufia','Beheira','Kafr El Sheikh','Damietta','Port Said','Ismailia','Suez','Faiyum','Beni Suef','Minya','Asyut','Sohag','Qena','Luxor','Aswan','Red Sea','Matrouh','North Sinai','South Sinai','New Valley'];
const skylo=()=>logo('word',0,{brand:{name:'Skylo'}});
function login(msg=''){gate(`<form data-form="login">${skylo()}<h1>Sign in</h1><div class="af"><label for="li-mail">Email</label><input id="li-mail" type="email" autocomplete="username" required></div><div class="af"><label for="li-pass">Password</label><input id="li-pass" type="password" autocomplete="current-password" required></div>${msg?`<p class="err" role="alert">${esc(msg)}</p>`:''}<button class="ab pri">Sign in</button><button type="button" class="tl" data-act="resetpw">Forgot your password?</button></form>`)}
async function doLogin(){const m=$('#li-mail').value.trim();document.body.classList.add('busy');try{await FB.signInWithEmailAndPassword(auth,m,$('#li-pass').value)}catch(e){login({'auth/too-many-requests':'Too many tries. Wait a few minutes and try again.','auth/network-request-failed':'No connection. Check your internet and try again.','auth/configuration-not-found':'Sign-in is not switched on in Firebase yet.','auth/operation-not-allowed':'Email sign-in is not switched on in Firebase yet.'}[e.code]||'That email and password do not match.');$('#li-mail').value=m}finally{document.body.classList.remove('busy')}}
function setup(){const f=(id,l,t='text',x='')=>`<div class="af"><label for="su-${id}">${l}</label><input id="su-${id}" type="${t}" ${x}></div>`;
  gate(`<form data-form="setup">${skylo()}<h1>Set up your shop</h1><p>Your shop is empty. Fill in the basics and you can start adding products. You can change all of it later.</p><div class="g2">${f('phone','Phone customers can call','tel')}${f('wa','WhatsApp number','tel')}${f('mail','Contact email','email')}${f('insta','Instagram name')}${f('fee','Delivery fee (LE)','number','min="0" required')}${f('free','Free delivery above (LE)','number','min="0" placeholder="Leave empty for none"')}</div><button class="ab pri">Create my shop</button></form>`,'wide')}
function doSetup(){return busy(async()=>{const v=i=>$('#su-'+i).value.trim(),fee=Math.max(0,+v('fee')||0);
  const s={brand:{name:'Skylo',logo:'',logoDark:''},look:{sky:'#A9D6F5',midnight:'#0E1B3D',aqua:'#2DE8C4',page:'#FFFFFF',font:'Archivo',buttons:'slanted'},announce:{on:false,text:''},shopUrl:'',categories:[],sizeGuide:[],pages:[],footer:{about:''},
    menu:[{label:'All products',to:'shop'},{label:'New in',to:'shop-new'},{label:'Sale',to:'shop-sale'}],
    sections:[{id:'s1',type:'hero',on:true,title:'Everyday streetwear by Skylo',text:'',button:'Shop new in',to:'shop-new',button2:'All products',to2:'shop',image:null,product:''},{id:'s2',type:'facts',on:true,title:'Buying facts',items:''},{id:'s3',type:'products',on:true,title:'New in',source:'new',count:4},{id:'s4',type:'categories',on:true,title:'Shop by category'},{id:'s5',type:'banner',on:true,title:'',text:'',button:'See it',to:'',image:null,product:''},{id:'s6',type:'products',on:true,title:'More from Skylo',source:'all',count:8,skip:true},{id:'s7',type:'questions',on:true,title:'Before you order',items:''},{id:'s8',type:'newsletter',on:true,title:'Hear about new pieces first',text:'',button:'Sign me up'}],
    contact:{phone:v('phone'),whatsapp:v('wa'),email:v('mail'),address:'',instagram:v('insta').replace(/^@/,''),tiktok:'',facebook:''},
    delivery:{freeOver:+v('free')||0,zones:GOV.map(name=>({name,fee,days:''}))},fees:Object.fromEntries(GOV.map(n=>[n,fee])),payments:{cod:true,instapay:false,instapayHandle:''}};
  const b=FB.writeBatch(db);b.set(FB.doc(db,'settings','store'),s);const c=await FB.getDoc(FB.doc(db,'counters','orders'));if(!c.exists())b.set(FB.doc(db,'counters','orders'),{n:1000});await b.commit();location.hash='admin';toast('Your shop is ready. Add your first product.')})}
function render(keep){
  if(!ready)return;const h=decodeURIComponent(location.hash.slice(1))||'admin',app=$('#app'),y=scrollY,a=document.activeElement,fid=keep&&a?.id,sel=fid&&a.selectionStart,cf=keep&&$('.cform')?.scrollTop;
  document.body.style.cssText=themeVars(S());app.innerHTML=adminHTML(h);if(loaded())adminAfter(h);if(!keep)$('.bars')?.classList.add('go');
  if(keep){scrollTo(0,y);if(cf&&$('.cform'))$('.cform').scrollTop=cf;const e=fid&&document.getElementById(fid);if(e){e.focus({preventScroll:true});try{e.setSelectionRange(sel,sel)}catch(x){}}}else if(last!==h)scrollTo(0,0);last=h}
// New data arrived: redraw lists and stats, but never a form someone is filling in
function fresh(){if(!ready)return;const h=last;if(/^admin-(product-|customise|settings|discounts)/.test(h)&&(adm.edit||adm.draft))return;if(document.activeElement?.matches('textarea'))return;const first=!fresh.on&&loaded();if(first)fresh.on=true;render(!first)}
const stop=()=>{stops.forEach(f=>f());stops=[];stopOrders?.();stopOrders=null;ready=false};
let stopOrders;
function watchOrders(){stopOrders?.();let first=true;stopOrders=FB.onSnapshot(FB.query(FB.collection(db,'orders'),FB.orderBy('at','desc'),FB.limit(Store.max)),q=>{
  if(!first&&!q.metadata.fromCache)q.docChanges().filter(c=>c.type==='added'&&c.doc.data().status==='new'&&toMs(c.doc.data().at)>Date.now()-6e5).forEach(c=>toast(`New order ${c.doc.id}, ${LE(c.doc.data().total)}`));
  if(!q.metadata.fromCache)first=false;Store.data.orders=q.docs.map(d=>{const o=d.data({serverTimestamps:'estimate'});return {...o,at:toMs(o.at)}});Store.got.orders=true;fresh()},lost)}
const lost=e=>{console.error(e);if(!loaded()&&ready){['products','orders','subscribers','codes'].forEach(k=>Store.got[k]=true);render()}if(auth.currentUser)toast('The live connection stopped. Refresh the page.')};
async function begin(u){Store.user=u;Store.got={};fresh.on=false;$('#app').innerHTML=adminHTML(decodeURIComponent(location.hash.slice(1))||'admin');Splash.done();
  try{await FB.getDocsFromServer(FB.query(FB.collection(db,'orders'),FB.limit(1)))}catch(e){
    if(e.code!=='permission-denied')return gate(`<div class="box">${skylo()}<h1>We cannot reach the database</h1><p>Check your connection, then refresh this page.</p><button class="ab" data-act="signout">Sign out</button></div>`);
    return gate(`<div class="box">${skylo()}<h1>This account cannot open the admin</h1><p>${esc(u.email)} is not the owner in the database rules, or the rules have not been published yet.</p><button class="ab" data-act="signout">Sign out</button></div>`)}
  const L=(q,f)=>stops.push(FB.onSnapshot(q,f,lost));
  L(FB.query(FB.collection(db,'products')),q=>{Store.data.products=q.docs.map(d=>({...d.data(),id:d.id})).sort((a,b)=>a.created-b.created);Store.got.products=true;fresh()});
  L(FB.query(FB.collection(db,'subscribers'),FB.orderBy('at','desc'),FB.limit(500)),q=>{Store.data.subscribers=q.docs.map(d=>({...d.data(),at:toMs(d.data().at)}));Store.got.subscribers=true;fresh()});
  L(FB.collection(db,'codes'),q=>{Store.data.codes=q.docs.map(d=>({...d.data(),code:d.id}));Store.got.codes=true;fresh()});watchOrders();
  L(FB.doc(db,'settings','store'),d=>{if(!d.exists()){if(d.metadata.fromCache)return;ready=false;return setup()}Store.data.settings=d.data();if(!ready){ready=true;fresh.on=loaded();render()}else fresh()})}
addEventListener('hashchange',()=>{closeAll();render()});
addEventListener('beforeunload',e=>{if(adm.dirty)e.preventDefault()});
document.addEventListener('click',e=>{
  if(e.target.matches('dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();return}
  const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const fn=b.dataset.act==='close'?closeAll:adminAct[b.dataset.act];if(!fn)return;if(b.tagName!=='A'&&b.dataset.act!=='go')e.preventDefault();fn(b,e)});
document.addEventListener('submit',e=>{e.preventDefault();adminForm[e.target.dataset.form]?.(e.target)});
document.addEventListener('input',e=>adminInput(e.target,e));document.addEventListener('change',e=>adminChange(e.target,e));
{const app=connect();auth=FB.getAuth(app);if(LOCAL)FB.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
 FB.onAuthStateChanged(auth,u=>{stop();if(u)begin(u);else{Store.user=null;Store.data={settings:null,products:[],orders:[],subscribers:[],codes:[]};adm.edit=adm.draft=null;adm.dirty=false;document.body.style.cssText='';login()}})}
