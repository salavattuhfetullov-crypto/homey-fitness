// The rail owns ordinary document height. Its pinned view is a window onto
// real HTML articles. No pointer capture or scroll animation is involved.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const still=matchMedia("(prefers-reduced-motion: reduce)");
const idle={transitions:[],planTransitions:[],update(){}};
let focusCard;
function split(edge,ratio,rect,room,shop){
  const dx=edge?.dx??(shop?-.52:-.74);
  const gutter=70-dx*(room+88);
  const x=rect.width+gutter-(rect.width+gutter+70)*ratio;
  return {dx,l:(edge?.left??x-12)-rect.left,r:(edge?.right??x+12)-rect.left};
}
// Rasterise the same diagonal aperture once per crossing. Moving the
// aperture and its contents by opposite amounts keeps the text stationary.
function reveal(frame,current,entering,passing,pair,offset,room,y){
  const face=frame.firstElementChild;
  const state=current?(passing?"out":"read"):entering?"in":"hidden";
  const changed=frame.dataset.shutter!==state;
  if(changed){
    frame.dataset.shutter=state;
    frame.classList.toggle("in-frame",state!=="hidden");
    frame.style.pointerEvents=state==="hidden"?"none":"";
    if(state==="hidden"||state==="read"){
      frame.style.clipPath=current?"none":"inset(50%)";
      face.style.transform="none";
      frame.style.transform="none";
    }
  }
  if(state==="hidden")return;
  if(state==="read"){
    frame.style.transform=y?"translate3d(0,"+y+"px,0)":"none";
    return;
  }
  const x=entering?pair.r:pair.l;
  // The face is inside the aperture on the incoming side.
  const a=offset-12,b=offset+room+100;
  const dx=Math.round(pair.dx*10000)/10000;
  const end=entering?"6000px":"-6000px";
  const shape=[a,b,dx,end].join("/");
  if(changed||frame.dataset.shape!==shape){
    frame.dataset.shape=shape;
    frame.style.clipPath="polygon("+end+" "+a+"px,"+(-dx*12)+"px "+a+"px,"+dx*(room+100)+"px "+b+"px,"+end+" "+b+"px)";
  }
  frame.style.transform="translate3d("+x+"px,"+y+"px,0)";
  face.style.transform="translate3d("+(-x)+"px,0,0)";
}
document.addEventListener("focusin",event=>focusCard?.(event));

// Each sheet stays in normal flow through its last action, including a
// variable-height workout. Only the short crossing uses a sticky pin. The
// overlap is the visible part of that sheet, never the whole workout.
function measurePlan(y,w,room,crossing,active){
  const rail=document.getElementById("plan-days");
  if(!rail)return idle;
  const sheets=[...rail.querySelectorAll(".day-sheet")];
  const body=rail.querySelector(".drawer-body");
  rail.classList.toggle("travelling",active);
  if(!active){
    body?.style.removeProperty("clip-path");
    rail.style.removeProperty("--room");
    for(const sheet of sheets){
      sheet.classList.remove("in-frame");delete sheet.dataset.shutter;sheet.firstElementChild.style.removeProperty("transform");
      sheet.removeAttribute("style");
      sheet.parentElement.removeAttribute("style");
    }
    return idle;
  }
  const rect=rail.getBoundingClientRect();
  const heights=sheets.map(s=>s.offsetHeight);
  const drawer=body&&{
    index:sheets.indexOf(body.closest(".day-sheet")),
    offset:body.offsetTop,
    head:body.previousElementSibling.offsetHeight,
    sticky:getComputedStyle(body.previousElementSibling).position==="sticky"
  };
  // On the last swipe, align a complete summary or instruction with the
  // heading. Avoid leaving the underside of the timer or a single line of
  // the previous paragraph trapped just below the floating close button.
  let finalRoom=room;
  if(drawer?.sticky&&w<=700){
    const bottom=body.offsetTop+body.offsetHeight;
    for(const node of body.querySelectorAll(".workout-aside > .progress-card")){
      const needed=bottom-node.offsetTop+drawer.head;
      if(needed<=room){finalRoom=needed;break}
    }
  }
  rail.style.setProperty("--room",room+"px");
  const transitions=[];
  let cursor=Math.round(scrollY+rect.top-y-8);
  const views=sheets.map((sheet,i)=>{
    const read=cursor;
    const visible=Math.min(heights[i],i===drawer?.index?finalRoom:room);
    const overflow=heights[i]-visible;
    const dwell=i===0?78:130;
    const from=read+overflow+dwell;
    const to=from+crossing;
    if(i<sheets.length-1){
      transitions.push({from,to});
      sheet.style.top="calc(var(--stage) + 8px - "+overflow+"px)";
      sheet.parentElement.style.setProperty("--after",dwell+crossing+"px");
      sheet.parentElement.style.marginBottom=-visible+"px";
      cursor=to;
    }
    return {read,from,to,overflow};
  });
  let signature="";
  let lastCrop=-1;
  function update(top,edge){
    const i=Math.max(0,views.findLastIndex(v=>top>=v.read));
    const view=views[i];
    if(drawer){
      // Hide exercise fragments behind the pinned close bar, without
      // creating an extra scroll container for the controls or keyboard.
      const pos=i===sheets.length-1 ? top-view.read : Math.min(view.overflow,top-view.read);
      const crop=i===drawer.index&&drawer.sticky?Math.max(0,Math.round(pos-8-drawer.offset+drawer.head+4)):0;
      if(lastCrop!==crop){
        body.style.clipPath=crop?"inset("+crop+"px -12px -12px)":"none";
        lastCrop=crop;
      }
    }
    const passing=i<sheets.length-1 && top>=view.from;
    const pair=split(edge,(top-view.from)/crossing,rect,room,true);
    const {l:left,r:right}=pair;
    const rise=passing?view.to-top:0;
    const stamp=passing?[i,left,right,rise].join("/"):i;
    if(stamp===signature)return;
    signature=stamp;
    for(const [index,sheet] of sheets.entries()){
      const current=index===i,entering=index===i+1&&passing;
      reveal(sheet,current,entering,passing,pair,current?view.overflow:0,room,entering?-rise:0);
    }
  }
  function focus(event){
    const target=event.target;
    if(!target.matches(":focus-visible")||target.id==="day-drawer")return;
    const sheet=target.closest(".day-sheet"),i=sheets.indexOf(sheet);
    if(i<0)return;
    const view=views[i];
    if(scrollY>=view.read-1&&scrollY<=view.from || i===0&&scrollY<view.read)return;
    const offset=target.closest(".day-card")?0:target.getBoundingClientRect().top-sheet.getBoundingClientRect().top-room*.4;
    window.scrollTo({top:view.read+Math.max(0,offset),behavior:"instant"});
  }
  return {transitions,update,focus};
}
export function measurePanels(y,w,h){
  const rail=document.querySelector("#core .core-rail");
  if(!rail)return idle;
  const cards=[...rail.querySelectorAll(".core-card")];
  const active=!still.matches && cards.length>1;
  const nav=document.querySelector(".mobile-nav");
  const room=Math.max(85,h-y-8-(nav?.offsetHeight||0)-16);
  const crossing=clamp(Math.round(1.05*w),260,470);
  const plan=measurePlan(y,w,room,crossing,active);
  rail.classList.toggle("travelling",active);
  if(!active){
    rail.style.removeProperty("height");
    rail.querySelector(".core-grid").style.removeProperty("height");
    focusCard=null;
    for(const card of cards){
      const frame=card.parentElement;
      frame.removeAttribute("style");delete frame.dataset.shutter;
      frame.classList.remove("in-frame");
      card.style.removeProperty("transform");
    }
    return idle;
  }

  const rect=rail.getBoundingClientRect();
  const start=Math.round(scrollY+rect.top-y-8);
  const transitions=[];
  let cursor=start;
  const views=cards.map((card,i)=>{
    const height=card.offsetHeight,overflow=Math.max(0,height-room);
    const read=cursor;
    // Allow every cue and the check button to clear the navigation bar
    // before the nearest pillar begins to mask this card.
    const from=read+overflow+(i===0?100:125);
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
    plan.focus?.(event);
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
    const pair=split(edge,(top-view.from)/crossing,rect,room,false);
    const {l:left,r:right}=pair;
    const stamp=passing?[i,dy,left,right].join("/"):i+"/"+dy;
    if(stamp===signature)return;
    signature=stamp;
    for(const [index,card] of cards.entries()){
      const current=index===i,entering=index===i+1&&passing;
      reveal(card.parentElement,current,entering,passing,pair,current?dy:0,room,current?-dy:0);
    }
  }
  return {transitions,planTransitions:plan.transitions,update(top,edge){
    plan.update(top,edge);
    update(top,edge);
  }};
}
