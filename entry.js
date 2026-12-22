import {slideAt,cameraRig,deliveryPose,yardKit,ropes} from './rig.js';
import lod from './city-lod.js';

// A small WebGL pass, shipped in the document. Same metres, hinge, wheel
// radii, camera pose and quantised M4 geometry as the detailed renderer.
// One-metre samples of the detailed Catmull-Rom exit. Keep Three.js off the critical path.
const bend=[[0,0.00224,0.00143],[0.02564,0.99965,0.04775],[0.08684,1.99773,0.06945],[0.15279,2.99552,0.05598],[0.18545,3.99484,0.00254],[0.14569,4.99366,-0.08746],[0.00398,5.98051,-0.19886],[-0.21194,6.95948,-0.23331],[-0.46089,7.92795,-0.27109],[-0.74989,8.88518,-0.31688],[-1.0872,9.82648,-0.37345],[-1.48369,10.74433,-0.44513],[-1.9539,11.62652,-0.53875],[-2.5169,12.4522,-0.66477],[-3.19365,13.18663,-0.82174],[-3.9646,13.8227,-0.9353],[-4.79641,14.37722,-1.0279],[-5.67333,14.85741,-1.11077],[-6.58628,15.26488,-1.19142],[-7.52963,15.59597,-1.27641],[-8.49889,15.84066,-1.37347],[-9.48854,15.9798,-1.49409],[-10.48733,15.98162,-1.64416],[-11.47746,15.84536,-1.76555],[-12.44726,15.60295,-1.86302],[-13.39127,15.2738,-1.9482],[-14.30503,14.8681,-2.02888],[-15.18288,14.38968,-2.11161],[-16.01593,13.83703,-2.20387],[-16.78857,13.2031,-2.31674],[-17.46817,12.47117,-2.47327],[-18.03372,11.64717,-2.60023],[-18.50591,10.76607,-2.69449],[-18.90398,9.84894,-2.76662],[-19.24258,8.9081,-2.82348],[-19.53265,7.95115,-2.8695],[-19.7825,6.98286,-2.90744],[-19.99907,6.00452,-2.94078],[-20.14465,5.01788,-3.05084],[-20.1854,4.01911,-3.14551],[-20.1502,3.01989,-3.20028],[-20.08301,2.02223,-3.21039]];
let draw,failed=false;
export function preview(w,h,center,u,m){
  if(failed){document.querySelector('.coast').classList.remove('quick');return}
  try{
    draw??=initialize(document.querySelector("#preview"));
    draw(w,h,center,u,m);
  }catch{failed=true;document.querySelector(".coast").classList.remove("quick")}
}
export function disposePreview(){
  if(!draw)return;
  draw.dispose();draw=null;
}
const smooth=(a,b,t)=>{const v=Math.min(1,Math.max(0,(t-a)/(b-a)));return v*v*(3-2*v)};
function initialize(canvas){
  const gl=canvas.getContext("webgl2",{alpha:false,antialias:true});
  if(!gl)throw Error();
  const program=gl.createProgram();
  for(const [kind,text] of [[gl.VERTEX_SHADER,`#version 300 es
    layout(location=0) in vec3 p;
    layout(location=1) in vec3 c;
    uniform mat3 view;uniform vec3 eye;
    uniform vec4 lens;
    out vec3 tint,world;
    void main(){
      vec3 v=view*(p-eye);
      gl_Position=vec4(v.xy*lens.xy+v.z*lens.zw,v.z-.1,v.z);
      tint=c;world=p;
    }`],[gl.FRAGMENT_SHADER,`#version 300 es
    precision highp float;in vec3 tint,world;out vec4 color;
    uniform vec3 eye;uniform float hoist,doorAngle;
    void main(){
      vec3 c=tint;
      if(tint.r>1.5){
        vec3 v=normalize(world-eye);
        c=mix(vec3(.32,.23,.39),vec3(.039,.052,.109),smoothstep(.0,.44,v.y));
      }else if(world.y==0. && tint.r==.31){
        vec2 p=world.xz;
        float g=fract(sin(dot(floor(p*135.),vec2(23.1,78.2)))*2455.3);
        float r=.5+.5*cos(p.x*3.+cos(p.y*3.)+sin(p.x*15.+p.y)*.5);
        float rays=pow(r,6.)*(.25+.75*g);
        c=vec3(.077,.086,.145)+vec3(.16,.13,.09)*rays+.024*g+.097*smoothstep(5.,26.,distance(eye,world));
        c+=vec3(.20,.101,.21)*exp(-abs(p.x-eye.x+.052*(eye.z-p.y))*1.5)*(.62+.38*g);
        vec2 uv=(p-vec2(.0,-2.36))/vec2(2.62,2.35);
        uv.y+=.11*sin(uv.x*7.)+.06*sin(uv.x*41.)+.08*(g-.5);
        float mask=1.-smoothstep(.26,.86,dot(uv,uv));
        float bar=1.-smoothstep(.026,.12,abs(uv.y-hoist*.84+.38));
        vec3 reflection=vec3(.17,.18,.22)+.04*cos(uv.x*81.+sin(uv.y*64.))+.4*bar;
        c=mix(c,reflection,.8*mask*(1.-doorAngle));
      }else{
        float d=distance(eye,world);
        if(c.r<.9&&c.b<=c.g+.08)c*=vec3(.38,.4,.52);
        c=mix(c,vec3(.14,.125,.22),1.-exp(-.000099*d*d));
      }
      color=vec4(c,1.);
    }`]]){
    const sh=gl.createShader(kind);gl.shaderSource(sh,text);gl.compileShader(sh);gl.attachShader(program,sh);gl.deleteShader(sh);
  }
  gl.linkProgram(program);gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
  gl.enable(gl.DEPTH_TEST);
  const arr=new Float32Array(520000);
  let head=0;
  let moving=false,px=0,pz=0,cs=1,sn=0;
  function put(p,c){
    if(moving){
      arr[head++]=px+cs*p[0]+sn*p[2];arr[head++]=p[1];arr[head++]=pz+cs*p[2]-sn*p[0];
      arr[head++]=c[0];arr[head++]=c[1];arr[head++]=c[2];return;
    }
    arr[head++]=p[0];arr[head++]=p[1];arr[head++]=p[2];arr[head++]=c[0];arr[head++]=c[1];arr[head++]=c[2]}
  function face(a,b,c,d,col){put(a,col);put(b,col);put(c,col);put(a,col);put(c,col);put(d,col)}
  const wall=(x,y,z,b,h,c)=>face([x-b/2,y,z],[x+b/2,y,z],[x+b/2,y+h,z],[x-b/2,y+h,z],c);
  const floor=(x,z,b,d,y,c)=>face([x-b/2,y,z-d/2],[x+b/2,y,z-d/2],[x+b/2,y,z+d/2],[x-b/2,y,z+d/2],c);
  const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
  const parts=lod.map(([id,vs,is])=>{
    const v=bytes(vs),idx=new Uint16Array(bytes(is).buffer);
    const points=Array.from({length:v.length/3},(_,i)=>[v[3*i]/114-1.1,v[3*i+1]/170-.01,v[3*i+2]/52-2.52]);
    // Reuse point storage and face brightness for the entire preview.
    const verts=points.map(p=>p.slice()),shades=new Float64Array(idx.length/3);
    if(!id)for(let i=0;i<idx.length;i+=3){
      const p=points[idx[i]],q=points[idx[i+1]],r=points[idx[i+2]];
      const ny=(q[2]-p[2])*(r[0]-p[0])-(q[0]-p[0])*(r[2]-p[2]);
      shades[i/3]=.72+.21*smooth(.13,.96,p[1])+.061*Math.sign(ny);
    }
    return {points,idx,id,verts,shades};
  });
  const {sin,cos,hypot}=Math;
  const dark=[.115,.12,.17],metal=[.38,.40,.48],lamp=[1,.94,.87],pink=[1,.55,.73];
  function block(x,y,z,b,h,d,col){
    const l=x-b*.5,r=x+b*.5,a=z-d*.5,t=z+d*.5;
    const dark=col.map(v=>v*.78);
    wall(x,y-h*.5,t,b,h,col);wall(x,y-h*.5,a,b,h,col);
    for(const i of [l,r])face([i,y-h*.5,a],[i,y-h*.5,t],[i,y+h*.5,t],[i,y+h*.5,a],dark);
    floor(x,z,b,d,y+h*.5,col);floor(x,z,b,d,y-h*.5,dark);
  }
  const rgb=col=>[col>>16,(col>>8)&255,col&255].map(v=>v/255);
  const crate=(x,y,z,b,h,d,col)=>block(x,y,z,b,h,d,rgb(col));
  function line(a,b,r,c){
    const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],f=r*.5/(hypot(dx,dy)||1);
    const v=p=>[p[0]+dy*f,p[1]-dx*f,p[2]],u=p=>[p[0]-dy*f,p[1]+dx*f,p[2]];
    face(v(a),v(b),u(b),u(a),rgb(c));
    if(Math.abs(dz)>.04)face([a[0]-r*.5,a[1],a[2]],[a[0]+r*.5,a[1],a[2]],[b[0]+r*.5,b[1],b[2]],[b[0]-r*.5,b[1],b[2]],rgb(c));
  }
  yardKit(crate,line);
  for(const [x,z,b,d,h] of [[-12.47,2.82,6.04,7.2,13],[-12.12,-12.61,5.64,13.71,10],[-37,12,8,11,15.2],[11,-13,8,12,15.2],[12,-32,9,13,12.6],[-10,-26,5,7,5.4],[-11,-52,6,9,9],[10,-55,10,16,10.5],[1,-78,9,12,9],[-12.54,-7.2,6.8,27,3.8]]){
    block(x,h/2,z,b,h,d,[.61,.59,.62]);
    for(let i=0;i<Math.floor(h/3);i++)for(let j=0;j<b-1;j+=2){
      wall(x-b/2+j+1,.51+i*3,z+d*.5+.02,1.22,1.94,(i+j)%3?metal:[.94,.76,.53]);
    }
    for(let i=0;i<Math.floor(h/3);i++)for(let j=0;j<d-1;j+=2){
      const vx=x-Math.sign(x)*(b/2+.03),vy=.46+i*3,vz=z-d/2+j+.1;
      face([vx,vy,vz],[vx,vy+2,vz],[vx,vy+2,vz+1.5],[vx,vy,vz+1.5],(i+j)%3?metal:lamp);
    }
  }
  block(-12.47,8.35,6.94,2,9.12,1.12,[.44,.22,.19]);
  for(let i=0;i<3;i++)wall(-12.47,4.52+3.04*i,7.52,1.55,1.94,i?dark:lamp);
  for(const [x,z,w,d] of [[11,-13,8,12],[-37,12,8,11]]){
    for(let i=0;i<5;i++)block(x,3.06+i*3.04,z,w+2.55,.22,d+2.55,metal);
  }
  block(-8,6.53,-36,3.7,13.06,3.7,[.56,.54,.53]);
  block(-8,13.14,-36,4.38,.25,4.38,dark);
  block(-8,14.4,-36,2.4,2.42,2.4,metal);
  block(-8,15.78,-36,.22,1.55,.22,dark);
  for(let i=0;i<24;i++){
    const arc=j=>[-8+1.09*sin(j*Math.PI/12),11.6+1.09*cos(j*Math.PI/12),-34.12];
    face(arc(i),arc(i+1),[-8,11.6,-34.12],arc(i),lamp);
  }
  for(const [x,z] of [[-8,-34.09]]){
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      wall(x+.87*sin(a),11.55+.87*cos(a),z,.072,.118,dark);
    }
    face([x,11.52,z],[x+.04,11.62,z],[x-.58,12.12,z],[x-.65,12.02,z],dark);
    face([x,11.52,z],[x+.035,11.61,z],[x+.57,11.95,z],[x+.60,11.84,z],dark);
  }
  for(const k of [-1,1]){
    const a=2.19*k;
    face([-8+a,13.16,-33.81],[-8-a,13.16,-33.81],[-8,15.72,-36],[-8+a,13.16,-33.81],metal);
  }
  wall(0,-2,-91,330,300,[2,0,0]);
  for(const z of [-18.7,-13.7,-8.4,-4.4,.4,5.7]){
    block(-7.8,1.64,z,.19,3.28,.19,[.43,.31,.26]);
    for(let i=0;i<4;i++){
      const centre=[-7.8+Math.sin(i*4),4.6-.41*i,z+i*.08];
      const edge=k=>[centre[0]+1.42*sin(k*Math.PI/6),centre[1]+1.53*cos(k*Math.PI/6),centre[2]];
      for(let j=0;j<12;j++)face(edge(j),edge(j+1),centre,edge(j),[.34-.022*i,.43-.014*i,.42-.016*i]);
    }
  }
  const yard=head;let bufferReady=false;
  function render(w,h,center,u,m){
    const ratio=Math.min(1.5,devicePixelRatio);
    if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
      canvas.width=w*ratio;canvas.height=h*ratio;gl.viewport(0,0,canvas.width,canvas.height);
    }
    const i=Math.max(0,Math.min(40,Math.floor(m))),t=Math.max(0,Math.min(1,m-i));
    const at=k=>bend[i][k]*(1-t)+bend[i+1][k]*t;
    const bearing=m<0?0:m>=41?-Math.PI:at(2);
    const {slip,lateral}=slideAt(m,Math.sign(bend[27][2]-bend[10][2]));
    px=(m<0?0:m>=41?-20:at(0))+cos(bearing)*lateral;
    pz=(m<0?m:m>=41?43.02-m:at(1))-sin(bearing)*lateral;
    cs=cos(bearing+slip);sn=sin(bearing+slip);
    const {exit:ex,angle:relative,elevation,focus,aimY,distance:dist,viewWidth:span,shift}=cameraRig(m,w,u,h,slip);
    const angle=relative+bearing+slip;
    const c=cos(angle),s=sin(angle),len=hypot(dist,aimY-elevation),f=dist/len,g=(aimY-elevation)/len;
    gl.uniform3f(gl.getUniformLocation(program,'eye'),px+s*dist,elevation,pz+c*dist);
    gl.uniformMatrix3fv(gl.getUniformLocation(program,'view'),false,[c,s*g,-s*f,0,f,g,-s,c*g,-c*f]);
    gl.uniform4f(gl.getUniformLocation(program,'lens'),2*len/span,2*len*w/span/h,2*shift,1-2*(center-(aimY-focus)*w/span)/h);
    gl.clearColor(.06,.05,.12,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    head=yard;
    floor(px,pz,200,200,0,[.31,.31,.36]);
    for(let i=0;i<40;i+=4){
      const [x,z,r]=bend[i],u=cos(r),v=sin(r);
      const mark=(a,b)=>[x+a*u+b*v,.005,z-a*v+b*u];
      face(mark(-2.66,-.66),mark(-2.59,-.66),mark(-2.59,.66),mark(-2.66,.66),metal);
    }
    const {lift,swing:panel,hook,lock}=deliveryPose(u),swing=Math.PI*.5*panel;
    gl.uniform1f(gl.getUniformLocation(program,"hoist"),lift);
    gl.uniform1f(gl.getUniformLocation(program,"doorAngle"),panel);
    const a=cos(swing),b=sin(swing);
    if(m>=60&&m<94){
      moving=true;
      // Keep direct links under the viaduct before the detailed GLB arrives.
      floor(0,76-m,10,26,3.11,[.25,.27,.325]);
      for(let z=64;z<=88;z+=4){
        wall(-4.11,0,z-m,.56,3,metal);
        wall(0,2.77,z-m,9.3,.28,dark);
        floor(-2.2,z-m,2.3,.12,2.73,lamp);
      }
      for(let z=67.47;z<91;z+=2.55)floor(0,z-m,9,.044,.009,dark);
      moving=false;
    }
    if(m<22){
    ropes(u,crate,line);
    floor(0,-9,3.38,6.53,.009,[.05+.02*lift,.06+.02*lift,.11+.02*lift]);
    wall(0,lift,-12.22,2.89,2.45,dark);
    floor(0,-9.22,2.85,6,lift+.018,dark);
    floor(0,-9.22,2.93,6,lift+2.42,metal);
    for(const i of [-1,1]){
      const x=i*1.41;
      face([x,lift,-12.22],[x,lift,-6.2],[x,lift+2.42,-6.2],[x,lift+2.42,-12.22],[.22,.23,.29]);
      wall(x,lift,-6.14,.13,2.48,metal);wall(x*.932,lift+.08,-6.13,.027,2.29,lamp);

    }
    const hinge=(x,y,z)=>[x,lift+.026+y*a-z*b,-6.15+y*b+z*a];
    function door(x,y,width,height,z,col){
      face(hinge(x-width/2,y,z),hinge(x+width/2,y,z),hinge(x+width/2,y+height,z),hinge(x-width/2,y+height,z),col);
    }
    door(0,0,2.64,2.32,0,dark);
    for(let i=0;i<20;i++)door((i-9.5)*.13,.09,.078,2.12,.09,[.25,.25,.31]);
    for(let i=0;i<14;i++)door(0,.08+i*.165,2.57,.026,-.018,metal);
    for(const side of [-1,1]){
      door(side*1.04,.02,.04,2.22,.15,metal);
      door(side*1.04,.69,.27-.18*lock,.058,.18,metal);
    }
    for(let i=-1;i<=1;i++)face(hinge(.142*i-.12,1.15,.152),hinge(.142*i-.02,1.15,.152),hinge(.142*i+.12,1.49,.152),hinge(.142*i+.02,1.49,.152),pink);
    if(u<.45)wall(0,lift,-6.1,2.73,.03,lamp);
    if(u>.437&&u<.501)door(-1.27+2.54*smooth(.437,.501,u),.16,.045,2,.151,pink);
    }
    if(u>.49){
      moving=true;floor(0,0,2.1,4.9,.015,[.14,.12,.16]);
      const lift=.034*(1-smooth(-5.3,-2.36,m));
      const wheelFront=(m+9)/.363,wheelBack=(m+9)/.371;
      const sf=sin(wheelFront),cf=cos(wheelFront),sb=sin(wheelBack),cb=cos(wheelBack);
      for(const {points,idx,id,verts,shades} of parts){
        for(let i=0;i<points.length;i++){
          const src=points[i],v=verts[i];
          let y=src[1],z=src[2];
          if(id>1){
            const front=z>0,r=front?.363:.371,hub=front?1.433:-1.424;
            const c=front?cf:cb,s=front?sf:sb,dy=y-r,dz=z-hub;
            y=r+dy*c-dz*s;z=hub+dz*c+dy*s;
          }
          v[1]=y+lift;v[2]=z;
        }
        const col=id===3?[.24,.25,.32]:[.065,.068,.106];
        for(let i=0;i<idx.length;i+=3){
          if(!id){
            const l=(.64+.35*ex)*shades[i/3];
            col[0]=l;col[1]=.59*l;col[2]=.79*l;
          }
          put(verts[idx[i]],col);put(verts[idx[i+1]],col);put(verts[idx[i+2]],col);
        }
      }
      for(const side of [-1,1]){
        for(let i=0;i<10;i++){
          const x=side*(.055+i*.03),z=2.385-.66*x*x;
          const bottom=.218+.042*Math.abs(i-4.5)/4.5;
          wall(x,bottom,z,.033,.704-bottom-.007*Math.abs(i-4.5),i%2?dark:[.065,.066,.08]);
        }
        for(const x of [.55,.72])wall(side*x,.643,2.37-x*.40,.12,.028,lamp);
      }
    }
    moving=false;
    if(!bufferReady){
      gl.bufferData(gl.ARRAY_BUFFER,arr.byteLength,gl.DYNAMIC_DRAW);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,arr,0,yard);
      bufferReady=true;
    }
    gl.bufferSubData(gl.ARRAY_BUFFER,yard*4,arr,yard,head-yard);
    const begin=m<94?0:yard;gl.drawArrays(gl.TRIANGLES,begin/6,(head-begin)/6);
  }
  render.dispose=()=>{
    gl.deleteBuffer(buffer);gl.deleteProgram(program);
    const fresh=canvas.cloneNode(false);fresh.width=fresh.height=1;
    canvas.replaceWith(fresh);
    canvas.width=canvas.height=1;
  };
  return render;
}
