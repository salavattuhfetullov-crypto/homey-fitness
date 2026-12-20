import {cameraRig} from './rig.js';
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
    out vec3 tint;
    void main(){
      vec3 v=view*(p-eye);
      gl_Position=vec4(v.xy*lens.xy+v.z*lens.zw,v.z-.1,v.z);
      tint=c;
    }`],[gl.FRAGMENT_SHADER,`#version 300 es
    precision mediump float;in vec3 tint;out vec4 color;
    void main(){color=vec4(tint,1.);}`]]){
    const sh=gl.createShader(kind);gl.shaderSource(sh,text);gl.compileShader(sh);gl.attachShader(program,sh);gl.deleteShader(sh);
  }
  gl.linkProgram(program);gl.useProgram(program);
  const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
  for(let i=0;i<2;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,i*12)}
  gl.enable(gl.DEPTH_TEST);
  const arr=new Float32Array(180000);
  let head=0;
  function put(p,c){arr[head++]=p[0];arr[head++]=p[1];arr[head++]=p[2];arr[head++]=c[0];arr[head++]=c[1];arr[head++]=c[2]}
  function face(a,b,c,d,col){put(a,col);put(b,col);put(c,col);put(a,col);put(c,col);put(d,col)}
  const wall=(x,y,z,b,h,c)=>face([x-b/2,y,z],[x+b/2,y,z],[x+b/2,y+h,z],[x-b/2,y+h,z],c);
  const floor=(x,z,b,d,y,c)=>face([x-b/2,y,z-d/2],[x+b/2,y,z-d/2],[x+b/2,y,z+d/2],[x-b/2,y,z+d/2],c);
  const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0));
  const parts=lod.map(([id,vs,is])=>{
    const v=bytes(vs),idx=new Uint16Array(bytes(is).buffer);
    const points=Array.from({length:v.length/3},(_,i)=>[v[3*i]/114-1.1,v[3*i+1]/170-.01,v[3*i+2]/52-2.52]);
    return {points,idx,id};
  });
  const {sin,cos,hypot}=Math;
  const dark=[.115,.12,.17],metal=[.38,.40,.48],lamp=[1,.94,.87],pink=[1,.55,.73];
  function render(w,h,center,u,m){
    const ratio=Math.min(1.5,devicePixelRatio);
    if(canvas.width!==Math.floor(w*ratio)||canvas.height!==Math.floor(h*ratio)){
      canvas.width=w*ratio;canvas.height=h*ratio;gl.viewport(0,0,canvas.width,canvas.height);
    }
    const {exit:ex,angle,elevation,focus,aimY,distance:dist,viewWidth:span,shift}=cameraRig(m,w);
    const c=cos(angle),s=sin(angle),len=hypot(dist,aimY-elevation),f=dist/len,g=(aimY-elevation)/len;
    gl.uniform3f(gl.getUniformLocation(program,'eye'),s*dist,elevation,m+c*dist);
    gl.uniformMatrix3fv(gl.getUniformLocation(program,'view'),false,[c,s*g,-s*f,0,f,g,-s,c*g,-c*f]);
    gl.uniform4f(gl.getUniformLocation(program,'lens'),2*len/span,2*len*w/span/h,2*shift,1-2*(center-(aimY-focus)*w/span)/h);
    gl.clearColor(.99,.88,.86,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    head=0;
    floor(0,m,200,200,0,[.31,.31,.36]);
    for(let i=-6;i<7;i++){
      wall(i*4,0,-25,3.98,6+3*Math.sin(i*12),[.69,.67,.7]);
      for(let j=0;j<4;j++)wall(i*4+j*.83-1.2,.1,-24.94,.67,2.4,j%3?[.56,.54,.62]:[.97,.83,.68]);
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
    wall(-11.95,0,-30.7,3.7,13,[.71,.66,.65]);wall(-11.95,9,-28.3,2,2,lamp);
    const lift=.56*(1-Math.min(u/.35,1)**2),swing=Math.PI*.5*smooth(.393,.6,u);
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
    floor(0,-9,3.38,6.53,.009,[.11+.17*lift,.115+.17*lift,.15+.17*lift]);
    floor(0,-4.4,2.8,.46,.012,[.19,.18,.23]);
    wall(0,lift,-12.22,2.89,2.45,dark);
    floor(0,-9.22,2.85,6,lift+.018,dark);
    floor(0,-9.22,2.93,6,lift+2.42,metal);
    for(const i of [-1,1]){
      const x=i*1.41;
      face([x,lift,-12.22],[x,lift,-6.2],[x,lift+2.42,-6.2],[x,lift+2.42,-12.22],[.22,.23,.29]);
      wall(x,lift,-6.14,.13,2.48,metal);wall(x*.932,lift+.08,-6.13,.027,2.29,lamp);
      if(u<.5)face([x*.87,2.42+lift,-6.32],[x*.87+.022,2.42+lift,-6.32],[x*.41+.022,12,-6.32],[x*.41,12,-6.32],dark);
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
      door(side*1.04,.69,.27-.18*smooth(.35,.404,u),.058,.18,metal);
    }
    for(let i=-1;i<=1;i++)face(hinge(.142*i-.12,1.15,.152),hinge(.142*i-.02,1.15,.152),hinge(.142*i+.12,1.49,.152),hinge(.142*i+.02,1.49,.152),pink);
    if(u<.35)wall(0,lift,-6.1,2.73,.03,lamp);
    if(u>.33&&u<.407)door(-1.27+2.54*smooth(.33,.407,u),.16,.045,2,.151,pink);
    }
    if(u>.393){
      floor(0,m,2.1,4.9,.015,[.14,.12,.16]);
      for(const {points,idx,id} of parts){
        const verts=points.map(([x,y,z])=>{
          if(id>1){
            const r=z>0?.363:.371,hub=z>0?1.433:-1.424;
            const a=(m+9)/r,dy=y-r,dz=z-hub;
            y=r+dy*cos(a)-dz*sin(a);z=hub+dz*cos(a)+dy*sin(a);
          }
          return [x,y+.034*(1-smooth(-5.3,-2.36,m)),z+m];
        });
        for(let i=0;i<idx.length;i+=3){
          const p=verts[idx[i]],q=verts[idx[i+1]],r=verts[idx[i+2]];
          let color=id===3?[.24,.25,.32]:[.065,.068,.106];
          if(!id){
            const ny=(q[2]-p[2])*(r[0]-p[0])-(q[0]-p[0])*(r[2]-p[2]);
            const l=(.64+.35*ex)*(.72+.26*smooth(.13,.96,p[1])+.18*Math.sign(ny));
            color=[l,.59*l,.79*l];
          }
          put(p,color);put(q,color);put(r,color);
        }
      }
      for(const side of [-1,1]){
        wall(side*.168,.195,2.29+m,.28,.54,dark);
        wall(side*.64,.637,2.118+m,.33,.041,lamp);
      }
    }
    gl.bufferData(gl.ARRAY_BUFFER,arr.subarray(0,head),gl.DYNAMIC_DRAW);
    gl.drawArrays(gl.TRIANGLES,0,head/6);
  }
  render.dispose=()=>{gl.deleteBuffer(buffer);gl.deleteProgram(program);canvas.width=canvas.height=1};
  return render;
}
