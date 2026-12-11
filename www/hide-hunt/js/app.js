const $=id=>document.getElementById(id);
const T={
uk:{join:'Приєднатись до гри',host:'Створити гру',name:'Твоє ім’я',codeJ:'ВВЕДИ КОД',codeH:'ПРИДУМАЙ КОД',next:'Далі',back:'Назад',nameErr:'Введи ім’я',codeErr:'Код мінімум 3 символи',nf:'Кімнату з таким кодом не знайдено',taken:'Цей код уже зайнятий, придумай інший',lobby:'Лобі',zone:'Зона гри',custom:'Свій',m:'м',drag:'Перетягуй імена між командами. Хост може торкнутись імені, щоб вигнати гравця.',hiders:'Hide',seekers:'Hunt',hostTag:'хост',start:'Почати гру',soon:'Далі зробимо сам процес гри: GPS, радар і пошук.',leave:'Вийти',closed:'Хост закрив кімнату',demo:'Демо-режим: лише цей пристрій',saveErr:'Не вдалося зберегти зміни',drawT:'Малюємо зону',drawH:'Торкайся карти, щоб ставити кути зони. Кут можна перетягувати, торкнись кута, щоб видалити.',undo:'Скасувати',clear:'Стерти',done:'Готово',cancel:'Відміна',minPts:'Постав щонайменше 3 точки',area:'Площа',gpsBtn:'Дозволити GPS',gpsOn:'GPS працює',gpsOff:'GPS недоступний на цьому пристрої',gpsDeny:'Доступ до GPS заборонено. Дозволь його в налаштуваннях.',permT:'Точна геолокація',permP:'Hide Hunt використовує твою точну геолокацію (GPS), щоб показувати зону гри та надсилати твою позицію у грі. Під час гри мисливці можуть на кілька секунд побачити приблизне місце твого знаходження.',allow:'Дозволити геолокацію',skip:'Не зараз',show:'Показати',showing:'Показуємо',shown:'Мисливці щойно побачили твою приблизну геолокацію!',endGame:'Завершити гру',gHide:'Ти ховаєшся',gHunt:'Ти шукаєш',waitGps:'Чекаємо GPS…',outside:'Ти поза зоною гри!',needGps:'Увімкни GPS і дозволь доступ до геолокації, щоб почати гру',dur:'Тривалість раунду',min:'хв',timeUp:'Час вийшов!',needJoin:'Дозволь доступ до геолокації, щоб створити або приєднатись до гри'},
en:{join:'Join Game',host:'Host Game',name:'Your name',codeJ:'ENTER CODE',codeH:'CREATE CODE',next:'Next',back:'Back',nameErr:'Enter your name',codeErr:'Code needs at least 3 characters',nf:'No room found with this code',taken:'This code is already taken, pick another',lobby:'Lobby',zone:'Game zone',custom:'Custom',m:'m',drag:'Drag names between teams. The host can tap a name to kick a player.',hiders:'Hide',seekers:'Hunt',hostTag:'host',start:'Start game',soon:'Next we will build the game itself: GPS, radar and searching.',leave:'Leave',closed:'The host closed the room',demo:'Demo mode: this device only',saveErr:'Could not save changes',drawT:'Draw the zone',drawH:'Tap the map to place zone corners. Drag a corner to move it, tap a corner to remove it.',undo:'Undo',clear:'Clear',done:'Done',cancel:'Cancel',minPts:'Place at least 3 points',area:'Area',gpsBtn:'Allow GPS',gpsOn:'GPS is on',gpsOff:'GPS is not available on this device',gpsDeny:'GPS access was denied. Allow it in settings.',permT:'Precise location',permP:'Hide Hunt uses your precise GPS location to show the game zone and to send your position during the game. While playing, hunters can briefly see your approximate location.',allow:'Allow location',skip:'Not now',show:'Show',showing:'Showing',shown:'The hunters just saw your approximate location!',endGame:'End game',gHide:'You are hiding',gHunt:'You are hunting',waitGps:'Waiting for GPS…',outside:'You are outside the zone!',needGps:'Turn on GPS and allow location access to start the game',dur:'Round time',min:'min',timeUp:'Time’s up!',needJoin:'Allow location access to host or join a game'}};
let lang='en';try{lang=localStorage.getItem('hh_lang')||'en'}catch(e){}
T.uk.catchBtn='Знайшов';T.uk.pickT='Кого ти знайшов?';T.uk.noHiders='Немає кого ловити';T.uk.askT='{n} каже, що знайшов тебе. Це правда?';T.uk.yes='Так';T.uk.no='Ні';T.uk.sent='Запит надіслано: {n}';T.uk.denied='{n} відхилив запит';T.uk.caughtBan='знайдений!';T.uk.caughtSelf='Тебе знайшли. Ти поза грою';
T.en.catchBtn='Found';T.en.pickT='Who did you find?';T.en.noHiders='No one left to catch';T.en.askT='{n} says they found you. Is that true?';T.en.yes='Yes';T.en.no='No';T.en.sent='Request sent: {n}';T.en.denied='{n} denied the request';T.en.caughtBan='was found!';T.en.caughtSelf='You were found. You are out';
T.uk.win='Ваша команда перемогла!';T.uk.lose='Ваша команда програла';T.uk.resS='Усіх хайдерів знайдено';T.uk.resH='Час вийшов, а хайдери лишились непійманими';T.uk.endQ='Ви впевнені, що хочете завершити гру?';T.uk.ok='Добре';
T.en.win='Your team won!';T.en.lose='Your team lost';T.en.resS='All hiders were found';T.en.resH='Time ran out and hiders were not all found';T.en.endQ='Are you sure you want to end the game?';T.en.ok='OK';
T.uk.kickQ='Вигнати {n} з лобі?';T.uk.kick='Вигнати';T.uk.kicked='Тебе вигнали з кімнати';
T.en.kickQ='Kick {n} from the lobby?';T.en.kick='Kick';T.en.kicked='You were kicked from the room';
T.uk.freeze='Заморозити';T.uk.frozenT='Заморожено';T.uk.frozenBan='Тебе заморозили! Не рухайся!';
T.en.freeze='Freeze';T.en.frozenT='Frozen';T.en.frozenBan='You are frozen! Do not move!';
T.uk.noCompass='Компас недоступний. Стрілка з’явиться, коли ти почнеш іти.';T.en.noCompass='Compass not available. The arrow appears once you start walking.';
T.uk.themeL='Світла тема';T.uk.themeD='Темна тема';T.en.themeL='Light theme';T.en.themeD='Dark theme';
T.uk.srT='Радіус кола при Show';T.uk.leftZone='Ти покинув зону! Повернись, або програєш автоматично через';T.uk.lostSelf='Ти програв: вийшов із зони';T.uk.lostBan='покинув зону й програв';
T.en.srT='Show circle radius';T.en.leftZone='You left the zone! Come back or you lose automatically in';T.en.lostSelf='You lost: left the zone';T.en.lostBan='left the zone and lost';
T.uk.warnZone='До межі зони {n} м. Тут можна бути, але не йди далі: вийдеш із зони й програєш.';T.en.warnZone='{n} m to the zone edge. You can stay here, but don’t go further: leaving the zone means you lose.';
const t=k=>T[lang][k];
function applyLang(){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));
  document.querySelectorAll('[data-p]').forEach(e=>e.placeholder=t(e.dataset.p));
  $('code').placeholder=t(mode==='join'?'codeJ':'codeH');
  $('etitle').textContent=t(mode==='join'?'join':'host');
  if(storeIsLocal)$('mode').textContent=t('demo');
  themeUI();
  if(room)render();
}
let theme=null;try{theme=localStorage.getItem('hh_theme')}catch(e){}
if(!theme)theme='dark';
if(theme)document.documentElement.dataset.theme=theme;
const isDark=()=>theme?theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
function mapTheme(m){
  if(!m||!m.ready)return;const d=isDark();
  if(document.documentElement.classList.contains('bnd')){m.setPaintProperty('bg','background-color','#1a0505');m.setPaintProperty('w','fill-color','#000');m.setPaintProperty('r','line-color','#a31515');return}
  m.setPaintProperty('bg','background-color',d?'#161e26':'#eef1f4');
  m.setPaintProperty('w','fill-color',d?'#0c1217':'#cfdae4');
  m.setPaintProperty('r','line-color',d?'#68788a':'#a9b4bf');
}
function themeUI(){$('thBtn').textContent=t(isDark()?'themeL':'themeD')}
$('thBtn').onclick=()=>{
  theme=isDark()?'light':'dark';document.documentElement.dataset.theme=theme;
  try{localStorage.setItem('hh_theme',theme)}catch(e){}
  $('lang').classList.remove('on');themeUI();mapTheme(dmap);mapTheme(gmap);
};
$('gear').onclick=()=>$('lang').classList.toggle('on');
document.querySelectorAll('#lang button[data-l]').forEach(b=>b.onclick=()=>{
  lang=b.dataset.l;try{localStorage.setItem('hh_lang',lang)}catch(e){}
  $('lang').classList.remove('on');applyLang();
});
function toast(m){const e=$('toast');e.textContent=m;e.style.display='block';clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',2800)}

const TEST_MODE=true; // true = можна входити без GPS (для тесту). Для справжньої гри постав false
const gpsOk=()=>TEST_MODE||!!gpos;
const PRESETS=[150,350,500];
const me={id:Math.random().toString(36).slice(2,10),name:'',host:false};
let code='',room=null,unsub=null,store=null,mode='host',storeIsLocal=true,seen=false,dragging=false,lastS='';

// ---- сховище: спільна база (db) або локальна демо-пам’ять ----
const mem={},listeners={};
const local={
  async get(c){return mem[c]?JSON.parse(JSON.stringify(mem[c])):null},
  async set(c,d){mem[c]=JSON.parse(JSON.stringify(d));(listeners[c]||[]).forEach(f=>f(mem[c]))},
  async del(c){delete mem[c];(listeners[c]||[]).forEach(f=>f(null))},
  sub(c,f){(listeners[c]=listeners[c]||[]).push(f);f(mem[c]||null);return()=>{listeners[c]=listeners[c].filter(x=>x!==f)}}
};
store=local;
// ---- Firebase (спільна база для гри на різних телефонах) ----
const FIREBASE_CONFIG={apiKey:"AIzaSyBH6YrBOgn0KWoDP8LGTImso0fvcYy8RqI",authDomain:"hide-hunt-409f8.firebaseapp.com",projectId:"hide-hunt-409f8",storageBucket:"hide-hunt-409f8.firebasestorage.app",messagingSenderId:"211485619450",appId:"1:211485619450:web:8e87cf704641d39678c543"};
function initFirebase(){
  try{
    if(window.firebase&&FIREBASE_CONFIG.apiKey&&FIREBASE_CONFIG.apiKey!=="PASTE_HERE"){
      firebase.initializeApp(FIREBASE_CONFIG);
      const f=firebase.firestore();
      f.settings({experimentalAutoDetectLongPolling:true,merge:true});
      return f;
    }
  }catch(e){console.error(e)}
  return null;
}
(async()=>{
  try{
    const db=initFirebase();
    if(db){
      storeIsLocal=false;
      store={
        async get(c){const s=await db.doc('rooms/'+c).get();return s.exists?s.data():null},
        async set(c,d){await db.doc('rooms/'+c).set(d)},
        async del(c){await db.doc('rooms/'+c).delete()},
        sub(c,f){return db.doc('rooms/'+c).onSnapshot(s=>f(s.exists?s.data():null))}
      };
      $('mode').textContent='';
    }
  }catch(e){}
  applyLang();
})();

const shp=r=>{try{return r&&r.shape&&r.shape.j?JSON.parse(r.shape.j):null}catch(e){return null}};
const hbm=(x,y)=>{const o={...(x||{})};Object.entries(y||{}).forEach(([k,v])=>{if(!(o[k]>=v))o[k]=v});return o};
function merge(a,b){
  const z=(b.zt||0)>(a.zt||0)?b:a,pick=k=>{const x=a[k],y=b[k];return !x?y:!y?x:((y.t||0)>(x.t||0)?y:x)},out={host:a.host||b.host,radius:z.radius,custom:z.custom,shape:z.shape||null,zt:z.zt||0,dur:z.dur||30,sr:z.sr||70,game:pick('game')||null,show:pick('show')||null,req:pick('req')||null,frz:pick('frz')||null,hb:hbm(a.hb,b.hb),players:{}};
  const ids=new Set([...Object.keys(a.players||{}),...Object.keys(b.players||{})]);
  ids.forEach(id=>{const p=(a.players||{})[id],q=(b.players||{})[id];out.players[id]=!p?q:!q?p:((q.t||0)>(p.t||0)?q:p)});
  return out;
}
function show(id){if(id!=='home'&&window.hzReset)hzReset();document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));document.documentElement.classList.toggle('home',id==='home'||id==='perm');try{sndUI()}catch(e){}}
const needG=()=>{toast(t('needJoin'));startGps()};
$('bJoin').onclick=()=>{if(!gpsOk())return needG();openEntry('join')};
$('bHost').onclick=()=>{if(!gpsOk())return needG();openEntry('host')};
$('back').onclick=()=>show('home');
function openEntry(m){mode=m;$('err').textContent='';applyLang();show('entry')}

$('go').onclick=async()=>{
  const n=$('name').value.trim(),c=$('code').value.trim().toUpperCase();
  if(!n){$('err').textContent=t('nameErr');return}
  if(c.length<3){$('err').textContent=t('codeErr');return}
  me.name=n;
  try{
    let ex=await store.get(c);
    if(ex&&deadRoom(ex)){try{await store.del(c)}catch(e){}ex=null}
    if(mode==='join'){
      if(!ex){$('err').textContent=t('nf');return}
      code=c;me.host=false;room=ex;
      ex.players[me.id]={name:n,team:'h',t:Date.now()};ex.hb=ex.hb||{};ex.hb[me.id]=Date.now();await store.set(c,ex);
    }else{
      if(ex){$('err').textContent=t('taken');return}
      code=c;me.host=true;
      room={host:me.id,radius:350,custom:false,shape:null,zt:0,hb:{[me.id]:Date.now()},players:{[me.id]:{name:n,team:'h',t:Date.now()}}};
      await store.set(c,room);
    }
  }catch(e){$('err').textContent=t('saveErr');return}
  $('lcode').textContent=code;seen=false;show('lobby');startGps();clearInterval(hbTimer);hbTimer=setInterval(hbTick,30000);
  unsub&&unsub();
  unsub=store.sub(code,d=>{
    if(d){seen=true;if(dragging)return;const m=room?merge(room,d):d;const sj=JSON.stringify(m);if(sj===lastS)return;lastS=sj;room=m;setTimeout(syncGame,0);
      
      render();
    }else if(seen&&!me.host){toast(t('closed'));goHome()}
  });
  render();
};

function goHome(){$('frz').style.display='none';clearInterval(hbTimer);stopGps();sensStop();musicStop();$('seen').style.display='none';outSince=0;oobHide();clearInterval(gtimer);clearInterval(ptimer);unsub&&unsub();unsub=null;room=null;code='';seen=false;show('home')}

async function mutate(fn){
  if(!room)return;
  const next=JSON.parse(JSON.stringify(room));fn(next);room=next;render();syncGame();
  try{
    let cur=await store.get(code);
    if(!cur){if(!me.host)return;cur=next}else cur=merge(cur,next);
    await store.set(code,cur);
  }catch(e){toast(t('saveErr')+' ('+((e&&(e.code||e.message))||'?')+')')}
}

function render(){
  if(!room||!$('lobby').classList.contains('on'))return;
  const r=room.radius,S=room.custom?shp(room):null,sh=S&&S.pts;
  $('zc').style.display=sh?'none':'flex';$('zp').style.display=sh?'block':'none';
  if(sh){drawPrev(S);$('zl').textContent=t('area')+': '+areaTxt(S)}
  else{const sz=Math.round(60+r/500*50);$('zc').style.width=$('zc').style.height=sz+'px';$('zc').textContent=r+' '+t('m');$('zl').textContent=''}
  const ch=$('chips');ch.innerHTML='';
  PRESETS.forEach(p=>ch.appendChild(chip(p+' '+t('m'),!sh&&r===p,()=>setZone(p))));
  ch.appendChild(chip(t('custom'),!!sh,openDraw));
  $('th').innerHTML='';$('ts').innerHTML='';
  Object.entries(room.players).forEach(([id,p])=>{if(p.left)return;
    if(id!==me.id&&room.hb&&room.hb[id]&&Date.now()-room.hb[id]>90000)return;
    const d=document.createElement('div');
    const mov=me.host||id===me.id;
    d.className='pl'+(id===me.id?' me':'')+(mov?' mov':'');
    d.textContent=p.name;
    if(id===room.host){const s=document.createElement('small');s.textContent='('+t('hostTag')+')';d.appendChild(s)}
    if(mov)d.addEventListener('pointerdown',e=>startDrag(e,id,p.name));
    $(p.team==='h'?'th':'ts').appendChild(d);
  });
  $('start').style.display=me.host?'block':'none';$('dv').textContent=(room.dur||30)+' '+t('min');$('dM').disabled=$('dP').disabled=$('sM').disabled=$('sP').disabled=!me.host;$('sv').textContent=(room.sr||70)+' '+t('m');
}
function chip(txt,sel,f){
  const b=document.createElement('button');b.type='button';
  b.className='chip'+(sel?' sel':'');b.textContent=txt;
  b.disabled=!me.host;b.addEventListener('click',f);return b;
}
const setZone=r=>mutate(x=>{x.radius=r;x.custom=false;x.shape=null;x.zt=Date.now()});
// ---- малювання своєї зони ----
let dpts=[],dview=1000,dorig=null;const VIEWS=[300,600,1000,2000,4000];
function areaM(p){let a=0;for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];a+=p[i][0]*q[1]-q[0]*p[i][1]}return Math.abs(a)/2}
function areaTxt(sh){const a=areaM(sh.pts);return a>=100000?(a/1e6).toFixed(2)+' km²':Math.round(a)+' m²'}
function drawPrev(sh){
  const cv=$('zp'),c=cv.getContext('2d'),W=cv.width,H=cv.height,p=sh.pts;
  c.clearRect(0,0,W,H);
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);
  const s=Math.min((W-30)/Math.max(1,maxx-minx),(H-30)/Math.max(1,maxy-miny));
  const ox=W/2-(minx+maxx)/2*s,oy=H/2+(miny+maxy)/2*s;
  c.beginPath();p.forEach((q,i)=>{const x=ox+q[0]*s,y=oy-q[1]*s;i?c.lineTo(x,y):c.moveTo(x,y)});c.closePath();
  c.fillStyle='rgba(232,89,12,.3)';c.fill();c.strokeStyle='#e8590c';c.lineWidth=4;c.stroke();
}
let gpos=null,gwatch=null;
function stopGps(){try{if(gwatch!==null&&gwatch!==-1)navigator.geolocation.clearWatch(gwatch)}catch(e){}gwatch=null}
function autoStop(){const c=document.querySelector('.scr.on'),sc=c&&c.id;if(sc==='perm'||sc==='home'||sc==='entry'||(sc==='lobby'&&!me.host))stopGps()}
function startGps(){
  if(!navigator.geolocation){$('gst').textContent=t('gpsOff');return}
  if(gwatch!==null)return;
  const go=hi=>{
    gwatch=navigator.geolocation.watchPosition(p=>{
      gpos={lat:p.coords.latitude,lon:p.coords.longitude,acc:p.coords.accuracy};
      if(p.coords.heading!=null&&!isNaN(p.coords.heading)&&p.coords.speed>0.8){lastGpsHd=p.coords.heading;if(relH!=null&&!gotAbs)relOff=(lastGpsHd-relH+360)%360}
      if(!dorig&&!dpts.length)dorig={lat:gpos.lat,lon:gpos.lon};
      $('gst').textContent=t('gpsOn')+' ±'+Math.round(gpos.acc)+' '+t('m');
      if($('draw').classList.contains('on'))drawCv();
      autoStop();
    },e=>{
      navigator.geolocation.clearWatch(gwatch);
      if(e.code===1){gwatch=null;$('gst').textContent=t('gpsDeny');return}
      gwatch=-1;$('gst').textContent=t('waitGps');
      setTimeout(()=>{gwatch=null;go(false)},1500);
    },{enableHighAccuracy:hi,maximumAge:5000,timeout:hi?15000:30000});
  };
  go(true);
}

const KR=Math.PI/180*6371000;
const m2ll=(x,y,o)=>[o.lon+x/(KR*Math.cos(o.lat*Math.PI/180)),o.lat+y/KR];
const ll2m=(la,lo,o)=>[Math.round((lo-o.lon)*KR*Math.cos(o.lat*Math.PI/180)),Math.round((la-o.lat)*KR)];
const circ=(la,lo,r)=>{const a=[];for(let i=0;i<=48;i++){const t=i/48*2*Math.PI;a.push(m2ll(r*Math.cos(t),r*Math.sin(t),{lat:la,lon:lo}))}return a};
const FC=f=>({type:'FeatureCollection',features:f});
const poly=ll=>ll.length>2?FC([{type:'Feature',geometry:{type:'Polygon',coordinates:[[...ll,ll[0]]]}}]):ll.length>1?FC([{type:'Feature',geometry:{type:'LineString',coordinates:ll}}]):FC([]);
const bnd=ll=>{const b=new maplibregl.LngLatBounds(ll[0],ll[0]);ll.forEach(q=>b.extend(q));return b};
// стиль: темна карта без кольорів, дороги + 3D-будинки (OpenFreeMap)
const STYLE={version:8,sources:{o:{type:'vector',url:'https://tiles.openfreemap.org/planet',attribution:'<a href="https://openfreemap.org">OpenFreeMap</a> © OpenMapTiles © OpenStreetMap'}},layers:[
{id:'bg',type:'background',paint:{'background-color':'#161e26'}},
{id:'w',type:'fill',source:'o','source-layer':'water',paint:{'fill-color':'#0c1217'}},
{id:'r',type:'line',source:'o','source-layer':'transportation',filter:['match',['get','class'],['rail','transit','ferry'],false,true],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#68788a','line-width':['interpolate',['exponential',1.5],['zoom'],10,.6,15,3,19,14]}}]};
function mkMap(el,cb){
  const m=new maplibregl.Map({container:el,style:STYLE,center:[31.5,49],zoom:5,pitch:0,maxPitch:0,fadeDuration:0,antialias:false,pixelRatio:Math.min(window.devicePixelRatio||1,1.5),attributionControl:{compact:true}});
  const initM=()=>{
    if(m.ready)return;
    m.addSource('z',{type:'geojson',data:FC([])});
    m.addLayer({id:'zf',type:'fill',source:'z',paint:{'fill-color':'#e8590c','fill-opacity':.2}});
    m.addLayer({id:'zl',type:'line',source:'z',paint:{'line-color':'#ff8a3d','line-width':4}});
    m.addSource('fz',{type:'geojson',data:FC([])});
    m.addLayer({id:'fzf',type:'fill',source:'fz',paint:{'fill-color':'#2b7de9','fill-opacity':.28}});
    m.addLayer({id:'fzl',type:'line',source:'fz',paint:{'line-color':'#5aa0ff','line-width':3}});
    m.addSource('me',{type:'geojson',data:FC([])});
    m.addLayer({id:'mea',type:'fill',source:'me',filter:['==','$type','Polygon'],paint:{'fill-color':'#1e78ff','fill-opacity':.18}});
    m.addLayer({id:'med',type:'circle',source:'me',filter:['==','$type','Point'],paint:{'circle-radius':8,'circle-color':'#1e78ff','circle-stroke-width':3,'circle-stroke-color':'#fff'}});
    m.ready=true;mapTheme(m);cb&&cb();
  };
  m.on('style.load',initM);m.on('load',initM);
  m.on('error',e=>{if(!mkMap.er){mkMap.er=1;toast('Map: '+((e&&e.error&&e.error.message)||'error'))}});
  return m;
}
const setMe=m=>{if(!m.ready||!gpos)return;m.getSource('me').setData(FC([{type:'Feature',geometry:{type:'Point',coordinates:[gpos.lon,gpos.lat]}},{type:'Feature',geometry:{type:'Polygon',coordinates:[circ(gpos.lat,gpos.lon,gpos.acc)]}}]))};
const mkEl=(c,n)=>{const d=document.createElement('div');d.className='pd';d.style.background=c;if(n){const b=document.createElement('b');b.textContent=n;d.appendChild(b)}return d};
let dmap=null,dmk=[],dcentered=false,dragT=0;
function openDraw(){
  if(!me.host)return;
  const S0=shp(room);dpts=S0&&S0.pts?S0.pts.map(q=>q.slice()):[];dorig=S0?S0.orig:null;
  if(!dorig)dpts=[];
  show('draw');startGps();dcentered=false;
  if(!window.maplibregl){toast('Map failed to load. Check internet');return}
  if(!dmap){
    dmap=mkMap($('dmap'),()=>drawCv(true));
    dmap.on('click',e=>{
      if(!dmap.ready)return;
      if(!dorig)dorig={lat:e.lngLat.lat,lon:e.lngLat.lng};
      dpts.push(ll2m(e.lngLat.lat,e.lngLat.lng,dorig));drawCv();
    });
  }else setTimeout(()=>{dmap.resize();drawCv(true)},60);
}
function drawCv(fit){
  if(!dmap||!dmap.ready)return;
  dmk.forEach(m=>m.remove());dmk=[];
  const ll=dorig?dpts.map(q=>m2ll(q[0],q[1],dorig)):[];
  dmap.getSource('z').setData(poly(ll));
  ll.forEach((p,i)=>{
    const e=document.createElement('div');e.className='pt';
    const mk=new maplibregl.Marker({element:e,draggable:true}).setLngLat(p).addTo(dmap);
    mk.on('dragend',()=>{dragT=Date.now();const a=mk.getLngLat();dpts[i]=ll2m(a.lat,a.lng,dorig);drawCv()});
    e.addEventListener('click',ev=>{ev.stopPropagation();if(Date.now()-dragT<400)return;dpts.splice(i,1);drawCv()});
    dmk.push(mk);
  });
  if(fit&&ll.length){dmap.fitBounds(bnd(ll),{padding:60,maxZoom:18});dcentered=true}
  if(gpos){
    setMe(dmap);
    if(!dcentered&&!ll.length){dmap.jumpTo({center:[gpos.lon,gpos.lat],zoom:17});dcentered=true}
  }
}
$('bU').onclick=()=>{dpts.pop();drawCv()};
$('bC').onclick=()=>{dpts=[];drawCv()};
$('bZm').onclick=()=>dmap&&dmap.zoomOut();
$('bZp').onclick=()=>dmap&&dmap.zoomIn();
$('dCancel').onclick=()=>show('lobby');
$('dDone').onclick=()=>{
  if(dpts.length<3){toast(t('minPts'));return}
  const pts=dpts.map(q=>q.slice()),orig=dorig||null,rad=Math.round(Math.max(...pts.map(q=>Math.hypot(q[0],q[1]))));
  show('lobby');mutate(x=>{x.custom=true;x.shape={j:JSON.stringify({pts,orig})};x.radius=rad;x.zt=Date.now()});
};

// ---- перетягування гравців між командами ----
function startDrag(e,id,name){
  e.preventDefault();
  dragging=true;const g=document.createElement('div');g.className='ghost';g.textContent=name;document.body.appendChild(g);
  const move=ev=>{
    g.style.left=ev.clientX+'px';g.style.top=ev.clientY+'px';
    const tm=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.team');
    document.querySelectorAll('.team').forEach(x=>x.classList.toggle('over',x===tm));
  };
  const up=ev=>{
    window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',up);
    const tm=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.team');
    dragging=false;setTimeout(render,0);g.remove();document.querySelectorAll('.team').forEach(x=>x.classList.remove('over'));
    if(Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<10){if(me.host&&id!==me.id)openKick(id,name);return}
    if(tm&&room.players[id]&&room.players[id].team!==tm.dataset.t){const nt=tm.dataset.t;mutate(x=>{if(x.players[id]){x.players[id].team=nt;x.players[id].t=Date.now()}})}
  };
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  move(e);
}

// ---- переддозвіл на GPS ----
// показуємо екран дозволу лише один раз (запам'ятовуємо вибір)
const permDone=()=>{try{localStorage.setItem('hh_perm','1')}catch(e){}};
$('pAllow').onclick=()=>{permDone();startGps();show('home')};
$('pSkip').onclick=()=>{permDone();show('home')};
(()=>{
  let asked=false;try{asked=localStorage.getItem('hh_perm')==='1'}catch(e){}
  if(asked)show('home');
  // якщо браузер уже має дозвіл на геолокацію, екран не потрібен
  try{navigator.permissions&&navigator.permissions.query({name:'geolocation'}).then(s=>{
    if(s.state==='granted'){permDone();if($('perm').classList.contains('on'))show('home');startGps()}
  }).catch(()=>{})}catch(e){}
})();

// ---- гра ----
const SHOW_MS=20000,COOL_MS=60000,FRZ_MS=15000,FRZ_COOL=90000;
let frzUntil=0,frzNext=0,lastFrzT=0;
let gtimer=null,ptimer=null,showUntil=0,lastShowT=0,nextShow=0,ended=false;
const myTeam=()=>{const p=room&&room.players[me.id];return p?p.team:'h'};
function rel(p,c){const k=Math.PI/180;return[(p.lon-c.lon)*k*6371000*Math.cos(c.lat*k),(p.lat-c.lat)*k*6371000]}
function hash(s){let h=0;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
function inside(x,y){
  const S=room.custom?shp(room):null;
  if(S&&S.pts){let ins=false;const p=S.pts;for(let i=0,j=p.length-1;i<p.length;j=i++){if((p[i][1]>y)!==(p[j][1]>y)&&x<(p[j][0]-p[i][0])*(y-p[i][1])/(p[j][1]-p[i][1])+p[i][0])ins=!ins}return ins}
  return Math.hypot(x,y)<=room.radius;
}
const WARN_M=10;
function edgeD(x,y){
  const S=room.custom?shp(room):null;
  if(S&&S.pts){let m=1e9;const p=S.pts;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1,u=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/l));m=Math.min(m,Math.hypot(x-a[0]-u*dx,y-a[1]-u*dy))}return m}
  return room.radius-Math.hypot(x,y);
}
function syncGame(){
  if(!room)return;reqSync();frzSync();kickCheck();
  const g=room.game,on=g&&g.on,cur=document.querySelector('.scr.on'),scr=cur&&cur.id;
  if(on&&(scr==='lobby'||scr==='draw'))enterGame();
  if(!on&&scr==='game')leaveGame();
  const s=room.show;
  if(on&&s&&s.t!==lastShowT){
    lastShowT=s.t;
    if(s.g===g.t){showUntil=Date.now()+SHOW_MS;nextShow=Date.now()+COOL_MS;if(myTeam()==='h'){toast(t('shown'));if(navigator.vibrate)navigator.vibrate([250,120,250])}}
  }
}
function enterGame(){
  lostSeen={};Object.entries(room.players).forEach(([id,p])=>{if(p.lost)lostSeen[id]=1;if(p.caught)lostSeen['c'+id]=1});outSince=0;
  lastShowT=room.show?room.show.t:0;lastReqT=room.req?room.req.t:0;lastFrzT=room.frz?room.frz.t:0;frzUntil=0;frzNext=0;lastPush=null;showUntil=0;ended=false;
  $('gcode').textContent=code;$('gEnd').style.display=me.host?'block':'none';
  show('game');startGps();sensStart();musicStart();
  clearInterval(gtimer);clearInterval(ptimer);
  gtimer=setInterval(gameTick,1000);ptimer=setInterval(pushPos,10000);pushPos();gameTick();
}
function leaveGame(){$('frz').style.display='none';sensStop();musicStop();if(!me.host)stopGps();$('seen').style.display='none';outSince=0;oobHide();clearInterval(gtimer);clearInterval(ptimer);show('lobby');render();showResult()}
function pushPos(){
  if(!gpos||!room||!room.game||!room.game.on)return;
  const now=Date.now();
  if(lastPush&&now-lastPush.t<30000&&Math.hypot((gpos.lat-lastPush.lat)*111320,(gpos.lon-lastPush.lon)*111320*Math.cos(gpos.lat*Math.PI/180))<6)return;
  lastPush={lat:gpos.lat,lon:gpos.lon,t:now};
  mutate(x=>{const p=x.players[me.id];if(p&&!p.lost&&!p.caught){p.lat=gpos.lat;p.lon=gpos.lon;p.t=now}});
}
let gmap=null,gmk=[],gkey='',gsig='',outSince=0,lostSeen={};
const oobHide=()=>{$('oob').style.display='none';$('warn').style.display='none'};
function gameTick(){
  if(!room||!room.game||!room.game.on)return;
  const C=room.game.c,mt=myTeam(),S=room.custom?shp(room):null;
  let msg=t('waitGps');
  Object.entries(room.players).forEach(([id,p])=>{if(p.caught&&!lostSeen['c'+id]){lostSeen['c'+id]=1;const b=$('ban');b.textContent=p.name+' '+t('caughtBan');b.style.display='block';clearTimeout(b.h);b.h=setTimeout(()=>b.style.display='none',7000)}if(p.lost&&!lostSeen[id]){lostSeen[id]=1;const b=$('ban');b.textContent=p.name+' '+t('lostBan');b.style.display='block';clearTimeout(b.h);b.h=setTimeout(()=>b.style.display='none',7000)}});
  if(window.maplibregl&&C){
    if(!gmap)gmap=mkMap($('gmap'));
    if(gmap.ready){
      const key=room.game.t+':'+(room.zt||0);
      if(gkey!==key){
        gkey=key;gsig='';gmap.resize();
        const ll=S&&S.pts?S.pts.map(q=>m2ll(q[0],q[1],C)):circ(C.lat,C.lon,room.radius);
        gmap.getSource('z').setData(poly(ll));gmap.fitBounds(bnd(ll),{padding:40});
      }
      const showing=Date.now()<showUntil,items=[],SR=room.game.sr||70;
      Object.entries(room.players).forEach(([id,p])=>{
        if(p.left)return;
        if(p.caught){if(p.caught.lat!=null)items.push(['c',p.name,p.caught.lon,p.caught.lat]);return}
        if(p.lost){items.push(['x',p.name,p.lost.lon,p.lost.lat]);return}
        if(id===me.id||p.lat==null)return;
        if(p.team===mt)items.push(['t',p.name,p.lon,p.lat]);
        else if(mt==='s'&&showing&&p.team==='h'){
          const [x,y]=rel(p,C),sd=hash(id+(room.show?room.show.t:0)),a=(sd%360)*Math.PI/180,d=(sd>>3)%Math.max(1,Math.round(SR*.7));
          const q=m2ll(x+Math.cos(a)*d,y+Math.sin(a)*d,C);items.push(['f',p.name,q[0],q[1]]);
        }
      });
      const sig=JSON.stringify(items)+mt;
      if(sig!==gsig){
        gsig=sig;gmk.forEach(m=>m.remove());gmk=[];
        const fz=[];
        items.forEach(([k,n,lo,la])=>{
          const f=k==='f';
          if(f)fz.push({type:'Feature',geometry:{type:'Polygon',coordinates:[circ(la,lo,SR)]}});
          const el=mkEl(f?'transparent':k==='x'?'#e03131':k==='c'?'#868e96':(mt==='s'?'#d9480f':'#2b7de9'),k==='x'?'✖ '+n:k==='c'?'✔ '+n:n);if(f)el.style.border='0';
          gmk.push(new maplibregl.Marker({element:el}).setLngLat([lo,la]).addTo(gmap));
        });
        gmap.getSource('fz').setData(FC(fz));
      }
      if(gpos){
        setMe(gmap);hdUpdate();
        const [ux,uy]=rel(gpos,C),inn=inside(ux,uy),mine=room.players[me.id];
        $('warn').style.display='none';
        if(mine&&mine.caught){msg=t('caughtSelf');oobHide()}
        else if(mine&&mine.lost){msg=t('lostSelf');oobHide()}
        else{
          msg=inn?t(mt==='s'?'gHunt':'gHide'):t('outside');
          if(inn){outSince=0;oobHide();const d=edgeD(ux,uy);if(d<=WARN_M){$('warn').textContent=t('warnZone').replace('{n}',Math.max(1,Math.round(d)));$('warn').style.display='block'}}
          else if(gpos.acc<=150){
            if(!outSince)outSince=Date.now();
            const left=Math.ceil(5-(Date.now()-outSince)/1000);
            if(left>0){$('oobT').textContent=t('leftZone');$('oobS').textContent=left;$('oob').style.display='flex'}
            else{outSince=0;oobHide();mutate(x=>{const p=x.players[me.id];if(p&&!p.lost){p.lost={lat:gpos.lat,lon:gpos.lon,t:Date.now()};p.t=Date.now()}})}
          }
        }
      }
    }
  }
  const gg=room.game,rem=Math.max(0,(gg.dur||30)*60000-(Date.now()-gg.t));
  const mm=Math.floor(rem/60000),ss=Math.floor(rem%60000/1000);
  $('gteam').textContent=(mt==='s'?'Hunt':'Hide')+' · '+mm+':'+String(ss).padStart(2,'0');
  if(rem<=0){msg=t('timeUp');if(me.host&&!ended){ended=true;const hl=hidersList();finishGame(!hl.length?null:hl.some(p=>!p.caught&&!p.lost)?'h':'s')}}
  else if(me.host&&!ended){const hl=hidersList(),hu=Object.values(room.players).filter(p=>p.team==='s'&&!p.left);
    if(hl.length&&hl.every(p=>p.caught||p.lost)){ended=true;finishGame('s')}
    else if(hu.length&&hu.every(p=>p.lost)){ended=true;finishGame('h')}}
  $('gmsg').textContent=msg;$('cmp').textContent=curHd()==null?t('noCompass'):'';
  const se=$('seen'),sl=showUntil-Date.now();
  if(mt==='h'&&sl>0){se.textContent=t('shown')+' ('+Math.ceil(sl/1000)+' s)';se.style.display='block'}else se.style.display='none';
  const b=$('bShow');b.style.display=mt==='s'?'block':'none';const m2=room.players[me.id];$('bCatch').style.display=(mt==='s'&&!(m2&&(m2.lost||m2.caught)))?'block':'none';
  const now2=Date.now();
  if(now2<showUntil){b.disabled=true;b.textContent=t('showing')+' '+Math.ceil((showUntil-now2)/1000)+' s'}
  else if(now2<nextShow){b.disabled=true;b.textContent=t('show')+' ('+Math.ceil((nextShow-now2)/1000)+' s)'}
  else{b.disabled=false;b.textContent=t('show')}
  const fz=$('frz'),fl=frzUntil-Date.now();
  if(mt==='h'&&fl>0){$('frzT').textContent=t('frozenT');$('frzN').textContent=Math.ceil(fl/1000);fz.style.display='flex'}else fz.style.display='none';
  const bf=$('bFreeze'),nf=Date.now();bf.style.display=(mt==='s'&&!(m2&&(m2.lost||m2.caught)))?'block':'none';
  if(nf<frzUntil){bf.disabled=true;bf.textContent=t('frozenT')+' '+Math.ceil((frzUntil-nf)/1000)+' s'}
  else if(nf<frzNext){bf.disabled=true;bf.textContent=t('freeze')+' ('+Math.ceil((frzNext-nf)/1000)+' s)'}
  else{bf.disabled=false;bf.textContent=t('freeze')}
}
$('bFreeze').onclick=()=>{
  if(Date.now()<frzNext||!room||!room.game)return;
  frzNext=Date.now()+FRZ_COOL;
  mutate(x=>{x.frz={t:Date.now(),g:x.game.t}});
};
$('bShow').onclick=()=>{
  if(Date.now()<nextShow||!room||!room.game)return;
  nextShow=Date.now()+COOL_MS;
  mutate(x=>{x.show={t:Date.now(),g:x.game.t}});
};
$('start').onclick=()=>{
  if(!gpsOk()){toast(t('needGps'));startGps();return}
  const S=room.custom?shp(room):null;
  const c=(S&&S.orig)||(gpos?{lat:gpos.lat,lon:gpos.lon}:null);
  mutate(x=>{Object.values(x.players).forEach(p=>{delete p.lost;delete p.caught;p.t=Date.now()});x.game={on:true,t:Date.now(),c,dur:room.dur||30,sr:room.sr||70}});
};
let lastReqT=0,kickId=null,lastPush=null,hbTimer=null;
function frzSync(){
  const g=room&&room.game,f=room&&room.frz;
  if(!g||!g.on||!f||f.g!==g.t||f.t===lastFrzT)return;
  lastFrzT=f.t;frzUntil=Date.now()+FRZ_MS;frzNext=Date.now()+FRZ_COOL;
  if(myTeam()==='h'){toast(t('frozenBan'));if(navigator.vibrate)navigator.vibrate([400,150,400])}
}
function deadRoom(r){const h=r.hb&&r.hb[r.host];return !h||Date.now()-h>300000}
function hbTick(){
  if(!room||!code||document.hidden)return;
  const now=Date.now();
  mutate(x=>{
    x.hb=x.hb||{};x.hb[me.id]=now;
    if(me.host&&!(x.game&&x.game.on)){
      Object.entries(x.players).forEach(([id,p])=>{
        if(id!==me.id&&!p.left&&x.hb[id]&&now-x.hb[id]>90000)x.players[id]={name:p.name,team:p.team,left:true,t:now};
      });
    }
  });
}
function openKick(id,name){kickId=id;$('kickT').textContent=t('kickQ').replace('{n}',name);$('kickM').style.display='flex'}
function kickCheck(){const mp=room&&room.players[me.id];if(mp&&mp.kicked&&!me.host){toast(t('kicked'));goHome()}}
$('kNo').onclick=()=>{$('kickM').style.display='none'};
$('kYes').onclick=()=>{
  $('kickM').style.display='none';const id=kickId;if(!id)return;
  mutate(x=>{const p=x.players[id];if(p){x.players[id]={name:p.name,team:p.team,left:true,kicked:true,t:Date.now()}}});
};
function reqSync(){
  const g=room&&room.game,q=room&&room.req;
  if(!g||!g.on||!q||q.g!==g.t||q.t===lastReqT)return;
  lastReqT=q.t;
  const mine=room.players[me.id];
  if(q.s==='p'&&q.id===me.id&&mine&&!mine.caught&&!mine.lost){
    $('askT').textContent=t('askT').replace('{n}',q.bn);$('catchM').style.display='flex';
  }
  if(q.s==='n'&&q.by===me.id)toast(t('denied').replace('{n}',q.nm));
}
$('bCatch').onclick=()=>{
  const L=$('pickL');L.innerHTML='';
  const hs=Object.entries(room.players).filter(([id,p])=>p.team==='h'&&!p.left&&!p.lost&&!p.caught);
  if(!hs.length){toast(t('noHiders'));return}
  hs.forEach(([id,p])=>{
    const b=document.createElement('button');b.textContent=p.name;
    b.onclick=()=>{
      $('pickM').style.display='none';
      mutate(x=>{x.req={id,nm:p.name,by:me.id,bn:me.name,t:Date.now(),g:x.game.t,s:'p'}});
      toast(t('sent').replace('{n}',p.name));
    };
    L.appendChild(b);
  });
  $('pickM').style.display='flex';
};
$('pickX').onclick=()=>$('pickM').style.display='none';
$('cYes').onclick=()=>{
  $('catchM').style.display='none';
  const now=Date.now();
  mutate(x=>{
    const p=x.players[me.id],q=x.req;
    if(p){p.caught={lat:gpos?gpos.lat:(p.lat==null?null:p.lat),lon:gpos?gpos.lon:(p.lon==null?null:p.lon),t:now};p.t=now}
    if(q)x.req={...q,s:'y',t:now};
  });
};
$('cNo').onclick=()=>{
  $('catchM').style.display='none';
  mutate(x=>{if(x.req)x.req={...x.req,s:'n',t:Date.now()}});
};
const hidersList=()=>Object.values(room.players).filter(p=>p.team==='h'&&!p.left);
function finishGame(res){mutate(x=>{x.game={on:false,t:Date.now(),c:null,res:res||null}})}
function showResult(){
  const r=room&&room.game&&room.game.res;if(!r)return;
  const win=(r==='s')===(myTeam()==='s');
  $('resT').textContent=t(win?'win':'lose');$('resT').style.color=win?'#2b9348':'#d00000';
  $('resS').textContent=t(r==='s'?'resS':'resH');
  $('resM').style.display='flex';if(navigator.vibrate)navigator.vibrate(300);
}
$('resOk').onclick=()=>$('resM').style.display='none';
$('gEnd').onclick=()=>{$('endM').style.display='flex'};
$('eNo').onclick=()=>{$('endM').style.display='none'};
$('eYes').onclick=()=>{$('endM').style.display='none';finishGame(null)};
const stp=v=>v<100?10:25;
$('sM').onclick=()=>mutate(x=>{const v=x.sr||70;x.sr=Math.max(10,v-stp(v-1));x.zt=Date.now()});
$('sP').onclick=()=>mutate(x=>{const v=x.sr||70;x.sr=Math.min(500,v+stp(v));x.zt=Date.now()});
$('dM').onclick=()=>mutate(x=>{x.dur=Math.max(5,(x.dur||30)-5);x.zt=Date.now()});
$('dP').onclick=()=>mutate(x=>{x.dur=Math.min(180,(x.dur||30)+5);x.zt=Date.now()});
$('leave').onclick=async()=>{
  const c=code,h=me.host;goHome();
  try{
    if(h)await store.del(c);
    else{const cur=await store.get(c);if(cur){cur.players[me.id]={name:me.name,team:'h',left:true,t:Date.now()};await store.set(c,cur)}}
  }catch(e){}
};
window.addEventListener('pagehide',()=>{if(me.host&&code)try{store.del(code)}catch(e){}});
// ---- напрямок телефона (стрілка на карті) ----
let heading=null,hdMk=null,hdT=0,sensOn=false;
const inGame=()=>{const c=document.querySelector('.scr.on');return !!c&&c.id==='game'};
function compassHeading(a,b,g){
  const x=b*Math.PI/180,y=g*Math.PI/180,z=a*Math.PI/180;
  const cY=Math.cos(y),cZ=Math.cos(z),sX=Math.sin(x),sY=Math.sin(y),sZ=Math.sin(z);
  const Vx=-cZ*sY-sZ*sX*cY,Vy=-sZ*sY+cZ*sX*cY;
  let h=Math.atan(Vx/Vy);if(Vy<0)h+=Math.PI;else if(Vx<0)h+=2*Math.PI;
  return h*180/Math.PI;
}
let relH=null,relOff=null,gotAbs=false,lastGpsHd=null;
function onOri(e){
  const n=Date.now();if(n-hdT<150)return;hdT=n;
  if(e.alpha==null||e.beta==null||e.gamma==null)return;
  const h=compassHeading(e.alpha,e.beta,e.gamma);if(isNaN(h))return;
  const abs=e.absolute===true||e.type==='deviceorientationabsolute';
  if(abs)gotAbs=true;else relH=h;
  if(!abs&&gotAbs)return;
  const v=abs?h:(relOff==null?null:(h+relOff)%360);
  if(v==null)return;
  heading=heading==null?v:(heading+(((v-heading+540)%360)-180)*0.35+360)%360;
  hdUpdate();
}
function curHd(){return heading!=null?heading:(lastGpsHd!=null?lastGpsHd:null)}
function hdUpdate(){
  const hv=curHd();
  if(!gmap||!gmap.ready||!gpos||hv==null||!inGame()){if(hdMk){hdMk.remove();hdMk=null}return}
  if(!hdMk){
    const el=document.createElement('div');el.className='hd';
    el.innerHTML='<svg viewBox="0 0 56 56" width="56" height="56"><path d="M28 3 L39 20 L28 15 L17 20 Z" fill="#1e78ff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>';
    hdMk=new maplibregl.Marker({element:el,rotationAlignment:'map',pitchAlignment:'map'}).setLngLat([gpos.lon,gpos.lat]).addTo(gmap);
  }
  hdMk.setLngLat([gpos.lon,gpos.lat]).setRotation(hv);
}
function sensStart(){if(sensOn)return;sensOn=true;window.addEventListener('deviceorientationabsolute',onOri,true);window.addEventListener('deviceorientation',onOri,true)}
function sensStop(){window.removeEventListener('deviceorientationabsolute',onOri,true);window.removeEventListener('deviceorientation',onOri,true);sensOn=false;heading=null;relH=null;relOff=null;gotAbs=false;if(hdMk){hdMk.remove();hdMk=null}}

// ---- прихована тема і музика ----
const bgm=$('bgm'),root=document.documentElement;
let useBd=false,muted=false,bgmMissing=false,pend=false,tapN=0,tapT=0;
try{localStorage.removeItem('hh_bnd');muted=localStorage.getItem('hh_mute')==='1'}catch(e){}
function sndUI(){
  const sp='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4z"/>';
  $('snd').innerHTML=sp+(muted?'<path d="M3 3l18 18"/>':'<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>')+'</svg>';
  $('snd').classList.toggle('on',useBd&&inGame()&&!bgmMissing);
}
function applyBnd(){root.classList.toggle('bnd',useBd);mapTheme(dmap);mapTheme(gmap);sndUI()}
bgm.addEventListener('error',()=>{bgmMissing=true;sndUI()});
function musicStart(){sndUI();if(!useBd||muted||bgmMissing)return;try{bgm.currentTime=0}catch(e){}const p=bgm.play();if(p&&p.catch)p.catch(()=>{pend=true})}
function musicStop(){bgm.pause();try{bgm.currentTime=0}catch(e){}pend=false;setTimeout(sndUI,50)}
function musicPause(){bgm.pause()}
function musicResume(){if(useBd&&!muted&&!bgmMissing&&inGame()){const p=bgm.play();if(p&&p.catch)p.catch(()=>{pend=true})}}
document.addEventListener('pointerdown',()=>{if(pend&&inGame()){pend=false;musicResume()}},true);
$('snd').onclick=()=>{muted=!muted;try{localStorage.setItem('hh_mute',muted?'1':'0')}catch(e){}if(muted)bgm.pause();else musicResume();sndUI()};
$('ttl').addEventListener('click',()=>{
  const n=Date.now();tapN=(n-tapT>2000)?1:tapN+1;tapT=n;
  if(tapN>=6){
    tapN=0;useBd=!useBd;try{localStorage.setItem('hh_bnd',useBd?'1':'0')}catch(e){}
    applyBnd();if(navigator.vibrate)navigator.vibrate(120);
    if(useBd){bgm.muted=true;const p=bgm.play();if(p&&p.then)p.then(()=>{bgm.pause();bgm.currentTime=0;bgm.muted=false}).catch(()=>{bgm.muted=false})}
  }
});
applyBnd();

document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stopGps();sensStop();musicPause();return}
  hbTick();
  if(inGame()){sensStart();musicResume()}
  const c=document.querySelector('.scr.on'),sc=c&&c.id;
  if(sc==='game'||sc==='draw'||(sc==='lobby'&&me.host))startGps();
});
applyLang();

// ---- пасхалка: котик (саундбар) і герб (Лента за лентою) ----
(()=>{
  const bar=$('eggBar'),egg=$('egg'),ua=$('ua');
  const tr={bomb:$('eggSnd'),pigeon:$('pigeonSnd'),lenta:$('lentaSnd')};
  const ui=()=>{
    bar.querySelectorAll('button').forEach(b=>{const on=!tr[b.dataset.t].paused;b.textContent=(on?'⏸ ':'▶ ')+b.textContent.slice(2)});
    ua.classList.toggle('play',!tr.lenta.paused);
    egg.classList.toggle('play',!tr.bomb.paused||!tr.pigeon.paused);
  };
  const toggle=k=>{
    const s=tr[k],was=!s.paused;
    for(const x of Object.values(tr)){x.pause();try{x.currentTime=0}catch(e){}}
    if(!was){const p=s.play();if(p&&p.catch)p.catch(()=>{});if(navigator.vibrate)navigator.vibrate(60)}
    ui();
  };
  Object.values(tr).forEach(s=>{s.addEventListener('ended',ui);s.addEventListener('pause',ui);s.addEventListener('play',ui)});
  egg.addEventListener('click',e=>{e.stopPropagation();bar.classList.toggle('on')});
  bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)toggle(b.dataset.t)});
  ua.addEventListener('click',e=>{e.stopPropagation();bar.classList.remove('on');toggle('lenta')});
  document.addEventListener('click',e=>{if(!bar.contains(e.target)&&e.target!==egg)bar.classList.remove('on')});
})();

// ---- зум головного меню: колесико миші або 2 пальці ----
(()=>{
  const h=$('home');let z=1,tx=0,ty=0;
  const cl=v=>Math.min(5,Math.max(1,v));
  const base=()=>{const r=h.getBoundingClientRect();return[r.left-tx,r.top-ty]};
  const apply=()=>{if(z<=1.001){z=1;tx=0;ty=0}tx=Math.min(0,Math.max(h.offsetWidth*(1-z),tx));ty=Math.min(0,Math.max(h.offsetHeight*(1-z),ty));h.style.transform=z===1?'':'translate('+tx+'px,'+ty+'px) scale('+z+')'};
  const zoomAt=(px,py,nz,z0,tx0,ty0,L,T)=>{const u=(px-L-tx0)/z0,v=(py-T-ty0)/z0;z=cl(nz);tx=px-L-u*z;ty=py-T-v*z};
  window.hzReset=()=>{z=1;apply()};
  h.addEventListener('wheel',e=>{
    e.preventDefault();const[L,T]=base();
    zoomAt(e.clientX,e.clientY,z*Math.exp(-e.deltaY*0.002),z,tx,ty,L,T);apply();
  },{passive:false});
  let st=null;
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  const mid=t=>[(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2];
  const begin=e=>{const t=e.touches,[L,T]=base();
    st=t.length>=2?{two:true,d:dist(t),m:mid(t),z,tx,ty,L,T}:{two:false,x:t[0].clientX,y:t[0].clientY,tx,ty}};
  h.addEventListener('touchstart',begin,{passive:true});
  h.addEventListener('touchmove',e=>{
    if(!st)return;const t=e.touches;
    if(st.two&&t.length>=2){e.preventDefault();const m=mid(t);zoomAt(st.m[0],st.m[1],st.z*dist(t)/st.d,st.z,st.tx,st.ty,st.L,st.T);tx+=m[0]-st.m[0];ty+=m[1]-st.m[1];apply()}
    else if(!st.two&&z>1&&t.length===1){e.preventDefault();tx=st.tx+t[0].clientX-st.x;ty=st.ty+t[0].clientY-st.y;apply()}
  },{passive:false});
  h.addEventListener('touchend',e=>{if(e.touches.length)begin(e);else st=null});
  h.addEventListener('dblclick',e=>{if(z>1&&e.target.id!=='egg'&&e.target.id!=='ua'){e.preventDefault();z=1;apply()}});
  let md=null,moved=false;
  h.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&z>1){md={x:e.clientX,y:e.clientY,tx,ty};moved=false}});
  window.addEventListener('pointermove',e=>{if(!md)return;const dx=e.clientX-md.x,dy=e.clientY-md.y;if(Math.hypot(dx,dy)>4)moved=true;if(moved){tx=md.tx+dx;ty=md.ty+dy;apply()}});
  window.addEventListener('pointerup',()=>{md=null});
  h.addEventListener('click',e=>{if(moved){e.stopPropagation();e.preventDefault();moved=false}},true);
})();
