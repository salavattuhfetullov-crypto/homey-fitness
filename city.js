import {grove} from "./grove.js";
// The same street continues through the shop fronts, elevated line and clock square.
export function buildCity(scene,env,ctx){
  const {T,offset,angle,gate,stations,length,reflection,mergeGeometries}=ctx;
  const {sin,cos,PI}=Math;
  const add=(g,m)=>{const o=new T.Mesh(g,m);scene.add(o);return o};
  const paint=color=>new T.MeshLambertMaterial({color:new T.Color(color).multiplyScalar(.31)});
  const basic=color=>new T.MeshBasicMaterial({color});
  const shell=paint(0xc9c5be), mullion=paint(0x343b47), frame=paint(0x697381);
  const gold=basic(0xffdeba), chalk=basic(0xfff2d5), nickel=paint(0x8c9398);
  // Two static instanced draws for all opaque masonry, trim and lamps. Keep
  // world-space shaders in their own batches and foliage in two small meshes.
  const boxes=new Map(),stone=[],lamps=[],cube=new T.BoxGeometry();
  function box(mat,x,y,z,w,h,d,az=0){
    if(mat.onBeforeCompile===T.Material.prototype.onBeforeCompile){
      (mat.isMeshBasicMaterial?lamps:stone).push([mat.color,x,y,z,w,h,d,az]);
      return;
    }
    if(!boxes.has(mat))boxes.set(mat,[]);
    boxes.get(mat).push(new T.BoxGeometry(w,h,d).rotateY(az).translate(x,y,z));
  }
  const clip=new T.Frustum(),vp=new T.Matrix4(),cullers=[];
  function instances(parts,mat){
    const obj=new T.InstancedMesh(cube,mat,parts.length);
    const matrix=new T.Matrix4(),scale=new T.Vector3();
    parts.forEach(([color,x,y,z,w,h,d,az],i)=>{
      matrix.makeRotationY(az).scale(scale.set(w,h,d)).setPosition(x,y,z);
      obj.setMatrixAt(i,matrix);obj.setColorAt(i,color);
    });
    obj.computeBoundingSphere();scene.add(obj);
    // Keep source order (including coplanar trim). A sphere fully encloses
    // each box under any yaw, including a margin for float rounding.
    const bounds=new Float32Array(parts.length*4);
    parts.forEach(([_,x,y,z,w,h,d],i)=>bounds.set([x,y,z,Math.hypot(w,h,d)/2+.05],i*4));
    const matrices=obj.instanceMatrix,colors=obj.instanceColor;
    const sourceM=matrices.array.slice(),sourceC=colors.array.slice();
    const visible=new Int32Array(parts.length).fill(-1);
    matrices.setUsage(T.DynamicDrawUsage);colors.setUsage(T.DynamicDrawUsage);
    cullers.push(()=>{
      let count=0,start=parts.length,end=0;
      const planes=clip.planes;
      objects:for(let i=0,q=0;i<parts.length;i++,q+=4){
        const x=bounds[q],y=bounds[q+1],z=bounds[q+2],r=bounds[q+3];
        for(let j=0;j<6;j++){
          const plane=planes[j],n=plane.normal;
          if(n.x*x+n.y*y+n.z*z+plane.constant< -r)continue objects;
        }
        if(visible[count]!==i){
          visible[count]=i;start=Math.min(start,count);end=count+1;
          for(let j=0;j<16;j++)matrices.array[count*16+j]=sourceM[i*16+j];
          for(let j=0;j<3;j++)colors.array[count*3+j]=sourceC[i*3+j];
        }
        count++;
      }
      obj.count=count;
      if(end>start){
        matrices.clearUpdateRanges();colors.clearUpdateRanges();
        matrices.addUpdateRange(start*16,(end-start)*16);
        colors.addUpdateRange(start*3,(end-start)*3);
        matrices.needsUpdate=colors.needsUpdate=true;
      }
    });
  }
  const carPos={value:new T.Vector2()},axis={value:new T.Vector2()};
  const sky=new T.SphereGeometry(290,28,18);
  const dome=add(sky,new T.ShaderMaterial({side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 dir;void main(){dir=position-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 dir;uniform sampler2D vapour;void main(){
      vec3 v=normalize(dir);
      vec3 c=mix(vec3(.086,.042,.098),vec3(.006,.009,.038),smoothstep(-.02,.37,v.y));
      c=mix(c,vec3(.001,.002,.009),smoothstep(.29,.76,v.y));
      float a=length(v-normalize(vec3(-.052,.239,-1.)));
      // A low shelf of broken, backlit cloud over the station roof.
      vec2 uv=v.xz/(.12+max(.0,v.y)) * vec2(.021,.069);
      float cloud=.61*texture2D(vapour,uv).r+.27*texture2D(vapour,uv*2.7).r+
        .12*texture2D(vapour,uv*7.1).r;
      vec2 pin=vec2(atan(v.x,v.z),v.y)*124.;
      float chance=texture2D(vapour,(floor(pin)+.5)/128.).r;
      float stars=smoothstep(.957,1.,chance)*(1.-smoothstep(.0,.21,length(fract(pin)-.5)));
      c+=stars*.64*smoothstep(.07,.38,v.y);
      float deck=smoothstep(.43,.71,cloud)*smoothstep(.06,.19,v.y);
      c=mix(c,c*vec3(.67,.68,.81),deck);
      c+=vec3(.051,.028,.093)*exp(-a*4.6)*(1.-.86*deck);
      c+=vec3(.31,.44,.81)*smoothstep(.994,1.,texture2D(vapour,v.xy*2.).r)*smoothstep(.18,.45,v.y);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));
  // Material studies: polyhaven.com/a/worn_asphalt and /a/bitumen.
  // A continuous wet asphalt surface. Patches are world-locked; grazing
  // reflections move with the eye, not the scroll direction or a clock.
  dome.renderOrder=10;
  // Lookup once per ripple instead of hashing four neighbouring pixels on
  // every fragment. A fixed seed also keeps the asphalt stable on reverse.
  const values=new Uint8Array(128*128);
  let asphaltSeed=341;
  for(let i=0;i<values.length;i++){asphaltSeed=asphaltSeed*16807%2147483647;values[i]=asphaltSeed&255}
  const noise=new T.DataTexture(values,128,128,T.RedFormat);
  noise.magFilter=T.LinearFilter;noise.minFilter=T.LinearMipmapLinearFilter;noise.generateMipmaps=true;
  noise.wrapS=noise.wrapT=T.RepeatWrapping;noise.needsUpdate=true;
  dome.material.uniforms.vapour={value:noise};
  const road=basic(0x494954),rangeLimit={value:24};
  road.onBeforeCompile=shader=>{
    shader.uniforms.rangeLimit=rangeLimit;shader.uniforms.roadNoise={value:noise};shader.uniforms.carPos=carPos;shader.uniforms.axis=axis;
    shader.vertexShader='varying vec3 surface;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsurface=position;');
    shader.fragmentShader=`varying vec3 surface;uniform vec2 carPos,axis;uniform sampler2D roadNoise;uniform float rangeLimit;
      float noise2d(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return texture2D(roadNoise,(i+f+.5)/128.).r;
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=surface.xz, delta=p-carPos;
      float z=dot(delta,axis), x=dot(delta,vec2(axis.y,-axis.x));
      float depth=length(p-cameraPosition.xz);
      // Suppress sub-pixel grain as the road recedes from the camera.
      float nearby=1.-smoothstep(.025,.19,length(fwidth(p)));
      float grain=mix(.5,texture2D(roadNoise,p*1.94).r,nearby);
      float ridge=noise2d(p*vec2(3.2,6.1));
      float wet=noise2d(p*vec2(.56,1.13))+.19*ridge+.05*grain;
      float repairs=smoothstep(.57,.74,noise2d(p*vec2(.26,.65)+4.8)+.065*ridge);
      float puddle=smoothstep(.59,.78,wet)*(1.-repairs);
      float runoff=1.-smoothstep(.4,1.56,abs(p.y-17.26+.23*ridge));
      puddle=max(puddle,runoff*(1.-smoothstep(1.,6.,abs(p.x+6.6))));
      float rough=1.-smoothstep(.32,.54,wet);
      float station=-surface.z-21.;
      float shade=(1.-smoothstep(4.6,6.,abs(p.x+20.)))*smoothstep(-2.,0.,station)*(1.-smoothstep(22.,24.,station));
      float rib=abs(mod(station+.16*p.x+5.2,4.)-2.);
      float stripe=1.-smoothstep(.50,.83,rib);
      vec3 ray=normalize(surface-cameraPosition);
      vec2 glass=p-ray.xz*(.66+.056*grain)/min(-.08,ray.y);
      // Reflect the studio's window bays in the road. Intersect the eye
      // ray mirrored across y=0 with the vertical plane of its actual glass.
      float t=(-15.19-p.x)/max(.01,ray.x);
      float shopY=-t*ray.y,shopZ=p.y+t*ray.z+.17*(grain+ridge-1.);
      float panes=smoothstep(.07,.38,shopY)*(1.-smoothstep(3.,3.64,shopY))
        *smoothstep(-20.66,-20.3,shopZ)*(1.-smoothstep(5.78,6.1,shopZ))*smoothstep(.08,.38,ray.x);
      float light=1.-smoothstep(.065,.19,abs(mod(shopZ-6.1+1.9,3.8)-1.9));
      float falloff=1.-smoothstep(8.,rangeLimit,depth);
      float haze=smoothstep(14.,40.,depth);
      vec3 color=mix(vec3(.007,.009,.021),vec3(.018,.019,.025),rough)*(.84+.53*(grain-.5)+.22*ridge);
      color*=1.-shade*(.31+.46*stripe);
      rough*=1.-.83*puddle;
      float pools=falloff*(1.-rough)*(.48+.52*ridge)*(1.-.94*repairs);
      float glint=(.12+.78*puddle)*pools*(1.-.8*shade);
      color+=mix(vec3(.031,.042,.101),vec3(.23,.121,.09),panes)*glint;
      color+=haze*vec3(.014,.011,.029);
      color+=vec3(.75,.49,.21)*light*panes*glint*(.4+.84*grain);
      float bands=exp(-abs(p.x-1.6-.046*(grain+ridge-1.))*1.62)+.55*exp(-abs(p.x+2.42)*2.1);
      color+=vec3(.76,.11,.29)*bands*glint*(.27+.66*ridge);
      float sun=1.-smoothstep(.018,.111,abs(ray.x+.052+.078*(grain-.5)));
      color+=vec3(.41,.069,.195)*glint*sun*max(0.,-ray.z);
      // Paint follows the aggregate, including bare chips at worn edges.
      float crossing=min(abs(p.y+5.1),abs(p.y+18.7));
      float width=abs(p.x+20.);
      float studio=(1.-smoothstep(3.43,3.54,width))*(1.-smoothstep(1.13,1.22,crossing));
      float avenue=(1.-smoothstep(4.14,4.24,abs(p.x)))*
        (1.-smoothstep(1.18,1.3,min(abs(p.y+23.4),abs(p.y+43.5))));
      float gaps=abs(mod(p.x+.41,.82)-.41);
      float edge=1.-smoothstep(.141,.233,gaps+.097*(grain-.5)+.058*(ridge-.5));
      float paint=max(studio,avenue)*edge*smoothstep(.15,.55,grain*.62+.38*ridge);
      float lane=abs(abs(p.x+20.)-.815);
      paint*=1.-.69*(1.-smoothstep(.055,.205,lane))*(1.-.47*ridge);
      float join=abs(p.x+21.46+.018*sin(p.y*2.8)+.011*grain);
      color*=1.-.55*(1.-smoothstep(.002,.021,join))*nearby;
      color=mix(color,vec3(.53,.517,.457),paint*(.37+.31*ridge));
      float under=1.-smoothstep(.86,1.21,abs(x));
      float dark=under*(1.-smoothstep(2.12,2.52,abs(z)));
      color*=1.-.72*dark;
      // Low, broken glint of the sill and its wheel wells.
      vec2 mirror=glass-carPos;
      float mx=abs(dot(mirror,vec2(axis.y,-axis.x)));
      float mz=abs(dot(mirror,axis));
      float wheel=1.-smoothstep(.2,.48,abs(mz-1.42));
      float body=(1.-smoothstep(.76,1.27,mx))*(1.-smoothstep(1.95,2.52,mz));
      color=mix(color,mix(vec3(.43,.23,.33),vec3(.014,.019,.027),wheel),body*(.18+.36*puddle)*pools);
      float signLight=smoothstep(.22,.40,shopY)*(1.-smoothstep(3.,4.,shopY))*panes;
      color+=vec3(.86,.114,.36)*puddle*signLight*falloff*light;
      float signZ=min(abs(shopZ+1.78),abs(shopZ+9.38));
      float panel=exp(-2.2*signZ)*exp(-1.9*abs(shopY-3.07))*panes;
      color+=vec3(.94,.18,.34)*panel*glint*2.7;
      diffuseColor.rgb=color;
    `);
  };
  add(new T.PlaneGeometry(340,340).rotateX(-PI/2).translate(-30,0,-12),road).renderOrder=8;
  const joint=basic(0x292d38),line=basic(0xc7c6c5);
  for(let a=stations[0]-19.2;a<length;a+=3.8){
    if(a<gate-.86||a>gate+25)box(joint,...offset(a,0,.001),9.2,.003,.025,angle(a));
    box(line,...offset(a,-2.62,.004),.069,.004,1.32,angle(a));
  }
  for(let a=stations[2]-3.08;a<=gate+25;a+=2.55){
    box(joint,...offset(a,0,.001),9.6,.004,.046,angle(a));
    box(nickel,...offset(a+.04,0,.001),9.6,.004,.011,angle(a));
  }

  // Segments use actual end points so the outer edge stays continuous.
  const laneEdge=basic(0x958c89);
  for(let m=3;m<40;m+=.74){
    const a=offset(30+m,2.95,.004),b=offset(30+m+.74,2.95,.004);
    box(laneEdge,(a.x+b.x)/2,.005,(a.z+b.z)/2,.102,.008,a.distanceTo(b)+.01,Math.atan2(b.x-a.x,b.z-a.z));
  }
  // Office blocks share one shader, allowing several skyline layers without
  // thousands of separate window meshes or texture requests.
  const blocks=basic(0x565c6a);
  blocks.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 wall,N;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwall=position;N=normal;');
    shader.fragmentShader='varying vec3 wall,N;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      float side=abs(N.x);
      float u=mix(wall.x,wall.z,side);
      vec2 uv=vec2(u*.58,wall.y*.37);
      vec2 q=fract(uv);
      float facing=dot(N,vec3(.63,.5,.32));
      float r=fract(sin(dot(floor(uv),vec2(33.32,18.79)))*3982.);
      vec3 c=mix(vec3(.005,.007,.018),vec3(.033,.035,.068),smoothstep(0.,16.,wall.y));
      c*=.98+.24*facing;
      float w=smoothstep(.045,.065,q.x)*(1.-smoothstep(.94,.96,q.x))*smoothstep(.23,.26,q.y);
      vec3 pane=mix(c*.63,c*1.25,r);
      pane=mix(pane,vec3(.94,.69,.45),smoothstep(.87,.98,r)*.77);
      diffuseColor.rgb=mix(c,pane,w);
      diffuseColor.rgb*=1.-.26*smoothstep(.95,.98,q.y);
    `);
  };
  let seed=812;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  for(let i=0;i<48;i++){
    const a=2*PI*i/48,r=79+rand()*46,h=4+rand()*15;
    const x=-27+r*cos(a),z=-19+r*sin(a);
    box(frame,x,h/2,z,8+rand()*9,h,7+rand()*7);
    box(frame,x,h+.55,z,4,1.1,4);
  }
  for(const [x,z,w,d,h] of [
    [-10,-26,5,7,5.4],[-11,-52,6,9,9],[10,-55,10,16,10.5],[1,-78,9,12,9],
    [16,9,8,9,6.6],[-16,34,19,10,7],[-46,26,10,11,9],
    [-35,-84,27,9,10],[-55,-81,12,12,8],[-79,-20,8,23,11],
    [-21,-74,9,10,9],[-42,-15,10,8,4.1]
  ])box(blocks,x,h/2,z,w,h,d);
  // Step the skyline behind the glass arcade so the next street stays open.
  for(const [x,z,w,h,d] of [[-5,-60,7,24,8],[6,-69,11,18,8],[20,-60,8,21,10],[-3,-88,7,29,6],[-37,-90,8,22,6]]){
    box(blocks,x,h*.5,z,w,h,d);box(frame,x,h+.15,z,w+.33,.31,d+.33);
    box(mullion,x-.51,h+.75,z,w*.55,1.21,d*.57);
    box(mullion,x-.81,h+2.12,z,.068,2.9,.068);
  }
  const warmStone=paint(0xbab1a1),coolStone=paint(0x9d9c9b),reveal=paint(0x5c5960);
  const apricot=basic(0xe4b88e),clove=basic(0x986955);
  const unlit=basic(0x111425),dusk=basic(0x24283e),warm=basic(0xd0a778);
  // Four floors. Structural piers and deep lintels form actual reveals,
  // so window light disappears around the corners at a glancing angle.
  function house(x,z,w,d,dir,mat){
    box(mat,x,6.3,z,w,12.6,d);
    box(reveal,x,12.47,z,w+.96,.25,d+1);
    box(shell,x,12.63,z,w+1,.085,d+1.05);
    box(mullion,x,12.8,z,w*.51,.32,d*.57);
    box(frame,x+1,13.07,z+1,.42,.71,.64);
    function facade(front){
      const span=front?w:d, count=Math.round(span/2.1),bay=span/count;
      function part(m,u,y,t,s,h,b){
        if(front)box(m,x+u,y,z+d/2+t,s,h,b);
        else box(m,x+dir*(w/2+t),y,z+u,b,h,s);
      }
      part(mullion,0,.33,.2,span,.66,.42);
      part(mat,0,3.28,.19,span,.57,.38);
      part(reveal,0,3.03,.39,span,.072,.63);
      part(shell,0,3.1,.42,span,.063,.76);
      for(let f=0;f<3;f++){
        const base=3.55+f*2.98;
        part(mat,0,base+.5,.2,span,1,.4);
        part(reveal,0,base+.12,.402,span,.039,.018);
        part(mat,0,base+2.86,.2,span,.28,.4);
      }
      for(let i=0;i<=count;i++){
        const u=(i-count/2)*bay;
        part(mat,u,6.22,.21,bay*.36,12.44,.42);
        if(i===count)break;
        const c=u+bay*.5;
        for(let f=0;f<3;f++){
          const y=5.39+f*2.98;
          const pane=rand()>.61?([warm,apricot,clove][(i+f)%3]):(rand()>.46?unlit:dusk);
          part(pane,c,y,.028,bay*.68,1.81,.046);
          part(mullion,c,y,.075,.061,1.78,.048);
          part(mullion,c,y+.43,.075,bay*.65,.063,.048);
          part(shell,c,y-.85,.32,bay*.74,.094,.49);
        }
        part(i%3===0?warm:unlit,c,1.67,.04,bay*.68,2.77,.08);
        part(mullion,c,2.4,.136,bay*.68,.066,.12);
        part(mullion,c,1.27,.152,.058,2.27,.11);
        if(i===1){
          for(const j of [-1,1])part(reveal,c+j*bay*.305,1.31,.41,.13,2.63,.69);
          part(mullion,c,.131,.66,bay*.71,.26,1.33);
          part(frame,c,2.68,.78,bay*.98,.129,1.52);
          part(chalk,c,2.61,1.41,bay*.89,.027,.077);
          part(nickel,c+.12,1.14,.24,.046,.53,.12);
        }
      }
    }
    facade(true);facade(false);
  }
  // Three facades along the same kerb. The brick material is merged once.
  // Limit mortar contrast to features wider than a pixel in the current view.
  const brick=basic(0x794438);
  brick.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 bp,bn;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nbp=position;bn=normal;');
    shader.fragmentShader='varying vec3 bp,bn;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 uv=vec2((bp.x+bp.z)*3.42,bp.y*10.4);
      vec2 px=fwidth(uv);
      uv.x+=.5*mod(floor(uv.y),2.);
      vec2 d=min(fract(uv),1.-fract(uv));
      vec2 seam=(1.-smoothstep(vec2(.0),vec2(.042,.095)+px*.42,d))*(1.-smoothstep(.21,.89,px));
      float tint=fract(52.982*fract(dot(floor(uv),vec2(.0671,.00584))));
      vec3 clay=mix(vec3(.073,.021,.017),vec3(.195,.072,.054),.31+.52*tint*(1.-smoothstep(.3,1.,px.y)));
      diffuseColor.rgb=mix(clay,vec3(.255,.163,.133),max(seam.x,seam.y)*.55)*(.42+.22*bn.z-.11*bn.x);
    `);
  };
  const glass=basic(0x384051);
  glass.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 gp,gn;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngp=position;gn=normal;');
    shader.fragmentShader='varying vec3 gp,gn;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      vec3 ray=normalize(gp-cameraPosition);
      vec3 ref=reflect(ray,gn);
      float rim=pow(1.-abs(dot(ray,gn)),3.);
      float stripe=abs(fract(.24*(gp.x+gp.z+6.*(ref.x+ref.z)))-.5);
      diffuseColor.rgb=vec3(.12,.2,.33)*(.52+rim)+vec3(1.,.7,.45)*(1.-smoothstep(.0,.04,stripe));
      diffuseColor.a=.16+.5*rim;`);
  };
  glass.transparent=true;glass.opacity=.2;glass.depthWrite=false;
  const linen=basic(0x966b55),honey=basic(0xf6c991),woodwork=paint(0x815439);
  function bayWindows(part,count,span,lo,floors,style){
    const balcony=style==='loggia',period=style==='brick',bay=span/count;
    const finish=period?brick:balcony?coolStone:warmStone;
    const lip=balcony?1.31:.38;
    for(let i=0;i<=count;i++)
      part(finish,(i-count/2)*bay,lo+floors*1.52,lip*.5,balcony?.28:.5,3.04*floors,lip);
    for(let f=0;f<floors;f++){
      const base=lo+f*3.04;
      part(finish,0,base+.345,lip*.5,span,.69,lip);
      part(finish,0,base+2.831,lip*.5,span,.418,lip);
      part(balcony?shell:reveal,0,base+.13,lip*.57,span+.18,.2,lip*1.23);
      part(mullion,0,base+2.61,lip*.45,span,.09,lip);
      for(let i=0;i<count;i++){
        const key=(i*17+f*13+count*7)%11;
        const u=(i+.5-count/2)*bay, y=base+1.65;
        const bayOut=period&&i===1;
        const t=bayOut?1.04:.088;
        const w=bay-(balcony?.24:.42);
        if(bayOut){
          part(woodwork,u,y,.49,bay,3.05,.98);
          part(shell,u,base+.5,.67,bay+.19,.18,1.45);
          part(mullion,u,base+2.74,.65,bay+.21,.16,1.44);
          for(const k of [-1,1]){
            part(dusk,u+k*bay*.5,y,.61,.038,1.9,.8);
            part(nickel,u+k*bay*.47,y,1.049,.083,2.1,.09);
          }
        }
        const lit=key%3===0||key===5||bayOut&&f===0;
        part(lit?[warm,clove,apricot,linen][key%4]:key%2?dusk:unlit,u,y,t-.04,w,1.96,.044);
        if(lit){
          const side=key%2?1:-1;
          part(linen,u+side*w*.32,y,t+.025,w*.29,1.93,.038);
          part(woodwork,u-side*.13,y-.68,t+.059,w*.63,.48,.054);
          part(honey,u-side*w*.22,y+.23,t+.07,.28,.22,.07);
          part(mullion,u-side*w*.22,y+.6,t+.06,.02,.53,.025);
        }
        part(glass,u,y,t+.145,w,1.93,.015);
        part(mullion,u,y,t+.17,.061,1.94,.067);
        part(mullion,u,y+.49,t+.17,w,.059,.069);
        if(!balcony)part(shell,u,base+.66,t+.24,w+.18,.089,.37);
        else{
          part(frame,u,base+.68,1.34,bay,.55,.09);
          part(nickel,u,base+1.18,1.38,bay,.06,.073);
          for(const k of [-1,1])part(mullion,u+k*.29*bay,base+.79,1.37,.047,.8,.046);
        }
      }
    }
  }
  function residence(x,z,w,d,dir){
    box(reveal,x,7.56,z,w,15.12,d);
    box(mullion,x,15.18,z,w+1.5,.2,d+1.55);
    box(coolStone,x,15.85,z,w*.6,1.3,d*.7);
    for(const front of [true,false]){
      const part=(mat,u,y,t,a,h,b)=>front?box(mat,x+u,y,z+d/2+t,a,h,b):box(mat,x+dir*(w/2+t),y,z+u,b,h,a);
      const span=front?w:d;
      bayWindows(part,Math.round(span/3.5),span,2.96,4,'loggia');
      for(let k=-1;k<=1;k++){
        part(frame,k*span*.43,1.48,.5,.5,2.96,1.05);
        part(k===0?warm:unlit,k*span*.28,1.29,.041,span*.24,2.51,.069);
      }
    }
  }
  residence(11,-13,8,12,-1);
  residence(-37,12,8,11,1);
  // One quieter, set-back building beyond the station.
  house(12,-32,9,13,-1,coolStone);
  box(blocks,-35,5.75,-16.3,7,11.5,12.6);
  // Projecting bay and recessed stone portal above the first shop unit.
  const front=(mat,u,y,t,a,h,b)=>box(mat,-12.47+u,y,6.42+t,a,h,b);
  const side=(mat,u,y,t,a,h,b)=>box(mat,-15.49-t,y,2.82+u,b,h,a);
  box(reveal,-12.47,8.4,2.82,6.04,9.12,7.2);
  bayWindows(front,3,6.04,3.84,3,'brick');
  bayWindows(side,3,7.2,3.84,3,'brick');
  box(mullion,-12.47,13.07,2.82,7.25,.25,8.41);
  box(shell,-12.47,13.23,2.82,7.36,.097,8.51);
  for(const z of [.2,4.55])box(brick,-10.51,13.73,z,.68,1.21,.88);
  front(shell,0,3.76,.22,6.64,.21,.92);
  for(const k of [-1,1]){
    front(brick,k*2,1.91,.094,2,3.7,.45);
    front(coolStone,k*2,.41,.19,2.04,.81,.62);
    front(dusk,k*2,1.98,.33,1.16,1.96,.034);
    front(mullion,k*2,1.98,.39,.066,2,.079);
    front(shell,k*2,.973,.39,1.39,.12,.43);
    front(coolStone,k*1.06,1.65,-.04,.23,3.28,1.15);
    front(woodwork,k*.45,1.59,-.41,.89,2.32,.1);
    front(clove,k*.45,1.77,-.32,.68,1.46,.06);
    front(gold,k*.09,1.49,-.23,.032,.58,.045);
    front(chalk,k*1.24,2.03,.44,.105,.63,.18);
  }
  for(let i=0;i<3;i++)front(i===2?reveal:shell,0,.079+i*.153,.64-i*.18,2.53-i*.11,.151,1.62-i*.35);
  // Masonry plinth and pavement return around the outside of the bay.
  for(let i=0;i<8;i++){
    box(i%2?frame:reveal,-16.07+i*.97,.06,7.23,.964,.12,2.14);
    box(nickel,-16.07+i*.97,.074,8.35,.96,.148,.165);
  }
  for(const k of [-1,1]){
    front(glass,k*2,1.98,.42,1.14,1.95,.016);
    for(let i=0;i<4;i++)front(frame,k*2,.21+i*.16,.49,2,.018,.036);
    front(woodwork,k*2,2.63,.406,1.17,.06,.062);
    front(coolStone,k*2,3.05,.406,1.35,.14,.26);
  }
  box(mullion,-9.36,1.85,3.31,.24,3.74,5.92);
  for(let i=0;i<5;i++){
    box(i%3?dusk:clove,-9.21,1.79,1.02+i*1.11,.1,2.71,1.02);
    box(frame,-9.13,1.88,1.56+i*1.11,.14,3.29,.078);
  }
  front(mullion,0,3.26,.52,2.95,.27,2);
  front(gold,0,3.11,1.41,2.68,.041,.045);
  front(brick,0,3.49,.12,2.14,.28,.42);
  front(unlit,0,2.91,-.33,1.91,.39,.18);
  // Set-back flats over the cafe, with a gap to the old corner block.
  box(reveal,-12.12,6.87,-12.61,5.64,6.08,13.71);
  const cafe=(mat,u,y,t,a,h,b)=>box(mat,-14.94-t,y,-12.61+u,b,h,a);
  bayWindows(cafe,5,13.71,3.84,2,'cafe');
  box(frame,-12.12,10,-12.61,6.8,.22,14.61);
  box(reveal,-12.12,10.43,-12.61,4.81,.69,11.21);
  for(let i=0;i<4;i++){
    box(woodwork,-13.63,.786,-9.41-i*2.35,.76,.072,.76);
    box(mullion,-13.63,.456,-9.41-i*2.35,.084,.663,.084);
  }
  // Stone gutters set back from the car. Separately cast kerbs have
  // occasional missing corners and a narrow, dark drainage channel.
  const iron=paint(0x333944);
  box(frame,-15.04,.046,-7.14,3.24,.092,26.86);
  box(joint,-16.83,.003,-7.14,.21,.005,26.86);
  for(let i=0;i<32;i++){
    const z=5.89-.84*i,chipped=i%7===1;
    box(i%5?nickel:coolStone,-16.64,.056,z,.21,.112,chipped?.69:.827);
    if(chipped)box(coolStone,-16.602,.038,z+.379,.144,.076,.067,-.18);
  }
  for(const z of [-1.6,-7.5,-13.4,-20.4,-27.9,-41.3]){
    const x=-21.88;
    box(joint,x,.004,z,.51,.008,.83);
    for(let i=0;i<10;i++)box(frame,x,.009,z-.36+.08*i,.44,.009,.027);
    for(const s of [-1,1])box(iron,x+s*.238,.009,z,.036,.008,.83);
  }
  // Backlit display cases. Real shop-floor planes, frames, shadows and
  // pendant lanterns provide local parallax at the side tracking angle.
  const windowMat=basic(0xa6adba);
  windowMat.transparent=true;windowMat.opacity=.36;windowMat.depthWrite=false;
  windowMat.onBeforeCompile=shader=>{
    shader.vertexShader='varying vec3 panel;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npanel=position;');
    shader.fragmentShader='varying vec3 panel;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
      vec3 ray=normalize(panel-cameraPosition);
      float z=panel.z+ray.z*6.8;
      float bay=abs(mod(z,2.1)-1.05);
      float window=(1.-smoothstep(.59,.7,bay))*smoothstep(.28,.64,panel.y);
      float light=.5+.5*cos(floor(z/2.1)*12.81);
      vec3 c=mix(vec3(.24,.23,.22),vec3(.044,.075,.148),window);
      c+=vec3(.73,.52,.33)*window*smoothstep(.68,.89,light);
      c+=vec3(.12,.15,.23)*smoothstep(1.3,3.8,panel.y);
      diffuseColor.a+=.33*(1.-abs(ray.x));
      diffuseColor.rgb=c;
    `);
  };
  // The roof stops at one storey. There is open air and a strip of trees
  // behind the through-glazed bays, not another wall of office windows.
  box(windowMat,-15.13,1.83,-7.2,.013,3.31,26.65);
  box(frame,-12.54,3.68,-7.2,7,.32,27.1);
  box(mullion,-12.54,3.493,-7.2,7,.064,27.1);
  box(basic(0xff77ac),-15.88,3.444,-7.2,.059,.048,26.99);
  box(nickel,-12.28,.116,-7.2,6.74,.092,26.98);
  const oak=paint(0x966d50),birch=paint(0xc19d78);
  const bulbs=[];
  for(let i=0;i<8;i++){
    const z=6.1-3.8*i;
    box(shell,-15.19,1.8,z,.8,3.6,.37);
    box(mullion,-9.6,1.8,z,.22,3.6,.2);
    box(mullion,-12.4,3.4,z,6.3,.14,.12);
    box(mullion,-15.61,1.8,z,.07,3.6,.124);
    if(i===7)break;
    box(mullion,-15.19,1.8,z-1.9,.12,3.6,.059);
    box(mullion,-15.19,2.83,z-1.9,.12,.064,3.8);
    box(gold,-15.08,1.4,z-.27,.044,2.73,.038);
    const door=i===1||i===5;
    if(door){
      for(const side of [-1,1]){
        box(mullion,-15.21,1.28,z-1.9+side*1,.13,2.27,.079);
        box(nickel,-15.34,1.25,z-1.9+side*.12,.058,.64,.041);
        box(iron,-15.21,.226,z-1.9+side*.5,.13,.12,.95);
      }
      box(mullion,-15.19,2.416,z-1.9,.15,.094,2.1);
      box(frame,-15.93,2.71,z-1.9,1.67,.116,3.35);
      box(chalk,-16.64,2.626,z-1.9,.035,.038,3.13);
    }else{
      box(mullion,-15.2,.28,z-1.9,.62,.29,3.35);
      box(chalk,-15.29,.45,z-1.9,.4,.031,3.38);
      // Interior benches, slatted oak screens and a warm, backlit shelf.
      box(oak,-12.57,.607,z-1.9,.59,.109,2.32);
      for(const s of [-1,1])box(mullion,-12.57,.356,z-1.9+s*.89,.48,.38,.07);
      if(i%4===0){
        box(warm,-9.64,1.81,z-1.9,.16,3.32,3.7);
        for(let j=0;j<13;j++)box(oak,-9.79,1.8,z-.31-.266*j,.14,3.33,.124);
        for(const y of [.86,1.51,2.16]){
          box(birch,-10.07,y,z-1.9,.5,.067,3.51);
          box(gold,-10.214,y-.044,z-1.9,.051,.035,3.38);
        }
      }
    }
    for(const dx of [-.88,.88]){
      box(mullion,-13.26,2.97,z-1.9+dx,.015,1.08,.016);
      bulbs.push(new T.SphereGeometry(.119,9,6).translate(-13.26,2.39,z-1.9+dx));
    }
  }
  // Window reveals, merchandise, and the light boxes reflected in the car.
  for(let i=0;i<7;i++){
    const z=4.2-3.8*i;
    if(i===1||i===5)continue;
    box(oak,-11.64,.72,z,.78,1.04,2.48);
    box(birch,-11.64,1.28,z,.92,.095,2.57);
    for(let k=0;k<8;k++){
      const h=.16+.18*((k*13)%7)/7;
      box([chalk,oak,iron,clove][k%4],-11.79,1.33+h/2,z-.99+.27*k,.29,h,.16);
    }
    for(const y of [1.73,2.16])box(warm,-9.93,y,z,.06,.044,2.69);
  }
  add(mergeGeometries(bulbs),chalk);

  // The camera side of the viaduct is open to keep the sill in view.
  // Physical warm boxes on the shop face. The two nearest to the
  // road line up with the scroll positions of the day changes.
  const neon=basic(0xff99b2);
  for(const z of [-1.78,-9.38]){
    box(iron,-15.99,3.07,z,.125,.51,2.34);
    for(const d of [-1,1])box(neon,-16.064,3.07+.193*d,z,.018,.02,2.05);
    for(let k=-6;k<=6;k++)box(neon,-16.067,3.07,z+k*.135,.024,k%3?.106:.195,.047);
  }
  const deck=paint(0x697280),web=paint(0x484f5e),soffit=basic(0x191b2a);
  for(let k=0;k<7;k++){
    const z=-21-k*4;
    box(frame,-15.86,1.51,z,.59,3.02,.52);
    box(web,-16.161,1.51,z,.04,3.02,.30);
    box(nickel,-15.86,.19,z,.68,.38,.64);
    box(shell,-15.86,.32,z,.71,.036,.66);
    box(deck,-20.1,3.05,z,9.4,.15,.86);
    box(web,-20.1,2.89,z,9.4,.26,.24);
    box(frame,-20.1,2.74,z,9.4,.071,.51);
    box(chalk,-18.48,2.694,z,2.46,.04,.078);
    if(k<6)box(soffit,-20.1,3.18,z-2,9.2,.12,3.47);
  }
  for(const z of [-26.98,-33.38]){
    box(mullion,-15.98,1.84,z,.178,1.37,.69);
    box(neon,-16.08,1.84,z,.03,1.22,.51);
  }
  box(web,-15.85,2.97,-33,.42,.49,25);
  box(deck,-24.4,3.04,-33,.42,.39,25);
  box(frame,-15.85,3.4,-33,.51,.36,25);
  box(gold,-15.98,2.688,-33,.044,.032,25);
  for(let j=0;j<3;j++)box(web,-18-j*1.7,3.12,-33,.14,.29,24.8);

  // Four physical clock faces share one generated dial. The tower is a
  // fixed landmark in the same block from the entrance through the square.
  const tx=-8,tz=-36;
  // Station concourse behind the hoist. Bay spacing is three metres.
  for(let i=0;i<6;i++){
    const x=-18.7+3*i;
    box(mullion,x,3.32,-38.5,3.01,6.64,4.4);
    box(shell,x,6.66,-38.5,3.02,.16,4.8);
    box(iron,x,6.98,-38.5,3.06,.48,4.6);
    box(frame,x-1.42,3.15,-35.92,.36,6.3,.76);
    box(apricot,x,4.62,-36.22,2.6,2.75,.22);
    box(clove,x,1.43,-36.22,2.56,2.72,.24);
    for(const a of [-1,0,1])box(mullion,x+.66*a,3.16,-36.08,.089,6.05,.08);
    box(mullion,x,3,-35.09,3,.19,2.86);
    box(chalk,x,2.87,-33.71,2.96,.044,.08);
    box(nickel,x,.093,-35.24,3,.18,2.4);
  }
  const limestone=paint(0xdac6a8),copper=paint(0x435558);
  box(limestone,tx,6.405,tz,3.7,12.81,3.7);
  for(const a of [-1,1])for(const b of [-1,1]){
    box(shell,tx+a*1.73,6.405,tz+b*1.73,.39,12.81,.39);
    box(mullion,tx+a*1.86,6.1,tz+b*.63,.062,7.44,.42);
    box(mullion,tx+a*.63,6.1,tz+b*1.86,.42,7.44,.062);
  }
  for(const y of [.5,10.28,12.87])box(shell,tx,y,tz,4.03,.22,4.03);
  box(frame,tx,13.07,tz,4.25,.18,4.25);
  box(chalk,tx,12.96,tz,4.15,.048,4.15);
  add(new T.ConeGeometry(3.1,2.54,4).rotateY(PI/4).translate(tx,14.39,tz),copper);
  box(mullion,tx,16,tz,.084,1.15,.084);
  const dial=typeof document==="undefined"?new OffscreenCanvas(256,256):document.createElement("canvas");dial.width=dial.height=256;
  const g=dial.getContext("2d");g.translate(128,128);
  g.fillStyle="#ffedd0";g.fillRect(-128,-128,256,256);
  g.strokeStyle="#302e38";g.lineWidth=15;
  g.beginPath();g.arc(0,0,120,0,PI*2);g.stroke();
  g.lineWidth=8;
  for(let i=0;i<12;i++){
    g.beginPath();g.moveTo(0,-86);g.lineTo(0,-107);g.stroke();g.rotate(PI/6);
  }
  g.lineWidth=13;g.beginPath();g.moveTo(-44,-34);g.lineTo(0,0);g.lineTo(76,-45);g.stroke();
  const map=new T.CanvasTexture(dial);map.colorSpace=T.SRGBColorSpace;
  const faces=[];
  for(let i=0;i<4;i++)faces.push(new T.CircleGeometry(1.09,36).translate(0,0,1.87).rotateY(i*PI/2).translate(tx,11.6,tz));
  add(mergeGeometries(faces),new T.MeshBasicMaterial({map}));
  // The two visible junctions beyond the hoist. Low islands and paired
  // lanterns preserve the sight line down the avenue to the clock.
  for(const z of [-17.2,-26.4,-37.4,-47.6,-57.4]){
    for(const side of [-1,1]){
      const x=side*5.31;
      if(z===-17.2&&side>0)continue;
      box(mullion,x,2.24,z,.095,4.47,.095);
      box(iron,x,.32,z,.174,.64,.174);
      box(gold,x,4.48,z,.32,.5,.32);
      box(mullion,x,4.79,z,.46,.14,.46);
      box(frame,x,4.21,z,.39,.066,.39);
      box(nickel,x,.054,z,.64,.106,1.64);
    }
  }
  const signal=basic(0xfb7442);
  for(const z of [-20.3,-40.7]){
    for(const side of [-1,1]){
      const x=side*4.74;
      box(frame,x,1.36,z,.089,2.72,.094);
      box(iron,x,2.62,z,.395,1.01,.22);
      box(side===1?gold:signal,x,2.89,z+.118,.172,.177,.024);
      box(chalk,x,1.81,z,.68,.39,.103);
    }
  }
  // Street lanterns define the promenade around the clock.
  for(let i=0;i<8;i++){
    const z=-57+i*6;
    box(mullion,-49.4,1.62,z,.073,3.2,.073);
    box(mullion,-49.4,3.4,z,.209,.72,.209);
    box(gold,-49.4,3.4,z,.218,.56,.218);
    box(frame,-49.4,.21,z,.24,.42,.24);
    box(nickel,-48.9,.059,z,.064,.115,6);
  }
  // Stone square with a sequence of low steps and a glass colonnade.
  for(let i=0;i<6;i++){
    const z=-52+i*5.76;
    box(shell,-29.4,1.56,z,.51,3.12,.61);
    box(mullion,-29.74,2.13,z,.16,1.54,.18);
    box(gold,-29.84,2.16,z,.04,1.42,.09);
    box(frame,-29.1,.083,z,1.77,.16,5.755);
  }
  box(mullion,-29.1,3.14,-37.6,1.44,.27,29.52);
  box(gold,-29.86,3.11,-37.6,.024,.044,29.52);
  // Finely divided panes for the station arcade and the little pavilion
  // on the square. All shared materials are batched below.
  const blue=basic(0x506075), blueLit=basic(0x66728b);
  const wood=paint(0x8e6650);
  function arcade(x,z,n,span,h){
    const l=span*n,mid=z+l*.5;
    box(frame,x,h+.19,mid,.71,.37,l+.18);
    box(chalk,x-.365,h+.034,mid,.016,.045,l);
    box(frame,x,.105,mid,.62,.21,l);
    box(mullion,x-.283,h*.79,mid,.059,.046,l);
    for(let i=0;i<n;i++){
      const c=z+(i+.5)*span;
      if(n<10||i%5===1)box(i%4===0?blueLit:blue,x,h*.5,c,.13,h,span);
      else{
        box(frame,x,.245,c,.13,.49,span);
        box(nickel,x,1.05,c,.07,.07,span);
        box(iron,x,3.54,c,.12,.17,span);
      }
      box(mullion,x-.17,h*.5,c-span*.5,.34,h,.085);
      box(i%3?gold:blueLit,x-.104,h*.48,c-.04,.061,h*.88,.06);
      box(mullion,x-.19,h*.5,c+.11,.19,h,.04);
      box(blueLit,x-.088,h*.43,c+span*.43,.02,h*.8,.056);
      if(i%2===0){
        box(gold,x-.14,h*.716,c,.04,.031,span*.78);
        box(wood,x-.15,.6,c,.11,.08,span*.81);
      }
    }
  }
  for(const [x,z,height] of [[-5,-30,8],[-4,-48,13],[5,-42,7],[9,-52,18]]){
    box(blocks,x,height*.5,z,4.2,height,7);
    box(frame,x,height+.1,z,4.7,.2,7.37);
    for(let i=0;i<5;i++){
      box(mullion,x-2.17,1.53,z-3+i*1.5,.18,2.88,.15);
      box(i%3?warm:dusk,x-2.11,1.53,z-2.3+i*1.5,.033,2.46,1.31);
    }
  }
  arcade(-14.21,-55,16,2.1,3.8);
  arcade(-47.04,-18.95,4,1.98,3.18);
  box(mullion,-42,3.53,-19.09,10,.39,.45);
  box(gold,-42,3.34,-19.32,10,.054,.04);
  box(blue,-42,1.74,-19.06,10,3.24,.15);
  for(let i=0;i<8;i++){
    box(mullion,-46.5+i*1.28,1.67,-19.16,.069,3.34,.16);
    box(blueLit,-46.4+i*1.28,1.67,-19.16,.03,3.24,.1);
    box(gold,-46.15+i*1.28,2.45,-19.15,.42,.045,.02);
  }
  const patches=[];
  function patch(x,z,w,d){
    const g=new T.PlaneGeometry(w,d).rotateX(-PI/2).translate(x,.006,z);
    patches.push(g);
  }
  const {tree,flush}=grove(T,scene,box,patch,iron,joint,ctx.msaa);
  for(const [z,r] of [[2.1,1.31],[-5.65,1.48],[-12.6,1.28],[-18.83,1.39]]){
    tree(-16.18,z,r,true);
    const x=-16.33,l=z+1.6;
    box(iron,x,2.01,l,.079,4,.079);
    box(mullion,x,.32,l,.156,.66,.156);
    box(nickel,x,3.98,l,.42,.1,.42);
    box(chalk,x,3.86,l,.28,.18,.28);
  }
  flush();
  for(const [x,z,r] of [[-14.99,-30,.62],[-14.97,-35.24,.61],[-14.98,-41.8,.58],
        [-42,-44,1.17],[-42,-31,.87],[-41.5,-26,1.07],[-47.7,-18,.94],
        [-38,-20.3,1.06],[-31,14,1.16],[-26,19,1.34],
        [-7.8,5.7,1.58],[-7.74,.4,1.3],[-7.8,-4.4,1.52],
        [-7.8,-8.4,1.77],[-7.77,-13.7,1.38],[-7.51,-18.7,1.67]]){
    tree(x,z,r);
  }
  flush();
  for(const z of [-40,-33,-29,-24]){
    patch(-43,z,2.45,4.1);
    box(wood,-43,.53,z,.68,.095,2.36);
    box(wood,-42.68,.846,z,.084,.5,2.3);
    for(const a of [-1,1])box(mullion,-43,.24,z+.91*a,.56,.47,.12);
  }
  add(mergeGeometries(patches),new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;void main(){gl_FragColor=vec4(.042,.056,.084,.57*(1.-smoothstep(.0,.89,dot(v,v))));}`
  }));
  for(const [mat,parts] of boxes)add(mergeGeometries(parts),mat);
  instances(stone,paint(0xffffff));
  instances(lamps,basic(0xffffff));
  // One additive draw for the spill of practical lamps. Quads are placed
  // at the actual luminaires and depth-tested against the buildings.
  const lights=[],uvs=[],colors=[];
  function halo(x,y,z,r,red=1,green=.52,blue=.22){
    for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
      lights.push(x,y,z);uvs.push(u*r,v*r,r);colors.push(red,green,blue);
    }
  }
  for(const x of [-13.71,-11.23])halo(x,2.03,6.99,1.03,1,.64,.31);
  for(const [x,z] of [[-5.65,-3.6],[5.41,-16.5],[-5.65,-22],[7.48,4.7],[-5.5,6.6]])halo(x,4.65,z,1.52);
  for(const [x,z] of [[11,-13],[12,-32],[-35,-16.3],[-37,12]]){
    halo(x,1.6,z+6.6,4,.65,.25,.13);
  }
  for(let i=0;i<8;i++){
    halo(-15.93,3.39,6.1-i*3.8,2.4,.74,.07,.29);
    halo(-14.65,2.4,4.2-i*3.8,1.88);
  }
  for(const z of [2.1,-5.65,-12.6,-18.83])halo(-16.33,3.86,z+1.6,1.43,.96,.78,.56);
  halo(-8,11.6,-34,3.8);
  const bulbsGeo=new T.BufferGeometry();
  for(const [name,arr] of [['position',lights],['radius',uvs],['tint',colors]])
    bulbsGeo.setAttribute(name,new T.Float32BufferAttribute(arr,3));
  const spill=add(bulbsGeo,new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`attribute vec3 radius,tint;varying vec2 p;varying vec3 c;
    void main(){p=radius.xy/radius.z;c=tint;
      vec4 v=modelViewMatrix*vec4(position,1.);v.xy+=radius.xy;v.z+=.24;
      gl_Position=projectionMatrix*v;}`,
    fragmentShader:`varying vec2 p;varying vec3 c;
      void main(){float a=dot(p,p);gl_FragColor=vec4(c,.32*exp(-a*7.)+.12*exp(-a*65.));}`
  }));
  spill.renderOrder=3;
  scene.fog=new T.FogExp2(0x2d233e,.0095);
  scene.environment=env||reflection();
  scene.environmentRotation.y=.84;
  scene.environmentIntensity=.62;
  scene.add(new T.HemisphereLight(0xd3dbff,0xad83a8,.77));
  const sun=new T.DirectionalLight(0xd4e2ff,1.26);sun.position.set(-6,9,4);scene.add(sun,sun.target);
  return function updateCity(s,pos,bearing,detail,camera){
    clip.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
    for(const cull of cullers)cull();
    rangeLimit.value=detail<1?14:24;
    carPos.value.set(pos.x,pos.z);axis.value.set(sin(bearing),cos(bearing));
    const tunnel=T.MathUtils.smoothstep(s,gate-3,gate)*(1-T.MathUtils.smoothstep(s,gate+22,gate+25));
    sun.intensity=1.26-tunnel*(.46+.33*cos((s-gate)*PI/2));
  };
}
