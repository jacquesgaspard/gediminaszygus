(()=>{
'use strict';
const frameTemplate=document.querySelector('iframe').cloneNode(false);
let frame=document.querySelector('iframe');
const dialog=document.querySelector('#visit');
const payload={"documents":{"collab":"/portfolio/collab.html","cur":"/portfolio/cur.html","index":"/portfolio/index.html","mixes":"/portfolio/mixes.html","records":"/portfolio/records.html","res":"/portfolio/res.html","video":"/portfolio/video.html","instruments":"/portfolio/instruments.html"},"routes":{"cliff":"collab","chaos":"collab","sunrise":"collab","tongue":"collab","chanel":"collab","joystick":"collab","edge":"collab","clouded":"collab","womb":"collab","dances":"collab","phone":"collab","fascia":"collab","nut":"collab","coders":"collab","knot":"collab","ns":"collab","hailweed":"collab","faith":"cur","newman":"cur","nomos":"cur","subtext":"cur","panke":"cur","airgap":"index","crypto":"index","gnarled":"index","tunnel":"index","manutention":"index","hydrangea":"index","seashell":"index","double":"index","holdblue":"index","radio":"mixes","corin":"mixes","ofluxo":"mixes","rinse":"mixes","fact":"mixes","bleep":"mixes","solid":"mixes","postmatter":"mixes","seed":"records","eco2":"records","eco1":"records","gnarledrec":"records","hydrangearec":"records","cloudedrec":"records","fountain":"records","labecque":"res","ulysses":"res","monom":"res","oxsalon":"res","visions":"video","freefall":"video","throw":"video","handaxe":"video","circle":"video","formless":"video","password":"video","consequence":"instruments","doppler":"instruments","secret":"mixes","ctm":"res"},"external":{"collab":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://www.artshouse.com.au/events/cliffhanger/","https://berlinischegalerie.de/en/exhibitions/current/mariechen-danz/","https://youtu.be/Ok_Hkl9BC3U","https://ica.art/exhibitions/here-a-nut-falls-twice","https://www.frieze.com/article/new-wave-anti-authority-performing-artists","https://youtu.be/GrTLlthun2U","https://soundcloud.com/aqnb/nts-radios-unthinkable-w-jgbiberkopf-october-2-mix","https://webarchives.rhizome.org/Q16289/https://www.aqnb.com/2015/11/06/unthinkable-w-j-g-biberkopf-october-2-mix/","https://mfoptik.de/n2020/","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku","https://warehouse9.dk/event/the-joystick-and-the-reins/2026-03-19","https://www.wiener-staatsoper.at/en/magazin/detail/dances-for-the-future/","https://artsandculture.google.com/asset/chaos-theory-metahaven/JQEevdz655zsvQ","https://anastasiasosunova.com/coders","https://autoitaliasoutheast.org/projects/hailweed/","https://garagemca.org/en/event/film-premiere-eurasia-questions-on-happiness","https://vimeo.com/1144093983","https://www.e-flux.com/announcements/577836/metahavenchaos-theory","https://ticktack.be/storage/files/src/aVVPKBF8x1oANyWDss3obpVjKVtSmnO135xDg3rk.pdf#page=2","https://rcpp.lensbased.net/autoitalia/meta/"],"cur":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://flash---art.com/2015/07/memory-of-a-free-festival-newman-lithuania/","https://webarchives.rhizome.org/Q16289/https://www.aqnb.com/2015/07/24/a-look-back-at-lithuanias-first-newman-festival/","https://newmanfestival.com/","https://ra.co/events/713958","https://multiverse-music.com/","https://www.subtextrecordings.net/","https://ra.co/events/2574218","https://newmanfestival.com/wp-content/uploads/NEWMAN-PROG-FINAL.pdf#page=1","https://newmanfestival.com/wp-content/uploads/NEWMAN-PROG-FINAL.pdf#page=2","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku"],"index":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://palaisdetokyo.com/en/personne/gediminas-zygus/","https://berlin.easterndaze.net/the-double","https://palaisdetokyo.com/en/evenement/the-double-holly-childs-et-gediminas-zygus/","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku"],"mixes":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://www.nts.live/shows/unthinkable","https://soundcloud.com/aqnb/nts-radios-unthinkable-w-jg-biberkopf-july-10-mix","https://soundcloud.com/aqnb/nts-radio-unthinkable-august-7th-w-music-for-your-plants-jg-biberkopf","https://soundcloud.com/aqnb/nts-radios-unthinkable-w-tle-malibu-jgbiberkopf-september-4-mix","https://drive.google.com/file/d/1_3fbIvqdnmXGKcCv2GA71Ec1DjefsFQC/view","https://drive.google.com/file/d/1GO6Ovc-vw5CTHhhE19cy49UE0IMtFOVx/view","https://www.nts.live/shows/corin/episodes/corin-1st-march-2022","https://soundcloud.com/180fact/fact-mix-600-j-g-biberkopf-may-17","https://www.factmag.com/2017/05/08/j-g-biberkopf-fact-mix-knives/","https://soundcloud.com/vitrio/j-g-biberkopf-yen-chun-lin-ghost-at-the-bottom-of-ocean","https://www.ofluxo.net/ghost-at-the-bottom-of-the-ocean-j-g-biberkopf-and-yen-chun-lin/","https://bleep.com/features/bleep-mix-146-holly-childs-gediminas-zygus","https://soundcloud.com/ninja-tune/solid-steel-radio-show-1622018-hour-2-jg-biberkopf","https://soundcloud.com/postmatter/jg-biberkopf-mix-for-postmatter","https://soundcloud.com/aqnb/nts-radios-unthinkable-w-jgbiberkopf-october-2-mix","https://webarchives.rhizome.org/Q16289/https://www.aqnb.com/2015/11/06/unthinkable-w-j-g-biberkopf-october-2-mix/","https://www.rinse.fm/episodes/sophia-loizou-31-05-2026-2300","https://zkm.de/de/werk/indirect-flights","https://secretthirteen.org/mixes/stm-202-j-g-biberkopf/","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku"],"records":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://jgbiberkopf.bandcamp.com/album/the-seed-the-sinkhole-the-flower-and-the-flare","https://hollychilds-gediminaszygus.bandcamp.com/album/gnarled-roots","https://hollychilds-gediminaszygus.bandcamp.com/album/hydrangea","https://jgbiberkopf.bandcamp.com/album/ecologies-ii-ecosystems-of-excess","https://jgbiberkopf.bandcamp.com/album/ecologies","https://monkeytownrecords.com/release/clouded-in-veins/","https://jgbiberkopf.bandcamp.com/album/fountain-of-meaning","https://vimeo.com/523423496","https://thequietus.com/interviews/jg-biberkopf-ecologies-ii-interview-anthropocene-environment-homogenisation-art/","https://www.factmag.com/2015/08/18/jg-biberkopf-interview/","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku"],"res":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://rupert.lt/documentation-of-articulations-pt-9-nazanin-noori-gediminas-zygus-yen-chun-lin/","https://rupert.lt/ulysses/","https://www.are.na/pancake-recipe/quantum-listening-prompt-box","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku","https://www.zku-berlin.org/de/fellows/212","https://archive2013-2020.ctm-festival.de/festival2016/calendar/2016/02/02/event/tx_cal_phpicalendar/berghain_ii/","https://www.hoerspielundfeature.de/ursendung-ctm-radio-lab-2016-gad-technologies-100.html","https://www.instagram.com/ctmfestival/p/CEYyDcHg3SQ/"],"video":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://www.factmag.com/2021/11/17/holly-childs-gediminas-zygus-mark-prendergast-hand-axe/","https://youtu.be/0crcnj9PkJA","https://www.factmag.com/2022/04/21/holly-childs-gediminas-zygus-throw/","https://youtu.be/dyoaCSsV7sg","https://youtu.be/fsA_oke8TTA","https://www.factmag.com/2020/11/21/holly-childs-gediminas-zygus-metahaven-formless/","https://youtu.be/tmDKzrJtCeQ","https://www.factmag.com/2020/10/21/holly-childs-gediminas-zygus-hydrangea/","https://youtu.be/7v11RxI8xWc","https://youtu.be/jCRLnyVaKEc","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku"],"instruments":["mailto:","https://www.instagram.com/ggbiberkopf/","https://jgbiberkopf.bandcamp.com","https://soundcloud.com/gediminaszygus","https://open.spotify.com/artist/4FZJ3pueTsUnKqySSTjnns","https://www.are.na/pancake-recipe/ongoing-wyrwmj-90ku"]},"titles":{"cliff":"Cliffhanger","chaos":"Chaos Theory","sunrise":"Sunrise","tongue":"Tongue PhD","chanel":"Le Château des Dames","joystick":"The Joystick and The Reins","edge":"Edge Out","clouded":"Clouded in Veins","womb":"Womb Tomb","dances":"Dances for the Future","phone":"Not your Phone","fascia":"Fascia / On Selfhood","nut":"Here, a nut falls twice","coders":"Coders","knot":"Knot in Arrow: Ideographic Insulation","ns":"Nervous System 2020","hailweed":"Hailweed","faith":"Faith","newman":"Newman Festival","nomos":"Unthinkable Nomos","subtext":"Multiverse Music / Subtext Recordings","panke":"Panke","airgap":"airgap","crypto":"Crypto","gnarled":"Gnarled Roots of a Creation Theory","tunnel":"Tunnel","manutention":"La Manutention at Palais de Tokyo","hydrangea":"Hydrangea","seashell":"Shell Sea Spiral Scry","double":"The Double","holdblue":"Hold the Blue Wind with Open Palms","radio":"Unthinkable","corin":"OST Special","ofluxo":"Ghost at the Bottom of the Ocean","rinse":"Mix for Sophia Loizou’s show","fact":"FACT mix 600","bleep":"Bleep Mix #146","solid":"Solid Steel Radio Show","postmatter":"Mix for POSTmatter","seed":"The Seed, The Sinkhole, The Flower and The Flare","eco2":"Ecologies II: Ecosystems of Excess","eco1":"Ecologies","gnarledrec":"Gnarled Roots","hydrangearec":"Hydrangea","cloudedrec":"Clouded in Veins","fountain":"Fountain of Meaning","labecque":"La Becque","ulysses":"ULYSSES at Rupert","monom":"MONOM","oxsalon":"0xSalon at Trust","visions":"Visions","freefall":"Freefall","throw":",throw","handaxe":"Hand Axe","circle":"A Circle, A Spiral","formless":"Formless","password":"Hydrangea’s Just the Password Though, Right?","consequence":"Consequence","doppler":"Doppler Field","secret":"Secret Thirteen Mix 202","ctm":"CTM Radio Lab / Berghain / Deutschlandradio Kultur"},"media":{"chaos":["chaos"],"airgap":["kept-airgap"],"crypto":["kept-crypto"],"gnarled":["kept-gnarled"],"tunnel":["tunnel"],"hydrangea":["formless"],"seashell":["kept-seashell"],"holdblue":["kept-holdblue"],"corin":["ost"],"rinse":["sophia"],"seed":["circulation","vortex"],"eco2":["infinity","eco2"],"eco1":["eco1","coltan"],"gnarledrec":["forking","gnarledrec"],"hydrangearec":["hydrangearec","spiral","password"],"cloudedrec":["storm","lead"],"fountain":["fountain","multiecstasis"],"labecque":["labecque-1","labecque-2","labecque-3"],"consequence":["two-notes","the-organ-comes-undone","the-organ-stops-three-times"],"ctm":["ctm"]},"files":{"kept-crypto":"crypto.mp3","kept-gnarled":"gnarled.mp3","tunnel":"tunnel.mp3","kept-seashell":"seashell.mp3","kept-airgap":"airgap.mp3","kept-holdblue":"holdblue.mp3","ost":"ost.mp3","circulation":"circulation.mp3","vortex":"vortex.mp3","forking":"forking.mp3","gnarledrec":"gnarledrec.mp3","hydrangearec":"hydrangearec.mp3","spiral":"spiral.mp3","infinity":"infinity.mp3","eco2":"eco2.mp3","eco1":"eco1.mp3","coltan":"coltan.mp3","storm":"storm.mp3","lead":"lead.mp3","fountain":"fountain.mp3","multiecstasis":"multiecstasis.mp3","labecque-1":"labecque-1.mp3","labecque-2":"labecque-2.mp3","labecque-3":"labecque-3.mp3","chaos":"chaos.mp3","sophia":"sophia.mp3","formless":"formless.mp3","password":"password.mp3","two-notes":"two-notes.mp3","the-organ-stops-three-times":"the-organ-stops-three-times.mp3","the-organ-comes-undone":"the-organ-comes-undone.mp3","ctm":"ctm.mp3"},"videos":{"freefall":{"file":"freefall.mp4","seconds":26,"cues":[[0,9.55,"[Distorted, stuttering beat]"],[9.55,11.86,"I don’t believe the sky is falling."],[11.86,14.4,"I know the sky is falling."],[17.1,18.6,"I can see it."],[18.75,24.5,"[The beat echoes away]"]]},"handaxe":{"file":"handaxe.mp4","seconds":28,"cues":[[0,2.05,"[Rapid strings]"],[2.12,3.8,"It’s just so vast."],[4,12,"[Plucked strings accelerate]"],[12.1,21.5,"[Bursts of static interrupt the strings]"],[22.14,23.64,"Human."],[23.88,26.75,"A species to redesign itself."],[26.8,27.98,"[Static]"]]},"throw":{"file":"throw.mp4","seconds":26,"cues":[[0.45,2.4,"By the breaker"],[3.01,5.1,"we can pitch it off the pier"],[5.13,7.2,"to make believe."],[7.4,12.6,"[Strings repeat]"],[12.7,22.2,"[Sharp impact, low drums]"],[22.3,25.9,"[Strings fade]"]]},"password":{"file":"password.mp4","seconds":28.4,"cues":[[0.07,0.84,"Don’t."],[0.85,1.3,"[Click]"],[1.32,3.04,"Why did you feel the need to say that?"],[3.19,5.08,"I meant to say “unblocked”"],[5.4,8.35,"but I think I said “by accident” on purpose."],[10.26,13.43,"Interfaces literally eating the world, right?"],[16.4,18.3,"I’m really not sure if it’s possible"],[18.3,20.36,"to get more interfacial than putting"],[20.36,22.17,"something into your mouth."],[22.7,23.26,"And"],[23.38,24.51,"Locked!"],[24.51,28.36,"[Rising notes over sustained strings]"]]}},"paths":{"airgap":"/works/airgap/","crypto":"/works/crypto/","gnarled":"/works/gnarled/","tunnel":"/works/tunnel/","manutention":"/works/manutention/","hydrangea":"/works/hydrangea/","seashell":"/works/seashell/","double":"/works/double/","holdblue":"/works/holdblue/","seed":"/records/seed/","eco2":"/records/eco2/","eco1":"/records/eco1/","gnarledrec":"/records/gnarledrec/","hydrangearec":"/records/hydrangearec/","cloudedrec":"/records/cloudedrec/","fountain":"/records/fountain/","cliff":"/collab/cliff/","chaos":"/comm/chaos/","sunrise":"/collab/sunrise/","tongue":"/collab/tongue/","chanel":"/comm/chanel/","joystick":"/comm/joystick/","edge":"/collab/edge/","clouded":"/collab/clouded/","womb":"/collab/womb/","dances":"/comm/dances/","phone":"/comm/phone/","fascia":"/collab/fascia/","nut":"/collab/nut/","coders":"/comm/coders/","knot":"/collab/knot/","ns":"/collab/ns/","hailweed":"/comm/hailweed/","visions":"/video/visions/","freefall":"/video/freefall/","throw":"/video/throw/","handaxe":"/video/handaxe/","circle":"/video/circle/","formless":"/video/formless/","password":"/video/password/","labecque":"/res/labecque/","ulysses":"/res/ulysses/","monom":"/res/monom/","oxsalon":"/res/oxsalon/","faith":"/cur/faith/","newman":"/cur/newman/","nomos":"/cur/nomos/","subtext":"/cur/subtext/","panke":"/cur/panke/","radio":"/mixes/radio/","corin":"/mixes/corin/","ofluxo":"/mixes/ofluxo/","rinse":"/mixes/rinse/","fact":"/mixes/fact/","secret":"/mixes/secret/","bleep":"/mixes/bleep/","solid":"/mixes/solid/","postmatter":"/mixes/postmatter/","consequence":"/instruments/consequence/","doppler":"/instruments/doppler/","ctm":"/res/ctm/"},"first":{"works":"airgap","records":"seed","collab":"cliff","comm":"chaos","video":"visions","cur":"newman","res":"labecque","mixes":"radio","instruments":"consequence"}};
const {documents,routes,external,titles}=payload;
const mail='mailto:'+['gzygus','gmail.com'].join('@');
for(const k of Object.keys(external))external[k]=external[k].map(u=>u==='mailto:'?mail:u);
const known=id=>typeof id==='string'&&Object.hasOwn(routes,id);
let showing='',ready=false,shown=frame,shownDest='',swapTimer=0;
// The section on screen stays until the next one has drawn its work.
function settle(){
  clearTimeout(swapTimer);
  frame.style.cssText='';
  document.documentElement.style.cursor='';
}
function reveal(){
  if(frame===shown)return;
  shown.remove();
  shown=frame;shownDest=showing;
  settle();
  if(!dialog.open&&document.activeElement===document.body)frame.focus({preventScroll:true});
}
function state(){
  const [section,work]=location.pathname.split('/').filter(Boolean);
  const [legacy,child]=location.hash.slice(1).split('/');
  const query=new URLSearchParams(location.search).get('work');
  const fromPath=known(work)&&payload.paths[work]==='/'+section+'/'+work+'/'?work:payload.first[section];
  const old=known(legacy)?legacy:Object.hasOwn(payload.first,legacy)?(known(child)?child:payload.first[legacy]):null;
  const id=old||(known(query)?query:known(fromPath)?fromPath:'airgap');
  const bio=legacy==='about'||child==='about';
  const instrument=id==='airgap'&&(legacy==='instrument'||child==='instrument');
  // An address that names nothing on the site opens the home page.
  const lost=location.pathname!=='/'&&!old&&!known(query)&&!known(fromPath);
  if(lost)history.replaceState(null,'','/');
  const home=location.pathname==='/'&&!old&&!known(query);
  if(!home){
    const target=payload.paths[id]+(bio?'#about':instrument?'#instrument':'');
    if(location.pathname+location.hash!==target||known(query))history.replaceState(null,'',target);
  }
  return {id,bio:bio||(home&&!instrument),home,instrument};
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
// WebKit only accepts the audio session request in the top-level page.
let previousSession;
function studyPlayback(on){
  try{
    const audio=navigator.audioSession;
    if(!audio)return;
    if(on && previousSession===undefined){
      previousSession=audio.type;
      audio.type='playback';
    }else if(!on && previousSession!==undefined){
      audio.type=previousSession;
      previousSession=undefined;
    }
  }catch{}
}
function changePage(next){
  const id=next.bio?'':next.id;
  if(activeId===id)return;
  stopFilm();
  studyPlayback(false);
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
  // On wide computer windows the shell zooms the frame to 110%. The frame reports its own viewport width (vw), so the film is placed at the frame's scale.
  const r=frame.getBoundingClientRect(),k=Number.isFinite(box.vw)&&box.vw>0?innerWidth/box.vw:parseFloat(getComputedStyle(frame).zoom)||1;
  const left=r.left+box.left*k,top=r.top+box.top*k,width=box.width*k,height=box.height*k;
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
  document.title=next.home?'Gediminas Žygus':(next.bio?'About':titles[next.id])+' · Gediminas Žygus';
  if(dest!==showing){
    if(frame!==shown){frame.remove();frame=shown}
    if(dest===shownDest){
      showing=dest;ready=true;
      settle();
      frame.contentWindow.postMessage({kind:'portfolio-state',...next},'*');
      return;
    }
    showing=dest;
    ready=false;
    // Load each section in a fresh frame so only the parent adds a history entry.
    const fresh=frameTemplate.cloneNode(false);
    fresh.src=documents[dest]+'?v=819dbb44f4';
    frame=fresh;
    if(!shownDest){shown.replaceWith(fresh);shown=fresh;shownDest=dest;return}
    shown.style.cssText='position:fixed;inset:0;z-index:1;pointer-events:none';
    fresh.style.pointerEvents='none';
    document.documentElement.style.cursor='progress';
    shown.after(fresh);
    clearTimeout(swapTimer);swapTimer=setTimeout(reveal,8000);
    return;
  }
  if(ready)frame.contentWindow.postMessage({kind:'portfolio-state',...next},'*');
}
window.addEventListener('popstate',sync);
window.addEventListener('hashchange',sync);
window.addEventListener('message',e=>{
  if(e.source!==frame.contentWindow||e.origin!=='null'||!e.data||typeof e.data!=='object')return;
  const {kind,id,bio,index}=e.data;
  if(kind==='studyPlayback'&&activeId==='airgap'){studyPlayback(e.data.active===true);return}
  if(kind==='player'){control(e.data);return}
  if(kind==='teaser'){teaser(e.data);return}
  if(kind==='ready'){
    ready=true;sync();
    if(frame!==shown){clearTimeout(swapTimer);swapTimer=setTimeout(reveal,1500);return}
    if(!dialog.open&&document.activeElement===document.body)frame.focus({preventScroll:true});
    return;
  }
  if(kind==='shown'){reveal();return}
  if(kind==='instrumentMode'&&activeId==='airgap'){
    history.replaceState(null,'',payload.paths.airgap+(e.data.on===true?'#instrument':''));
    return;
  }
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
