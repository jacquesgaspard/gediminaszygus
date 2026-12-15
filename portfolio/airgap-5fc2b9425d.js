// Four slowly moving groups of partials. The room and the tape run across every return.
const tau=2*Math.PI;
const table=new Float32Array(16385);
for(let i=0;i<table.length;i++)table[i]=Math.sin(i*tau/16384);
function sine(phase){
 const i=phase|0;
 return table[i]+(table[i+1]-table[i])*(phase-i);
}
const readyAt=(time,delay)=>Math.max(0,Math.min(1,(time-delay)*5));
function at(points,time){
 if(points.length===1||time<=points[0][0])return points[0][1];
 let a=0,b=points.length-1;
 if(time>=points[b][0])return points[b][1];
 while(b-a>1){
   const mid=(a+b)>>1;
   if(points[mid][0]<=time)a=mid;else b=mid;
 }
 const aa=points[a],bb=points[b];
 return aa[1]+(time-aa[0])/(bb[0]-aa[0])*(bb[1]-aa[1]);
}
const advance=(a,z,seconds,samples)=>z+(a-z)*Math.exp(-samples/(sampleRate*seconds));
class Passage {
 constructor(score,phase){
   this.notes=score.bodies.map((b,k)=>({
     b,drift:k+phase,
     waves:b.phases.map((p,j)=>({q:((p+.437*phase)%1)*16384,
       lag:((p*.24+.09*j+.135*k)%1)*16384,pan:j?(j%2?-1:1)*Math.ceil(j/2)/6:0,
       l:0,r:0,hz:0}))
   }));
   this.weight=0;
 }
 sound(time,weight,player,n){
   const {bright,bend,apart,paired,far,score,buf}=player;
   const mix=paired*.45,one=1-mix;
   for(let k=0;k<this.notes.length;k++){
     const {waves,b,drift}=this.notes[k];
     const baseline=at(b.tune,time);
     const hz=b.hz*Math.pow(2,(baseline+b.range*bend)/1200);
     const tilt=Math.max(.02,Math.min(.99,at(b.shade,time)-score.light*bright));
     const fall=.5+1.5*tilt;
     let total=0;
     for(let j=0;j<waves.length;j++){
       const w=waves[j];w.g=Math.pow(j+1,-fall);total+=w.g;
     }
     const amplitude=weight*at(b.amp,time)/total;
     const dry=b.direct*(1-.76*far);
     const send=b.room+(1-b.room)*far*.75;
     const tape=b.tape+(1-b.tape)*far*.5;
     const width=b.width*(1-.63*far);
     const turn=player.returning*.015*Math.sin(.126*time+drift*2.9);
     for(let j=0;j<waves.length;j++){
       const w=waves[j];
       const loc=(w.pan+turn)*width*Math.PI*.25+Math.PI*.25;
       const goalL=Math.cos(loc)*w.g*amplitude,goalR=Math.sin(loc)*w.g*amplitude;
       const target=hz*(j+1)*16384/sampleRate,dl=(goalL-w.l)/n,dr=(goalR-w.r)/n;
       if(!w.hz)w.hz=target;
       const dh=(target-w.hz)/n;
       let q=w.q,r=w.lag,left=w.l,right=w.r,inc=w.hz;
       const split=apart*16384/sampleRate;
       for(let i=0;i<n;i++){
         let v=one*sine(q);
         if(mix>.000001)v+=mix*sine(q+r>=16384?q+r-16384:q+r);
         const l=v*left,h=v*right;
         buf[0][i]+=l*dry;buf[1][i]+=h*dry;
         buf[2][i]+=l*send;buf[3][i]+=h*send;
         buf[4][i]+=l*tape;buf[5][i]+=h*tape;
         q+=inc;if(q>=16384)q-=16384;
         r+=split;if(r>=16384)r-=16384;
         left+=dl;right+=dr;inc+=dh;
       }
       w.q=q;w.lag=r;w.hz=target;w.l=goalL;w.r=goalR;
     }
   }
 }
}
class Room {
 constructor(score){
   this.cells=[.0213,.0257,.0301,.0329,.0371,.0407,.0443,.0511].map((s,k)=>{
     const length=Math.floor(s*score.size*sampleRate)|1;
     return {data:new Float32Array(length),w:0,lp:0,decay:Math.pow(.001,length/(sampleRate*score.decay)),cut:.34+.03*k}
   });
   this.early=[.0031,.0049,.0076,.0113].map(d=>({w:0,b:new Float32Array(Math.round(sampleRate*d))}));
   this.left=0;this.right=0;
 }
 step(l,r){
   let mono=(l+r)*.5,side=(l-r)*.5;
   for(let j=0;j<4;j++){
     const a=this.early[j],y=a.b[a.w]-.61*mono;
     a.b[a.w]=mono+.61*y;
     if(++a.w===a.b.length)a.w=0;
     mono=y;
   }
   let sum=0,left=0,right=0;
   for(let j=0;j<8;j++){
     const c=this.cells[j],x=c.data[c.w];
     c.lp+=(x-c.lp)*c.cut;sum+=c.lp;
     left+=(j&2)?-x:x;right+=(j&4)?-x:x;
   }
   for(let j=0;j<8;j++){
     const c=this.cells[j];
     c.data[c.w]=((j&1)?mono:-mono)*.205+((j&3)===0?side:-side)*.11+(sum*.25-c.lp)*c.decay;
     if(++c.w===c.data.length)c.w=0;
   }
   this.left=left*.232;this.right=right*.232;
 }
}
// This filter measures the stereo signal at 48 kHz. Only the gain is changed.
class Meter {
 constructor(){this.a=this.b=this.c=this.d=0}
 power(x){
   const y=1.535124859587*x+this.a;
   this.a=-2.691696189406*x+1.690659293182*y+this.b;
   this.b=1.198392810853*x-.732480774216*y;
   const z=y+this.c;
   this.c=-2*y+1.990047454834*z+this.d;
   this.d=y-.990072250366*z;
   return z*z;
 }
}
class WebStudy extends AudioWorkletProcessor {
 constructor(options){
   super();
   const s=this.score=options.processorOptions.piece;
   this.buf=Array.from({length:6},()=>new Float32Array(128));
   this.room=new Room(s);
   this.banks=[new Passage(s,0),new Passage(s,1)];
   this.head=0;this.pass=0;this.elapsed=0;this.cycle=0;
   this.start=0;this.length=s.span;this.nextStart=1.6;this.fade=s.overlap;
   // Every read head runs at the output sample rate. Repeating half-rate
   // values here introduced a mirrored copy of the sound near Nyquist.
   this.line=new Float32Array(Math.round(s.seconds*sampleRate));
   this.shortDelay=Math.round(s.short*sampleRate);this.tapeHead=0;
   this.firstHead=Math.round((.23+.065*s.short)*sampleRate);
   this.otherHead=Math.round((.37+.089*s.short)*sampleRate);
   this.memoryRate=1-Math.exp(-1/(.072*sampleRate));
   this.retreat=0;
   this.pull=1-Math.exp(-1/(.16*sampleRate));
   this.release=1-Math.exp(-1/(1.9*sampleRate));
   this.lowL=0;this.lowR=0;
   this.lowRate=1-Math.exp(-tau*38/sampleRate);
   this.colourA=0;this.colourB=0;this.bass=0;
   this.m1=new Meter();this.m2=new Meter();this.filter=0;this.saved=0;
   this.apart=0;this.bend=0;this.bright=0;this.far=0;this.memory=0;this.paired=0;
   this.returning=0;this.target={beat:0,pitch:0,colour:0,memory:0,hold:0};
   this.rms=0;this.loud=0;this.safety=1;this.trim=1;this.off=false;
   this.port.onmessage=e=>{
     const {key,value}=e.data;
     if(key==='end'){this.off=true;return}
     if(Object.hasOwn(this.target,key)&&Number.isFinite(value))this.target[key]=Math.max(-1,Math.min(1,value));
   };
 }
 process(inputs,outputs){
   if(this.off)return false;
   const L=outputs[0][0],R=outputs[0][1],n=L.length,s=this.score,c=this.target;
   if(this.buf[0].length!==n)this.buf=Array.from({length:6},()=>new Float32Array(n));
   for(let j=0;j<6;j++)this.buf[j].fill(0);
   this.apart=advance(this.apart,s.gap*c.beat*(.35+.65*c.beat),.033,n);
   this.paired=advance(this.paired,c.beat>0?1:0,c.beat ? .102 : .15,n);
   this.bend=advance(this.bend,c.pitch,.068,n);
   this.bright=advance(this.bright,c.colour,.042,n);
   this.far=advance(this.far,c.hold*s.away,c.hold ? .23 : 6.5,n);
   const v=this.cycle,offset=v-(this.length-this.fade);
   const mix=offset>0?Math.min(1,offset/this.fade):0;
   const w=Math.sin(.5*Math.PI*mix),gain=Math.cos(.5*Math.PI*mix);
   const t=this.start+v,next=this.nextStart+Math.max(0,offset);
   this.returning=this.pass>0?1:0;
   this.banks[this.head].sound(t,gain,this,n);
   if(mix>0)this.banks[1-this.head].sound(next,w,this,n);
   const memBase=at(s.mem,t)*(1-w*w)+at(s.mem,next)*w*w;
   const wet=at(s.room,t)*(1-w*w)+at(s.room,next)*w*w;
   const first=this.elapsed;
   const rate=c.hold?this.pull:this.release;
   const earlyTime=this.firstHead/sampleRate,lateTime=this.otherHead/sampleRate;
   const spaceBase=wet*(1+this.far*.21);
   const a=this.buf[0],b=this.buf[1],aRoom=this.buf[2],bRoom=this.buf[3],aTape=this.buf[4],bTape=this.buf[5];
   let energy=0,weighted=0;
   for(let i=0;i<n;i++){
     // Smooth the actual mix, including the point where a return first
     // becomes available. A rapid drag must not create gain steps per block.
     const seconds=first+i/sampleRate;
     this.memory+=(c.memory-this.memory)*this.memoryRate;
     this.retreat+=(c.hold-this.retreat)*rate;
     const back=Math.max(0,this.memory),dry=Math.max(0,-this.memory);
     const aReady=readyAt(seconds,earlyTime),bReady=readyAt(seconds,lateTime);
     const pastReady=readyAt(seconds,s.short);
     const hand=back*(1.85-.85*back);
     const strength=hand*aReady;
     const present=1-.70*strength;
     const memLevel=memBase*(1-dry)*(1+.3*strength);
     const space=spaceBase*(1-.91*dry-.40*strength);
     const distant=pastReady*hand*s.echo*1.48;
     const recent=hand*(1-s.withdraw*pastReady)*s.echo*1.25;
     const earlyGain=recent*aReady,lateGain=recent*bReady;
     const tap=this.tapeHead;
     const old=this.line[tap];
     const near=this.line[tap>=this.shortDelay?tap-this.shortDelay:tap+this.line.length-this.shortDelay];
     const a0=this.line[tap>=this.firstHead?tap-this.firstHead:tap+this.line.length-this.firstHead];
     const b0=this.line[tap>=this.otherHead?tap-this.otherHead:tap+this.line.length-this.otherHead];
     this.filter+=.47*((aTape[i]+bTape[i])*.5-this.filter);
     this.line[tap]=this.filter+old*s.feedback*(1+.25*this.memory);
     if(++this.tapeHead===this.line.length)this.tapeHead=0;
     this.saved+=.36*(old*memLevel-this.saved);
     const m=this.saved;
     this.room.step(aRoom[i]+m*.3,bRoom[i]+m*.3);
     // Centre the oldest layer, spread the more recent ones, keep the low
     // frequencies shared. The live sound remains audible at either extreme.
     this.colourA+=.014*(a0-this.colourA);
     this.colourB+=.014*(b0-this.colourB);
     // The low fundamental in the final study can mask the returning upper voices.
     this.bass+=.013*(near-this.bass);
     const past=(near-s.soften*this.bass)*distant+.55*(a0*earlyGain+b0*lateGain);
     const sides=((a0-this.colourA)*earlyGain-(b0-this.colourB)*lateGain)*.60;
     const f=s.level;
     const l=(a[i]*present+m*.67+this.room.left*space+past+sides)*f;
     const r=(b[i]*present+m*.67+this.room.right*space+past-sides)*f;
     energy+=(l*l+r*r)*.5;
     weighted+=this.m1.power(l)+this.m2.power(r);
     this.trim+=(this.safety-this.trim)*.008;
     // Apply reductions after levelling so the meter cannot undo the
     // entrance, the lower setting for the second piece or the held gesture.
     const fade=seconds<2.8 ? .5-.5*Math.cos(Math.PI*seconds/2.8):1;
     const gainOut=fade*s.out*(1-.54*this.retreat)*this.trim;
     // A gentle roll-off reduces very low sustained notes on small speakers.
     this.lowL+=this.lowRate*(l-this.lowL);this.lowR+=this.lowRate*(r-this.lowR);
     L[i]=(l-this.lowL)*gainOut;R[i]=(r-this.lowR)*gainOut;
   }
   this.rms=advance(this.rms,energy/n,.11,n);
   this.loud=advance(this.loud,weighted/n,.18,n);
   const trim=Math.min(1,.137/Math.sqrt(this.rms+1e-8),.101/Math.sqrt(this.loud+1e-8));
   this.safety=advance(this.safety,trim,trim<this.safety ? .025 : 1.25,n);
   this.elapsed+=n/sampleRate;this.cycle+=n/sampleRate;
   if(this.cycle>=this.length){
     this.pass++;
     this.head=1-this.head;
     this.start=this.nextStart;this.cycle=this.fade+(this.cycle-this.length);
     this.length=s.span-this.start-2.1*(1+Math.sin(this.pass*2.4));
     this.nextStart=(.5+.5*Math.sin(1.731*this.pass))*.08*s.span;
     this.fade=s.overlap*(1+.105*Math.sin(this.pass*1.1));
   }
   return true;
 }
}
registerProcessor('airgap-study',WebStudy);
