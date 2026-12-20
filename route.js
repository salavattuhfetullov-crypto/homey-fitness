const stage=document.querySelector(".coast"), canvas=stage.querySelector("canvas");
const app=document.querySelector("#app"), gauge=stage.querySelector(".frame-height");
const media=matchMedia("(prefers-reduced-motion: reduce)");
const clamp=t=>Math.max(0,Math.min(1,t));
const mix=(a,b,t)=>a+(b-a)*t;
import {measurePanels} from "./panels.js";
import {preview,disposePreview} from "./entry.js";
const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const rail=document.querySelector(".city-line");
let drive,loading=false,raf=0,last="",layout,dirty=true,anchor=null,leaving=null,edge=null;
// The last 40% of the delivery is the first nine metres of travel.
// Each crossing has a fixed physical location even if the instructions wrap.
export function trip(phase,entry,top,panels,stops){
  if(phase<1){
    const t=Math.max(0,(phase-.52)/.48);
    return {m:entry<1?-9+9*Math.max(0,(entry-.6)/.4)**1.35:40*t*(1.15-.15*t)};
  }
  if(phase<2){
    const a=phase-1;
    return {m:40+28*(a*.73+.27*smooth(.76,1,a))};
  }
  if(phase<3){
    let prev=stops[2],d=68;
    for(const [i,{from,to}] of panels.transitions.entries()){
      const at=69.98+i*6.4;
      if(top<from){
        const p=clamp((top-prev)/Math.max(1,from-prev));
        return {m:mix(d,at-.39,p),post:at};
      }
      if(top<=to)return {m:at+((top-from)/(to-from)-.5)*.78,post:at};
      d=at+.39;prev=to;
    }
    const a=clamp((top-prev)/Math.max(1,stops[3]-prev));
    return {m:mix(d,142.9,.205*a+.795*smooth(.5,1,a))};
  }
  const a=phase%1;
  if(phase<4)return {m:142.9+23.1*a};
  return {m:phase>=5?208:166+42*a*(1+a-a*a)};
}
export const inset=()=>dirty||!layout?gauge.offsetHeight:layout.y;
export const requestFrame=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(paint)};
export function invalidate(){dirty=true;requestFrame()}

// Measurements are invalidated by layout changes only. Neither WebGL nor the
// native scroll handler has to query each card on every animation frame.
function measure(){
  const y=gauge.offsetHeight,w=stage.clientWidth,h=stage.clientHeight;
  const panels=measurePanels(y,w,h);
  const top=scrollY, abs=el=>el.getBoundingClientRect().top+top;
  const sections=[...app.querySelectorAll(".journey-stop")];
  const stops=sections.map((el,i)=>i?Math.round(abs(el)-y):0);
  stops.push(document.documentElement.scrollHeight-innerHeight);
  const items=[...app.querySelectorAll(".exercise,.progress-card,.day-card,.metric-card")].map(el=>{
    const r=el.getBoundingClientRect();
    return {el,end:top+r.bottom-y-(el.matches('.exercise')?58:0)};
  });
  const button=abs(app.querySelector(".poster-start"))+app.querySelector(".poster-start").offsetHeight;
  layout={w,h,y,panels,sections,stops,items,button,arrow:app.querySelector(".go-down")};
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
    last="";requestFrame();
  }catch(e){fallback(e)}
}
function fallback(e){
  drive=null;stage.classList.remove("ready","delivery");document.documentElement.dataset.webgl="fallback";
  console.warn("Using static city",e);
}
function paint(now){
  raf=0;
  if(document.hidden||!app.querySelector("#plan"))return;
  const top=Math.max(0,scrollY),phase=position(top);
  const {w,h,y,stops,arrow,items,button}=layout;
  const reading=top>=stops[1];
  const entry=clamp(phase/.52);
  const journey=trip(phase,entry,top,layout.panels,stops);
  const m=journey.m;
  let center=y*.51;
  if(!reading){
    const landing=w>700?.52*h:Math.max(h*.605,button+.375*w);
    const u=clamp(top/stops[1]);
    center=mix(landing,y*.51,.42*u+.58*smooth(.28,1,u));
    center=Math.min(center,stops[1]+y-top-w*.18);
  }
  for(let i=1;i<5;i++){
    const clip=Math.max(0,top-stops[i]);
    const el=layout.sections[i];
    if(clip>stops[i+1]-stops[i]&&i<4)el.style.clipPath="inset(100% 0 0)";
    else el.style.clipPath=clip?"inset("+clip+"px 0 0)":"none";
  }
  const route=phase<.52 ? .22*entry : phase<1 ? .22+.78*m/40
    :phase<2 ? 1+(m-40)/28 : phase<3 ? 2+(m-68)/74.9
    :phase<4 ? 3+(m-142.9)/23.1 : 4;
  rail.style.setProperty("--travel",clamp(route/4)*100+"%");
  stage.dataset.entry=entry.toFixed(5);
  stage.dataset.phase=phase.toFixed(5);
  stage.dataset.metres=m.toFixed(4);
  const done=media.matches?null:items.find(o=>o.end>=top && o.end<top+65);
  if(leaving && done!==leaving)leaving.el.style.removeProperty("scale");
  if(done)done.el.style.scale=String(.98+.02*(done.end-top)/65);
  leaving=done;
  const zone=String(Math.min(4,Math.floor(phase+.17)));
  if(stage.dataset.zone!==zone)stage.dataset.zone=zone;

  stage.classList.toggle("reading",reading);
  arrow.style.visibility=phase<.22?"visible":"hidden";
  if(!drive||media.matches){
    stage.style.setProperty("--cy",center+"px");
    stage.classList.remove("ready");
    if(media.matches)document.documentElement.dataset.webgl="static";
    const quick=!media.matches&&document.documentElement.dataset.webgl!=="fallback";
    stage.classList.toggle("quick",quick);
    if(quick)preview(w,h,center,entry,m);
    layout.panels.update(top,null);
    return;
  }
  const signature=[m,journey.post,center,w,h,entry].join("/");
  if(signature!==last||!stage.classList.contains("ready")){
    try{
      edge=drive(journey,center,w,h,entry);
      disposePreview();stage.classList.add("ready");stage.classList.remove("quick");
      document.documentElement.dataset.webgl="ready";last=signature;
    }catch(e){fallback(e);requestFrame();return}
  }
  layout.panels.update(top,edge);
}
media.addEventListener("change",()=>{invalidate();load()});
canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();fallback(e)});
canvas.addEventListener("webglcontextrestored",()=>{loading=false;load()});
window.addEventListener("resize",()=>{
  if(layout&&!dirty&&scrollY>0)pinRoute()();else invalidate();
},{passive:true});
// Do not reset the road, animation, or expanded day on tab/app switches.
document.addEventListener("visibilitychange",()=>{if(!document.hidden){last="";invalidate()}});
window.addEventListener("pageshow",()=>{last="";invalidate()});
document.fonts.ready.then(invalidate);
new ResizeObserver(invalidate).observe(app);
window.addEventListener("scroll",requestFrame,{passive:true});
function bindMotion(){
  if(window.Motion?.scroll)window.Motion.scroll(requestFrame,{trackContentSize:true});
}
if(window.Motion)bindMotion();
else document.querySelector('script[src*="motion-"]').addEventListener("load",bindMotion,{once:true});
requestFrame();load();
