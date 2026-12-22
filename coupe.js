import {cachedCar} from "./drive-cache.js";
import * as T from "./assets/vendor/three/three.module.min.js";
import { GLTFLoader } from "./assets/vendor/three/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "./assets/vendor/three/meshopt.js";

// The GLB is Z-forward. Bake its quantised mesh transforms into metre-space
// before separating the four linked rims, tyres and static brake calipers.
const scale = 4.795 / 19.795;
const norm = new T.Matrix4().makeScale(scale,scale,scale)
  .multiply(new T.Matrix4().makeTranslation(.6735,0,.225));
const wheelbase = 2.857;
const std=(color,metalness=.1,roughness=.42)=>new T.MeshStandardMaterial({color,metalness,roughness});
function shadow(base,w,h,y,alpha,sharpness){
  const g = new T.PlaneGeometry(w,h);
  const m = new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{amount:{value:alpha},power:{value:sharpness}},
    vertexShader:`varying vec2 p;
      void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 p;uniform float amount,power;
      void main(){vec2 v=abs(p);float a=pow(v.x,power)+pow(v.y,power);
      gl_FragColor=vec4(.105,.068,.12,amount*(1.-smoothstep(.03,1.,a)));}`
  });
  const o = new T.Mesh(g,m);
  o.rotation.x=-Math.PI/2;o.position.y=y;o.renderOrder=-2;base.add(o);
}
// Conservative static occlusion on two tracking shots and back-face
// rejection on the first curve. Keep full indices for moving wheel parts.
function trackFaces(car,sight,bend){
  const stride=158331;
  if(!sight||sight.length!==Math.ceil(2*stride/8))return ()=>{};
  const hasBend=bend?.length===Math.ceil(3*stride/8);
  const views=hasBend?[0,1,2,3,4]:[0,1];
  const lists=[];
  let at=0,mode=0;
  for(const mesh of car.children){
    if(!mesh.isMesh||!mesh.name.startsWith("Object_")||!mesh.geometry.index)continue;
    const g=mesh.geometry,raw=g.index.array;
    const pair=views.map(view=>{
      const bits=view<2?sight:bend,start=(view<2?view:view-2)*stride;
      const dst=new raw.constructor(raw.length);
      let n=0,bit=start+at;
      for(let j=0;j<raw.length;j+=3,bit++){
        if(!(bits[bit>>3]&(1<<(bit&7))))continue;
        dst[n++]=raw[j];dst[n++]=raw[j+1];dst[n++]=raw[j+2];
      }
      return n===raw.length?g.index:new T.BufferAttribute(dst.subarray(0,n),1);
    });
    lists.push([g,g.index,...pair]);
    at+=raw.length/3;
  }
  if(at!==stride)return ()=>{};
  return m=>{
    const next=m>=40&&m<=60.1?1:m>=68&&m<=87?2:
      hasBend&&m>=3&&m<40?(m<9?3:m<27?4:5):0;
    if(next===mode)return;
    for(const entry of lists)entry[0].setIndex(entry[next+1]);
    mode=next;
  };
}
export async function coupe(read){
  const turnMask=read?read("bend").then(({buffer})=>new Uint8Array(buffer)).catch(()=>null):null;
  const mask=read?read("sight").then(({buffer})=>new Uint8Array(buffer)).catch(()=>null):null;
  const [{scene},occlusion]=await cachedCar(new GLTFLoader(),read).catch(()=>Promise.all([
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(new URL('assets/m4-road.glb',import.meta.url).href),
    fetch(new URL("assets/m4-occlusion.bin",import.meta.url)).then(r=>r.ok?r.arrayBuffer():null).then(b=>new Uint8Array(b)).catch(()=>null)
  ]));
  let cursor=0;
  scene.updateMatrixWorld(true);
  const car = new T.Group(), wheels=[];
  const pink=new T.MeshPhysicalMaterial({color:0xffa4c6,metalness:.37,roughness:.224,clearcoat:.92,clearcoatRoughness:.098}), dark=std(0x161620,.32,.28);
  // The door highlight follows the polished shoulder crease in vehicle coordinates.
  const arcDistance={value:-80},hold={value:0},release={value:0},shopPass={value:30};
  pink.onBeforeCompile=shader=>{
    shader.uniforms.arcDistance=arcDistance;shader.uniforms.hold=hold;shader.uniforms.releasePose=release;shader.uniforms.shopPass=shopPass;
    shader.vertexShader="varying vec3 localPoint;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\nlocalPoint=position;");
    shader.fragmentShader="uniform float arcDistance,hold,releasePose,shopPass; varying vec3 localPoint;\n"+shader.fragmentShader.replace("#include <opaque_fragment>",`
      float z=localPoint.z;
      float mask=smoothstep(.71,.90,abs(localPoint.x))*(1.-smoothstep(1.25,1.92,abs(z)));
      float band=localPoint.y-(.833-.042*z+.018*z*z+.057*normal.y+.025*normal.x);
      float streak=exp(-abs(band)*82.)+.19*exp(-abs(band)*14.);
      outgoingLight+=mask*streak*vec3(.54,.56,.64);
      float x=abs(localPoint.x);
      float y=localPoint.y;
      // Keep just the recessed lower ducts charcoal. Paint the outer M inserts.
      if(z>1.99 && z<2.227 && y>.269 && y<.416 && x>.316+(.399-y)*-.43 && x<.635 && x<.604+(.39-y)*.40)
        outgoingLight*=vec3(.023,.039,.037);
      if(z< -1.87 && y<.33)outgoingLight*=.042;
      if(y<.162 && abs(z)<1.17)outgoingLight*=.034;
      outgoingLight*=.55+.45*smoothstep(.15,.83,y);
      outgoingLight*=vec3(1.,.989,.986);
      outgoingLight=outgoingLight/(1.+max(outgoingLight-vec3(.69),vec3(0.))*.39);
      float sweep=smoothstep(.03,.16,hold)*(1.-smoothstep(.88,1.,hold));
      float ribbon=abs(z-.34-1.92*hold+.11*localPoint.x);
      outgoingLight+=sweep*vec3(.46,.395,.33)*exp(-ribbon*6.)*smoothstep(.69,.86,y);
      float spec=abs(z-2.37+1.55*releasePose+.10*localPoint.x);
      outgoingLight+=vec3(.62,.54,.42)*exp(-spec*13.)*smoothstep(.72,.86,y)*sin(3.14159*releasePose);
      float travel=z+arcDistance;
      float aperture=smoothstep(-3.,0.,travel)*(1.-smoothstep(22.,25.,travel));
      // Reflected showroom panes arrive in the same order as the shop
      // mullions. A second, narrower strip catches the curved waistline.
      float store = mod(travel + .46*y + .38*normal.y + .14*normal.x + .26,3.8);
      float windowSpan=1.-smoothstep(.42,.93,abs(store-1.9));
      float mullion=1.-smoothstep(.032,.16,abs(store-1.9));
      float door=mask*smoothstep(.22,.38,y)*(1.-smoothstep(.87,.98,y));
      float glow=door*(1.-hold)*(.64+.36*aperture);
      outgoingLight+=glow*vec3(.29,.181,.1)*(windowSpan*.48+mullion*.54);
      outgoingLight+=glow*vec3(.3,.275,.24)*exp(-abs(band+.10)*52.)*windowSpan;
      // A soft reflection in the lacquer as the car passes the lamp.
      float centre=1.-smoothstep(.0,.39,abs(shopPass));
      float wash=exp(-pow(abs(z+shopPass*5.+.53*y-.45),2.)*1.1);
      outgoingLight+=vec3(.59,.054,.17)*door*wash*centre;
      float rib=abs(mod(travel-.16*localPoint.x+1.86,4.)-2.);
      outgoingLight*=1.-aperture*(1.-smoothstep(.44,.8,rib))*vec3(.55,.48,.30);
      outgoingLight*=mix(1.,.18,hold*(1.-smoothstep(2.03,3.,z+(1.-hold)*4.)));
      #include <opaque_fragment>
    `);
  };
  const glass=std(0x070b16,.72,.095), trim=std(0x18161b,.65,.26);
  glass.onBeforeCompile=shader=>{
    shader.uniforms.streetS=arcDistance;
    shader.vertexShader="varying vec3 panePt;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\npanePt=position;");
    shader.fragmentShader="varying vec3 panePt;uniform float streetS;\n"+shader.fragmentShader.replace("#include <opaque_fragment>",`
      float rz=streetS+panePt.z+.65*normal.y-.45*normal.x;
      float side=smoothstep(.59,.82,abs(panePt.x));
      float windowStripe=1.-smoothstep(.08,.38,abs(mod(rz,3.8)-1.9));
      float edge=1.-smoothstep(.025,.079,abs(mod(rz+.5,1.9)-.95));
      outgoingLight+=side*(vec3(.041,.032,.026)*windowStripe+vec3(.052,.046,.039)*edge);
      #include <opaque_fragment>
    `);
  };
  const rear=std(0x9b0017,.18,.21); rear.emissive.set(0xff082e);
  const led = new T.MeshBasicMaterial({color:0xffffff});
  const lens = std(0x13182a,.3,.085);
  lens.transparent=true;lens.opacity=.31;lens.depthWrite=false;
  const mats={4:trim,6:pink,7:pink,8:dark,9:dark,11:dark,12:dark,13:lens,16:std(0x939299,.8,.25),
    17:rear,23:pink,25:glass,27:led,28:pink,29:dark,30:pink,
    32:std(0xa02654,.32),33:std(0x252631,.77,.29),34:std(0x13131a,.025,.78)};
  // Machined lips catch the moving sky even at small screen sizes.
  mats[33].color.setHex(0x42424b);
  mats[33].roughness=.235;
  // Rubber darkens towards the contact patch. Tread travels with the wheel.
  mats[34].onBeforeCompile=shader=>{
    shader.vertexShader="varying vec3 tyre;\n"+shader.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\ntyre=position;");
    shader.fragmentShader="varying vec3 tyre;\n"+shader.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 r=vec2(tyre.y-.372,abs(tyre.z)-1.424);
      float u=abs(tyre.x)-.815;
      float v=atan(r.x,r.y);
      float tread=smoothstep(.331,.364,length(r));
      float rib=smoothstep(.74,.97,cos(u*125.));
      float seam=smoothstep(.8,.96,sin(74.*v+abs(u)*26.));
      outgoingLight*=mix(.67,.55-.36*max(rib,seam),tread);
      #include <opaque_fragment>
    `);
  };
  // The G82 runs staggered tyres. The front axle in this particular source
  // sits 18 mm above the datum. Centre each hub on its own spindle.
  for(const front of [false,true])for(const side of [-1,1]){
    const x=side*(front?.790:.818),z=front?1.4325:-1.4243;
    const radius=front?.363:.3713;
    const spindle=new T.Vector3(x,front?.381:.3714,z);
    const hub=new T.Group(),spin=new T.Group();
    hub.position.set(x,radius-.003,z);hub.add(spin);car.add(hub);
    const contact=new T.Group();contact.position.set(x,0,z);car.add(contact);
    shadow(contact,.74,1.01,.009,.93,2);
    shadow(contact,.51,.61,.012,.98,2);
    wheels.push({hub,spin,x,z,radius,spindle});
  }
  const lut=[.32,.54,.82].map(power=>Uint8Array.from({length:256},(_,i)=>255*Math.pow(i/255,power)));
  scene.traverse(o=>{
    if(!o.isMesh)return;
    const id=Number(o.name.split('_')[1]);
    const g=o.geometry, a=g.attributes;
    // Convert normalised integers before applying the non-uniform source transforms.
    for(const k of ['position','normal']){
      const src=a[k], out=new T.BufferAttribute(new Float32Array(src.count*3),3);
      const raw=src.array,step=src.data?.stride||src.itemSize;
      const limit=raw instanceof Int16Array?32767:raw instanceof Int8Array?127:0;
      if(src.normalized&&limit){
        for(let i=src.offset||0,j=0;j<out.array.length;i+=step){
          out.array[j++]=Math.max(-1,raw[i]/limit);
          out.array[j++]=Math.max(-1,raw[i+1]/limit);
          out.array[j++]=Math.max(-1,raw[i+2]/limit);
        }
      }else for(let i=0;i<src.count;i++)out.setXYZ(i,src.getX(i),src.getY(i),src.getZ(i));
      g.setAttribute(k,out);
    }
    g.applyMatrix4(norm.clone().multiply(o.matrixWorld));
    // Ambient visibility baked with 40 hemisphere rays per vertex. Order matches the GLB.
    const n=a.position.count;
    const colors=new Uint8Array(n*3);
    const ramp=lut[id===34?0:id===33?1:2];
    for(let i=0;i<n;i++){
      const value=ramp[occlusion?.[cursor+i]??255];
      colors[i*3]=colors[i*3+1]=colors[i*3+2]=value;
    }
    cursor+=n;
    g.setAttribute("color",new T.BufferAttribute(colors,3,true));
    const m=mats[id]??o.material;
    m.vertexColors=id!==27;
    if(!mats[id]){m.roughness=.47;m.metalness=.13}
    if(id<32){
      const mesh=new T.Mesh(g,m);mesh.name=o.name;car.add(mesh);
      return;
    }
    const idx=g.index.array, groups=[[],[],[],[]];
    for(let i=0;i<idx.length;i+=3){
      const v=idx[i],k=(a.position.getX(v)>0?1:0)+(a.position.getZ(v)>0?2:0);
      groups[k].push(v,idx[i+1],idx[i+2]);
    }
    groups.forEach((list,k)=>{
      const part=new T.BufferGeometry();
      part.setAttribute("color",a.color);part.setAttribute("position",a.position);part.setAttribute("normal",a.normal);part.setIndex(list);
      const wheel=wheels[k], mesh=new T.Mesh(part,m);
      mesh.position.copy(wheel.spindle).negate();
      (id===32?wheel.hub:wheel.spin).add(mesh);
    });
  });
  // Daytime running lights tracked to the two curved lenses.
  for(const sign of [-1,1]){
    for(const x of [.53,.712]){
      const lightPoints=[[x-.025,.641],[x,.642],[x+.035,.70],[x+.058,.702]].map(([u,y])=>
        new T.Vector3(sign*u,y,2.36-.403*u-.11*u*u-.36*(y-.66)));
      const path=new T.CatmullRomCurve3(lightPoints);
      const lamp=new T.Mesh(new T.TubeGeometry(path,15,.0105,6,false),led);
      car.add(lamp);
    }
  }
  shadow(car,2.52,5.29,.006,.48,4.2);
  shadow(car,2.77,5.62,.005,.63,3.8);
  shadow(car,3.65,6.42,.003,.29,2.4);
  // Gloss black roof insert over the painted roof, following the original mesh.
  const body=car.getObjectByName('Object_23');
  if(body){
    const g=body.geometry, v=g.attributes.position, indices=g.index.array, roof=[];
    for(let i=0;i<indices.length;i+=3){
      const j=indices[i];
      if(v.getY(j)>1.30 && Math.abs(v.getX(j))<.72)roof.push(indices[i],indices[i+1],indices[i+2]);
    }
    const top=new T.BufferGeometry();top.setIndex(roof);top.setAttribute("color",g.attributes.color);top.setAttribute("position",v);top.setAttribute("normal",g.attributes.normal);
    const panel=new T.Mesh(top,trim);panel.position.y=.002;car.add(panel);
  }
  return {car,selectFaces:trackFaces(car,await mask,await turnMask),drive(distance,curvature,turn,shade,brake,travel,inside,opening,postOffset,correction,slip){
    release.value=T.MathUtils.smoothstep(opening,.584,.722); shopPass.value=postOffset;
    hold.value=inside;
    arcDistance.value=travel;
    for(const {hub,spin,x,z,radius} of wheels){
      const ackermann=Math.atan2(wheelbase*curvature,1-x*curvature);
      hub.rotation.y=z>0?ackermann*(1-correction)-slip*.83*correction:0;
      spin.rotation.x=(distance-x*turn)/radius;
    }
    rear.emissiveIntensity=.33+brake*3.4;
    pink.color.setRGB(1.-.46*shade,.407-.139*shade,.577-.131*shade);
  }};
}
