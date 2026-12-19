import * as T from "./assets/vendor/three/three.module.min.js";
import { createWorld } from "./studio-world.js?v=stride-4";

const clamp = (n) => Math.min(1, Math.max(0, n));
const ease = (n) => n * n * (3 - 2 * n);
const ramp = (n, from, to) => ease(clamp((n - from) / (to - from)));
const mix = T.MathUtils.lerp;
const rooms = ["overview", "plan", "core", "progress", "achievements"];

// Time along the tour, subject X/Z and yaw, camera boom X/Y/Z, focus height,
// horizontal and vertical shift of the optical centre. Positions in metres.
const shots = [
  [0,0,0,0, 0,.47,2.19,.477,0,-.28],
  [.09,0,.2,0, 0,.568,1.88,.57,0,-.06],
  [.18,0,.61,0, 0,.82,1.68,.78,0,.08],
  [.25,.06,1.01,.35, -.26,1.03,1.87,1.12,0,.2],
  [.34,.46,1.19,1.69, -.91,.63,4.78,.56,0,.08],
  [.425,.93,.01,3.08, -5.48,.44,.03,.43,0,0],
  [.52,.62,-1.82,3.34, -5.29,.36,1.26,.42,0,0],
  [.64,.19,-4.48,3.25, -1.08,.32,3.68,.57,0,0],
  [.77,.04,-7.84,3.14, -.13,.78,4.52,.83,.26,0],
  [.87,.04,-10,3.12, .48,1.25,5.51,1.05,.51,0],
  [1,.12,-13,3.14, .2,1.62,5.83,1.07,.84,0],
  [1.32,.19,-16.31,3.06, -.98,.91,4.45,.64,.27,0],
  [1.51,.67,-19.6,2.85, -1.41,.63,3.65,.61,.06,0],
  [1.61,1.3,-21.6,2.8, -1.11,.64,3.72,.59,.05,0],
  [1.74,1.93,-23.48,2.95, -.49,1.27,5.2,.69,.50,0],
  [2,2.12,-26,3.14, -.48,1.62,5.74,1.05,.84,0],
  [2.28,1.96,-29.22,3.22, -.82,.85,4.55,.65,.36,0],
  [2.49,1.6,-32.95,3.25, -1.88,.75,3.94,.81,.02,0],
  [2.66,1.31,-35.6,3.24, -4.47,1.1,3.05,1,-.3,0],
  [2.79,1.23,-37.83,3.18, -4.9,1.49,3.8,1.14,-.27,0],
  [3,1.02,-40,3.3, -1.98,1.7,5.82,1,.84,0],
  [3.32,.37,-44.5,3.29, -1.38,.8,4.4,.62,.34,0],
  [3.49,-.23,-47.18,3.34, -1.14,.55,4.2,.61,-.11,0],
  [3.67,-.73,-49.59,3.3, -3.32,1.19,4.42,1,-.37,0],
  [3.8,-1.02,-51.71,3.23, -4.01,1.43,4.72,1.07,-.32,0],
  [4,-1.22,-54,3.14, .16,1.68,5.84,1.06,.84,0],
  [4.34,-1.22,-55.5,3.14, .37,.88,4.82,.79,.05,.22],
  [4.99,-1.22,-63.7,3.14, .37,.64,13.02,.86,0,.24],
];

const key = new Float32Array(10);
function shotAt(t) {
  let i=1;
  while (i<shots.length-1 && t>shots[i][0]) i++;
  const a=shots[i-1], b=shots[i], prev=shots[Math.max(0,i-2)], next=shots[Math.min(shots.length-1,i+1)];
  const dt=b[0]-a[0], u=clamp((t-a[0])/dt);
  for(let j=1;j<10;j++) {
    const m=(b[j]-prev[j])*dt/(b[0]-prev[0]);
    const n=(next[j]-a[j])*dt/(next[0]-a[0]);
    key[j]=mix(a[j],b[j],ease(u))+u*(1-u)*((1-u)*m-u*n);
  }
  return key;
}

function markers(host,world,camera) {
  const panel=document.createElement("div");
  panel.className="locator";
  panel.innerHTML='<svg><path stroke="white" opacity=".6" stroke-width="1" fill="none"/><circle r="2" fill="white"/></svg><span></span>';
  host.append(panel);
  const title=panel.querySelector("span"), dot=panel.querySelector("circle"), path=panel.querySelector("path");
  const point=new T.Vector3(), dir=new T.Vector3(), ray=new T.Raycaster();
  const windows=[[.61,.91],[1.55,1.9],[2.5,2.91],[3.5,3.91]];
  let last=-1, tx=0, ty=0, labelWidth=0;
  function hide() {panel.classList.remove("on");last=-1;}
  return (t,w,h,step,passages)=>{
    const i=windows.findIndex(([a,b])=>t>=a && t<b);
    if(i<0) return hide();
    const pin=world.anchors[i];
    pin.getWorldPosition(point);
    dir.subVectors(point,camera.position);
    ray.far=dir.length()-.05;
    ray.set(camera.position,dir.normalize());
    point.project(camera);
    if(Math.abs(point.x)>.985 || Math.abs(point.y)>.96 || Math.abs(point.z)>1 ||
       ray.intersectObjects(world.solid,false).length) return hide();
    const rect=passages[i].getBoundingClientRect();
    const top=Math.max(16,rect.top+9), bottom=Math.min(h-47,rect.bottom-46);
    const x=(point.x+1)*w*.5,y=(1-point.y)*h*.5;
    if(bottom<top || y<rect.top || y>rect.bottom) return hide();
    if(last!==i) {
      title.textContent=pin.name;
      labelWidth=title.offsetWidth;
      tx=x;ty=y;last=i;
    }
    tx=T.MathUtils.damp(tx,x,34,step);
    ty=T.MathUtils.damp(ty,y,34,step);
    const left=tx<w*.5;
    const px=left?w-labelWidth-21:21, py=Math.max(top,Math.min(bottom,ty-h*.14));
    const end=left?px:px+labelWidth, bend=end+(left?-17:17);
    dot.setAttribute("cx",tx);dot.setAttribute("cy",ty);
    path.setAttribute("d","M"+tx+" "+ty+" L"+bend+" "+(py+17)+" H"+end);
    title.style.transform="translate3d("+px+"px,"+py+"px,0)";
    panel.classList.add("on");
  };
}

function groundShadow() {
  const textureCanvas = document.createElement("canvas");
  textureCanvas.width = textureCanvas.height = 64;
  const ctx = textureCanvas.getContext("2d");
  const ink = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  ink.addColorStop(0, "#000e");
  ink.addColorStop(.52, "#0009");
  ink.addColorStop(1, "#0000");
  ctx.fillStyle = ink;
  ctx.fillRect(0, 0, 64, 64);
  const material = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(textureCanvas), transparent: true, depthWrite: false,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(1.81, .73), material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = 2;
  return mesh;
}

export function createStudio(app) {
  const root = document.documentElement;
  const host = document.createElement("div");
  host.className = "studio-view";
  host.setAttribute("aria-hidden", "true");
  const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  renderer.setClearColor(0x080a0f);
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  host.append(renderer.domElement);
  document.body.prepend(host);
  const scene = new T.Scene();
  scene.fog = new T.FogExp2(0x090c13, .047);
  scene.add(new T.HemisphereLight(0xb8cbee, 0x332732, 1.28));
  const cool = new T.DirectionalLight(0xd2dff4, 2.45);
  const rim = new T.DirectionalLight(0xff124c, 2.55);
  const sidelight = new T.PointLight(0xa6c0f1, 28, 12, 2);
  scene.add(cool, cool.target, rim, rim.target, sidelight);
  const camera = new T.PerspectiveCamera(42, 1, .06, 48);
  const world = createWorld(scene);
  const eye = new T.Vector3();
  const aim = new T.Vector3();
  const actor = new T.Vector3();

  let state;
  let width = 0;
  let height = 0;
  let frame = 0;
  let previousTime = 0;
  let cameraRoute = 0;
  let wantedRoute = 0;
  let transitions = [];
  let nodes = [];
  let awardTop = 0;
  let awardHeight = 1;
  let cat;
  let shadow;
  let mixer;
  let walk;
  let gallop;
  let load;
  let assetError = false;
  let contextLost = false;
  let releaseScroll;
  let snap = true;

  const locate=markers(host,world,camera);
  const feet=[];
  const from=new T.Vector3(), pad=new T.Vector3(), corrected=new T.Vector3();
  const trail=document.createElementNS("http://www.w3.org/2000/svg","svg");
  trail.innerHTML='<path fill="none" stroke="#ff2561" stroke-width="2.6" stroke-linecap="round"/>';
  trail.setAttribute("class","brand-trail");
  let logoX=0,logoY=0;
  host.append(trail);
  let speed=0, loop=0, intro=0;
  let passages=[], awards=[], finish=0, earned=[];
  const sideKey=new T.PointLight(0xaccdff,0,9);
  scene.add(sideKey);
  sideKey.position.set(-1.6,2.4,-24);
  const routeIsOpen = () => state?.view === "overview";
  const live = () => routeIsOpen() && state.motion && Boolean(cat) && !assetError;

  function invalidate() {
    if (!frame && !document.hidden && !contextLost) frame = requestAnimationFrame(draw);
  }

  function measure() {
    const newWidth=host.clientWidth,newHeight=host.clientHeight;
    if(!newWidth || !newHeight) return;
    if(newWidth!==width || newHeight!==height) {
      width=newWidth;height=newHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, width<=720?1.65:1.35));
      renderer.setSize(width,height,false);
      camera.aspect=width/height;
    }
    if(!routeIsOpen()) return;
    const top=window.scrollY;
    passages=[...app.querySelectorAll(".journey-passage")];
    transitions=passages.map((passage,index)=>{
      const start=index===0?0:top+passage.getBoundingClientRect().top-height*.94;
      const end=top+nodes[index+1].getBoundingClientRect().top-height*.14;
      return [start,Math.max(start+1,end)];
    });
    finish=Math.max(transitions[3][1]+1,document.documentElement.scrollHeight-innerHeight);
    const grid=app.querySelector(".award-grid");
    if(grid) {
      awardTop=top+grid.getBoundingClientRect().top;
      awardHeight=grid.offsetHeight;
    }
    const logo=document.querySelector(".brand-mark").getBoundingClientRect();
    logoX=logo.left+logo.width*.5;
    logoY=top+logo.top+logo.height*.5;
  }

  function followScroll(y=window.scrollY) {
    if(routeIsOpen()) {
      wantedRoute=0;
      for(const [i,[start,end]] of transitions.entries()) {
        if(y<start) break;
        const p=clamp((y-start)/(end-start));
        wantedRoute=i+p;
        if(p<1) break;
      }
      if(wantedRoute===4 && state.motion)
        wantedRoute+=.99*clamp(1-(finish-y)/(.83*height));
    }
    invalidate();
  }

  function compose(t,step,animate) {
    const [,x,z,yaw,dx,cy,dz,ay,sx,sy]=shotAt(t);
    const cover=1-ramp(t,.09,.38);
    const parked=ramp(t,.84,1)*ramp(sx,.44,.82);
    const arc=loop*.88;
    const start=(1-ramp(t,0,.15))*(1-ease(clamp(intro/.93)))*.19;
    actor.set(x+parked*.066*Math.sin(arc),.405,z-start+parked*.34*Math.cos(arc));
    const look=Math.atan2(dx,dz);
    // The camera is driven only by the route, never by breathing or the gait.
    const extra=cover*Math.max(0,.455-camera.aspect)*2.1;
    eye.set(x+dx,cy,z+dz+extra+start*.65);
    aim.set(x,ay,z);
    camera.position.copy(eye);
    camera.lookAt(aim);
    camera.fov=mix(46,41,cover);
    camera.updateProjectionMatrix();
    camera.projectionMatrix.elements[8]-=sx*(width<=720?.97:.75)+(width>720?cover*.39:0);
    camera.projectionMatrix.elements[9]+=sy;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    camera.updateMatrixWorld();
    const turn=parked*(look+.18*Math.sin(arc)-.24);
    const heading=yaw+turn;
    if(cat) {
      cat.visible=routeIsOpen();
      shadow.visible=cat.visible;
      const v=from.copy(cat.position).distanceTo(actor)/Math.max(step,.01);
      speed=T.MathUtils.damp(speed,Math.min(v,6.6),13,step);
      cat.position.copy(actor);
      cat.rotation.y=heading;
      const run=ramp(t,.19,.36);
      walk.setEffectiveWeight(1-run);
      gallop.setEffectiveWeight(run);
      // A stride covers 1.62 m in the clip. Bound cadence during skip-scrolls.
      const stride=Math.min(1.86,Math.max(.63,speed*.56/1.62));
      gallop.timeScale=stride;
      walk.timeScale=(intro<.93?.69:.17)+.91*ramp(t,0,.18);
      for(const foot of feet) foot.bone.position.copy(foot.bind);
      if(animate) {
        mixer.update(step);
        loop+=step*stride*2.7;
        intro+=step;
      } else mixer.setTime(0);
      shadow.position.set(actor.x,.032,actor.z);
      shadow.rotation.z=heading-Math.PI/2;
      cat.updateMatrixWorld();
      feet.forEach(foot=>{
        const {bone,spot,plant}=foot;
        bone.getWorldPosition(pad);
        // Keep the loaded wrist/hock in world space until lift-off. Allow
        // release on large jumps in scroll position rather than stretching skin.
        const loaded=pad.y<.103 && animate;
        if(!foot.loaded || !loaded) plant.copy(pad);
        foot.loaded=loaded;
        if(loaded) {
          const err=plant.distanceTo(pad);
          if(err>.14) plant.lerp(pad,1-.14/err);
          corrected.copy(plant);
          corrected.y=pad.y;
          pad.lerp(corrected,1-ramp(pad.y,.086,.103));
          bone.position.copy(bone.parent.worldToLocal(corrected.copy(pad)));
          bone.updateMatrixWorld();
        }
        spot.position.set(pad.x+.037*Math.sin(heading),.039,pad.z+.037*Math.cos(heading));
        spot.rotation.z=heading-Math.PI/2;
        spot.visible=cat.visible;
        spot.material.opacity=1-ramp(pad.y,.095,.21);
      });
      host.dataset.stride=(run>.5?gallop.time:walk.time).toFixed(3);
    }
    const lightAngle=look+.32;
    cool.position.set(actor.x-2.7*Math.cos(lightAngle),3.48,actor.z+2.7*Math.sin(lightAngle));
    rim.position.set(actor.x+2.75*Math.cos(look)-1.5*Math.sin(look),1.85,actor.z-1.6*Math.cos(look)-2.75*Math.sin(look));
    cool.target.position.set(actor.x,.56,actor.z);
    rim.target.position.copy(cool.target.position);
    sidelight.position.set(actor.x-.62,1.66,actor.z+2.07);
    sidelight.intensity=mix(9,5.9,cover);
    rim.intensity=mix(5.2,9,cover);
    sideKey.intensity=47*ramp(t,1.54,1.74)*(1-ramp(t,2.1,2.7));
    scene.fog.density=.061+cover*.56+.087*ramp(t,3.18,3.42)*(1-ramp(t,3.44,3.72))+.12*ramp(t,4.64,4.99);
    const progress=clamp((window.scrollY-awardTop+height*.56)/Math.max(1,awardHeight));
    world.lightAwards(t<4?ramp(t,3.56,3.95):progress,earned);
    if(routeIsOpen()) {
      const opacity=animate?1-ramp(t,.014,.099):1;
      nodes[0].style.opacity=opacity;
      nodes[0].style.pointerEvents=opacity<.12?"none":"";
      trail.style.opacity=Number(animate)*ramp(t,.001,.014)*(1-ramp(t,.087,.164));
      if(t<.32) {
        pad.set(0,.024,-.65).project(camera);
        const y=logoY-window.scrollY;
        const x1=logoX-14, y1=y+14;
        const x2=(pad.x+1)*width/2, y2=Math.max(height*.94,(1-pad.y)*height/2);
        trail.firstElementChild.setAttribute("d","M"+logoX+" "+y+" L"+x1+" "+y1+
          " C"+(x1-38)+" "+(y1+56)+" "+(-width*.08)+" "+(height*.82)+" "+x2+" "+y2);
      }
      awards.forEach((card,i)=>{
        const glow=animate?Math.exp(-(((progress-.17-i*.333)/.165)**2)):0;
        card.style.setProperty("--case-light",glow.toFixed(2));
      });
    } else trail.style.opacity=0;
    locate(animate?t:-1,width,height,step,passages);
  }

  function draw(now) {
    frame=0;
    if(!state || contextLost || document.hidden) return;
    if(!width || !height) measure();
    if(!width || !height) return;
    const animate=live();
    if(animate && previousTime && now-previousTime<22) { invalidate();return; }
    const step=previousTime?Math.min((now-previousTime)/1000,.104):.016;
    previousTime=now;
    if(!state.motion && routeIsOpen()) cameraRoute=Math.round(wantedRoute);
    else if(snap || !animate) cameraRoute=wantedRoute;
    else cameraRoute=T.MathUtils.damp(cameraRoute,wantedRoute,6.7,step);
    snap=false;
    compose(cameraRoute,step,animate);
    host.dataset.room=rooms[Math.min(4,Math.floor(cameraRoute+.23))];
    host.dataset.travel=cameraRoute.toFixed(4);
    renderer.render(scene,camera);
    if(animate) invalidate();
  }
  function getPanther() {
    if(load || assetError || !routeIsOpen()) return;
    load=import("./assets/vendor/three/loaders/GLTFLoader.js").then(async ({GLTFLoader})=>{
      const gltf=await new GLTFLoader().loadAsync("./assets/studio-leopard.glb?v=stride-4");
      cat=gltf.scene;
      cat.traverse(node=>{
        if(!node.isSkinnedMesh) return;
        node.frustumCulled=false;
        const m=node.material;
        m.color.setScalar(.31);
        m.metalnessMap=null;
        m.roughnessMap=null;
        m.metalness=.025;
        m.roughness=.78;
        m.normalScale?.set(.61,.61);
        m.onBeforeCompile=shader=>{
          shader.vertexShader="varying vec3 rest;\n"+shader.vertexShader.replace("#include <begin_vertex>",
            "#include <begin_vertex>\nrest=position; transformed.y-=smoothstep(.24,.41,position.y)*(1.-smoothstep(.46,.64,position.z))*.085;");
          shader.fragmentShader="varying vec3 rest;\n"+shader.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            vec2 grid=(rest.zy+rest.xx*.37)*14.;
            vec2 cell=floor(grid);
            vec2 shift=fract(sin(vec2(dot(cell,vec2(12.,73.)),dot(cell,vec2(67.,90.))))*587.3);
            float ring=length(fract(grid)-.5+(shift-.5)*.37);
            float mark=1.-smoothstep(.028,.087,abs(ring-.239));
            float hair=fract(sin(dot(floor(rest*vec3(710.,840.,330.)),vec3(17.,83.,60.)))*4938.);
            diffuseColor.rgb*=1.-mark*.42*(1.-smoothstep(.53,.81,rest.z))+(hair-.5)*.25;
            float eye=smoothstep(.01,.045,diffuseColor.g-max(diffuseColor.r,diffuseColor.b)*1.13);
            vec2 lens=(rest.xy-vec2(rest.x<0.?-.070:.082,.154))*vec2(57.,68.);
            float pupil=smoothstep(.35,.47,length(lens));
            float glint=1.-smoothstep(.06,.17,length(lens-vec2(-.18,.18)));
            float iris=eye*pupil;
            float face=smoothstep(.76,.87,rest.z);
            float stripe=sin(rest.x*237.+cos(rest.y*19.)*2.+hair*.25);
            diffuseColor.rgb*=1.+face*(hair-.45)*.92;
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.37,.071)*diffuseColor.g*2.7*pupil,eye);
            float nose=smoothstep(.932,.946,rest.z)*(1.-smoothstep(.0,.052,abs(rest.y-.049)));
            float cheek=face*(1.-smoothstep(.085,.145,rest.y));
            diffuseColor.rgb+=face*vec3(.016,.016,.018)*hair*(1.+stripe*.25)*(1.-eye);
            diffuseColor.rgb+=vec3(.018,.016,.018)*cheek*hair;
            diffuseColor.rgb*=1.-nose*.77;

          `).replace("#include <opaque_fragment>",`
            float grazing=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
            outgoingLight+=vec3(.116,.144,.19)*grazing+vec3(.31,.091,.006)*iris+vec3(1.7)*glint*face;
            #include <opaque_fragment>
          `);
        };
      });
      // Tapered lines follow the muzzle joint in both clips.
      const whiskers=[];
      for(const sign of [-1,1]) for(let i=0;i<9;i++) {
        const y=-.13+.004*i;
        const arc=new T.QuadraticBezierCurve3(
          new T.Vector3(sign*(.034+.003*(i%3)),y,.199),
          new T.Vector3(sign*.112,y-.002,.265),
          new T.Vector3(sign*(.14+.025*Math.sin(i*1.52)),y+.008*i-.063,.262-.004*i));
        const points=arc.getPoints(8);
        for(let j=1;j<points.length;j++) whiskers.push(points[j-1],points[j]);
      }
      cat.getObjectByName("Head").add(new T.LineSegments(
        new T.BufferGeometry().setFromPoints(whiskers),
        new T.LineBasicMaterial({color:0xc2bed8,transparent:true,opacity:.32,depthWrite:false})
      ));
      mixer=new T.AnimationMixer(cat);
      walk=mixer.clipAction(T.AnimationClip.findByName(gltf.animations,"WalkOut")).play();
      gallop=mixer.clipAction(T.AnimationClip.findByName(gltf.animations,"Run")).play();
      shadow=groundShadow();
      scene.add(cat,shadow);
      for(const name of ["LWrist","RWrist","LHock","RHock"]) {
        const spot=shadow.clone();
        spot.material=shadow.material.clone();
        spot.scale.set(.18,.31,1);
        scene.add(spot);
        const bone=cat.getObjectByName(name);
        feet.push({bone,spot,bind:bone.position.clone(),plant:new T.Vector3()});
      }
      root.dataset.panther="ready";
      measure();followScroll();
    }).catch(error=>{
      console.warn("Studio model unavailable",error);
      assetError=true;
      root.dataset.panther="fallback";
      measure();followScroll();
    });
  }

  function present(nextState) {
    if(routeIsOpen()!==(nextState.view==="overview")) snap=true;
    state=nextState;
    nodes=[...app.querySelectorAll("[data-room]")];
    awards=[...app.querySelectorAll(".award-card")];
    earned=awards.map(card=>card.classList.contains("is-earned"));
    if(!routeIsOpen()) wantedRoute=.83+(state.day||1)*.11;
    measure();
    releaseScroll?.();
    releaseScroll=undefined;
    if(routeIsOpen()) {
      getPanther();
      releaseScroll=globalThis.Motion?.scroll?.((_,info)=>followScroll(info.y.current),{trackContentSize:true});
    }
    followScroll();
  }
  const layout = new ResizeObserver(() => {
    measure();
    followScroll();
  });
  layout.observe(app);
  window.addEventListener("scroll", () => {if(!releaseScroll) followScroll();}, { passive: true });
  window.addEventListener("resize", () => { measure(); followScroll(); }, { passive: true });
  document.addEventListener("visibilitychange", () => {
    previousTime = 0;
    invalidate();
  });
  renderer.domElement.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    contextLost = true;
    root.dataset.webgl = "fallback";
    nodes[0]?.removeAttribute("style");
  });
  renderer.domElement.addEventListener("webglcontextrestored", () => {
    contextLost = false;
    root.dataset.webgl = "ready";
    measure();
    followScroll();
  });
  root.dataset.webgl = "ready";
  return present;
}
