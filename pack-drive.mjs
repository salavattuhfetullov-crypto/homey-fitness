// Lossless packing for all rendered attributes. Objects 27, 28 and 30
// use untextured replacement materials in coupe.js. Their original UVs
// remain in the source GLB, but are never read by the GPU.
import {MeshoptDecoder} from "./assets/vendor/three/meshopt.js";
import fs from "node:fs";
import {gzipSync} from "node:zlib";
import {fileURLToPath} from "node:url";
process.chdir(fileURLToPath(new URL(".",import.meta.url)));
const glb=fs.readFileSync("assets/m4-road.glb");
const end=20+glb.readUInt32LE(12);
const json=JSON.parse(glb.toString("utf8",20,end)),bin=glb.subarray(end+8);
await MeshoptDecoder.ready;
function packPos(raw){
  const vertices=new Uint16Array(raw.buffer),n=raw.length/8;
  const seen=new Map(),refs=new Uint16Array(n),coords=[];
  let x=0,y=0,z=0;
  for(let i=0;i<n;i++){
    const a=vertices[i*4],b=vertices[i*4+1],c=vertices[i*4+2];
    if(vertices[i*4+3])throw Error("Nonzero padding");
    const key=a+b*65536+c*4294967296;
    if(seen.has(key))refs[i]=i-seen.get(key);
    else{
      coords.push(a-x,b-y,c-z);
      x=a;y=b;z=c;
    }
    seen.set(key,i);
  }
  return Buffer.concat([Buffer.from(refs.buffer),Buffer.from(new Uint16Array(coords).buffer)]);
}
const unused=new Set();
for(const node of json.nodes){
  if(!['Object_27','Object_28','Object_30'].includes(node.name))continue;
  const attrs=json.meshes[node.mesh].primitives[0].attributes;
  if(attrs.TEXCOORD_0!==undefined){
    unused.add(json.accessors[attrs.TEXCOORD_0].bufferView);
    // Keep accessor indices stable but drop the unused data reference.
    const accessor=json.accessors[attrs.TEXCOORD_0];
    delete accessor.bufferView;
    delete accessor.byteOffset;
    delete attrs.TEXCOORD_0;
  }
}
const chunks=[],seen=new Map();
let len=0;
function push(b){chunks.push(b);len+=b.length;if(len%4)push(Buffer.alloc(4-len%4))}
for(const v of json.bufferViews){
  if(unused.has(json.bufferViews.indexOf(v))){
    // No primitive references these views. Leave other indices unchanged.
    json.bufferViews[json.bufferViews.indexOf(v)]={buffer:0,byteOffset:0,byteLength:4};
    continue;
  }
  const e=v.extensions?.EXT_meshopt_compression;
  const ref=e||v,key=ref.byteOffset+"/"+ref.byteLength;
  if(seen.has(key)){Object.assign(ref,seen.get(key));continue}
  let bytes=bin.subarray(ref.byteOffset,ref.byteOffset+ref.byteLength);
  if(e?.byteStride===8 && json.accessors.some(a=>a.bufferView===json.bufferViews.indexOf(v)&&a.type==="VEC3"&&a.componentType===5122)){
    const raw=await MeshoptDecoder.decodeGltfBufferAsync(e.count,8,bytes,e.mode,e.filter);
    bytes=packPos(raw); e.mode="DELTA";
    const decoded=restore(e.count,bytes);
    if(!Buffer.from(decoded).equals(Buffer.from(raw)))throw Error("positions differ");
  }
  ref.byteOffset=len;ref.byteLength=bytes.length;
  seen.set(key,{byteOffset:len,byteLength:bytes.length});
  push(bytes);
}
function restore(n,bytes){
 const stream=new Uint16Array(bytes.buffer,bytes.byteOffset,bytes.byteLength/2);
 const out=new Uint16Array(n*4);
 let k=n,x=0,y=0,z=0;
 for(let i=0;i<n;i++){
  const p=i*4,back=stream[i]*4;
  if(back){for(let j=0;j<3;j++)out[p+j]=out[p+j-back]}
  else{out[p]=x+=stream[k++];out[p+1]=y+=stream[k++];out[p+2]=z+=stream[k++]}
 }
 return out.buffer;
}
json.buffers[0].byteLength=len;
const head=Buffer.from(JSON.stringify(json));
const header=Buffer.alloc(20+Math.ceil(head.length/4)*4+8,32);
glb.copy(header,0,0,20);head.copy(header,20);
header.writeUInt32LE(header.length+len,8);
header.writeUInt32LE(header.length-28,12);
header.writeUInt32LE(len,header.length-8);header.writeUInt32LE(0x004e4942,header.length-4);
const packed=gzipSync(Buffer.concat([header,...chunks,fs.readFileSync("assets/m4-occlusion.bin")]),{level:9});
console.log("M4 bytes",packed.length);
fs.writeFileSync("assets/m4-drive-v2.bin",packed);
