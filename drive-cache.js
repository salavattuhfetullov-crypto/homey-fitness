// The generated assets are lossless delivery caches. The original GLB, AO and
// HDR remain self-contained fallbacks for older Safari or interrupted loads.
import * as T from "./assets/vendor/three/three.module.min.js";
import {MeshoptDecoder} from "./assets/vendor/three/meshopt.js";
import {readAsset} from "./drive-fetch.js";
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
export async function cachedCar(loader,read=readAsset){
  const {buffer:packed}=await read("body");
  const size=new DataView(packed).getUint32(8,true);
  if(packed.byteLength!==size+481538)throw Error("Wrong model cache length");
  return [await loader.setMeshoptDecoder(decode).parseAsync(packed.slice(0,size),""),new Uint8Array(packed,size)];
}
export async function sunset(read=readAsset){
  const {buffer,legacy}=await read("light");
  const p=new Uint8Array(buffer);
  const n=768*1024;
  if(p.length!==6*n)throw Error("Wrong sky cache length");
  const out=new Uint16Array(n*4);
  for(let ch=0;ch<3;ch++){
    const off=2*n*ch;
    let left=0;
    for(let i=0,k=ch;i<n;i++,k+=4){
      const z=p[off+i]|p[off+n+i]<<8;
      if(legacy){out[k]=left+=z;continue}
      const first=i%768===0;
      if(first)left=0;
      const up=i<768?0:out[k-3072],diag=first||i<768?0:out[k-3076];
      const est=Math.max(Math.min(left,up),Math.min(Math.max(left,up),left+up-diag));
      out[k]=left=(est+((z>>>1)^-(z&1)))&65535;
    }
  }
  for(let i=0;i<out.length;i+=4){
    out[i]+=out[i+1];out[i+2]+=out[i+1];out[i+3]=15360;
  }
  const map=new T.DataTexture(out,768,1024,T.RGBAFormat,T.HalfFloatType);
  map.mapping=T.CubeUVReflectionMapping;
  map.colorSpace=T.LinearSRGBColorSpace;
  map.magFilter=map.minFilter=T.LinearFilter;
  map.generateMipmaps=false;map.flipY=false;map.needsUpdate=true;
  return map;
}
