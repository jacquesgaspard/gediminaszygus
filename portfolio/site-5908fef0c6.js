(()=>{
'use strict';
const frameTemplate=document.querySelector('iframe').cloneNode(false);
let frame=document.querySelector('iframe');
const dialog=document.querySelector('#visit');
const payload={"documents":{"collab":"/portfolio/collab.html","comm":"/portfolio/comm.html","cur":"/portfolio/cur.html","index":"/portfolio/index.html","mixes":"/portfolio/mixes.html","records":"/portfolio/records.html","res":"/portfolio/res.html","video":"/portfolio/video.html"},"routes":{"cliff":"collab","edge":"collab","sunrise":"collab","nut":"collab","clouded":"collab","fascia":"collab","knot":"collab","ns":"collab","womb":"collab","tongue":"collab","joystick":"comm","phone":"comm","dances":"comm","chaos":"comm","chanel":"comm","coders":"comm","hailweed":"comm","newman":"cur","faith":"cur","nomos":"cur","subtext":"cur","panke":"cur","crypto":"index","gnarled":"index","tunnel":"index","hydrangea":"index","seashell":"index","manutention":"index","double":"index","airgap":"index","holdblue":"index","radio":"mixes","rinse":"mixes","corin":"mixes","fact":"mixes","ofluxo":"mixes","bleep":"mixes","solid":"mixes","postmatter":"mixes","seed":"records","gnarledrec":"records","hydrangearec":"records","eco2":"records","eco1":"records","cloudedrec":"records","fountain":"records","labecque":"res","ulysses":"res","monom":"res","oxsalon":"res","handaxe":"video","throw":"video","freefall":"video","formless":"video","password":"video","circle":"video","visions":"video"},"external":{"collab":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://www.artshouse.com.au/events/cliffhanger/","https://berlinischegalerie.de/en/exhibitions/current/mariechen-danz/","https://youtu.be/Ok_Hkl9BC3U","https://ica.art/exhibitions/here-a-nut-falls-twice","https://www.frieze.com/article/new-wave-anti-authority-performing-artists","https://youtu.be/GrTLlthun2U"],"comm":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://warehouse9.dk/event/the-joystick-and-the-reins/2026-03-19","https://www.wiener-staatsoper.at/en/magazin/detail/dances-for-the-future/","https://artsandculture.google.com/asset/chaos-theory-metahaven/JQEevdz655zsvQ","https://anastasiasosunova.com/coders","https://autoitaliasoutheast.org/projects/hailweed/","https://garagemca.org/en/event/film-premiere-eurasia-questions-on-happiness"],"cur":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://flash---art.com/2015/07/memory-of-a-free-festival-newman-lithuania/","https://webarchives.rhizome.org/Q16289/https://www.aqnb.com/2015/07/24/a-look-back-at-lithuanias-first-newman-festival/","https://newmanfestival.com/","https://ra.co/events/713958","https://multiverse-music.com/","https://www.subtextrecordings.net/"],"index":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://palaisdetokyo.com/en/personne/gediminas-zygus/","https://berlin.easterndaze.net/the-double","https://palaisdetokyo.com/en/evenement/the-double-holly-childs-et-gediminas-zygus/"],"mixes":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://www.nts.live/shows/unthinkable","https://soundcloud.com/aqnb/nts-radios-unthinkable-w-jg-biberkopf-july-10-mix","https://soundcloud.com/aqnb/nts-radio-unthinkable-august-7th-w-music-for-your-plants-jg-biberkopf","https://soundcloud.com/aqnb/nts-radios-unthinkable-w-tle-malibu-jgbiberkopf-september-4-mix","https://drive.google.com/file/d/1_3fbIvqdnmXGKcCv2GA71Ec1DjefsFQC/view","https://drive.google.com/file/d/1GO6Ovc-vw5CTHhhE19cy49UE0IMtFOVx/view","https://www.nts.live/shows/corin/episodes/corin-1st-march-2022","https://soundcloud.com/180fact/fact-mix-600-j-g-biberkopf-may-17","https://www.factmag.com/2017/05/08/j-g-biberkopf-fact-mix-knives/","https://soundcloud.com/vitrio/j-g-biberkopf-yen-chun-lin-ghost-at-the-bottom-of-ocean","https://www.ofluxo.net/ghost-at-the-bottom-of-the-ocean-j-g-biberkopf-and-yen-chun-lin/","https://bleep.com/features/bleep-mix-146-holly-childs-gediminas-zygus","https://soundcloud.com/ninja-tune/solid-steel-radio-show-1622018-hour-2-jg-biberkopf","https://soundcloud.com/postmatter/jg-biberkopf-mix-for-postmatter"],"records":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://jgbiberkopf.bandcamp.com/album/the-seed-the-sinkhole-the-flower-and-the-flare","https://hollychilds-gediminaszygus.bandcamp.com/album/gnarled-roots","https://hollychilds-gediminaszygus.bandcamp.com/album/hydrangea","https://jgbiberkopf.bandcamp.com/album/ecologies-ii-ecosystems-of-excess","https://jgbiberkopf.bandcamp.com/album/ecologies","https://monkeytownrecords.com/release/clouded-in-veins/","https://jgbiberkopf.bandcamp.com/album/fountain-of-meaning","https://vimeo.com/523423496"],"res":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://rupert.lt/documentation-of-articulations-pt-9-nazanin-noori-gediminas-zygus-yen-chun-lin/","https://rupert.lt/ulysses/"],"video":["mailto:gzygus@gmail.com","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://www.factmag.com/2021/11/17/holly-childs-gediminas-zygus-mark-prendergast-hand-axe/","https://youtu.be/0crcnj9PkJA","https://www.factmag.com/2022/04/21/holly-childs-gediminas-zygus-throw/","https://youtu.be/dyoaCSsV7sg","https://youtu.be/fsA_oke8TTA","https://www.factmag.com/2020/11/21/holly-childs-gediminas-zygus-metahaven-formless/","https://youtu.be/tmDKzrJtCeQ","https://www.factmag.com/2020/10/21/holly-childs-gediminas-zygus-hydrangea/","https://youtu.be/7v11RxI8xWc","https://youtu.be/jCRLnyVaKEc"]},"titles":{"cliff":"Cliffhanger","edge":"Edge Out","sunrise":"Sunrise","nut":"Here, a nut falls twice","clouded":"Clouded in Veins","fascia":"Fascia / On Selfhood","knot":"Knot in Arrow: Ideographic Insulation","ns":"Nervous System 2020","womb":"Womb Tomb","tongue":"Tongue PhD","joystick":"The Joystick and The Reins","phone":"Not your Phone","dances":"Dances for the Future","chaos":"Chaos Theory","chanel":"Le Château des Dames","coders":"Coders","hailweed":"Hailweed","newman":"Newman Festival","faith":"Faith","nomos":"Unthinkable Nomos","subtext":"Multiverse Music / Subtext Recordings","panke":"Panke","crypto":"Crypto","gnarled":"Gnarled Roots of a Creation Theory","tunnel":"Tunnel","hydrangea":"Hydrangea","seashell":"Shell Sea Spiral Scry","manutention":"La Manutention at Palais de Tokyo","double":"The Double","airgap":"airgap","holdblue":"Hold the Blue Wind with Open Palms","radio":"Unthinkable","rinse":"Mix for Sophia Loizou’s show","corin":"OST Special","fact":"FACT mix 600","ofluxo":"Ghost at the Bottom of the Ocean","bleep":"Bleep Mix #146","solid":"Solid Steel Radio Show","postmatter":"Mix for POSTmatter","seed":"The Seed, The Sinkhole, The Flower and The Flare","gnarledrec":"Gnarled Roots","hydrangearec":"Hydrangea","eco2":"Ecologies II: Ecosystems of Excess","eco1":"Ecologies","cloudedrec":"Clouded in Veins","fountain":"Fountain of Meaning","labecque":"La Becque","ulysses":"ULYSSES at Rupert","monom":"MONOM","oxsalon":"0xSalon at Trust","handaxe":"Hand Axe","throw":",throw","freefall":"Freefall","formless":"Formless","password":"Hydrangea’s Just the Password Though, Right?","circle":"A Circle, A Spiral","visions":"Visions"},"media":{"crypto":["kept-crypto"],"gnarled":["kept-gnarled"],"tunnel":["tunnel"],"hydrangea":["formless"],"seashell":["kept-seashell"],"airgap":["kept-airgap"],"holdblue":["kept-holdblue"],"corin":["ost"],"seed":["circulation","vortex"],"gnarledrec":["forking","gnarledrec"],"hydrangearec":["hydrangearec","spiral","password"],"eco2":["infinity","eco2"],"eco1":["eco1","coltan"],"cloudedrec":["storm","lead"],"fountain":["fountain","multiecstasis"],"labecque":["labecque-1","labecque-2","labecque-3"],"chaos":["chaos"],"rinse":["sophia"]},"files":{"kept-crypto":"crypto.mp3","kept-gnarled":"gnarled.mp3","tunnel":"tunnel.mp3","kept-seashell":"seashell.mp3","kept-airgap":"airgap.mp3","kept-holdblue":"holdblue.mp3","ost":"ost.mp3","circulation":"circulation.mp3","vortex":"vortex.mp3","forking":"forking.mp3","gnarledrec":"gnarledrec.mp3","hydrangearec":"hydrangearec.mp3","spiral":"spiral.mp3","infinity":"infinity.mp3","eco2":"eco2.mp3","eco1":"eco1.mp3","coltan":"coltan.mp3","storm":"storm.mp3","lead":"lead.mp3","fountain":"fountain.mp3","multiecstasis":"multiecstasis.mp3","labecque-1":"labecque-1.mp3","labecque-2":"labecque-2.mp3","labecque-3":"labecque-3.mp3","chaos":"chaos.mp3","sophia":"sophia.mp3","formless":"formless.mp3","password":"password.mp3"},"videos":{"freefall":{"file":"freefall.mp4","seconds":26,"cues":[[0,9.55,"[Distorted, stuttering beat]"],[9.55,11.86,"I don’t believe the sky is falling."],[11.86,14.4,"I know the sky is falling."],[17.1,18.6,"I can see it."],[18.75,24.5,"[The beat echoes away]"]]},"handaxe":{"file":"handaxe.mp4","seconds":28,"cues":[[0,2.05,"[Rapid strings]"],[2.12,3.8,"It’s just so vast."],[4,12,"[Plucked strings accelerate]"],[12.1,21.5,"[Bursts of static interrupt the strings]"],[22.14,23.64,"Human."],[23.88,26.75,"A species to redesign itself."],[26.8,27.98,"[Static]"]]},"throw":{"file":"throw.mp4","seconds":26,"cues":[[0.45,2.4,"By the breaker"],[3.01,5.1,"we can pitch it off the pier"],[5.13,7.2,"to make believe."],[7.4,12.6,"[Strings repeat]"],[12.7,22.2,"[Sharp impact, low drums]"],[22.3,25.9,"[Strings fade]"]]}},"paths":{"airgap":"/works/airgap/","crypto":"/works/crypto/","gnarled":"/works/gnarled/","tunnel":"/works/tunnel/","manutention":"/works/manutention/","hydrangea":"/works/hydrangea/","seashell":"/works/seashell/","double":"/works/double/","holdblue":"/works/holdblue/","seed":"/records/seed/","eco2":"/records/eco2/","eco1":"/records/eco1/","gnarledrec":"/records/gnarledrec/","hydrangearec":"/records/hydrangearec/","cloudedrec":"/records/cloudedrec/","fountain":"/records/fountain/","cliff":"/collab/cliff/","sunrise":"/collab/sunrise/","tongue":"/collab/tongue/","edge":"/collab/edge/","nut":"/collab/nut/","clouded":"/collab/clouded/","fascia":"/collab/fascia/","knot":"/collab/knot/","ns":"/collab/ns/","womb":"/collab/womb/","joystick":"/comm/joystick/","chanel":"/comm/chanel/","chaos":"/comm/chaos/","phone":"/comm/phone/","dances":"/comm/dances/","coders":"/comm/coders/","hailweed":"/comm/hailweed/","visions":"/video/visions/","freefall":"/video/freefall/","handaxe":"/video/handaxe/","throw":"/video/throw/","circle":"/video/circle/","formless":"/video/formless/","password":"/video/password/","labecque":"/res/labecque/","ulysses":"/res/ulysses/","monom":"/res/monom/","oxsalon":"/res/oxsalon/","faith":"/cur/faith/","newman":"/cur/newman/","nomos":"/cur/nomos/","subtext":"/cur/subtext/","panke":"/cur/panke/","radio":"/mixes/radio/","corin":"/mixes/corin/","ofluxo":"/mixes/ofluxo/","rinse":"/mixes/rinse/","fact":"/mixes/fact/","bleep":"/mixes/bleep/","solid":"/mixes/solid/","postmatter":"/mixes/postmatter/"},"first":{"works":"airgap","records":"seed","collab":"cliff","comm":"joystick","video":"visions","cur":"faith","res":"labecque","mixes":"radio"}};
const {documents,routes,external,titles}=payload;
const known=id=>typeof id==='string'&&Object.hasOwn(routes,id);
let showing='',ready=false;
function state(){
  const [section,work]=location.pathname.split('/').filter(Boolean);
  const [legacy,child]=location.hash.slice(1).split('/');
  const query=new URLSearchParams(location.search).get('work');
  const fromPath=known(work)&&payload.paths[work]==='/'+section+'/'+work+'/'?work:payload.first[section];
  const old=known(legacy)?legacy:Object.hasOwn(payload.first,legacy)?(known(child)?child:payload.first[legacy]):null;
  const id=old||(known(query)?query:known(fromPath)?fromPath:'airgap');
  const bio=legacy==='about'||child==='about';
  const home=location.pathname==='/'&&!old&&!known(query);
  if(!home){
    const target=payload.paths[id]+(bio?'#about':'');
    if(location.pathname+location.hash!==target||known(query))history.replaceState(null,'',target);
  }
  return {id,bio,home};
}
const film=document.querySelector('#teaser');
let activeId='',filmId='',a=null,keyNow='',canAdvance=false;
const post=data=>frame.contentWindow?.postMessage(data,'*');
const remembered=new Map();
let capTrack=null;
function stopFilm(){
  if(!filmId)return;
  const id=filmId;
  filmId='';
  film.pause();
  film.hidden=true;
  if(capTrack)capTrack.mode='disabled';
  film.removeAttribute('src');
  film.load();
  post({kind:'filmOff',id});
}
function changePage(next){
  const id=next.bio?'':next.id;
  if(activeId===id)return;
  stopFilm();
  activeId=id;
  keyNow='';
  canAdvance=false;
  remembered.clear();
  if(a){
    const old=a;
    a=null;
    old.pause();
    old.removeAttribute('src');
    old.load();
    old.remove();
  }
}
function pauseAll(){
  canAdvance=false;
  if(a)a.pause();
}
function audioNode(){
  const node=document.createElement('audio');
  node.preload='none';
  document.body.append(node);
  const paint=ev=>{
    if(a!==node||!keyNow||!activeId)return;
    const t=node.ended?node.duration:node.currentTime;
    post({kind:'progress',key:keyNow,id:activeId,t:t||0,paused:node.paused,loaded:node.readyState>0,ended:node.ended,error:ev.type==='error'});
  };
  for(const event of ['timeupdate','play','pause','loadedmetadata','seeked','error'])node.addEventListener(event,paint);
  node.addEventListener('ended',ev=>{
    if(a!==node||!node.ended)return;
    paint(ev);
    const list=payload.media[activeId];
    const index=list?.indexOf(keyNow)??-1;
    const next=index>=0&&list[index+1];
    if(canAdvance&&next&&state().id===activeId&&!state().bio){
      control({id:activeId,key:next,action:'toggle',t:0});
    }else canAdvance=false;
  });
  return node;
}
function control({id,key,action,t}){
  if(id!==activeId||!known(id))return;
  if(action==='pauseAll'){pauseAll();return}
  if(!payload.media[id]?.includes(key)||!Object.hasOwn(payload.files,key))return;
  const position=Number.isFinite(t)&&t>=0?t:null;
  if(action==='seek'){
    if(position===null)return;
    remembered.set(key,position);
    if(key===keyNow&&a?.readyState)a.currentTime=Math.min(position,a.duration);
    return;
  }
  if(action!=='toggle')return;
  if(keyNow===key&&a&&!a.paused){pauseAll();return}
  if(!a)a=audioNode();
  const node=a;
  if(key!==keyNow||node.error){
    if(keyNow&&key!==keyNow){
      const ended=node.ended;
      const at=ended?node.duration:node.currentTime;
      remembered.set(keyNow,ended?0:at);
      post({kind:'progress',id,key:keyNow,t:at,paused:true,ended,unloaded:true});
    }
    node.pause();
    keyNow=key;
    node.dataset.key=key;
    node.src='/audio/'+payload.files[key];
    const from=position??remembered.get(key)??0;
    if(from>0)node.addEventListener('loadedmetadata',()=>{
      if(a===node&&key===keyNow)node.currentTime=from<node.duration?from:0;
    },{once:true});
  }else if(position!==null)node.currentTime=position<node.duration?position:0;
  else if(node.ended)node.currentTime=0;
  canAdvance=true;
  node.play().catch(err=>{
    if(err.name!=='AbortError'&&a===node&&keyNow===key){
      canAdvance=false;
      post({kind:'progress',key,id,paused:true,error:true});
    }
  });
}
function filmProgress(ev){
  if(!filmId)return;
  post({kind:'screen',id:filmId,t:film.currentTime,paused:film.paused,ended:film.ended,
    cc:capTrack?.mode==='showing',error:ev?.type==='error'});
}
function captionTrack(id){
  if(typeof VTTCue==='undefined'||!film.addTextTrack)return;
  try{
    if(!capTrack)capTrack=film.addTextTrack('captions','English','en');
    capTrack.mode='hidden';
    for(const cue of Array.from(capTrack.cues||[]))capTrack.removeCue(cue);
    for(const cue of payload.videos[id].cues)capTrack.addCue(new VTTCue(...cue));
  }catch{capTrack=null}
}
function playFilm(){
  film.play().catch(err=>{if(err.name!=='AbortError')filmProgress()});
}
function teaser({id,action,box,t}){
  if(id!==activeId||!Object.hasOwn(payload.videos,id))return;
  if(action==='close'){if(filmId===id)stopFilm();return}
  if(action!=='open'&&filmId!==id)return;
  if(action==='toggle'){
    if(!film.paused)film.pause();
    else{if(film.ended)film.currentTime=0;playFilm()}
    return;
  }
  if(action==='seek'){
    if(film.readyState&&Number.isFinite(t))film.currentTime=Math.max(0,Math.min(t,film.duration));
    return;
  }
  if(action==='cc'){
    if(capTrack)capTrack.mode=capTrack.mode==='showing'?'hidden':'showing';
    filmProgress();return;
  }
  if(!['open','place'].includes(action)||!box||![box.left,box.top,box.width,box.height].every(Number.isFinite))return;
  const {left,top,width,height}=box;
  if(width<=0||height<=0||width>innerWidth+1||height>innerHeight+1000)return;
  Object.assign(film.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'});
  if(action!=='open'||filmId)return;
  pauseAll();
  filmId=id;
  film.setAttribute('aria-label',titles[id]+' video excerpt');
  film.src='/video/'+payload.videos[id].file;
  film.hidden=false;
  captionTrack(id);
  playFilm();
}
for(const ev of ['timeupdate','play','pause','loadedmetadata','seeked','ended','error'])film.addEventListener(ev,filmProgress);
window.addEventListener('pagehide',()=>{pauseAll();stopFilm()});
function sync(){
  const next=state();
  changePage(next);
  const dest=routes[next.id];
  document.title=(next.bio?'About':titles[next.id])+' · Gediminas Žygus';
  if(dest!==showing){
    showing=dest;
    ready=false;
    // Load each section in a fresh frame so only the parent adds a history entry.
    const previous=frame;
    frame=frameTemplate.cloneNode(false);
    frame.src=documents[dest];
    previous.replaceWith(frame);
    return;
  }
  if(ready)frame.contentWindow.postMessage({kind:'portfolio-state',...next},'*');
}
window.addEventListener('popstate',sync);
window.addEventListener('hashchange',sync);
window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||e.origin!=='null'||!e.data||typeof e.data!=='object')return;
  const {kind,id,bio,index}=e.data;
  if(kind==='player'){control(e.data);return}
  if(kind==='teaser'){teaser(e.data);return}
  if(kind==='ready'){ready=true;sync();return}
  if(kind==='link'&&Number.isInteger(index)&&external[showing]?.[index]){
    const target=new URL(external[showing][index]);
    if(!['https:','mailto:'].includes(target.protocol))return;
    dialog.querySelector('p').textContent=target.protocol==='mailto:'?target.pathname:target.hostname;
    const link=dialog.querySelector('a');
    link.href=target.href;
    link.textContent=target.protocol==='mailto:'?'Write email':'Open link';
    dialog.showModal();
    return;
  }
  if(kind!=='portfolio-nav'||!known(id))return;
  const url=(e.data.home?'/':payload.paths[id])+(bio?'#about':'');
  if(location.pathname+location.hash!==url)history.pushState(null,'',url);
  sync();
});
dialog.querySelector('button').onclick=()=>dialog.close();
dialog.querySelector('a').onclick=()=>dialog.close();
sync();
})();
