// Start the three transfers alongside the worker script. Both main-thread
// and worker paths share the same immutable cache and native gzip decoder.
export const assets={body:"m4-drive-v2.bin",light:"sunset-pmrem-v2.bin",sight:"m4-sight-v1.bin"};
let storage;
export async function readAsset(key){
  if(typeof DecompressionStream==="undefined")throw Error("No streaming gzip");
  const url=new URL("assets/"+assets[key],import.meta.url);
  let cache,res,legacy=false,source=url;
  try{
    storage??=caches.open("homey-drive-v1");
    cache=await storage;
    res=await cache.match(url);
    if(!res&&key!=="sight"){
      const prior=new URL(url.href.replace("-v2.bin","-v1.bin"));
      res=await cache.match(prior);
      if(res){source=prior;legacy=true}
    }
  }catch{}
  const hit=!!res;
  res??=await fetch(url,{priority:key==="sight"?"low":"high"});
  if(!res.ok)throw Error(res.status);
  const copy=!hit&&cache?res.clone():null;
  try{
    const buffer=await new Response(res.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
    if(copy)cache.put(url,copy).catch(()=>{});
    return {buffer,legacy};
  }catch(error){
    if(hit)cache.delete(source).catch(()=>{});
    throw error;
  }
}
export function beginTransfers(worker){
  for(const key of Object.keys(assets)){
    readAsset(key).then(payload=>worker.postMessage({key,payload},[payload.buffer]),
                        ()=>worker.postMessage({key,payload:null}));
  }
}
export function incoming(){
  const resolve={},pending={};
  for(const key of Object.keys(assets))pending[key]=new Promise(ok=>{resolve[key]=ok});
  return {
    accept:({key,payload})=>resolve[key](payload),
    read:async key=>{
      const result=await pending[key];
      delete pending[key];delete resolve[key];
      if(!result)throw Error("Unavailable: "+key);
      return result;
    }
  };
}
