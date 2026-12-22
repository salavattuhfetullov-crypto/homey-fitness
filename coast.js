import {assets,readAsset} from "./drive-fetch.js";
import {sunset} from "./drive-cache.js";
import {slideAt,cameraRig,deliveryPose,yardKit,ropes} from './rig.js';
import {buildCity} from './city.js';
import * as T from './assets/vendor/three/three.module.min.js';
import { HDRLoader } from './assets/vendor/three/loaders/HDRLoader.js';
import {coupe} from './coupe.js';
import {mergeGeometries} from './assets/vendor/three/utils/BufferGeometryUtils.js';
const {sin,cos,PI,atan2}=Math, V=T.Vector3;
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
const lerp=T.MathUtils.lerp;
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const path=new T.CatmullRomCurve3([
  [0,-30],[0,-9],[0,0],[0,6],[-3,13],[-10,16],[-17,13],[-20,6],[-20,0],
  [-20,-13],[-20,-24],[-20,-35],[-20,-47],[-23,-56],[-35,-61],
  [-48,-58],[-55,-48],[-55,-33],[-55,-18],[-47,-6],[-37,-2],[-29,6],[-29,18]
].map(([x,z])=>new V(x,0,z)));
path.arcLengthDivisions=1200;
const length=path.getLength(), point=s=>path.getPointAt(Math.max(0,Math.min(1,s/length)));
const angle=s=>{const t=point(s+.1).sub(point(s-.1));return atan2(t.x,t.z)};
const offset=(s,x,y=0)=>{const a=angle(s);return point(s).add(new V(cos(a)*x,y,-sin(a)*x))};
const deltas=range(Math.ceil(length*5)+1,i=>angle(i/5));
for(let i=1;i<deltas.length;i++)deltas[i]+=2*PI*Math.round((deltas[i-1]-deltas[i])/(2*PI));
const yaw=s=>lerp(deltas[Math.floor(s*5)],deltas[Math.floor(s*5)+1],s*5%1);
// Metres along this exact spline, sampled offline at 10 cm intervals.
// Avoid six complete path searches whenever a new worker starts.
const stations=[30,70,98,172.9,196,238];
const gate=stations[2]-4;
const bendSign=Math.sign(yaw(30+27)-yaw(30+10));
// One small spray batch. Drop ages are spatial samples, not wall time.
function water(car){
  const g=new T.BufferGeometry(),p=[];
  for(let i=1;i<=152;i++){
    const u=i/153,r=(i*41%89)/89,b=(i*23%71)/71;
    const x=-bendSign*(.81+u*(.18+.48*r)),z=-1.435-u*(.88+.77*b);
    const y=.013+4*u*(1-u)*(.008+.22*b*b);
    p.push(x,y,z,x-bendSign*.031*r,y+.045*(.5-u),z-.06-.12*b);
  }
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{amount:{value:0}},
    vertexShader:`varying float fade;void main(){vec4 v=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*v;fade=clamp(3.+position.z,0.,1.);}`,
    fragmentShader:`uniform float amount;varying float fade;void main(){
      gl_FragColor=vec4(.81,.8,.93,amount*fade);}`});
  const mist=new T.LineSegments(g,m);car.add(mist);
  return (d,detail)=>{
    m.uniforms.amount.value=.33*smooth(15,18.8,d)*(1-smooth(20,23,d));
    mist.visible=detail===1&&m.uniforms.amount.value>0;
  };
}
function reflection(){
  const c=typeof document==="undefined"?new OffscreenCanvas(768,384):document.createElement("canvas");c.width=768;c.height=384;
  const g=c.getContext("2d"),grad=g.createLinearGradient(0,0,0,384);
  for(const [a,b] of [[0,"#ccdaff"],[.23,"#ffffff"],[.36,"#bac8dd"],[.465,"#fff4fc"],[.49,"#fff"],[.502,"#302b44"],[.56,"#535365"],[.62,"#e1d4de"],[1,"#48444e"]])grad.addColorStop(a,b);
  g.fillStyle=grad;g.fillRect(0,0,768,384);
  for(let x=12;x<768;x+=128){
    g.fillStyle="#fff";g.fillRect(x,88,84,38);
    g.fillStyle="#5c5770";g.fillRect(x+7,157,12,34);
    g.fillStyle="#fff";g.fillRect(x+28,164,92,12);
  }
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.mapping=T.EquirectangularReflectionMapping;
  return map;
}
// Fixed parts share a vertex buffer per finish, in the local coordinates
// of their moving parent. Moving hinges, latches and cables remain separate.
function batchParts(parent,skip=[]){
  const groups=new Map();
  for(const part of parent.children){
    if(!part.isMesh||part.isInstancedMesh||skip.includes(part))continue;
    if(!groups.has(part.material))groups.set(part.material,[]);
    groups.get(part.material).push(part);
  }
  for(const [material,list] of groups){
    if(list.length<2)continue;
    const parts=list.map(part=>{
      part.updateMatrix();parent.remove(part);
      return part.geometry.applyMatrix4(part.matrix);
    });
    parent.add(new T.Mesh(mergeGeometries(parts),material));
    for(const g of parts)g.dispose();
  }
}
function freight(scene){
  const box=new T.Group(),ramp=new T.Group();
  scene.add(box);
  const metal=(color,roughness=.54)=>new T.MeshStandardMaterial({color,roughness,metalness:.18});
  const pearl=metal(0x292c37,.45),trim=metal(0x495362,.27),inner=metal(0x171820),steel=metal(0x555c69,.33);
  const black=metal(0x0e1219),alloy=metal(0x858d99,.31),pink=new T.MeshBasicMaterial({color:0xff9cb9});
  const batches=new Map();
  function addKit(color,g){
    if(!batches.has(color))batches.set(color,[]);
    batches.get(color).push(g);
  }
  const up=new V(0,1,0),dir=new V(),mid=new V(),rot=new T.Quaternion();
  function line(a,b,r,mesh){
    dir.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const length=dir.length();
    mid.fromArray(a).addScaledVector(dir,.5);
    rot.setFromUnitVectors(up,dir.normalize());
    if(mesh){
      mesh.quaternion.copy(rot);mesh.position.copy(mid);mesh.scale.set(r,length,r);
    }else return new T.BoxGeometry(r,length,r).applyQuaternion(rot).translate(mid.x,mid.y,mid.z);
  }
  yardKit((x,y,z,w,h,d,c)=>addKit(c,new T.BoxGeometry(w,h,d).translate(x,y,z)),
    (a,b,r,c)=>addKit(c,line(a,b,r)));
  const yard=new T.Group();scene.add(yard);
  const finish=c=>[0xffe6bc,0xff82b5,0xc45379,0x9b8399].includes(c)?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c});
  for(const [color,parts] of batches){
    yard.add(new T.Mesh(mergeGeometries(parts),finish(color)));
    for(const g of parts)g.dispose();
  }
  const wires=[],cube=new T.BoxGeometry(),cables=new T.InstancedMesh(cube,finish(0x95889e),16);
  cables.frustumCulled=false;yard.add(cables);
  const dummy=new T.Object3D();
  function hoist(u){
    let n=0,i=0;
    ropes(u,(x,y,z,b,h,d,c)=>{
      if(!wires[i]){
        const block=new T.Mesh(new T.BoxGeometry(b,h,d),finish(c));yard.add(block);wires.push(block);
      }
      wires[i++].position.set(x,y,z);
    },(a,b,r)=>{line(a,b,r,dummy);dummy.updateMatrix();cables.setMatrixAt(n++,dummy.matrix)});
    cables.count=n;cables.instanceMatrix.needsUpdate=true;
  }
  hoist(0);
  const baseShadow=new T.Mesh(new T.PlaneGeometry(4.35,7.8),new T.ShaderMaterial({
    uniforms:{alpha:{value:.75}},transparent:true,depthWrite:false,
    vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float alpha;void main(){
      gl_FragColor=vec4(.025,.027,.049,alpha*(1.-smoothstep(.59,1.,max(abs(p.x),abs(p.y)))));}`
  }));
  baseShadow.rotation.x=-PI/2;baseShadow.position.set(0,.009,-9.22);scene.add(baseShadow);
  const puddle=new T.Mesh(new T.PlaneGeometry(5.24,4.7),new T.ShaderMaterial({
    transparent:true,depthWrite:false,uniforms:{lift:{value:0},door:{value:0}},
    vertexShader:`varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float lift,door;
      void main(){
       float d=p.y+.15*sin(p.x*7.)+.06*sin(p.x*41.)+.02*sin(p.x*159.);
       float a=1.-smoothstep(.46,.79,p.x*p.x+d*d*1.72);
       float u=p.x+.009*sin(73.*p.y);
       vec3 metal=vec3(.084,.104,.15)+.048*smoothstep(.22,.98,cos(81.*u));
       float stripe=abs(p.y+lift*.84-.38+.025*cos(u*19.));
       metal+=vec3(.79,.64,.60)*(1.-smoothstep(.024,.135,stripe))*(1.-door);
       gl_FragColor=vec4(metal,a*.75*(1.-door));}`
  }));
  puddle.rotation.x=-PI/2;puddle.position.set(0,.011,-2.36);scene.add(puddle);
  const glow=new T.MeshBasicMaterial({color:0xfff3d9});
  const part=(parent,material,w,h,d,x,y,z)=>{
    const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),material);
    mesh.position.set(x,y,z);parent.add(mesh);return mesh;
  };
  const ribs=(parent,mat,n,w,h,d,fn)=>{
    const group=new T.InstancedMesh(new T.BoxGeometry(w,h,d),mat,n);
    for(let i=0;i<n;i++)group.setMatrixAt(i,new T.Matrix4().makeTranslation(...fn(i)));
    parent.add(group);
  };
  box.position.z=-9.22;
  part(box,inner,2.77,2.38,.1,0,1.21,-3);
  part(box,inner,2.76,.04,6,0,.001,0);
  part(box,pearl,2.94,.13,6.14,0,2.41,0);
  for(const sign of [-1,1]){
    part(box,pearl,.1,2.4,6,sign*1.39,1.22,0);
    part(box,inner,.02,2.31,5.97,sign*1.33,1.18,0);
    ribs(box,pearl,29,.07,2.24,.104,i=>[sign*1.46,1.19,i*.2-2.8]);
    part(box,trim,.135,2.43,.14,sign*1.394,1.24,3.015);
    part(box,glow,.018,2.21,.04,sign*1.312,1.18,2.96);
    part(box,glow,.05,.024,5.81,sign*1.19,2.33,0);
    for(const y of [.14,2.33])part(box,steel,.17,.13,.06,sign*1.4,y,3.11);
  }
  for(const x of [-1.25,1.25])for(const z of [-2.84,2.88]){
    part(box,black,.19,.107,.18,x,2.497,z);
    part(box,trim,.066,.148,.066,x,2.595,z);
    part(box,black,.21,.08,.23,x,.032,z);
  }
  ramp.position.set(0,.026,3.07);box.add(ramp);
  part(ramp,pearl,2.64,2.32,.08,0,1.16,.047);
  ribs(ramp,metal(0x393d4a,.39),20,.078,2.16,.064,i=>[(i-9.5)*.13,1.15,.105]);
  part(ramp,steel,2.64,2.31,.025,0,1.16,-.005);
  ribs(ramp,inner,14,2.57,.021,.009,i=>[0,.08+i*.165,-.019]);
  for(const y of [.08,2.239]){
    part(ramp,black,2.63,.127,.067,0,y,.125);
    part(ramp,trim,2.62,.022,.022,0,y+.045,.161);
    for(const x of [-1.1,1.1])part(ramp,pink,.247,.023,.012,x,y,.177);
  }
  for(const x of [-1.04,1.04]){
    part(ramp,alloy,.038,2.25,.04,x,1.17,.15);
    for(const y of [.28,1.04,2.03])part(ramp,steel,.098,.046,.048,x,y,.16);
  }
  for(const side of [-1,1]){
    ribs(ramp,trim,32,.59,.019,.012,i=>[side*.84,.046+i*.071,-.028]);
    part(ramp,pink,.012,2.29,.013,1.278*side,1.16,-.024);
  }
  const bolts=[];
  for(const side of [-1,1]){
    const latch=new T.Group();latch.position.set(side*1.04,.71,.188);
    part(latch,black,.118,.165,.082,0,0,0);
    part(latch,alloy,.27,.046,.071,-side*.1,0,.03);
    part(latch,pink,.075,.039,.011,-side*.18,0,.07);
    bolts.push(latch);ramp.add(latch);
  }
  const enamel=[0xf8c6da,0xe688aa,0xc53370];
  for(let i=0;i<3;i++){
    const slash=part(ramp,new T.MeshBasicMaterial({color:enamel[i]}),.087,.36,.038,(i-1)*.142,1.32,.154);
    slash.rotation.z=-.42;
  }
  for(const x of [-1.25,1.25])for(const y of [.28,.56,1.77,2.05])
    part(ramp,alloy,.035,.035,.029,x,y,.142);
  // Two soft pools of light inside the hold, aligned to the actual DRLs.
  const beams=new T.Group();
  for(const sign of [-1,1]){
    const lamp=new T.Mesh(new T.PlaneGeometry(1.11,.47),new T.ShaderMaterial({
      transparent:true,blending:T.AdditiveBlending,depthWrite:false,
      vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 v;void main(){float a=dot(v,v);
        gl_FragColor=vec4(.71,.81,1.,.52*exp(-a*13.)+.22*exp(-a*4.));}`
    }));
    lamp.position.set(sign*.641,.669,2.50);beams.add(lamp);
    part(box,glow,.018,.02,5.83,sign*1.29,.061,0);
  }
  box.add(beams);
  // Broad headlamp spill follows the hinged steel tread; it never
  // projects into the interface or beyond the actual ramp.
  const pools=[];
  for(const side of [-1,1]){
    const pool=new T.Mesh(new T.PlaneGeometry(1.25,2.24),new T.ShaderMaterial({
      transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,
      uniforms:{power:{value:0}},
      vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 p;uniform float power;void main(){
        float a=(p.x-.5)*2.;
        float beam=(1.-smoothstep(.0,.44+.5*p.y,abs(a)))*sin(p.y*3.14159);
        gl_FragColor=vec4(.64,.79,1.,power*beam*(.71+.28*cos(199.*p.y)));}`
    }));
    pool.position.set(.66*side,1.15,-.052);
    ramp.add(pool);pools.push(pool);
  }
  const streak=part(ramp,new T.MeshBasicMaterial({color:0xff97bc,transparent:true,opacity:.83}),.038,2.04,.003,-1.34,1.15,.149);
  const seam=part(box,glow,2.76,.026,.056,0,.002,3.129);
  batchParts(box,[seam]);batchParts(ramp,[streak]);
  let previous=-1,shown=true;
  return (v,active,exit)=>{
    if(!active&&!shown)return;
    shown=active;
    box.visible=baseShadow.visible=puddle.visible=active;
    if(!active){hoist(1);return}
    beams.position.z=.22+exit;
    beams.visible=exit<1.6;
    if(beams.visible)for(const bulb of beams.children)bulb.scale.setScalar(1-smooth(.11,1.6,exit));

    for(const p of pools){
      p.material.uniforms.power.value=.49*smooth(.609,.70,v)*(1-smooth(.4,2.91,exit));
      p.visible=p.material.uniforms.power.value>.001;
    }
    if(previous===v)return;
    previous=v;
    const {lift,swing,lock,hook}=deliveryPose(v);
    box.position.y=lift;

    baseShadow.material.uniforms.alpha.value=.97-.22*lift;
    baseShadow.scale.set(.78+.076*lift,.84+.06*lift,1);
    puddle.material.uniforms.lift.value=lift;
    puddle.material.uniforms.door.value=swing;
    seam.visible=v<.45;
    streak.visible=v>.437&&v<.501;
    streak.position.x=2.57*smooth(.437,.501,v)-1.285;
    bolts.forEach((bolt,i)=>bolt.rotation.z=(i?-1:1)*1.32*lock);
    ramp.rotation.x=swing*PI*.5;
    hoist(v);
  };
}

export async function makeDrive(canvas,dpr=globalThis.devicePixelRatio||1,read=readAsset){
  // Start the asset requests while WebGL is initialising.
  const resources=Promise.all([coupe(read),sunset(read).catch(async()=>{
    const env=await new HDRLoader().loadAsync("./assets/venice-sunset.hdr").catch(()=>null);
    if(env)env.mapping=T.EquirectangularReflectionMapping;
    return env;
  })]);
  resources.catch(()=>{});
  const gl=canvas.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"high-performance"});
  if(!gl)throw Error('WebGL unavailable');
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.09,520);
  const [model,env]=await resources;
  scene.add(model.car);
  const spray=water(model.car);
  const updateCity=buildCity(scene,env,{T,point,offset,angle,gate,stations,length,reflection,mergeGeometries,msaa:gl.getParameter(gl.SAMPLES)>1});
  const container=freight(scene);
  let oldW,oldH,tracking,rig;
  const lookTarget=new V();
  // Static geometry is already in local space. Only parent transforms change.
  scene.traverse(o=>{if(o.isMesh && o.parent===scene && o.renderOrder!==-2){
    o.updateMatrix();o.updateMatrixWorld(true);o.matrixAutoUpdate=false;o.matrixWorldAutoUpdate=false;
  }});
  // Compile off the UI thread, including the door and close-up materials.
  camera.position.set(1,1,13);camera.lookAt(0,1,-9);
  await renderer.compileAsync(scene,camera);
  function drive({m,post,stage,offsetX=0,detail=1},center,w,h,opening=1){
    if(w!==oldW||h!==oldH){
      const ratio=Math.min(2,Math.max(1.25,dpr),Math.sqrt((w>700?1300000:510000)/(w*h)));
      renderer.setDrawingBufferSize(w,h,ratio);
      oldW=w;oldH=h;tracking=0;
    }
    const s0=stations[0],s=s0+m;

    const bearing=yaw(s),curve=(yaw(s+.8)-yaw(s-.8))/1.6;
    const {slip,lateral,correction}=slideAt(m,bendSign);
    const pos=point(s),under=smooth(gate-3,gate,s)*(1-smooth(gate+22,gate+25,s));
    const shade=under*(.39+.22*cos((s-gate)*PI/2));

    container?.(opening,m<22,m+9);
    model.car.visible=opening>.49;
    pos.x+=cos(bearing)*lateral;pos.z-=sin(bearing)*lateral;
    model.car.position.copy(pos);model.car.rotation.y=bearing+slip;
    spray(m,detail);
    const exit=smooth(-8.98,-3.3,m);
    const lift=.034*(1-smooth(-5.3,-2.36,m));
    const bounce=Math.exp(-((m+5.25)**2)*7)*Math.sin((m+5.38)*6);
    model.car.position.y=lift+.014*bounce+deliveryPose(opening).lift;
    model.car.rotation.x=.009*bounce;
    model.drive(m+9,curve,bearing+slip,shade,smooth(206.5,208,m),s-gate,1-exit,opening,post?m-post:30,correction,slip);
    const shot=m>=40&&m<=60.1?1:m>=68&&m<=87?2:0;
    if(!shot||shot!==tracking)rig=cameraRig(m,w,opening,h,slip);
    tracking=shot;
    const {distance,elevation,focus,viewWidth,angle,aimY,shift}=rig;
    const az=bearing+slip+angle;
    model.selectFaces(m);
    const aim=lookTarget.copy(pos);
    aim.y=aimY;
    camera.position.set(pos.x+sin(az)*distance,elevation,pos.z+cos(az)*distance);
    camera.lookAt(aim);
    camera.aspect=w/h;
    camera.fov=360/PI*Math.atan(viewWidth*h/(2*w*camera.position.distanceTo(aim)));
    camera.setViewOffset(w,h,-w*shift-offsetX,h*.5-center+(aim.y-focus)*w/viewWidth,w,h);
    camera.updateMatrixWorld(true);
    updateCity(s,pos,bearing+slip,detail,camera);
    renderer.render(scene,camera);
  }
  // A shader compile alone leaves the driver to upload index buffers and
  // create VAOs on the first swipe. Prime each camera batch in one pixel,
  // synchronously before the first real frame in this worker task.
  let prime=true;
  return (...args)=>{
    if(prime){
      prime=false;
      const [,center,w,h]=args;
      renderer.setScissorTest(true);
      renderer.setScissor(0,0,1,1);
      try{
        for(const m of [-.1,19,44.8,69.98])
          drive({m,post:m||null,stage:args[0].stage},center,w,h,1);
      }finally{renderer.setScissorTest(false)}
    }
    return drive(...args);
  };
}


// Pair each submitted pose with its native scroll coordinate.
if(typeof document==="undefined"){

  // Overlap cache reads and decompression with graphics setup.
  // consume releases the references after parsing, including failed attempts.
  const loading=new Map(Object.keys(assets).map(key=>[key,readAsset(key).catch(()=>null)]));
  async function consume(key){
    const value=await loading.get(key);
    loading.delete(key);
    if(!value)throw Error("Unavailable: "+key);
    return value;
  }
  let paint,surface,device,cold=true;
  // The screen clock is the only pacer. A fling replaces a pending pose
  // instead of queuing stale GPU work. Don't schedule frames while idle.
  let latest=null,busy=false;
  function schedule(){
    busy=true;
    if(self.requestAnimationFrame){
      try{self.requestAnimationFrame(drawNext);return}catch{}
    }
    setTimeout(drawNext,0);
  }
  async function drawNext(){
    const next=latest;latest=null;
    await render(next);
    busy=false;
    if(latest)schedule();
  }
  self.onmessage=({data})=>{
    if(!data.args)return render(data);
    latest=data;
    if(!busy)schedule();
  };
  async function render(data){
    try{
      if(data.canvas){
        surface=data.canvas;
        surface.addEventListener("webglcontextlost",e=>{e.preventDefault();self.postMessage({error:"WebGL context lost"})});
        paint=await makeDrive(surface,data.dpr,consume);
        const gl=surface.getContext("webgl2"),ext=gl.getExtension("WEBGL_debug_renderer_info");
        device=ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):"WebGL 2";
        self.postMessage({loaded:true,device});
      }else{
        paint(...data.args);
        // Keep the small renderer visible until the GPU has actually finished
        // the first frame, even when shader linking and upload are deferred.
        if(cold){
          cold=false;
          const gl=surface.getContext("webgl2");
          const fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
          gl.flush();
          if(fence){
            while(gl.clientWaitSync(fence,0,0)===gl.TIMEOUT_EXPIRED)
              await new Promise(resolve=>setTimeout(resolve,8));
            gl.deleteSync(fence);
          }
        }
        self.postMessage({id:data.id,top:data.top,post:data.post,open:data.args[4]===1,size:surface.width+"x"+surface.height});
      }
    }catch(error){self.postMessage({error:String(error)})}
  };
}
