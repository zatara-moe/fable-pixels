/* ============================================================
   FABLEPIXELS — SHARED ENGINE HELPERS
   RNG, particle effects, pixel brand mark. Used by all games.
   ============================================================ */
function mulberry32(s){return function(){s|=0;s=s+0x6D2B79F5|0;var t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hashSeed(s){var h=2166136261;for(var i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0}
function reducedMotion(){return window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}

/* pixel brand mark — the living Fable Pixels logo */
var PIXEL_COLORS=["#FFBA4A","#A78BFA","#F48FB1","#FFD700","#6EE7B7","#FFBA4A","#A78BFA","#F48FB1","#FFD700"];
function buildPixelBrand(el){
  if(!el)return;el.innerHTML="";
  for(var i=0;i<9;i++){var s=document.createElement("span");s.style.background=PIXEL_COLORS[i];s.style.animationDelay=(i*.18)+"s";el.appendChild(s)}
}

/* confetti + sparkle particle system (canvas, no deps) */
function ParticleField(canvas){
  var ctx=canvas.getContext("2d"),parts=[],raf=null;
  function size(){var wrap=canvas.parentElement,r=wrap.getBoundingClientRect(),d=Math.min(window.devicePixelRatio||1,2);
    canvas.width=r.width*d;canvas.height=r.height*d;canvas.style.width=r.width+"px";canvas.style.height=r.height+"px";ctx.setTransform(d,0,0,d,0,0);return r}
  function tick(){ctx.clearRect(0,0,canvas.width,canvas.height);parts=parts.filter(function(p){return p.life>0});
    for(var i=0;i<parts.length;i++){var p=parts[i];p.vy+=p.g;p.x+=p.vx;p.y+=p.vy;p.life-=p.decay;
      ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,p.life));ctx.translate(p.x,p.y);ctx.fillStyle=p.color;
      ctx.beginPath();ctx.arc(0,0,p.size,0,6.3);ctx.fill();ctx.restore()}
    if(parts.length)raf=requestAnimationFrame(tick);else{raf=null;ctx.clearRect(0,0,canvas.width,canvas.height)}}
  return{
    confetti:function(colors){if(reducedMotion())return;var r=size();for(var i=0;i<40;i++)parts.push({x:Math.random()*r.width,y:-10-Math.random()*40,vx:(Math.random()-.5)*.6,vy:1+Math.random()*1.4,g:.016,size:2.5+Math.random()*3,color:colors[i%colors.length],life:1,decay:.005+Math.random()*.004});if(!raf)tick()},
    sparkle:function(x,y,colors){if(reducedMotion())return;size();for(var i=0;i<5;i++)parts.push({x:x,y:y,vx:(Math.random()-.5)*1.2,vy:-.4-Math.random()*1,g:.01,size:2+Math.random()*2,color:colors[Math.floor(Math.random()*colors.length)],life:1,decay:.025+Math.random()*.01});if(!raf)tick()},
    clear:function(){parts=[];if(raf){cancelAnimationFrame(raf);raf=null}canvas.width=canvas.width}
  };
}

/* daily helpers */
function dailyNumber(){return Math.floor(Date.now()/86400000)}
function todayLabel(){var d=new Date(),m=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return m[d.getMonth()]+" "+d.getDate()+", "+d.getFullYear()}

/* ============================================================
   PASSPORT — shared progress store (added for the passport hub)
   Records which [world × game] combos a player has completed.
   Games call fpStamp(world, game) on completion; passport.html
   reads fpPassport(). One localStorage key: "fp_passport".
   ============================================================ */
function fpPassport(){
  try{return JSON.parse(localStorage.getItem("fp_passport")||"{}")}catch(e){return{}}
}
function fpActiveRider(){
  try{var r=JSON.parse(localStorage.getItem("fp_riders")||"null");if(r&&typeof r.active==="number")return r.active}catch(e){}
  return 0;
}
function fpStamp(world,game){
  if(!world||!game)return;
  var p=fpPassport();
  var idx=fpActiveRider(),rk="r"+idx;
  var changed=false;
  /* per-rider record (read by the homepage + passport page) */
  p[rk]=p[rk]||{};
  p[rk][world]=p[rk][world]||{};
  if(!p[rk][world][game]){p[rk][world][game]=Date.now();changed=true;}
  /* legacy global record ONLY for rider 0, so a solo player's older saves stay
     consistent without leaking progress between different riders */
  if(idx===0){
    p[world]=p[world]||{};
    if(!p[world][game]){p[world][game]=Date.now();changed=true;}
  }
  if(changed){try{localStorage.setItem("fp_passport",JSON.stringify(p))}catch(e){}}
}
/* a world's stamp is "earned" once either game in it is completed (active rider).
   The legacy global record only counts for rider 0, so riders stay isolated. */
function fpEarned(world){
  var p=fpPassport(),idx=fpActiveRider(),rk="r"+idx;
  if(p[rk]&&p[rk][world]&&(p[rk][world]["word-search"]||p[rk][world]["crossword"]))return true;
  if(idx===0&&p[world]&&(p[world]["word-search"]||p[world]["crossword"]))return true;
  return false;
}
