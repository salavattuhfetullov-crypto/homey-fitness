import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {coupe} from './coupe.js';
import {cameraRig} from './rig.js';
import * as T from './assets/vendor/three/three.module.min.js';
process.chdir(fileURLToPath(new URL(".",import.meta.url)));
globalThis.self=globalThis;
globalThis.createImageBitmap=async()=>({width:1,height:1});
globalThis.ProgressEvent=class {};
const fetchNative=globalThis.fetch;
globalThis.fetch=async input=>{
 const url=new URL(input.url||input,import.meta.url);
 if(url.protocol==="file:")return new Response(fs.readFileSync(url));
 return fetchNative(input);
};
const {car}=await coupe();
car.updateMatrixWorld(true);
const statics=car.children.filter(o=>o.isMesh&&o.name.startsWith("Object_")&&o.geometry.index);

// Offline proof of occlusion for the two constant camera-to-body transforms.
// Orthogonal film coordinates in the vehicle's frame, not device pixels.
// Only opaque static triangles that cover an ENTIRE tile contribute depth.
// No silhouette sampling, simplification, LODs, or wheel assumptions.
const W=4096,H=2048,scale=720;
const depth=new Float32Array(W*H);
const stride=statics.reduce((n,o)=>n+o.geometry.index.count/3,0);
const bytes=Buffer.alloc(Math.ceil(stride*2/8));
for(const [view,m] of [48,72].entries()){
  const {distance:d,angle:a,elevation:y,aimY}=cameraRig(m,390,1);
  const c=Math.cos(a),s=Math.sin(a),l=Math.hypot(d,aimY-y),r=d/l,g=(aimY-y)/l;
  const projected=statics.map(mesh=>{
    const v=mesh.geometry.attributes.position.array,p=new Float64Array(v.length);
    for(let i=0;i<v.length;i+=3){
      const h=v[i+1]-aimY,t=v[i]*s+v[i+2]*c,z=l-t*r+h*g;
      p[i]=W*.5+(v[i]*c-v[i+2]*s)*l*scale/z;
      p[i+1]=H*.5+(h*r+t*g)*l*scale/z;
      p[i+2]=z;
    }
    return p;
  });
  depth.fill(Infinity);
  for(const emit of [false,true]){
    let at=view*stride,kept=0;
    for(const [k,obj] of statics.entries()){
      const p=projected[k],idx=obj.geometry.index.array,mat=obj.material;
      for(let j=0;j<idx.length;j+=3,at++){
        const i=idx[j]*3,u=idx[j+1]*3,v=idx[j+2]*3;
        const x=p[i],y=p[i+1],xx=p[u],yy=p[u+1],xxx=p[v],yyy=p[v+1];
        const e=xx-x,f=yy-y,h=xxx-xx,k2=yyy-yy,b=x-xxx,m2=y-yyy;
        const area=e*k2-f*h;
        // A 0.12 tile guard along each edge also leaves almost edge-on faces intact.
        const margin=.12*(Math.abs(e)+Math.abs(f)+Math.abs(h)+Math.abs(k2)+Math.abs(b)+Math.abs(m2));
        if(mat.side===T.FrontSide&&area < -margin)continue;
        const minX=Math.floor(Math.min(x,xx,xxx)-.12),maxX=Math.floor(Math.max(x,xx,xxx)+.12);
        const minY=Math.floor(Math.min(y,yy,yyy)-.12),maxY=Math.floor(Math.max(y,yy,yyy)+.12);
        if(emit){
          const near=Math.min(p[i+2],p[u+2],p[v+2])-.006;
          let visible=minX<0||maxX>=W||minY<0||maxY>=H;
          for(let row=minY;row<=maxY&&!visible;row++)for(let col=minX;col<=maxX;col++){
            if(depth[row*W+col]>=near){visible=true;break}
          }
          if(visible){bytes[at>>3]|=1<<(at&7);kept++}
          continue;
        }
        if(mat.transparent||mat.alphaTest||Math.abs(area)<=margin)continue;
        const far=Math.max(p[i+2],p[u+2],p[v+2]);
        const sign=area>0?1:-1;
        const ab=.62*(Math.abs(e)+Math.abs(f)),bc=.62*(Math.abs(h)+Math.abs(k2)),ca=.62*(Math.abs(b)+Math.abs(m2));
        for(let row=Math.max(minY,0);row<=Math.min(maxY,H-1);row++){
          for(let col=Math.max(minX,0);col<=Math.min(maxX,W-1);col++){
            const X=col+.5,Y=row+.5;
            if(sign*(e*(Y-y)-f*(X-x))<ab||sign*(h*(Y-yy)-k2*(X-xx))<bc||sign*(b*(Y-yyy)-m2*(X-xxx))<ca)continue;
            const key=row*W+col;
            if(depth[key]>far)depth[key]=far;
          }
        }
      }
    }
    if(emit)console.log(m,kept,'/',stride,'visible candidates');
  }
}
fs.writeFileSync('assets/m4-sight-v1.bin',gzipSync(bytes,{level:9}));
