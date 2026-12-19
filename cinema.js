const clamp = x => Math.min(1, Math.max(0, x));
function ease(x, a=0, b=1) {
  const t = clamp((x-a)/(b-a));
  return t*t*(3-2*t);
}

// Project the visible surfaces back through the studio camera. Distance in metres.
// Two camera calibrations share a curved fascia, bonnet, glass, wheel arches and floor.
function buildCar(T, image, front) {
  const width = front ? 2.64 : 5.85;
  const height = width * image.naturalHeight/image.naturalWidth;
  const d = front ? 4.85 : 8.5;
  const camera = new T.PerspectiveCamera(360/Math.PI*Math.atan(height/(2*d)),width/height,.05,30);
  function point(u,v){
    const y = 1-v;
    const x = (u-(front ? .427:.19))*(front?2.45:3.85);
    const hood = ease(y,front ? .31:.24,front ? .53:.48);
    const glass = ease(y,front ? .14:.05,front ? .36:.29);
    const edge = Math.abs(x);
    const bonnet = .69*(1-hood)+.86*(1-glass);
    const belt = front ? .27*x*x + .37*ease(edge,.82,1.31) : 2.65*ease(u,.26,.99) + .17*x*x/(1+x*x);
    const arch = front ? ease(edge,.43,.75)*(1-ease(edge,.75,.96)) : Math.exp(-(((u-.493)/.079)**2));
    const grille = .05*(1-ease(edge,.2,.39))*ease(y,.5,.56);
    const skin = .12 - belt - bonnet + .085*arch*ease(y,.26,.46) - grille;
    const floor = 1.65*(y-.88);
    const z = skin+(floor-skin)*ease(y,.84,.99);
    return new T.Vector3((u-.5)*width*(d-z)/d,(v-.5)*height*(d-z)/d,z);
  }
  const geo = new T.PlaneGeometry(width,height,156,90);
  const {uv, position} = geo.attributes;
  for(let i=0;i<position.count;i++){
    const p = point(uv.getX(i),uv.getY(i));
    position.setXYZ(i,p.x,p.y,p.z);
  }
  geo.computeVertexNormals();
  const map = new T.Texture(image);
  map.colorSpace = T.SRGBColorSpace;
  map.needsUpdate = true;
  const lamp = front ? [.694,.447] : [.35,.51];
  const anchor = point(...lamp);
  const material = new T.ShaderMaterial({
    uniforms:{photo:{value:map}, sweep:{value:0}, light:{value:new T.Vector2(...lamp)}, frontal:{value:+front}},
    vertexShader:`
      varying vec2 coord;
      varying vec3 normalView;
      void main(){
        normalView=normalMatrix*normal;
        coord=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D photo;
      uniform float sweep,frontal;
      uniform vec2 light;
      varying vec2 coord;
      varying vec3 normalView;
      void main(){
        vec3 base=texture2D(photo,coord).rgb;
        vec2 p=vec2(coord.x,1.-coord.y);
        float paint=smoothstep(.04,.19,base.r-base.g);
        float h=smoothstep(.23,.36,p.y)*(1.-smoothstep(.46,.54,p.y));
        float sx=mix(.025,light.x,sweep)+.35*(.42-p.y);
        float edge=p.x-sx+normalize(normalView).x*.045;
        float strip=exp(-edge*edge*720.)+.26*exp(-edge*edge*80.);
        vec2 delta=(coord-light)*vec2(1.,.86);
        float glow=exp(-dot(delta,delta)*820.);
        base+=vec3(1.,.96,.97)*(.46*strip*h*paint*sin(3.14159*sweep)+.2*glow*sweep);
        gl_FragColor=vec4(base,1.);
        #include <colorspace_fragment>
      }`
  });
  const scene = new T.Scene();
  scene.add(new T.Mesh(geo,material));
  return {
    draw(renderer,t,sweep){
      material.uniforms.sweep.value = sweep;
      camera.position.set(anchor.x*t*.78,anchor.y*t*.67,d*(1-.39*t));
      camera.rotation.z=.049*t;
      camera.zoom = 1 + .21*t;
      camera.updateProjectionMatrix();
      renderer.render(scene,camera);
      return anchor.clone().project(camera);
    },
    dispose(){geo.dispose();material.dispose();map.dispose()}
  };
}

function studio(app, host) {
  const picture=host.querySelector("img");
  const frame=app.querySelector(".training-poster");
  const line=frame.querySelector(".light-cut");
  const date=app.querySelector(".week-panel .is-today i");
  const root=document.documentElement;
  let renderer,car,raf,ro,stop,disposed=false,start,dist=1;
  let last=-1, front=false, source="";
  const canvas=document.createElement("canvas");
  const schedule=()=>{if(!raf && !disposed) raf=requestAnimationFrame(draw)};
  function draw(now){
    raf=0;
    if(!car || disposed || document.hidden) return;
    const s=clamp(scrollY/dist);
    const sweep=ease((now-start)/820);
    if(s===1 && last===1) return;
    last=s;
    const camera=ease(s,0,.78);
    const pos=car.draw(renderer,camera,sweep);
    host.dataset.live="";
    root.dataset.webgl="ready";
    const origin=frame.getBoundingClientRect();
    const target=date.getBoundingClientRect();
    const rect=host.getBoundingClientRect();
    const x=rect.x-origin.x+rect.width*(.5+.5*pos.x);
    const y=rect.y-origin.y+rect.height*(.5-.5*pos.y);
    const endX=target.x-origin.x+target.width/2;
    const endY=target.y-origin.y+target.height/2;
    const align=ease(s,.29,.88);
    const fade=ease(s,.51,.76);
    // Move the optical axis into the calendar as the foreground comes into focus.
    canvas.style.transform="translate("+(endX-x)*align+"px,"+(endY-y)*align+"px)";
    canvas.style.opacity=1-fade;
    host.style.clipPath='inset(-50% -80% '+Math.max(-200,rect.bottom-target.y-8)+'px -80%)';
    const w=target.width+(1-align)*rect.width*.074;
    const color=ease(s,.81,.9);
    line.style.width=w+"px";
    line.style.background="rgb("+[255-87*color,255-219*color,255-159*color].join(",")+")";
    line.style.boxShadow="0 0 "+(12*(1-color))+"px #ffaaca";
    line.style.transform="translate("+(x+(endX-x)*align-w/2)+"px,"+(y+(endY-y)*align-1.5)+"px) rotate("+(-5*(1-camera))+"deg)";
    line.style.opacity=ease(s,.08,.32)*(1-ease(s,.9,1));
    date.style.opacity=1-.6*ease(s,.5,.69)*(1-ease(s,.86,.98));
    if(sweep<1 && s<1) schedule();
  }
  function resize(){
    if(!renderer||disposed)return;
    const mobile=matchMedia("(max-width:700px)").matches;
    if(mobile!==front || picture.currentSrc!==source){reset();return}
    const width=host.clientWidth,height=host.clientHeight;
    renderer.setPixelRatio(Math.min(2.5,devicePixelRatio,1536/width));
    renderer.setSize(width,height,false);
    dist=Math.max(200,frame.offsetHeight*.78);
    last=-1;
    schedule();
  }
  function clear(){
    cancelAnimationFrame(raf);raf=0;
    delete host.dataset.live;
    host.style.clipPath='';
    line.style.opacity=0;
    date.style.opacity="";
    car?.dispose();car=null;
  }
  function reset(){
    clear();
    if(disposed||!renderer||!picture.complete||!picture.naturalWidth)return;
    front=matchMedia("(max-width:700px)").matches;
    source=picture.currentSrc;
    if(front!==source.includes("front"))return;
    car=buildCar(three,picture,front);
    start=performance.now();resize();
  }
  let three;
  function failed(){
    destroy();
    root.dataset.webgl="fallback";
  }
  function destroy(){
    disposed=true;clear();
    ro?.disconnect();stop?.();
    window.removeEventListener("scroll",schedule);
    document.removeEventListener("visibilitychange",schedule);
    canvas.removeEventListener("webglcontextlost",failed);
    picture.removeEventListener("load",reset);
    renderer?.dispose();renderer?.forceContextLoss();canvas.remove();
  }
  async function init(){
    const T=await import("./assets/vendor/three/three.module.min.js");
    if(disposed)return;
    three=T;
    const context=canvas.getContext("webgl2",{alpha:true,antialias:false,powerPreference:"low-power"});
    if(!context)return failed();
    renderer=new T.WebGLRenderer({canvas,context,alpha:true});
    host.append(canvas);
    canvas.addEventListener("webglcontextlost",failed);
    picture.addEventListener("load",reset);
    document.addEventListener("visibilitychange",schedule);
    if(window.Motion?.scroll)stop=window.Motion.scroll(schedule,{trackContentSize:true});
    else window.addEventListener("scroll",schedule,{passive:true});
    ro=new ResizeObserver(resize);ro.observe(host);ro.observe(frame);
    reset();
  }
  init().catch(failed);
  return destroy;
}
export function mountCinema(app,enabled){
  const host=app.querySelector(".poster-art");
  document.documentElement.dataset.webgl=enabled?"pending":"static";
  if(!enabled || !host)return ()=>{};
  return studio(app,host);
}
export function finishSession(day,total){
  document.querySelector(".finish-shot")?.remove();
  const shot=document.createElement("aside");
  shot.className="finish-shot";
  shot.innerHTML='<div class="finish-car"></div><strong>'+day.title+'</strong>Выполнено '+total+' из '+total+' подходов';
  document.querySelector("#completion-state").append(shot);
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches)
    shot.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.84},{opacity:0}],{duration:2800,fill:"both"});
  setTimeout(()=>shot.remove(),2800);
}
