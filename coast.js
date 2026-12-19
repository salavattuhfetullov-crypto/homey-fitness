import * as T from './assets/vendor/three/three.module.min.js';
import { HDRLoader } from './assets/vendor/three/loaders/HDRLoader.js';
import {coupe} from './coupe.js';
import {mergeGeometries} from './assets/vendor/three/utils/BufferGeometryUtils.js';
const {sin,cos,PI,atan2}=Math, V=T.Vector3;
const smooth=(a,b,x)=>T.MathUtils.smoothstep(x,a,b);
const lerp=T.MathUtils.lerp;
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));
const path=new T.CatmullRomCurve3([[0,-38],[0,-10],[0,0],[0,11],[-5,21],[-16,25],[-27,20],[-31,9],[-31,-8],[-31,-19],[-31,-32],[-42,-45],[-58,-44],[-67,-33],[-66,-17],[-57,-8],[-49,2],[-49,17]].map(([x,z])=>new V(x,0,z)));
path.arcLengthDivisions=1200;
const length=path.getLength(), point=s=>path.getPointAt(Math.max(0,Math.min(1,s/length)));
const angle=s=>{const t=point(s+.1).sub(point(s-.1));return atan2(t.x,t.z)};
const offset=(s,x,y=0)=>{const a=angle(s);return point(s).add(new V(cos(a)*x,y,-sin(a)*x))};
const deltas=range(Math.ceil(length*5)+1,i=>angle(i/5));
for(let i=1;i<deltas.length;i++)deltas[i]+=2*PI*Math.round((deltas[i-1]-deltas[i])/(2*PI));
const yaw=s=>lerp(deltas[Math.floor(s*5)],deltas[Math.floor(s*5)+1],s*5%1);
function nearest(x,z){
  const pos=new V(x,0,z);let d=Infinity,s=0;
  for(let i=0;i<length;i+=.1){const diff=pos.distanceToSquared(point(i));if(diff<d){s=i;d=diff}}
  return s;
}
const stations=[[0,0],[-31,6],[-31,-14],[-66,-17],[-49,8]].map(p=>nearest(...p));
const gate=nearest(-31,0);
function reflection(){
  const c=document.createElement("canvas");c.width=768;c.height=384;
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
function buildWorld(scene,env){
  let seed=93;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const add=(geo,mat)=>{const mesh=new T.Mesh(geo,mat);scene.add(mesh);return mesh};
  const paint=color=>new T.MeshLambertMaterial({color,side:T.DoubleSide});
  const pearl=paint(0xfffaf4), stone=paint(0xbbb2ae), rail=paint(0xbab9bc);
  const cube=(w,h,d,x,y,z,rot=0)=>new T.BoxGeometry(w,h,d).rotateY(rot).translate(x,y,z);
  const batch=(parts,mat)=>{if(parts.length)add(mergeGeometries(parts),mat)};
  const sky=new T.SphereGeometry(290,48,36);
  add(sky,new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;void main(){dir=position-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;void main(){
      vec3 v=normalize(dir);
      vec3 c=mix(vec3(1.,.758,.772),vec3(1.,.955,.945),smoothstep(-.02,.24,v.y));
      c=mix(c,vec3(.69,.794,.984),smoothstep(.2,.8,v.y));
      float a=length(v-normalize(vec3(-.84,.18,-.56)));
      c+=vec3(.19,.168,.113)*exp(-a*6.)+.35*(1.-smoothstep(.045,.047,a));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));
  const water=new T.PlaneGeometry(480,480).rotateX(-PI/2).translate(0,-1.2,0);
  add(water,new T.ShaderMaterial({
    vertexShader:`varying vec3 w;void main(){w=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 w;void main(){
      vec3 ray=normalize(w-cameraPosition);
      float d=distance(w,cameraPosition);
      float ripple=sin(w.z*13.+sin(w.x*2.7)+sin(w.z*3.3+w.x))*.44+sin(w.z*24.+cos(w.x*6.))*.24+sin(w.x*13.+w.z*7.)*.2;
      vec3 c=mix(vec3(.24,.55,.61),vec3(.96,.80,.82),smoothstep(8.,95.,d));
      float sun=pow(max(0.,dot(normalize(ray.xz),normalize(vec2(-.84,-.56)))),16.);
      c+=.10*ripple+sun*(.23+smoothstep(.28,.64,ripple)*.48);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));
  const ribbon=(x1,y1,x2,y2,mat,s0=0,s1=length)=>{
    const a=[],indices=[],n=Math.ceil((s1-s0)*2);
    for(let i=0;i<=n;i++){
      const s=lerp(s0,s1,i/n);a.push(...offset(s,x1,y1),...offset(s,x2,y2));
      const j=i*2;if(i)indices.push(j-2,j,j+1,j-2,j+1,j-1);
    }
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(a,3));g.setIndex(indices);g.computeVertexNormals();
    return add(g,mat);
  };
  const road=paint(0xbeb6b4);
  road.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurface=position;');
    shader.fragmentShader='varying vec3 surface;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float grain=fract(sin(dot(floor(surface.xz*130.),vec2(12.9898,78.233)))*4375.546);
      diffuseColor.rgb*=.94+grain*.12;
      diffuseColor.rgb*=1.-.33*(1.-smoothstep(4.6,6.,abs(surface.x+31.)))*(1.-smoothstep(1.,1.4,abs(mod(surface.z+33.,4.)-2.)))*smoothstep(-23.,-21.,surface.z)*(1.-smoothstep(1.,3.,surface.z));
    `);
  };
  ribbon(-5.3,0,5.3,0,road).receiveShadow=true;
  const posts=[],slabs=[],marks=[],pylons=[],accents=[];
  for(const sign of [-1,1]){
    ribbon(sign*4.74,.013,sign*4.87,.013,pearl);
    ribbon(sign*5.29,0,sign*5.4,-5.7,stone);
    ribbon(sign*5.06,.14,sign*5.3,.14,pearl);
    ribbon(sign*5.06,0,sign*5.06,.14,stone);
    ribbon(sign*5.2,.65,sign*5.2,.69,rail);
    for(let s=.8;s<length;s+=3.8){
      if(sign===1 && s>stations[4]-6)continue;
      posts.push(cube(.09,.65,.115,...offset(s,5.2*sign,.38),angle(s)));
      accents.push(cube(.098,.096,.119,...offset(s,5.2*sign,.55),angle(s)));
    }
  }
  for(let s=stations[0]+1.8-35;s<length;s+=5){
    slabs.push(cube(10.49,.004,.021,...offset(s,0,.001),angle(s)));
    marks.push(cube(.1,.005,2.1,...offset(s,-2.36,.008),angle(s)));
  }
  batch(slabs,paint(0x938b8e));batch(posts,pearl);batch(accents,paint(0xc45679));batch(marks,pearl);
  // Long ribbed arcade: piers, curved concrete beams and continuous cornices.
  for(let k=0;k<6;k++){
    const z=1-k*4;
    for(const side of [-1,1])pylons.push(cube(.64,3.8,1.16,-31+side*5.26,1.9,z));
    const arc=new T.Shape();
    arc.absarc(0,0,5.58,0,PI,false);arc.absarc(0,0,4.94,PI,0,true);arc.closePath();
    const g=new T.ExtrudeGeometry(arc,{depth:1.16,bevelEnabled:false,curveSegments:26});
    g.scale(1,.73,1);g.translate(-31,3.8,z-.58);add(g,pearl);
  }
  for(const side of [-1,1])pylons.push(cube(.5,.53,21,-31+side*5.26,3.8,-9));
  batch(pylons,paint(0xece6de));
  // Layer limestone terraces beyond the coastal road; keep the water side open.
  const rock=(x,y,z,rx,ry,rz,detail)=>{
    const g=new T.IcosahedronGeometry(1,detail), p=g.attributes.position;
    for(let i=0;i<p.count;i++){
      let a=p.getX(i),b=p.getY(i),c=p.getZ(i);
      const n=1+.09*sin(11*a+3*b)*cos(8*c+b*3)+.04*sin(27*c+a*9);
      p.setXYZ(i,a*rx*n+x,b*ry*n+y,c*rz*n+z);
    }
    g.computeVertexNormals();return g;
  };
  const crags=[],islands=[];
  for(let i=0;i<60;i++){
    const a=i/60*PI*2,r=82+rnd()*44;
    islands.push(rock(-29+cos(a)*r,-6,-10+sin(a)*r,11+rnd()*20,9+rnd()*17,12,2));
  }
  for(let i=0;i<37;i++){
    const a=i*.168;
    crags.push(rock(-15+cos(a)*5,-3,13+sin(a)*5,3+rnd()*2,4+rnd()*9,3,2));
    crags.push(rock(-10+i*.65,-3,41+rnd()*4,7,9+rnd()*10,9,2));
    crags.push(rock(-99+rnd()*4,-3,-50+i*1.6,7,9+rnd()*14,8,2));
  }
  batch(crags,paint(0xe4d8cb));batch(islands,paint(0xc2bed0));
  const deck=add(new T.CylinderGeometry(11,10,5,64),stone);deck.position.set(-49,-2.51,9);
  scene.fog=new T.FogExp2(0xffe6e5,.0118);
  scene.environment=env||reflection();
  scene.environmentRotation.y=.84;
  scene.environmentIntensity=1.1;
  scene.add(new T.HemisphereLight(0xfff8ff,0xbeb9d6,1.18));
  const sun=new T.DirectionalLight(0xfff4e3,2.1);sun.position.set(-6,9,4);scene.add(sun,sun.target);
  sun.castShadow=true;sun.shadow.mapSize.set(768,768);
  Object.assign(sun.shadow.camera,{left:-3.6,right:3.6,bottom:-3.6,top:3.6,near:1,far:22});
  sun.shadow.camera.updateProjectionMatrix();sun.shadow.normalBias=.018;sun.shadow.bias=-.0003;sun.shadow.radius=3;
  return sun;
}

export async function makeDrive(canvas){
  const gl=canvas.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"high-performance"});
  if(!gl)throw Error('WebGL unavailable');
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.12,520);
  const [model,env]=await Promise.all([coupe(),new HDRLoader().loadAsync("./assets/venice-sunset.hdr").catch(()=>null)]);
  if(env)env.mapping=T.EquirectangularReflectionMapping;
  scene.add(model.car);
  model.car.traverse(mesh=>{
    if(!mesh.isMesh||mesh.material.transparent)return;
    mesh.castShadow=true;mesh.receiveShadow=true;
  });
  const sun=buildWorld(scene,env);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
  let oldW,oldH;
  return function drive(phase,center,w,h,pulse=0){
    if(w!==oldW||h!==oldH){
      renderer.setPixelRatio(Math.min(2.4,Math.max(1.25,devicePixelRatio),1830/Math.max(w,h)));
      renderer.setSize(w,h,false);oldW=w;oldH=h;
    }
    const k=Math.min(3,Math.floor(phase)), t=phase-k;
    const s=lerp(stations[k],stations[k+1],t);
    const bearing=yaw(s),curve=(yaw(s+.8)-yaw(s-.8))/1.6;
    const pos=point(s), under=smooth(gate-3,gate,s)*(1-smooth(gate+19,gate+23,s));
    const shade=under*(.45+.35*cos((s-gate)*PI/2));
    sun.position.set(-6,9,4).add(pos);sun.target.position.copy(pos);
    model.car.position.copy(pos);model.car.rotation.y=bearing;
    model.drive(s-stations[0],curve,bearing,shade,pulse,s-gate);
    const between=values=>lerp(values[k],values[k+1],smooth(0,1,t));
    const az=bearing+between([37,84,143,235,154])*PI/180;
    const wide=w>700, intro=1-smooth(0,.82,phase);
    const distance=between([6.5,8.2,7.6,11.8,7.8])-3.65*smooth(1.13,1.35,phase)*(1-smooth(1.77,2,phase));
    const elevation=between([1.15,1.72,1.64,3.8,2.15]);
    const aim=pos.clone();aim.y=between([.70,.69,.76,1.65,.74]);
    camera.position.copy(pos).add(new V(sin(az)*distance,elevation,cos(az)*distance));
    camera.lookAt(aim);
    const rear=smooth(1.3,1.65,phase)*(1-smooth(2,2.4,phase));
    const viewWidth=between([5.05,6.12,6.25,12.7,6.2])*Math.max(1,w/740)*(wide?1-intro*.28:1)*(1+.068*rear);
    camera.aspect=w/h;
    camera.fov=360/PI*Math.atan(viewWidth*h/(2*w*camera.position.distanceTo(aim)));
    camera.setViewOffset(w,h,w*(.061*rear-(wide?.205:.05)*intro),h*.5-center,w,h);
    camera.updateProjectionMatrix();renderer.render(scene,camera);
  };
}
