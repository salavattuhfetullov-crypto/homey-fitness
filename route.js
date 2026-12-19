const stage=document.querySelector(".coast"), canvas=stage.querySelector("canvas");
const media=matchMedia("(prefers-reduced-motion: reduce)");
let drive,loading=false,raf=0,last="",previous=0,braking=0;
const clamp=t=>Math.max(0,Math.min(1,t));
export const inset=()=>document.querySelector(".frame-height").offsetHeight;
export const requestFrame=()=>{if(!raf)raf=requestAnimationFrame(paint)};
async function load(){
  if(loading||media.matches)return;
  loading=true;
  try{
    drive=await (await import("./coast.js")).makeDrive(canvas);
    requestFrame();
  }catch(e){fallback(e)}
}
function fallback(e){
  drive=null;stage.classList.remove("ready");document.documentElement.dataset.webgl="fallback";
  console.warn("Using static coast",e);
}
function paint(now){
  raf=0;
  if(document.hidden)return;
  const blocks=[...document.querySelectorAll(".journey-stop:not(#overview)")];
  if(!blocks.length)return;
  const y=inset(),w=stage.clientWidth,h=stage.clientHeight;
  const rects=blocks.map(el=>el.getBoundingClientRect());
  let phase=0, center=y*.51, zone=0;
  const hero=rects[0].top;
  if(hero>y){
    const t=clamp(scrollY/(hero+scrollY-y));
    phase=t*(.055+.945*t*(3-2*t));
    center=(w>700?.55:.69)*hero;
    if(w<=700)center=Math.min(hero-.22*w,Math.max(center,document.querySelector(".poster-start").getBoundingClientRect().bottom+.28*w));
    center=Math.max(y*.51,center-(w<=700?.18:.01)*y*t);
  }else{
    phase=1;
    for(let i=1;i<rects.length;i++){
      const gap=rects[i].top-rects[i-1].bottom;
      const t=clamp((y-rects[i-1].bottom)/gap);
      if(t>0){phase=i+t*t*(3-2*t);center=y*.51+Math.min(h*.23,gap*.38)*Math.sin(PI*t)}
    }
  }
  zone=Math.round(phase);
  document.querySelector(".go-down").style.visibility=phase<.22?"visible":"hidden";
  blocks.forEach((b,i)=>{
    const clipped=Math.max(0,y-rects[i].top);
    b.style.clipPath=clipped?'inset('+clipped+'px 0 0)':'none';
  });
  const doc=document.documentElement;
  stage.dataset.zone=String(zone);
  stage.style.setProperty("--cy",center+"px");
  const active=!!drive&&!media.matches;
  if(!active){
    stage.classList.remove("ready");
    if(media.matches)doc.dataset.webgl="static";
    return;
  }
  if(phase>=4 && previous<4)braking=now;
  previous=phase;
  const pulse=phase===4&&braking?clamp(1-(now-braking)/740):0;
  const key=[phase,center,w,h,pulse].join("/");
  if(key!==last||!stage.classList.contains("ready")){
    try{
      drive(phase,center,w,h,pulse);
      stage.classList.add("ready");doc.dataset.webgl="ready";last=key;
      stage.dataset.phase=phase.toFixed(4);
    }catch(e){fallback(e);return}
  }
  if(pulse)requestFrame();
}
const PI=Math.PI;
media.addEventListener("change",()=>{requestFrame();load()});
canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();fallback(e)});
canvas.addEventListener("webglcontextrestored",()=>{loading=false;load()});
window.addEventListener("resize",requestFrame,{passive:true});
document.addEventListener("visibilitychange",requestFrame);
new ResizeObserver(requestFrame).observe(document.querySelector("#app"));
window.addEventListener("scroll",requestFrame,{passive:true});
function bindMotion(){
  if(window.Motion?.scroll){
    window.Motion.scroll(requestFrame,{trackContentSize:true});
  }
}
if(window.Motion)bindMotion();
else document.querySelector('script[src*="motion-"]').addEventListener("load",bindMotion,{once:true});
requestFrame();load();
