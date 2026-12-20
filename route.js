const stage=document.querySelector(".coast"), canvas=stage.querySelector("canvas");
const app=document.querySelector("#app"), gauge=stage.querySelector(".frame-height");
const media=matchMedia("(prefers-reduced-motion: reduce)");
const clamp=t=>Math.max(0,Math.min(1,t));
const mix=(a,b,t)=>a+(b-a)*t;
let drive,loading=false,raf=0,last="",previous=0,braking=0;
let layout,dirty=true,anchor=null,leaving=null,delivery=false,lastTick=null,elapsed=0;
const key="homey.pier.delivery.v1";
try{delivery=!media.matches && ["","#overview"].includes(location.hash) && !sessionStorage.getItem(key)}
catch{}
stage.classList.toggle("delivery",delivery);
export const inset=()=>dirty||!layout?gauge.offsetHeight:layout.y;
export const requestFrame=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(paint)};
export function invalidate(){dirty=true;requestFrame()}

// Measurements are invalidated by layout changes only. Neither WebGL nor the
// native scroll handler has to query each card on every animation frame.
function measure(){
  const y=gauge.offsetHeight,w=stage.clientWidth,h=stage.clientHeight;
  const top=scrollY, abs=el=>el.getBoundingClientRect().top+top;
  const sections=[...app.querySelectorAll(".journey-stop")];
  const stops=sections.map((el,i)=>i?Math.round(abs(el)-y):0);
  stops.push(document.documentElement.scrollHeight-innerHeight);
  const items=[...app.querySelectorAll(".core-card,.exercise,.progress-card,.day-card,.metric-card")].map(el=>{
    const r=el.getBoundingClientRect();
    return {el,end:top+r.bottom-y-(el.matches('.exercise')?58:0)};
  });
  const button=abs(app.querySelector(".poster-start"))+app.querySelector(".poster-start").offsetHeight;
  layout={w,h,y,stops,items,button,arrow:app.querySelector(".go-down")};
  dirty=false;
}
export function zoneAt(top){
  if(dirty||!layout)measure();
  return Math.max(0,Math.min(4,layout.stops.findLastIndex(x=>x<=top)));
}
function position(top){
  const i=zoneAt(top),lo=layout.stops[i],hi=layout.stops[i+1];
  let t=clamp((top-lo)/Math.max(hi-lo,1));
  // A drawer can open at the first pixel of the plan. Spread the lead-in
  // over the extra space above it instead of creating a zero-speed span.
  if(anchor?.zone===1&&anchor.phase===1&&anchor.top>layout.stops[1]&&top<=anchor.top){
    const from=.84*layout.stops[1];
    if(top>from)return mix(.84,1,(top-from)/(anchor.top-from));
  }
  if(anchor && anchor.zone===i && lo<anchor.top && anchor.top<hi){
    const a=anchor.phase-i;
    t=top<=anchor.top?a*clamp((top-lo)/(anchor.top-lo)):mix(a,1,clamp((top-anchor.top)/(hi-anchor.top)));
  }
  return i+t;
}
// Preserve the point beneath a tapped day or a resized reading area. The
// extra knot divides that section only; both adjacent landmarks stay fixed.
export function releaseRoute(){anchor=null}
export function pinRoute(){
  const phase=position(scrollY),zone=Math.floor(phase);
  return ()=>{
    invalidate();measure();
    if(zone>0&&zone===zoneAt(scrollY)&&phase-zone<.9999)
      anchor={phase,zone,top:scrollY};
  };
}
async function load(){
  if(loading||media.matches)return;
  loading=true;
  try{
    drive=await (await import("./coast.js")).makeDrive(canvas);
    requestFrame();
  }catch(e){fallback(e)}
}
function fallback(e){
  drive=null;delivery=false;stage.classList.remove("ready","delivery");document.documentElement.dataset.webgl="fallback";
  console.warn("Using static coast",e);
}
function paint(now){
  raf=0;
  if(document.hidden||!app.querySelector("#plan"))return;
  const top=Math.max(0,scrollY),phase=position(top);
  const {w,h,y,stops,arrow,items,button}=layout;
  const reading=top>=stops[1];
  let center=y*.51;
  if(!reading){
    const hero=stops[1]+y-top;
    center=(w>700?.55:.69)*hero;
    if(w<=700)center=Math.min(hero-.22*w,Math.max(center,button-top+.28*w));
    center=Math.max(y*.51,center-(w<=700?.18:.01)*y*top/stops[1]);
  }
  const done=media.matches?null:items.find(o=>o.end>=top && o.end<top+65);
  if(leaving && done!==leaving)leaving.el.style.removeProperty("scale");
  if(done)done.el.style.scale=String(.98+.02*(done.end-top)/65);
  leaving=done;
  const zone=String(Math.min(4,Math.floor(phase+.17)));
  if(stage.dataset.zone!==zone)stage.dataset.zone=zone;
  stage.classList.toggle('delivery',delivery&&top===0);
  stage.classList.toggle("reading",reading);
  arrow.style.visibility=phase<.22?"visible":"hidden";
  if(!drive||media.matches){
    stage.style.setProperty("--cy",center+"px");
    stage.classList.remove("ready");
    if(media.matches)document.documentElement.dataset.webgl="static";
    return;
  }
  if(lastTick===null && delivery){
    delivery=top===0;
    lastTick=now;
    if(delivery)try{sessionStorage.setItem(key,"1")}catch{}
  }
  if(phase>=4.99995&&previous<4.99995)braking=now;
  previous=phase;
  const pulse=phase>=4.99995&&braking?clamp(1-(now-braking)/740):0;
  // First-frame shader compilation may exceed the duration of a door
  // swing. Count displayed time, and let an early swipe take precedence.
  if(delivery&&elapsed<1050){
    elapsed=Math.min(1050,Math.max(phase*12000,elapsed+Math.min(54,now-lastTick)));
    lastTick=now;
  }
  const opening=delivery?elapsed/1050:1;
  const signature=[phase,center,w,h,pulse,opening,delivery].join("/");
  if(signature!==last||!stage.classList.contains("ready")){
    try{
      const metres=drive(phase,center,w,reading?y:h,pulse,delivery,opening);
      stage.classList.add("ready");document.documentElement.dataset.webgl="ready";last=signature;
      stage.dataset.phase=phase.toFixed(5);
      stage.dataset.metres=metres.toFixed(4);
    }catch(e){fallback(e);return}
  }
  if(pulse||opening<1)requestFrame();
}
media.addEventListener("change",()=>{delivery=false;stage.classList.remove("delivery");requestFrame();load()});
canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();fallback(e)});
canvas.addEventListener("webglcontextrestored",()=>{loading=false;load()});
window.addEventListener("resize",()=>{
  if(layout&&!dirty&&scrollY>0)pinRoute()();else invalidate();
},{passive:true});
document.addEventListener("visibilitychange",requestFrame);
new ResizeObserver(invalidate).observe(app);
window.addEventListener("scroll",requestFrame,{passive:true});
function bindMotion(){
  if(window.Motion?.scroll)window.Motion.scroll(requestFrame,{trackContentSize:true});
}
if(window.Motion)bindMotion();
else document.querySelector('script[src*="motion-"]').addEventListener("load",bindMotion,{once:true});
requestFrame();load();
