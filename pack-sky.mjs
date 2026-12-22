// Repack the original half-float environment without changing a single
// bit. A median predictor gives short, signed distances within each plane.
import {gzipSync,gunzipSync} from "node:zlib";
import {fileURLToPath} from "node:url";
import fs from "node:fs";
process.chdir(fileURLToPath(new URL(".",import.meta.url)));
const n=768*1024;
const p=gunzipSync(fs.readFileSync("assets/sunset-pmrem-v1.bin"));
const data=Buffer.alloc(p.length);
for(let ch=0;ch<3;ch++){
  const plane=new Uint16Array(n),off=ch*n*2;
  for(let i=0;i<n;i++){
    const cur=plane[i]=((plane[i-1]||0)+(p[off+i]|p[off+i+n]<<8))&65535;
    const l=i%768?plane[i-1]:0,t=plane[i-768]||0,c=i%768?(plane[i-769]||0):0;
    const predict=Math.max(Math.min(l,t),Math.min(Math.max(l,t),l+t-c));
    const delta=(cur-predict)<<16>>16,z=(delta<<1)^(delta>>15);
    data[off+i]=z&255;data[off+n+i]=z>>8;
    if(((predict+((z>>>1)^-(z&1)))&65535)!==cur)throw Error('map changed');
  }
}
fs.writeFileSync("assets/sunset-pmrem-v2.bin",gzipSync(data,{level:9}));
