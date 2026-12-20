// The rail owns ordinary document height. Its pinned view is a window onto
// real HTML articles. No pointer capture or scroll animation is involved.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const still=matchMedia("(prefers-reduced-motion: reduce)");
const idle={transitions:[],update(){}};
let focusCard;
document.addEventListener("focusin",event=>focusCard?.(event));
export function measurePanels(y,w,h){
  const rail=document.querySelector("#core .core-rail");
  if(!rail)return idle;
  const cards=[...rail.querySelectorAll(".core-card")];
  const active=!still.matches && cards.length>1;
  rail.classList.toggle("travelling",active);
  if(!active){
    rail.style.removeProperty("height");
    rail.querySelector(".core-grid").style.removeProperty("height");
    focusCard=null;
    for(const card of cards){
      card.style.removeProperty("clip-path");
      card.style.removeProperty("transform");
      card.style.removeProperty("pointer-events");
    }
    return idle;
  }

  const nav=document.querySelector(".mobile-nav");
  const rect=rail.getBoundingClientRect();
  const start=Math.round(scrollY+rect.top-y-8);
  const room=Math.max(100,h-y-8-(nav?.offsetHeight||0)-16);
  const crossing=clamp(Math.round(.8*w),260,470);
  const transitions=[];
  let cursor=start;
  const views=cards.map((card,i)=>{
    const height=card.offsetHeight,overflow=Math.max(0,height-room);
    const read=cursor;
    // Allow every cue and the check button to clear the navigation bar
    // before the nearest pillar begins to mask this card.
    const from=read+overflow+(i===0?36:105);
    const to=from+crossing;
    if(i<cards.length-1){
      transitions.push({from,to});
      cursor=to;
    }
    return {read,overflow,from,to,height};
  });
  const last=views.at(-1);
  // Release the sticky viewport at the last exercise. The final card
  // and note then travel up the screen in the normal flow.
  rail.style.height=(last.read-start+last.height)+"px";
  rail.querySelector(".core-grid").style.height=last.height+"px";
  focusCard=event=>{
    if(!event.target.matches(".core-check:focus-visible"))return;
    const i=cards.indexOf(event.target.closest(".core-card"));
    if(i<0)return;
    const view=views[i];
    if(scrollY<view.read+view.overflow || scrollY>view.from)
      window.scrollTo({top:view.read+view.overflow,behavior:"instant"});
  };
  let signature="";
  function update(top,edge){
    const i=Math.max(0,views.findLastIndex(v=>top>=v.read));
    const view=views[i];
    const passing=i<cards.length-1 && top>=view.from;
    const dy=i===cards.length-1?0:Math.round(clamp(top-view.read,0,view.overflow));
    const centre=w+50-(top-view.from)/crossing*(w+100);
    const left=passing?clamp((edge?.left??centre-16)-rect.left,0,rect.width):rect.width;
    const right=passing?clamp((edge?.right??centre+16)-rect.left,0,rect.width):rect.width;
    const stamp=[i,dy,left,right].join("/");
    if(stamp===signature)return;
    signature=stamp;
    for(const [index,card] of cards.entries()){
      const current=index===i,entering=index===i+1&&right<rect.width;
      const hidden=!current&&!entering;
      const cut=current?rect.width-left:0;
      card.style.clipPath=hidden?"inset(50%)":cut>0?"inset(-20px "+cut+"px -20px -20px)":"none";
      card.style.transform=entering?"translate3d("+right+"px,0,0)":current&&dy?"translate3d(0,-"+dy+"px,0)":"none";
      card.style.pointerEvents=hidden?"none":"";
    }
  }
  return {transitions,update};
}
