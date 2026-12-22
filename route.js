import {beginTransfers} from "./drive-fetch.js";
const stage=document.querySelector(".coast");
let canvas=stage.querySelector("canvas");
// Full-detail stationary views rendered from this camera rig. Only a
// direct chapter entry requests a still, never a pass through the city.
const firstZone=/^#workout-|^#plan$/.test(location.hash)?1:["","#plan","#core","#progress","#achievements"].indexOf(location.hash);
const firstMetre=[0,40,68,142.9,166][firstZone];
let arrival;
if(firstZone>0&&innerWidth<=690){
  arrival=new Image();
  arrival.className="arrival";arrival.alt="";arrival.hidden=true;
  arrival.src="./assets/night-"+firstZone+".webp";
  stage.append(arrival);
}
const app=document.querySelector("#app"), gauge=stage.querySelector(".frame-height");
const media=matchMedia("(prefers-reduced-motion: reduce)");
const clamp=t=>Math.max(0,Math.min(1,t));
const mix=(a,b,t)=>a+(b-a)*t;
import {measurePanels} from "./panels.js";
import {preview,disposePreview} from "./entry.js";
const smooth=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const rail=document.querySelector(".city-line");
let drive,loading=false,raf=0,last="",layout,dirty=true,anchor=null,leaving=null,edge=null;
// The last 30% of the delivery is the first nine metres of travel.
// Each crossing has a fixed physical location even if the instructions wrap.
export function trip(phase,entry,top,panels,stops){
  if(phase<1){
    const t=Math.max(0,(phase-.52)/.48);
    return {m:entry<1?-9+9*Math.max(0,(entry-.7)/.3)**1.35:40*t*(1.15-.15*t)};
  }
  if(phase<2){
    let start=stops[1],distance=40;
    const advance=(end,to)=>{
      if(anchor?.zone===1 && anchor.top>start && anchor.top<end && anchor.m>=distance && anchor.m<=to){
        if(top<=anchor.top)return mix(distance,anchor.m,clamp((top-start)/(anchor.top-start)));
        return mix(anchor.m,to,clamp((top-anchor.top)/(end-anchor.top)));
      }
      return mix(distance,to,clamp((top-start)/Math.max(1,end-start)));
    };
    for(const [i,{from,to}] of panels.planTransitions.entries()){
      const at=44.8+i*7.6;
      if(top<from){
        const m=advance(from,at-.39);
        return {m,post:i&&m<distance+1?distance-.39:at};
      }
      if(top<=to)return {m:at+((top-from)/(to-from)-.5)*.78,post:at};
      start=to;distance=at+.39;
    }
    return {m:advance(stops[2],68),post:distance>40?distance-.39:null};
  }
  if(phase<3){
    let prev=stops[2],d=68;
    for(const [i,{from,to}] of panels.transitions.entries()){
      const at=69.98+i*6.4;
      if(top<from){
        const p=clamp((top-prev)/Math.max(1,from-prev));
        const m=mix(d,at-.39,p);
        return {m,post:i&&m<d+1?d-.39:at};
      }
      if(top<=to)return {m:at+((top-from)/(to-from)-.5)*.78,post:at};
      d=at+.39;prev=to;
    }
    const a=clamp((top-prev)/Math.max(1,stops[3]-prev));
    return {m:mix(d,142.9,.205*a+.795*smooth(.5,1,a)),post:d>68?d-.39:null};
  }
  const a=phase%1;
  if(phase<4)return {m:142.9+23.1*a};
  return {m:phase>=5?208:166+42*a*(1+a-a*a)};
}
export const inset=()=>dirty||!layout?gauge.offsetHeight:layout.y;
export const requestFrame=()=>{if(!raf&&!document.hidden)raf=requestAnimationFrame(paint)};
export function invalidate(){last="";dirty=true;requestFrame()}

// Measurements are invalidated by layout changes only. Neither WebGL nor the
// native scroll handler has to query each card on every animation frame.
function measure(){
  const y=gauge.offsetHeight,w=stage.clientWidth,h=stage.clientHeight;
  const panels=measurePanels(y,w,h);
  if(panels.planTransitions.length){
    stage.dataset.planFrom=panels.planTransitions[0].from;
    stage.dataset.planTo=panels.planTransitions[0].to;
    stage.dataset.coreFrom=panels.transitions[0].from;
    stage.dataset.coreTo=panels.transitions[0].to;
  }
  const top=scrollY, abs=el=>el.getBoundingClientRect().top+top;
  const sections=[...app.querySelectorAll(".journey-stop")];
  const stops=sections.map((el,i)=>i?Math.round(abs(el)-y):0);
  stops.push(document.documentElement.scrollHeight-innerHeight);
  const items=[...app.querySelectorAll(".exercise,.progress-card,.metric-card")].map(el=>{
    const r=el.getBoundingClientRect();
    return {el,end:top+r.bottom-y-(el.matches('.exercise')?58:0)};
  });
  layout={w,h,y,lineWidth:rail.getBoundingClientRect().width,crops:[],panels,sections,stops,items,arrow:app.querySelector(".go-down")};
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
  const m=trip(phase,1,scrollY,layout.panels,layout.stops).m;
  return ()=>{
    invalidate();measure();
    if(zone>0&&zone===zoneAt(scrollY)&&phase-zone<.9999)
      anchor={phase,zone,top:scrollY,m};
  };
}
// Stream a second pose while the previous frame is being presented.
// Never replay a backlog after a fast fling.
const frames=[];
let worker,pending,started=false,draws=0;
let quality=1,delivered=0,pressure=0;
function pace(){
  const time=performance.now(),dt=time-delivered;
  delivered=time;
  if(dt>140)return;
  pressure=clamp(pressure+(dt>21?.09:dt>12?.02:-.05));
  if(pressure>.8)quality=.8;
  if(pressure<.24)quality=1;
}
const titles=["Обзор","Тренировки","Кор","Дневник","Награды"];
const chapter=document.querySelector(".chapters");
let previousTitle;
function captions(phase){
  const now=phase<1?clamp((phase-.58)/.42):phase;
  const stamp=now<=.74?0:now>=4?4:now%1<=.74?Math.floor(now):now;
  if(previousTitle===stamp)return;
  previousTitle=stamp;
  chapter.hidden=now<=.74;
  if(now<=.74)return;
  const a=Math.min(4,Math.floor(now)),b=Math.min(4,a+1);
  const swap=smooth(.74,.97,now-a);
  const index=Math.max(1,a===4||swap<.5?a:b);
  const tick=chapter.firstElementChild;
  const step="0"+index+" / 04";
  if(tick.textContent!==step)tick.textContent=step;
  for(let i=0;i<2;i++){
    const el=chapter.children[1+i],k=i?b:a;
    if(el.textContent!==titles[k])el.textContent=titles[k];
    const visible=k!==0&&(i?swap>0&&a<4:swap<1||a===4);
    el.hidden=!visible;
    if(!visible)continue;
    const cut=120-145*swap;
    el.style.clipPath=a===4?"none":i?
      "polygon("+cut+"% 0,110% 0,110% 100%,"+(cut-22)+"% 100%)":
      "polygon(-10% 0,"+cut+"% 0,"+(cut-22)+"% 100%,-10% 100%)";
    const fill=i?smooth(.46,.996,swap):1;
    el.style.setProperty("--fill",fill.toFixed(3));
    el.style.transform="translate3d("+((i?1-swap:a===4?0:-swap)*9)+"%,0,0)";
  }
  chapter.style.opacity=String(smooth(.74,.84,now));
}

function sendPose(args,top){
  pending={args,top,layout};
  if(frames.length>=(draws?2:1)||!started||document.hidden)return;
  frames.push(pending);pending=null;
  worker.postMessage({args});
}
function finish(){
  arrival?.remove();arrival=null;
  disposePreview();stage.classList.add("ready");stage.classList.remove("quick");
  document.documentElement.dataset.webgl="ready";
}
function listen(){
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();fallback(e)});
  canvas.addEventListener("webglcontextrestored",()=>{loading=false;load()});
}
async function load(main=false){
  if(loading||media.matches)return;
  loading=true;
  if(!main&&canvas.transferControlToOffscreen&&typeof Worker!=="undefined"){
    function retry(e){
      worker?.terminate();worker=null;drive=null;started=loading=false;frames.length=0;pending=null;last="";
      console.warn("Local WebGL renderer",String(e));
      const replacement=canvas.cloneNode(false);canvas.replaceWith(replacement);canvas=replacement;
      invalidate();load(true);
    }
    try{
      worker=new Worker(new URL("./coast.js",document.baseURI),{type:"module"});
      worker.onerror=e=>{e.preventDefault();retry(e.message)};
      worker.onmessage=({data})=>{
        if(data.error){retry(data.error);return}
        if(data.loaded){
          stage.dataset.gpu=data.device;
          started=true;drive=sendPose;last="";requestFrame();return;
        }
        const rendering=frames.shift();pace();
        if(stage.dataset.resolution!==data.size)stage.dataset.resolution=data.size;stage.dataset.draws=++draws;
        if(!media.matches&&!document.hidden&&rendering.layout===layout){
          if(!stage.classList.contains("ready")&&(!pending||Math.abs(rendering.top-pending.top)<8||rendering.args[4]===1))finish();
          if(stage.classList.contains("ready")){
            edge=data.edge;
            if(edge&&layout.crossingPost===rendering.args[0].post)
              layout.panels.update(rendering.top,edge);
          }
        }
        if(pending&&!media.matches&&!document.hidden)sendPose(pending.args,pending.top);
      };
      const target=canvas.transferControlToOffscreen();
      worker.postMessage({canvas:target,dpr:devicePixelRatio},[target]);
      beginTransfers(worker);return;
    }catch(error){retry(error);return}
  }
  try{
    listen();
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
  const {w,h,y,stops,arrow,items}=layout;
  const reading=top>=stops[1];
  const entry=clamp(phase/.52);
  const journey=trip(phase,entry,top,layout.panels,stops);
  const m=journey.m;
  const vv=window.visualViewport;
  const vh=vv?.height||h;
  const middle=vh*.5+(vv?.offsetTop||0);
  const center=mix(h*(w>700?.48:.403),middle,smooth(.02,.71,entry));
  journey.offsetX=(vv?vv.offsetLeft+vv.width*.5:w*.5)-w*.5;
  journey.stage=y;
  journey.detail=quality;
  if(!media.matches){
    captions(phase);
    const cover=layout.sections[0];
    if(entry<.22||layout.entry==null||layout.entry<.22){
      const fade=1-smooth(.015,.187,entry);
      const cut=130-170*smooth(.02,.18,entry);
      cover.style.setProperty("--cut",cut+"%");
      cover.style.setProperty("--cover",Math.min(1,fade*2));
      cover.style.setProperty("--hold",Math.min(top,260)+"px");
      cover.style.visibility=fade?"visible":"hidden";
    }
  }else{
    layout.sections[0].removeAttribute("style");
  }
  // The crop changes for the current stop only. Keep the rest of the
  // document out of the paint invalidation path during a swipe.
  for(let i=1;i<5;i++){
    const clip=top<=stops[i]?0:i<4&&top>stops[i+1]?-1:top-stops[i];
    if(layout.crops[i]===clip)continue;
    layout.crops[i]=clip;
    layout.sections[i].style.clipPath=clip<0?"inset(100% 0 0)":clip?"inset("+clip+"px 0 0)":"none";
  }
  const route=phase<.52 ? .22*entry : phase<1 ? .22+.78*m/40
    :phase<2 ? 1+(m-40)/28 : phase<3 ? 2+(m-68)/74.9
    :phase<4 ? 3+(m-142.9)/23.1 : 4;
  const travel=clamp(route/4);
  if(layout.travel!==travel){
    layout.travel=travel;
    rail.style.setProperty("--travel",travel);
    rail.style.setProperty("--cursor",travel*layout.lineWidth+"px");
  }
  if(entry!==layout.entry){stage.dataset.entry=entry.toFixed(5);layout.entry=entry}
  stage.dataset.phase=phase.toFixed(5);
  stage.dataset.metres=m.toFixed(4);
  const done=media.matches?null:items.find(o=>o.end>=top && o.end<top+65);
  if(leaving && done!==leaving)leaving.el.style.removeProperty("scale");
  if(done)done.el.style.scale=String(.98+.02*(done.end-top)/65);
  leaving=done;
  const zone=String(Math.min(4,Math.floor(phase+.17)));
  if(stage.dataset.zone!==zone)stage.dataset.zone=zone;

  if(layout.reading!==reading){
    stage.classList.toggle("reading",reading);layout.reading=reading;
  }
  if(layout.arrowVisible!==(phase<.22)){
    layout.arrowVisible=phase<.22;arrow.style.visibility=layout.arrowVisible&&entry<.187?"visible":"hidden";
  }
  if(!drive||media.matches||(worker&&!stage.classList.contains("ready"))){
    stage.style.setProperty("--cy",center+"px");
    stage.classList.remove("ready");
    if(media.matches)document.documentElement.dataset.webgl="static";
    const quick=!media.matches&&document.documentElement.dataset.webgl!=="fallback";
    stage.classList.toggle("quick",quick);
    if(arrival){
      const onMark=w<=690&&Math.abs(m-firstMetre)<1.32&&!media.matches;
      arrival.hidden=!onMark;
      if(onMark)arrival.style.top=center+"px";
    }
    if(quick&&(!arrival||arrival.hidden||!arrival.naturalWidth))preview(w,h,center,entry,m);
    layout.panels.update(top,null);
    if(!drive||media.matches)return;
  }
  const signature=[m,journey.post,center,w,h,entry,journey.offsetX,y].join("/");
  if(worker){
    // Leave hit targets live even when the GPU is still delivering an
    // earlier view. Use the measured 3D edges during the actual crossing.
    const crossing=journey.post!=null&&Math.abs(m-journey.post)<=.391;
    layout.crossingPost=crossing?journey.post:null;
    if(!crossing)layout.panels.update(top,null);
    if(signature!==last){
      sendPose([journey,center,w,h,entry],top);
      last=signature;
    }else if(!frames.length)layout.panels.update(top,edge);
    return;
  }
  if(signature!==last||!stage.classList.contains("ready")){
    try{
      edge=drive(journey,center,w,h,entry);
      finish();last=signature;
    }catch(e){fallback(e);requestFrame();return}
  }
  layout.panels.update(top,edge);
}
media.addEventListener("change",()=>{last="";invalidate();load()});

window.addEventListener("resize",()=>{
  if(layout&&!dirty&&scrollY>0)pinRoute()();else invalidate();
},{passive:true});
// Do not reset the road, animation, or expanded day on tab/app switches.
document.addEventListener("visibilitychange",()=>{if(!document.hidden){last="";invalidate()}});
window.addEventListener("pageshow",()=>{last="";invalidate()});
document.fonts.ready.then(invalidate);
new ResizeObserver(invalidate).observe(app);
window.addEventListener("scroll",requestFrame,{passive:true});
// A single passive scroll listener plus the ResizeObserver above cover
// both native gestures and content-size changes without another frame loop.
requestFrame();load();

window.visualViewport?.addEventListener("resize",requestFrame,{passive:true});
window.visualViewport?.addEventListener("scroll",requestFrame,{passive:true});
