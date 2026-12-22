// Do not run preview shader compilation or geometry updates on the UI
// thread when OffscreenCanvas is available. Drop superseded swipe positions.
let worker,draw,busy,queued,last,local,transferred,failed;
function freshCanvas(){
  const old=document.querySelector("#preview");
  const next=old.cloneNode(false);
  old.replaceWith(next);transferred=false;
  return next;
}
function reveal(){
  document.querySelector(".coast").classList.add("preview-ready");
}
function fallback(){
  if(local||failed)return;
  worker?.terminate();worker=null;
  const canvas=transferred?freshCanvas():document.querySelector("#preview");
  local=import("./entry.js").then(({initialize})=>{
    if(!last)return;
    draw=initialize(canvas);draw(...last);reveal();
  }).catch(()=>{failed=true});
}
export function preview(w,h,center,u,m){
  if(failed)return;
  last=[w,h,center,u,m,devicePixelRatio];
  if(draw){
    try{draw(...last)}catch{failed=true}
    return;
  }
  if(local)return;
  if(worker){
    if(busy){queued=last;return}
    busy=true;worker.postMessage({args:last});return;
  }
  const canvas=document.querySelector("#preview");
  if(!canvas.transferControlToOffscreen||typeof Worker==="undefined")return fallback();
  try{
    worker=new Worker(new URL("./entry.js",document.baseURI),{type:"module"});
    worker.onerror=e=>{e.preventDefault();if(last)fallback()};
    worker.onmessage=()=>{
      if(!last)return;
      reveal();
      if(queued){worker.postMessage({args:queued});queued=null}
      else busy=false;
    };
    const surface=canvas.transferControlToOffscreen();
    busy=transferred=true;
    worker.postMessage({canvas:surface,args:last},[surface]);
  }catch{fallback()}
}
export function disposePreview(){
  worker?.terminate();draw?.dispose();
  last=queued=local=worker=draw=null;
  busy=false;
  if(transferred)freshCanvas();
  document.querySelector(".coast").classList.remove("preview-ready");
}
