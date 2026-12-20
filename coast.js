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
function nearest(x,z){
  const pos=new V(x,0,z);let d=Infinity,s=0;
  for(let i=0;i<length;i+=.1){const diff=pos.distanceToSquared(point(i));if(diff<d){s=i;d=diff}}
  return s;
}
// All measurements, wheel angles and projected light bands use this same
// road coordinate. No independent animation clock drives the tyres.
const stations=[[0,0],[-20,3],[-20,-25],[-55,-44],[-55,-21],[-29,8]].map(p=>nearest(...p));
const gate=stations[2]-4;
const deliveryStart=stations[0]-9;
function mileage(phase,delivery){
  const k=Math.min(4,Math.floor(phase)),t=phase-k;
  if(!k&&delivery&&t<.29)return lerp(deliveryStart,stations[0],t/.29);
  const a=k||!delivery?t:(t-.29)/.71;
  if(k===0)return lerp(stations[0],stations[1],a*(1.15-.15*a));
  if(k===4)return lerp(stations[4],stations[5],a*(1+a-a*a));
  // Leave most of the text inside its own architectural zone.
  const exit=[0,.73,.305,.68][k];
  const f=a*exit+(1-exit)*smooth(.76,1,a);
  return lerp(stations[k],stations[k+1],f);
}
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
      vec3 c=mix(vec3(1.,.86,.836),vec3(.978,.961,.953),smoothstep(-.02,.24,v.y));
      c=mix(c,vec3(.69,.794,.984),smoothstep(.2,.8,v.y));
      float a=length(v-normalize(vec3(-.84,.18,-.56)));
      c+=vec3(.19,.168,.113)*exp(-a*6.)+.35*(1.-smoothstep(.045,.047,a));
      // Soft distant headlands, almost stationary relative to the pier.
      float angle=atan(v.z,v.x);
      float ridge=.037+.014*sin(angle*11.)+.011*sin(21.*angle)+.004*cos(49.*angle);
      c=mix(c,vec3(.73,.766,.802),.65*(1.-smoothstep(ridge-.003,ridge+.002,v.y)));
      c=mix(c,vec3(.52,.622,.682),.64*(1.-smoothstep(.0,.004,v.y-.018-.009*sin(angle*15.))));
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
      vec3 c=mix(vec3(.16,.34,.46),vec3(.722,.81,.87),smoothstep(4.,125.,d));
      float sun=pow(max(0.,dot(normalize(ray.xz),normalize(vec2(-.84,-.56)))),16.);
      c+=.062*ripple+sun*(.12+smoothstep(.28,.64,ripple)*.48);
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
  const road=paint(0xb5b6b7);
  road.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurface=position;');
    shader.fragmentShader='varying vec3 surface;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float grain=fract(sin(dot(floor(surface.xz*130.),vec2(12.9898,78.233)))*4375.546);
      diffuseColor.rgb*=.94+grain*.12;
      float station=-surface.z-21.;
      float shade=(1.-smoothstep(4.6,5.4,abs(surface.x+20.)))*smoothstep(-2.,0.,station)*(1.-smoothstep(22.,24.,station));
      float rib=abs(mod(station+.16*surface.x+5.2,4.)-2.);
      diffuseColor.rgb*=1.-shade*(.15+.34*(1.-smoothstep(.50,.83,rib)));
    `);
  };
  ribbon(-5.3,0,5.3,0,road);
  const posts=[],slabs=[],marks=[],pylons=[],accents=[];
  for(const sign of [-1,1]){
    ribbon(sign*4.74,.013,sign*4.87,.013,pearl);
    ribbon(sign*5.29,0,sign*5.4,-5.7,stone);
    ribbon(sign*5.06,.14,sign*5.3,.14,pearl);
    ribbon(sign*5.06,0,sign*5.06,.14,stone);
    ribbon(sign*5.2,.51,sign*5.2,.54,rail);
    for(let s=.8;s<length;s+=3.8){
      if(sign===1 && s>stations[5]-6)continue;
      posts.push(cube(.09,.48,.115,...offset(s,5.2*sign,.32),angle(s)));
      accents.push(cube(.098,.096,.119,...offset(s,5.2*sign,.43),angle(s)));
    }
  }
  for(let a=stations[0]-19.2;a<length;a+=3.8){
    if(a<gate-.86||a>gate+25)slabs.push(cube(10.49,.004,.03,...offset(a,0,.001),angle(a)));
    marks.push(cube(.09,.005,1.75,...offset(a,-2.36,.008),angle(a)));
  }
  // Joint just ahead of the rear tyre in the first #core frame.
  for(let a=stations[2]-3.08;a<=gate+25;a+=2.55)
    slabs.push(cube(10.52,.005,.034,...offset(a,0,.001),angle(a)));
  batch(slabs,paint(0x736e70));batch(posts,pearl);batch(accents,paint(0x74828a));batch(marks,pearl);
  // Discrete deep ribs and a continuous canopy. Leave the camera aisle
  // open after the entry pier so the rear wheel stays in view.
  const ribs=[],caps=[];
  for(let k=0;k<7;k++){
    const z=-21-k*4;
    pylons.push(cube(.76,3.04,.71,-15.86,1.52,z));
    ribs.push(cube(9.4,.31,.78,-20.1,2.93,z));
    caps.push(cube(.79,.23,.74,-15.86,.115,z));
  }
  pylons.push(cube(.38,3,.34,-24.29,1.5,-18.45));
  pylons.push(cube(.42,.56,25,-15.85,2.92,-33));
  pylons.push(cube(.42,.39,25,-24.4,3.04,-33));
  batch(ribs,paint(0xd0d2d3));batch(caps,rail);batch(pylons,pearl);
  const ceiling=new T.MeshBasicMaterial({color:0xc2c5ca});
  add(cube(9.2,.09,24.8,-20.1,3.16,-33),ceiling);
  const wall=paint(0xfaf8f4);
  const carZ={value:0};
  wall.onBeforeCompile=shader=>{
    shader.uniforms.carZ=carZ;
    shader.vertexShader="varying vec3 panel;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\npanel=position;");
    shader.fragmentShader="varying vec3 panel;uniform float carZ;\n"+shader.fragmentShader.replace("#include <color_fragment>",`
      float z=panel.z-carZ-.6;
      float silhouette=max(.93-.038*z*z,1.44-.28*(z-.05)*(z-.05));
      float penumbra=(1.-smoothstep(silhouette-.18,silhouette+.17,panel.y))*(1.-smoothstep(2.12,2.65,abs(z)));
      diffuseColor.rgb*=.79+.16*smoothstep(0.,2.7,panel.y)-.23*penumbra;
      diffuseColor.rgb*=.90+.1*smoothstep(.0,.028,abs(mod(panel.z,3.)-1.5));
    `);
  };
  add(cube(.34,2.65,27,-15.82,1.325,-7.2),wall);
  add(cube(.48,.12,27,-15.83,2.69,-7.2),pearl);
  const deck=add(new T.CylinderGeometry(11,10,5,64),stone);deck.position.set(-29,-2.51,9);
  scene.fog=new T.FogExp2(0xe3e9ee,.016);
  scene.environment=env||reflection();
  scene.environmentRotation.y=.84;
  scene.environmentIntensity=1.1;
  scene.add(new T.HemisphereLight(0xfff8ff,0xbeb9d6,1.18));
  const sun=new T.DirectionalLight(0xfff4e3,2.1);sun.position.set(-6,9,4);scene.add(sun,sun.target);
  // Baked vertex occlusion and tire patches plus an analytic moving
  // silhouette avoid drawing the entire GLB twice per frame.
  return carZ;
}

function freight(scene){
  const box=new T.Group(),ramp=new T.Group();
  scene.add(box);
  const metal=(color,roughness=.54)=>new T.MeshStandardMaterial({color,roughness,metalness:.18});
  const pearl=metal(0xeeeae4), trim=metal(0xb7bec7),inner=metal(0x343542),steel=metal(0x676978);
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
  ramp.position.set(0,.026,3.07);box.add(ramp);
  part(ramp,pearl,2.64,2.32,.08,0,1.16,.047);
  ribs(ramp,pearl,20,.078,2.16,.064,i=>[(i-9.5)*.13,1.15,.105]);
  part(ramp,steel,2.64,2.31,.025,0,1.16,-.005);
  ribs(ramp,inner,14,2.57,.021,.009,i=>[0,.08+i*.165,-.019]);
  for(const x of [-1.04,1.04]){
    part(ramp,trim,.038,2.25,.04,x,1.17,.15);
    for(const y of [.28,1.04,2.03])part(ramp,steel,.098,.046,.048,x,y,.16);
  }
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
  const streak=part(ramp,glow,.033,2.16,.004,-1.34,1.15,.149);
  const seam=part(box,glow,2.85,.042,.08,0,-.001,3.12);
  return (v,active,exit)=>{
    beams.position.z=.22+exit;
    beams.visible=exit<1.6;
    if(beams.visible)for(const bulb of beams.children)bulb.scale.setScalar(1-smooth(.11,1.6,exit));
    box.visible=active;
    box.position.y=.26*(1-smooth(0,.312,v));
    seam.visible=v<.32;
    streak.visible=v>.29&&v<.55;
    streak.position.x=2.57*smooth(.29,.55,v)-1.285;
    ramp.rotation.x=smooth(.374,1,v)*PI*.5;
  };
}

export async function makeDrive(canvas){
  const gl=canvas.getContext("webgl2",{alpha:false,antialias:true,powerPreference:"high-performance"});
  if(!gl)throw Error('WebGL unavailable');
  const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true});
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(40,1,.09,520);
  const [model,env]=await Promise.all([coupe(),new HDRLoader().loadAsync("./assets/venice-sunset.hdr").catch(()=>null)]);
  if(env)env.mapping=T.EquirectangularReflectionMapping;
  scene.add(model.car);
  const wallZ=buildWorld(scene,env);
  let container,oldW,oldH;
  return function drive(phase,center,w,h,pulse=0,delivery=false,opening=1){
    if(w!==oldW||h!==oldH){
      const ratio=Math.min(2,Math.max(1.25,devicePixelRatio),1600/Math.max(w,h));
      renderer.setDrawingBufferSize(w,h,ratio);
      oldW=w;oldH=h;
    }
    const s=mileage(phase,delivery), s0=stations[0];
    const bearing=yaw(s),curve=(yaw(s+.8)-yaw(s-.8))/1.6;
    const pos=point(s),under=smooth(gate-3,gate,s)*(1-smooth(gate+22,gate+25,s));
    const shade=under*(.39+.22*cos((s-gate)*PI/2));
    wallZ.value=pos.z;
    if(delivery && s<s0+21 && !container)container=freight(scene);
    container?.(opening,delivery&&s<s0+21,s-deliveryStart);
    model.car.position.copy(pos);model.car.rotation.y=bearing;
    const exit=smooth(-8.98,-3.3,s-s0);
    const lift=.021*(1-smooth(-5.3,-2.36,s-s0));
    model.car.position.y=lift+(s<s0?.26*(1-smooth(0,.312,opening)):0);
    model.drive(s-s0,curve,bearing,shade,pulse,s-gate,1-exit);
    const [a,b,c,d,e,f]=stations;
    const pan=smooth(a,b,s),turn=smooth(c-7.9,c,s), bay=smooth(c+19,d,s), look=smooth(e,f,s);
    const az=bearing+(3+35*exit+51*pan+40*turn+115*bay-91*look)*PI/180;
    const distance=7.3+.78*(1-exit)+1.35*pan-.65*turn+4.4*bay-4.1*look;
    const elevation=.71+.53*exit+.38*pan-.52*turn+2.94*bay-1.82*look;
    const aim=pos.clone();
    aim.y=1.12-.43*exit+.20*turn+.53*bay-.66*look;
    camera.position.copy(pos).add(new V(sin(az)*distance,elevation,cos(az)*distance));
    camera.lookAt(aim);
    const wide=w>700;
    const viewWidth=(5.94-.66*exit+.75*pan+.07*turn+6.6*bay-6.46*look)*Math.max(1,w/740)*(wide?1-(1-pan)*.28:1);
    camera.aspect=w/h;
    camera.fov=360/PI*Math.atan(viewWidth*h/(2*w*camera.position.distanceTo(aim)));
    camera.setViewOffset(w,h,w*(.02*turn*(1-bay)-(wide?.205:.045)*(1-pan)*exit),h*.5-center,w,h);
    camera.updateProjectionMatrix();renderer.render(scene,camera);
    return s-s0;
  };
}