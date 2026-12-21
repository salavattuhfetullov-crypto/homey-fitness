// The generated assets are lossless delivery caches. The original GLB, AO and
// HDR remain self-contained fallbacks for older Safari or interrupted loads.
import * as T from "./assets/vendor/three/three.module.min.js";
import {MeshoptDecoder} from "./assets/vendor/three/meshopt.js";
async function bytes(name){
  if(typeof DecompressionStream==="undefined")throw Error("No streaming gzip");
  const url=new URL("assets/"+name,import.meta.url);
  // Only immutable versioned scene resources use the local cache.
  let cache,res;
  try{
    cache=await caches.open("homey-drive-v1");
    res=await cache.match(url);
  }catch{}
  const hit=!!res;
  res??=await fetch(url,{priority:"high"});
  if(!res.ok)throw Error(res.status);
  const copy=!hit&&cache?res.clone():null;
  try{
    const unpacked=await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    if(copy)cache.put(url,copy).catch(()=>{});
    return unpacked;
  }catch(error){
    if(hit)cache.delete(url).catch(()=>{});
    throw error;
  }
}
const decode={
  supported:MeshoptDecoder.supported,ready:MeshoptDecoder.ready,
  async decodeGltfBufferAsync(n,stride,source,mode,filter){
    if(mode!=="DELTA")return MeshoptDecoder.decodeGltfBufferAsync(n,stride,source,mode,filter);
    const stream=new Uint16Array(source.buffer,source.byteOffset,source.byteLength/2);
    const out=new Uint16Array(n*4);
    let k=n,x=0,y=0,z=0;
    for(let i=0;i<n;i++){
      const p=i*4,back=stream[i]*4;
      if(back){
        out[p]=out[p-back];out[p+1]=out[p+1-back];out[p+2]=out[p+2-back];
      }else{
        out[p]=x+=stream[k++];out[p+1]=y+=stream[k++];out[p+2]=z+=stream[k++];
      }
    }
    if(k!==stream.length)throw Error("Corrupt position stream");
    return out;
  }
};
export async function cachedCar(loader){
  const packed=await bytes("m4-drive-v1.bin");
  const size=new DataView(packed).getUint32(8,true);
  if(packed.byteLength!==size+481538)throw Error("Wrong model cache length");
  return [await loader.setMeshoptDecoder(decode).parseAsync(packed.slice(0,size),""),new Uint8Array(packed,size)];
}
export async function sunset(){
  const p=new Uint8Array(await bytes("sunset-pmrem-v1.bin"));
  const n=768*1024;
  if(p.length!==6*n)throw Error("Wrong sky cache length");
  const out=new Uint16Array(n*4);
  let rg=0,g=0,bg=0;
  for(let i=0;i<n;i++){
    rg+=p[i]|p[n+i]<<8;
    g+=p[2*n+i]|p[3*n+i]<<8;
    bg+=p[4*n+i]|p[5*n+i]<<8;
    out[i*4]=rg+g;out[i*4+1]=g;out[i*4+2]=bg+g;out[i*4+3]=15360;
  }
  const map=new T.DataTexture(out,768,1024,T.RGBAFormat,T.HalfFloatType);
  map.mapping=T.CubeUVReflectionMapping;
  map.colorSpace=T.LinearSRGBColorSpace;
  map.magFilter=map.minFilter=T.LinearFilter;
  map.generateMipmaps=false;map.flipY=false;map.needsUpdate=true;
  return map;
}
