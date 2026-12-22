import {cameraRig,deliveryPose,yardKit,ropes} from './rig.js';
import lod from './city-lod.js';

// A small WebGL pass, shipped in the document. Same metres, hinge, wheel
// radii, camera pose and quantised M4 geometry as the detailed renderer.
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
  function put(p,c){arr[head++]=p[0];arr[head++]=p[1];arr[head++]=p[2];arr[head++]=c[0];arr[head++]=c[1];arr[head++]=c[2]}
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
  for(const [x,z,b,d,h] of [[11,-13,8,12,12.6],[12,-32,9,13,12.6],[-10,-26,5,7,5.4],[-11,-52,6,9,9],[10,-55,10,16,10.5],[1,-78,9,12,9],[-16.5,-7.2,3,26,3.8]]){
    block(x,h/2,z,b,h,d,[.61,.59,.62]);
    for(let i=0;i<Math.floor(h/3);i++)for(let j=0;j<b-1;j+=2){
      wall(x-b/2+j+1,.51+i*3,z+d*.5+.02,1.22,1.94,(i+j)%3?metal:[.94,.76,.53]);
    }
    for(let i=0;i<Math.floor(h/3);i++)for(let j=0;j<d-1;j+=2){
      const vx=x-Math.sign(x)*(b/2+.03),vy=.46+i*3,vz=z-d/2+j+.1;
      face([vx,vy,vz],[vx,vy+2,vz],[vx,vy+2,vz+1.5],[vx,vy,vz+1.5],(i+j)%3?metal:lamp);
    }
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
    const {exit:ex,angle,elevation,focus,aimY,distance:dist,viewWidth:span,shift}=cameraRig(m,w,u,h);
    const c=cos(angle),s=sin(angle),len=hypot(dist,aimY-elevation),f=dist/len,g=(aimY-elevation)/len;
    gl.uniform3f(gl.getUniformLocation(program,'eye'),s*dist,elevation,m+c*dist);
    gl.uniformMatrix3fv(gl.getUniformLocation(program,'view'),false,[c,s*g,-s*f,0,f,g,-s,c*g,-c*f]);
    gl.uniform4f(gl.getUniformLocation(program,'lens'),2*len/span,2*len*w/span/h,2*shift,1-2*(center-(aimY-focus)*w/span)/h);
    gl.clearColor(.06,.05,.12,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    head=yard;
    floor(0,m,200,200,0,[.31,.31,.36]);
    for(let i=-6;i<7;i++){
      wall(i*5,0,-86,4.99,10+6*Math.sin(i*12),[.62,.61,.68]);

      floor(0,i*3.8+Math.floor(m/3.8)*3.8,12,.035,.002,dark);
      if(m>3){
        const z=4*i+Math.floor(m/4)*4;
        for(const x of [-5,5]){
          if(x>0)continue;
          face([x,0,z],[x,0,z+4],[x,7,z+4],[x,7,z],[.47,.47,.54]);
          const u=x*.989;
          face([u,.35,z+.13],[u,.35,z+3.87],[u,3,z+3.87],[u,3,z+.13],i%3?metal:[.92,.81,.68]);
        }
      }
    }

    const {lift,swing:panel,hook,lock}=deliveryPose(u),swing=Math.PI*.5*panel;
    gl.uniform1f(gl.getUniformLocation(program,"hoist"),lift);
    gl.uniform1f(gl.getUniformLocation(program,"doorAngle"),panel);
    const a=cos(swing),b=sin(swing);
    if(m>=60&&m<94){
      // Keep direct links under the viaduct before the detailed GLB arrives.
      floor(0,76,10,26,3.11,[.25,.27,.325]);
      for(let z=64;z<=88;z+=4){
        wall(-4.11,0,z,.56,3,metal);
        wall(0,2.77,z,9.3,.28,dark);
        floor(-2.2,z,2.3,.12,2.73,lamp);
      }
      for(let z=67.47;z<91;z+=2.55)floor(0,z,9,.044,.009,dark);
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
      floor(0,m,2.1,4.9,.015,[.14,.12,.16]);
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
          v[1]=y+lift;v[2]=z+m;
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
    if(!bufferReady){
      gl.bufferData(gl.ARRAY_BUFFER,arr.byteLength,gl.DYNAMIC_DRAW);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,arr,0,yard);
      bufferReady=true;
    }
    gl.bufferSubData(gl.ARRAY_BUFFER,yard*4,arr,yard,head-yard);
    const begin=m<12?0:yard;gl.drawArrays(gl.TRIANGLES,begin/6,(head-begin)/6);
  }
  render.dispose=()=>{
    gl.deleteBuffer(buffer);gl.deleteProgram(program);
    const fresh=canvas.cloneNode(false);fresh.width=fresh.height=1;
    canvas.replaceWith(fresh);
    canvas.width=canvas.height=1;
  };
  return render;
}
