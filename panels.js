// The rail owns ordinary document height. Its pinned view is a window onto
// real HTML articles. No pointer capture or scroll animation is involved.
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const still=matchMedia("(prefers-reduced-motion: reduce)");
const idle={transitions:[],planTransitions:[],update(){}};
let focusCard;
const ease=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)};
const faces=new WeakMap();
// Rasterise the broad penumbra once. No new gradient shaders or inherited
// custom properties need to be evaluated on the first frame of a crossing.
let texture;
function cornerLight(card){
  if(!texture){
    texture=document.createElement("canvas");
    texture.width=texture.height=80;
    const c=texture.getContext("2d"),g=c.createRadialGradient(40,40,0,40,40,40);
    g.addColorStop(0,"#fa648438");g.addColorStop(.44,"#fa64841b");g.addColorStop(1,"#fa648400");
    c.fillStyle=g;c.fillRect(0,0,80,80);
  }
  const lamp=texture.cloneNode(false);
  lamp.className="window-wash";
  lamp.setAttribute("aria-hidden","true");
  lamp.getContext("2d").drawImage(texture,0,0);
  card.append(lamp);return lamp;
}
function face(frame){
  if(faces.has(frame))return faces.get(frame);
  const card=frame.querySelector(".day-card,.core-card");
  const title=card.querySelector("h3,h2");
  const chars=[];
  // Preserve word wrapping and a single accessible name.
  for(const word of title.textContent.split(/(\s+)/)){
    if(!chars.length)title.replaceChildren();
    if(!word.trim()){title.append(word);continue}
    const group=document.createElement("span");
    group.className="lit-word";
    for(const ch of word){
      const letter=document.createElement("span");
      letter.textContent=ch;chars.push(letter);group.append(letter);
    }
    title.append(group);
  }
  const f={card,lamp:cornerLight(card),title,chars,copy:card.querySelectorAll(".day-copy p,ul"),drawer:frame.querySelector("#day-drawer")};
  faces.set(frame,f);return f;
}
function reset(frame){
  frame.removeAttribute("inert");frame.classList.remove("in-frame");
  frame.style.removeProperty("visibility");frame.style.removeProperty("pointer-events");
  frame.style.removeProperty("transform");delete frame.dataset.shutter;
  const f=faces.get(frame);
  if(!f)return;
  f.lamp.style.opacity="0";
  for(const el of [f.title,...f.chars,...f.copy,...frame.querySelectorAll("#day-drawer")]){
    el.style.removeProperty("opacity");el.style.removeProperty("transform");
  }
  f.key=null;
}
function reveal(frame,show,t,y){
  if(frame.dataset.shutter!==(show?"read":"hidden")){
    frame.dataset.shutter=show?"read":"hidden";
    frame.classList.toggle("in-frame",show);
    frame.inert=!show;
    frame.style.visibility=show?"visible":"hidden";
    frame.style.pointerEvents=show?"":"none";
  }
  if(!show)return;
  const f=face(frame);
  const drawer=frame.querySelector("#day-drawer");
  frame.style.transform=y?"translate3d(0,"+y+"px,0)":"none";
  if(f.key===t&&drawer===f.drawer)return;
  f.key=t;f.drawer=drawer;
  const enter=t>=.405;
  const level=enter?ease(.405,.532,t):1-ease(.25,.405,t);
  f.lamp.style.opacity=String(Math.sin(t*Math.PI)**2);
  f.lamp.style.transform="translate3d("+(t*30-15)+"%,0,0)";
  for(const el of f.copy){
    el.style.opacity=level;
    el.style.transform=level===1?"none":"translate3d(0,"+((enter?8:-8)*(1-level))+"px,0)";
  }
  if(drawer)drawer.style.opacity=level;
  // Move the entire heading as one layer. Letters only change alpha.
  const titleLevel=enter?ease(.405,.529,t):1-ease(.23,.405,t);
  f.title.style.transform=titleLevel===1?"none":"translateY("+((enter?8:-8)*(1-titleLevel))+"px)";
  for(let i=0;i<f.chars.length;i++){
    const d=.05*i/f.chars.length;
    const a=enter?ease(.405+d,.479+d,t):1-ease(.23+d,.329+d,t);
    const el=f.chars[i];
    el.style.opacity=a;
  }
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
      reset(sheet);
      sheet.removeAttribute("style");
      sheet.parentElement.removeAttribute("style");
    }
    return idle;
  }
  const rect=rail.getBoundingClientRect();
  sheets.forEach(face);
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
  function update(top){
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
    const t=passing?clamp((top-view.from)/crossing,0,1):0;
    const rise=passing?view.to-top:0;
    const stamp=i+"/"+t;
    if(stamp===signature)return;
    signature=stamp;
    const selected=t>=.405?i+1:i;
    sheets.forEach((frame,index)=>reveal(frame,index===selected,t,index===i+1?-rise:0));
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
      reset(frame);
      card.querySelector(".core-check").style.removeProperty("transform");
      card.querySelector("ul").style.removeProperty("clip-path");
      frame.classList.remove("in-frame");
      card.style.removeProperty("transform");
    }
    return idle;
  }

  const rect=rail.getBoundingClientRect();
  cards.forEach(card=>face(card.parentElement));
  const start=Math.round(scrollY+rect.top-y-8);
  const transitions=[];
  let cursor=start;
  const views=cards.map((card,i)=>{
    const height=card.offsetHeight,overflow=Math.max(0,height-room);
    const read=cursor;
    // Allow every cue and the check button to clear the navigation bar
    // before the next instruction enters.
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
  function update(top){
    const i=Math.max(0,views.findLastIndex(v=>top>=v.read));
    const view=views[i];
    const passing=i<cards.length-1 && top>=view.from;
    const dy=i===cards.length-1?0:Math.round(clamp(top-view.read,0,view.overflow));
    const t=passing?clamp((top-view.from)/crossing,0,1):0;
    const stamp=i+"/"+dy+"/"+t;
    if(stamp===signature)return;
    signature=stamp;
    const selected=t>=.405?i+1:i;
    cards.forEach((card,index)=>{
      const slide=index===i?dy:0;
      reveal(card.parentElement,index===selected,t,-slide);
      if(index===selected){
        // The last instruction scrolls in the normal flow. Never clip its tail.
        const lift=index===cards.length-1?0:Math.max(0,views[index].overflow-slide);
        const check=card.querySelector(".core-check");
        check.style.transform=lift?"translate3d(0,-"+lift+"px,0)":"none";
        card.querySelector("ul").style.clipPath=lift?"inset(0 -8px "+lift+"px -8px)":"none";
      }
    });
  }
  return {transitions,planTransitions:plan.transitions,update(top){
    plan.update(top);
    update(top);
  }};
}
