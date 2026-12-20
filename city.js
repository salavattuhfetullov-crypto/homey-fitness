// The same street continues through the shop fronts, elevated line and clock square.
export function buildCity(scene,env,ctx){
  const {T,offset,angle,gate,stations,length,reflection,mergeGeometries}=ctx;
  const {sin,cos,PI}=Math;
  const add=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o};
  const paint=color=>new T.MeshLambertMaterial({color});
  const basic=color=>new T.MeshBasicMaterial({color});
  const shell=paint(0xc9c5be), mullion=paint(0x343b47), frame=paint(0x697381);
  const gold=basic(0xffdfae), chalk=basic(0xfff2d5), nickel=paint(0x8c9398);
  const boxes=new Map();
  function box(mat,x,y,z,w,h,d,az=0){
    if(!boxes.has(mat))boxes.set(mat,[]);
    boxes.get(mat).push(new T.BoxGeometry(w,h,d).rotateY(az).translate(x,y,z));
  }
  const carPos={value:new T.Vector2()},axis={value:new T.Vector2()};
  const sky=new T.SphereGeometry(290,28,18);
  const dome=add(sky,new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;void main(){dir=position-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;void main(){
      vec3 v=normalize(dir);
      vec3 c=mix(vec3(.996,.694,.727),vec3(.99,.877,.871),smoothstep(.0,.32,v.y));
      c=mix(c,vec3(.566,.698,.884),smoothstep(.25,.97,v.y));
      float a=length(v-normalize(vec3(-.84,.18,-.56)));
      c+=vec3(.33,.216,.121)*exp(-a*6.)+.8*(1.-smoothstep(.033,.035,a));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));
  // A continuous wet asphalt surface. Patches are world-locked; grazing
  // reflections move with the eye, not the scroll direction or a clock.
  dome.renderOrder=10;
  // Lookup once per ripple instead of hashing four neighbouring pixels on
  // every fragment. A fixed seed also keeps the asphalt stable on reverse.
  const values=new Uint8Array(128*128);
  let asphaltSeed=341;
  for(let i=0;i<values.length;i++){asphaltSeed=asphaltSeed*16807%2147483647;values[i]=asphaltSeed&255}
  const noise=new T.DataTexture(values,128,128,T.RedFormat);
  noise.magFilter=noise.minFilter=T.LinearFilter;
  noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.needsUpdate=true;
  const road=basic(0x494954);
  road.onBeforeCompile=shader=>{
    shader.uniforms.roadNoise={value:noise};shader.uniforms.carPos=carPos;shader.uniforms.axis=axis;
    shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurface=position;');
    shader.fragmentShader=`varying vec3 surface;uniform vec2 carPos,axis;uniform sampler2D roadNoise;
      float rnd(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float noise2d(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return texture2D(roadNoise,(i+f+.5)/128.).r;
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=surface.xz, delta=p-carPos;
      float z=dot(delta,axis), x=dot(delta,vec2(axis.y,-axis.x));
      float grain=rnd(floor(p*164.));
      float wet=noise2d(p*vec2(.65,1.47))+.14*noise2d(p*vec2(2.8,5.1))+.064*grain;
      float puddle=smoothstep(.72,.79,wet);
      float depth=length(p-cameraPosition.xz);
      puddle*=smoothstep(1.,3.2,depth);
      float nearby=(1.-smoothstep(4.,15.,depth))*smoothstep(1.,4.,depth);
      grain=mix(.5,grain,smoothstep(1.,3.,depth));
      float station=-surface.z-21.;
      float shade=(1.-smoothstep(4.6,6.,abs(p.x+20.)))*smoothstep(-2.,0.,station)*(1.-smoothstep(22.,24.,station));
      float rib=abs(mod(station+.16*p.x+5.2,4.)-2.);
      float stripe=1.-smoothstep(.50,.83,rib);
      vec3 ray=normalize(surface-cameraPosition);
      vec2 glass=p-ray.xz*(.66+.056*grain)/min(-.08,ray.y);
      float light=1.-smoothstep(.27,.58,abs(mod(glass.y,3.8)-1.9));
      float falloff=1.-smoothstep(8.,21.,depth);
      float haze=smoothstep(14.,42.,depth);
      vec3 color=vec3(.096,.108,.13)*(.89+.25*(grain-.5)*nearby+.095*wet);
      color*=1.-shade*(.31+.46*stripe);
      float pools=falloff*(.54+.46*noise2d(p*.72));
      color+=mix(vec3(.072,.103,.155),vec3(.235,.137,.057),light)*(.12+.63*puddle)*pools*(1.-.68*shade);
      color+=haze*vec3(.09,.086,.092);
      color+=vec3(.34,.26,.18)*light*puddle*(.13+.34*grain)*pools;
      float under=1.-smoothstep(.86,1.21,abs(x));
      float dark=under*(1.-smoothstep(2.12,2.52,abs(z)));
      color*=1.-.72*dark;
      // Low, broken glint of the sill and its wheel wells.
      vec2 mirror=glass-carPos;
      float mx=abs(dot(mirror,vec2(axis.y,-axis.x)));
      float mz=abs(dot(mirror,axis));
      float wheel=1.-smoothstep(.2,.48,abs(mz-1.42));
      float body=(1.-smoothstep(.76,1.27,mx))*(1.-smoothstep(1.95,2.52,mz));
      color=mix(color,mix(vec3(.43,.23,.33),vec3(.014,.019,.027),wheel),body*(.18+.36*puddle)*pools);
      diffuseColor.rgb=color;
    `);
  };
  add(new T.PlaneGeometry(340,340).rotateX(-PI/2).translate(-30,0,-12),road);
  const joint=basic(0x292d38),line=basic(0xc7c6c5);
  for(let a=stations[0]-19.2;a<length;a+=3.8){
    if(a<gate-.86||a>gate+25)box(joint,...offset(a,0,.001),9.2,.003,.025,angle(a));
    box(line,...offset(a,-2.62,.004),.069,.004,1.32,angle(a));
  }
  for(let a=stations[2]-3.08;a<=gate+25;a+=2.55){
    box(joint,...offset(a,0,.001),9.6,.004,.046,angle(a));
    box(nickel,...offset(a+.04,0,.001),9.6,.004,.011,angle(a));
  }

  // Office blocks share one shader, allowing several skyline layers without
  // thousands of separate window meshes or texture requests.
  const blocks=basic(0x565c6a);
  blocks.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 wall,N;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwall=position;N=normal;');
    shader.fragmentShader='varying vec3 wall,N;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float side=abs(N.x);
      float u=mix(wall.x,wall.z,side);
      vec2 uv=vec2(u*.58,wall.y*.37);
      vec2 q=fract(uv);
      float facing=dot(N,vec3(.63,.5,.32));
      float r=fract(sin(dot(floor(uv),vec2(33.32,18.79)))*3982.);
      vec3 c=mix(vec3(.094,.117,.164),vec3(.40,.48,.56),smoothstep(0.,16.,wall.y));
      c*=.98+.24*facing;
      float w=smoothstep(.045,.065,q.x)*(1.-smoothstep(.94,.96,q.x))*smoothstep(.23,.26,q.y);
      vec3 pane=mix(c*.63,c*1.25,r);
      pane=mix(pane,vec3(.94,.69,.45),smoothstep(.87,.98,r)*.77);
      diffuseColor.rgb=mix(c,pane,w);
      diffuseColor.rgb*=1.-.26*smoothstep(.95,.98,q.y);
    `);
  };
  let seed=812;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<76;i++){
    const a=2*PI*i/76,r=65+rand()*55,h=5+rand()*29;
    const x=-27+r*cos(a),z=-19+r*sin(a);
    box(blocks,x,h/2,z,7+rand()*7,h,7+rand()*7);
    box(frame,x,h+.55,z,4,1.1,4);
  }
  for(const [x,z,w,d,h] of [
    [11,-23,10,26,10],[-12,-15,6,9,7],[10,10,5,21,6],
    [-17,29,25,11,8],[-44,22,10,14,13],[-12,8,4,6,6],
    [-36,-76,39,12,10],[-52,-76,12,14,16],[-69,-23,5,23,11],
    [-3,-56,12,10,8],[-21,-71,9,10,9],[-42,-15,10,8,5],
    [-36,10,4,7,7],[7,-45,10,15,12]
  ])box(blocks,x,h/2,z,w,h,d);
  // Backlit display cases. Real shop-floor planes, frames, shadows and
  // pendant lanterns provide local parallax at the side tracking angle.
  const windowMat=basic(0xa6adba);
  windowMat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 panel;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npanel=position;');
    shader.fragmentShader='varying vec3 panel;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float z=panel.z-cameraPosition.z*.13;
      float warm=.5+.5*cos(z*1.65);
      vec3 c=mix(vec3(.146,.19,.248),vec3(1.,.693,.393),.18+.68*warm);
      c*=.43+.64*smoothstep(.04,3.,panel.y);
      c+=vec3(.22,.21,.23)*pow(.5+.5*cos(z*3.3+panel.y*.51),13.);
      diffuseColor.rgb=c;
    `);
  };
  box(windowMat,-14.5,1.9,-7.2,.26,3.8,27);
  box(blocks,-12.1,7.1,-7.2,5.3,6.6,27.2);
  box(mullion,-15,3.63,-7.2,1.34,.33,27.1);
  box(gold,-15.58,3.444,-7.2,.046,.048,26.99);
  box(nickel,-15.23,.079,-7.2,.95,.158,27.06);
  const bulbs=[];
  for(let i=0;i<8;i++){
    const z=6.1-3.8*i;
    box(shell,-15.19,1.8,z,.8,3.6,.37);
    box(mullion,-15.61,1.8,z,.07,3.6,.124);
    if(i===7)break;
    box(mullion,-15.19,1.8,z-1.9,.12,3.6,.059);
    box(mullion,-15.19,2.83,z-1.9,.12,.064,3.8);
    box(gold,-15.08,1.4,z-.27,.044,2.73,.038);
    box(mullion,-15.2,.28,z-1.9,.62,.29,3.35);
    box(chalk,-15.29,.48,z-1.9,.4,.06,3.38);
    for(const dx of [-.88,.88]){
      box(mullion,-14.98,2.97,z-1.9+dx,.015,1.29,.016);
      bulbs.push(new T.SphereGeometry(.119,10,7).translate(-14.98,2.32,z-1.9+dx));
    }
  }
  add(mergeGeometries(bulbs),chalk);

  // The viaduct is open at the camera side. The closer transition column
  // belongs to the camera system so it can also mask the DOM panels.
  const deck=paint(0x697280),web=paint(0x484f5e),soffit=basic(0x474859);
  for(let k=0;k<7;k++){
    const z=-21-k*4;
    box(frame,-15.86,1.51,z,.59,3.02,.52);
    box(web,-16.161,1.51,z,.04,3.02,.30);
    box(nickel,-15.86,.19,z,.68,.38,.64);
    box(shell,-15.86,.32,z,.71,.036,.66);
    box(deck,-20.1,3.05,z,9.4,.15,.86);
    box(web,-20.1,2.89,z,9.4,.26,.24);
    box(frame,-20.1,2.74,z,9.4,.071,.51);
    box(chalk,-18.48,2.694,z,2.46,.04,.078);
    if(k<6)box(soffit,-20.1,3.18,z-2,9.2,.12,3.47);
  }
  box(web,-15.85,2.97,-33,.42,.49,25);
  box(deck,-24.4,3.04,-33,.42,.39,25);
  box(frame,-15.85,3.4,-33,.51,.36,25);
  box(gold,-15.98,2.688,-33,.044,.032,25);
  for(let j=0;j<3;j++)box(web,-18-j*1.7,3.12,-33,.14,.29,24.8);

  // Four physical clock faces share one generated dial. The tower is a
  // fixed landmark in the same block from the entrance through the square.
  const tx=-11.95,tz=-30.7;
  const limestone=paint(0xdac6a8),copper=paint(0x435558);
  box(limestone,tx,5.25,tz,3.7,10.5,3.7);
  for(const a of [-1,1])for(const b of [-1,1]){
    box(shell,tx+a*1.73,5.25,tz+b*1.73,.39,10.5,.39);
    box(mullion,tx+a*1.86,4.9,tz+b*.63,.062,5.65,.42);
    box(mullion,tx+a*.63,4.9,tz+b*1.86,.42,5.65,.062);
  }
  for(const y of [.5,7.97,10.56])box(shell,tx,y,tz,4.03,.22,4.03);
  box(frame,tx,10.76,tz,4.25,.18,4.25);
  box(chalk,tx,10.65,tz,4.15,.048,4.15);
  add(new T.ConeGeometry(3.1,2.54,4).rotateY(PI/4).translate(tx,12.08,tz),copper);
  box(mullion,tx,13.69,tz,.084,1.15,.084);
  const dial=document.createElement("canvas");dial.width=dial.height=256;
  const g=dial.getContext("2d");g.translate(128,128);
  g.fillStyle="#ffedd0";g.fillRect(-128,-128,256,256);
  g.strokeStyle="#302e38";g.lineWidth=15;
  g.beginPath();g.arc(0,0,120,0,PI*2);g.stroke();
  g.lineWidth=8;
  for(let i=0;i<12;i++){
    g.beginPath();g.moveTo(0,-86);g.lineTo(0,-107);g.stroke();g.rotate(PI/6);
  }
  g.lineWidth=13;g.beginPath();g.moveTo(-44,-34);g.lineTo(0,0);g.lineTo(76,-45);g.stroke();
  const map=new T.CanvasTexture(dial);map.colorSpace=T.SRGBColorSpace;
  const faces=[];
  for(let i=0;i<4;i++)faces.push(new T.CircleGeometry(1.09,36).translate(0,0,1.87).rotateY(i*PI/2).translate(tx,9.29,tz));
  add(mergeGeometries(faces),new T.MeshBasicMaterial({map}));
  // Street lanterns define the promenade around the clock.
  for(let i=0;i<8;i++){
    const z=-57+i*6;
    box(mullion,-49.4,1.62,z,.073,3.2,.073);
    box(mullion,-49.4,3.4,z,.209,.72,.209);
    box(gold,-49.4,3.4,z,.218,.56,.218);
    box(frame,-49.4,.21,z,.24,.42,.24);
    box(nickel,-48.9,.059,z,.064,.115,6);
  }
  // Stone square with a sequence of low steps and a glass colonnade.
  for(let i=0;i<10;i++){
    const z=-52+i*3.2;
    box(shell,-29.4,1.56,z,.51,3.12,.61);
    box(mullion,-29.74,2.13,z,.16,1.54,.18);
    box(gold,-29.84,2.16,z,.04,1.42,.09);
    box(frame,-29.1,.083,z,1.77,.16,3.2);
  }
  box(mullion,-29.1,3.14,-37.6,1.44,.27,29.52);
  box(gold,-29.86,3.11,-37.6,.024,.044,29.52);
  // Finely divided panes for the station arcade and the little pavilion
  // on the square. All shared materials are batched below.
  const blue=basic(0x506075), blueLit=basic(0x94a2af);
  const wood=paint(0x8e6650),leaf=paint(0x567169),sprout=paint(0x789183);
  function arcade(x,z,n,span,h){
    const l=span*n,mid=z+l*.5;
    box(frame,x,h+.19,mid,.71,.37,l+.18);
    box(chalk,x-.365,h+.034,mid,.016,.045,l);
    box(frame,x,.105,mid,.62,.21,l);
    box(mullion,x-.283,h*.79,mid,.059,.046,l);
    for(let i=0;i<n;i++){
      const c=z+(i+.5)*span;
      box(i%4===0?blueLit:blue,x,h*.5,c,.13,h,span);
      box(mullion,x-.17,h*.5,c-span*.5,.34,h,.085);
      box(i%3?gold:blueLit,x-.104,h*.48,c-.04,.061,h*.88,.06);
      box(mullion,x-.19,h*.5,c+.11,.19,h,.04);
      box(blueLit,x-.088,h*.43,c+span*.43,.02,h*.8,.056);
      if(i%2===0){
        box(gold,x-.14,h*.716,c,.04,.031,span*.78);
        box(wood,x-.15,.6,c,.11,.08,span*.81);
      }
    }
  }
  arcade(-14.21,-55,16,2.1,3.8);
  arcade(-47.04,-18.95,4,1.98,3.18);
  box(mullion,-42,3.53,-19.09,10,.39,.45);
  box(gold,-42,3.34,-19.32,10,.054,.04);
  box(blue,-42,1.74,-19.06,10,3.24,.15);
  for(let i=0;i<8;i++){
    box(mullion,-46.5+i*1.28,1.67,-19.16,.069,3.34,.16);
    box(blueLit,-46.4+i*1.28,1.67,-19.16,.03,3.24,.1);
    box(gold,-46.15+i*1.28,2.45,-19.15,.42,.045,.02);
  }
  function foliage(mat,x,y,z,w,h,d){
    if(!boxes.has(mat))boxes.set(mat,[]);
    const g=new T.SphereGeometry(1,9,7), p=g.attributes.position;
    for(let j=0;j<p.count;j++){
      const a=p.getX(j),b=p.getY(j),c=p.getZ(j);
      const n=1+.1*sin(17*a+5*b)*cos(14*b+c);
      p.setXYZ(j,x+w*a*n,y+h*b*n,z+d*c*n);
    }
    g.computeVertexNormals();
    boxes.get(mat).push(g);
  }
  const patches=[];
  function patch(x,z,w,d){
    const g=new T.PlaneGeometry(w,d).rotateX(-PI/2).translate(x,.006,z);
    patches.push(g);
  }
  function tree(x,z,size){
    patch(x+.25,z,4.6*size,4*size);
    box(shell,x,.21,z,1.37,.42,1.37);
    box(mullion,x,.434,z,1.22,.04,1.22);
    box(wood,x,1.28*size,z,.133,2.55*size,.133);
    for(let i=0;i<10;i++){
      const a=i*2.39,y=2.31+i*.155,r=(1-i*.083)*.83;
      const k=(.62+.26*rand())*size;
      foliage(i>=6?sprout:leaf,x+cos(a)*r*size,y*size,z+sin(a)*r*size,k,k*.93,k);
    }
  }
  for(const [x,z,r] of [[-14.99,-30,.62],[-14.97,-35.24,.61],[-14.98,-41.8,.58],
        [-42,-44,1.17],[-42,-31,.87],[-41.5,-26,1.07],[-47.7,-18,.94],
        [-38,-20.3,1.06],[-34,14,1.16],[-26,19,1.34],[4.4,-12,.87]]){
    tree(x,z,r);
  }
  for(const z of [-40,-33,-29,-24]){
    patch(-43,z,2.45,4.1);
    box(wood,-43,.53,z,.68,.095,2.36);
    box(wood,-42.68,.846,z,.084,.5,2.3);
    for(const a of [-1,1])box(mullion,-43,.24,z+.91*a,.56,.47,.12);
  }
  add(mergeGeometries(patches),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.042,.056,.084,.57*(1.-smoothstep(.0,.89,dot(v,v))));}`
  }));
  for(const [mat,parts] of boxes)add(mergeGeometries(parts),mat);
  scene.fog=new T.FogExp2(0xf6dfe0,.0145);
  scene.environment=env||reflection();
  scene.environmentRotation.y=.84;
  scene.environmentIntensity=1.04;
  scene.add(new T.HemisphereLight(0xfff8ff,0xa7a6bb,1.11));
  const sun=new T.DirectionalLight(0xffeed9,1.94);sun.position.set(-6,9,4);scene.add(sun,sun.target);
  return function updateCity(s,pos,bearing){
    carPos.value.set(pos.x,pos.z);axis.value.set(sin(bearing),cos(bearing));
    const tunnel=T.MathUtils.smoothstep(s,gate-3,gate)*(1-T.MathUtils.smoothstep(s,gate+22,gate+25));
    sun.intensity=1.94-tunnel*(.46+.33*cos((s-gate)*PI/2));
  };
}

