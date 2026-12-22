import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {gzipSync} from 'node:zlib';
import {coupe} from './coupe.js';
import {cameraRig,slideAt} from './rig.js';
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

// Conservative back-face masks. The route's local eye follows a smooth curve.
// Bound it in boxes with a generous margin between samples. No visibility
// assumptions for mirrors, transparent/two-sided parts, or moving wheels.
const stride=statics.reduce((n,o)=>n+o.geometry.index.count/3,0);
const bytes=Buffer.alloc(Math.ceil(stride*3/8));
for(const [view,[start,end]] of [[0,9],[9,27],[27,40]].entries()){
 const bounds=new T.Box3();
 for(let i=0;i<=(end-start)*100;i++){
   const m=start+i/100;
   const {distance:d,angle:a,elevation:y}=cameraRig(m,390,1,844,slideAt(m,-1).slip);
   bounds.expandByPoint(new T.Vector3(d*Math.sin(a),y,d*Math.cos(a)));
 }
 bounds.expandByScalar(.04);
 const a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),p=new T.Vector3();
 let at=view*stride,count=0;
 for(const mesh of statics){
   const {attributes,index}=mesh.geometry;
   const v=attributes.position,idx=index.array;
   for(let j=0;j<idx.length;j+=3,at++){
     a.fromBufferAttribute(v,idx[j]);
     b.fromBufferAttribute(v,idx[j+1]).sub(a);
     c.fromBufferAttribute(v,idx[j+2]).sub(a);
     const guard=.003*(b.length()+c.length());
     const n=b.cross(c);
     p.set(n.x>0?bounds.max.x:bounds.min.x,n.y>0?bounds.max.y:bounds.min.y,n.z>0?bounds.max.z:bounds.min.z);
     if(mesh.material.side===T.FrontSide&&n.dot(p.sub(a))< -guard)continue;
     bytes[at>>3]|=1<<(at&7);count++;
   }
 }
 console.log(start,end,count,stride);
}
const packed=gzipSync(bytes,{level:9});
console.log('bytes',packed.length);
fs.writeFileSync('assets/m4-turn-v1.bin',packed);
