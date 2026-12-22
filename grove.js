// Street trees are built once. Branches share a tapered trunk batch.
// Each crown is an irregular cloud of overlapping sprays, with mip-filtered
// leaf silhouettes fixed in world space so they don't spin with the camera.
export function grove(T,scene,box,patch,metal,earth,msaa){
  let seed=21771;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const {sin,cos,PI}=Math;
  const atlas=typeof OffscreenCanvas!=="undefined"?new OffscreenCanvas(512,512):document.createElement("canvas");
  atlas.width=atlas.height=512;
  const ctx=atlas.getContext("2d");
  for(let n=0;n<4;n++){
    ctx.save();ctx.translate(128+(n%2)*256,148+256*(n>>1));
    for(let i=0;i<32;i++){
      const a=i*2.4+n,r=13+rand()*68,x=r*cos(a),y=.91*r*sin(a)-22;
      ctx.strokeStyle="#484836";ctx.lineWidth=1.6;
      ctx.beginPath();ctx.moveTo(0,68);ctx.quadraticCurveTo(x*.38,y+36,x,y);ctx.stroke();
      for(let j=0;j<28;j++){
        const s=rand()*6.28,d=rand()**.59*30;
        const c=65+Math.floor(rand()*121+(i%3)*15);
        ctx.fillStyle="rgb("+c+","+c+","+c+")";
        ctx.beginPath();ctx.ellipse(x+cos(s)*d,y+sin(s)*d,5+rand()*6,2+rand()*3,s+.4,0,PI*2);ctx.fill();
      }
    }
    ctx.restore();
  }
  const map=new T.CanvasTexture(atlas);
  map.minFilter=T.LinearMipmapLinearFilter;map.anisotropy=2;
  const bark=[],bcol=[],leaves=[],uv=[],tones=[];
  function limb(a,b,r,d){
    const axis=new T.Vector3().subVectors(b,a).normalize();
    const u=new T.Vector3(0,0,1).cross(axis).normalize(),v=axis.clone().cross(u);
    const sides=r>.09?8:5;
    for(let i=0;i<sides;i++){
      const point=(p,t,k)=>p.clone().addScaledVector(u,t*cos(k)).addScaledVector(v,t*sin(k));
      const ang=i*PI*2/sides,end=ang+PI*2/sides;
      const A=point(a,r,ang),B=point(a,r,end),C=point(b,d,end),D=point(b,d,ang);
      const light=.38+.52*Math.max(0,cos(ang-.2))+.20*rand();
      for(const q of [A,B,C,A,C,D]){
        bark.push(q.x,q.y,q.z);
        bcol.push(.30*light,.225*light,.204*light);
      }
    }
  }
  function cluster(p,r,theta,lit){
    const tile=Math.floor(rand()*4),ox=tile%2*.5,oy=(tile>>1)*.5;
    const c=cos(theta),s=sin(theta),tilt=.48*(rand()-.5);
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){
      const x=r*(a+tilt*b);
      leaves.push(p.x+s*x,p.y+r*b*.86,p.z+c*x);
      uv.push(ox+.25+a*.243,oy+.25+b*.243);
      const edge=lit*Math.max(0,.63+.37*a)*(.63-.37*b);
      tones.push(.068+edge*.50+.036*b,.15+edge*.35+.058*b,.155+edge*.084+.063*b);
    }
  }
  const leafMat=new T.ShaderMaterial({
    defines:msaa?{COVERAGE:1}:{},
    uniforms:{leafMap:{value:map}},side:T.DoubleSide,alphaToCoverage:true,
    vertexShader:`attribute vec3 tone;varying vec3 tint;varying vec2 v;varying float dist;
    void main(){v=uv;tint=tone;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`,
    fragmentShader:`varying vec3 tint;varying vec2 v;varying float dist;uniform sampler2D leafMap;
    void main(){
      vec4 f=texture2D(leafMap,v);
      float near=1.-smoothstep(15.,58.,dist);
      float alpha=smoothstep(.15+.11*near,.54+.15*near,f.a);
      #ifndef COVERAGE
        if(alpha<.03)discard;
      #endif
      vec3 rgb=tint*(.42+.92*f.r);
      gl_FragColor=vec4(mix(vec3(.076,.085,.134),rgb,.68+near*.32),alpha);
    }`
  });
  const trunk=new T.ShaderMaterial({
    vertexShader:`attribute vec3 tone;varying vec3 shade;varying vec3 xyz;
      void main(){shade=tone;xyz=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec3 shade;varying vec3 xyz;
      void main(){float v=xyz.z*83.+xyz.x*46.+sin(xyz.y*4.);
       gl_FragColor=vec4(shade*(.91+.084*cos(v)*(1.-smoothstep(.2,2.,fwidth(v)))),1.);}`
  });
  function flush(){
    for(const [pts,cols,mat] of [[bark,bcol,trunk],[leaves,tones,leafMat]]){
      if(!pts.length)continue;
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pts,3));
      g.setAttribute("tone",new T.Float32BufferAttribute(cols,3));
      if(mat===leafMat)g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
      scene.add(new T.Mesh(g,mat));pts.length=cols.length=0;
    }
    uv.length=0;
  }
  function tree(x,z,size,avenue=false){
    const L=(rand()-.5)*.54,H=size*(1.68+rand()*.45);
    const P=(u,y,v)=>new T.Vector3(x+u*size,y,z+v*size);
    const a=P(0,.05,0),b=P(.035,.59*H,.32*L),fork=P(-.06,H,L);
    patch(x-.11,z,size*3.6,size*3.9);
    box(earth,x,.097,z,.71,.023,1.19);
    if(avenue){
      for(const d of [-1,1])box(metal,x+d*.34,.113,z,.04,.021,1.22);
      for(let k=-6;k<=6;k++)box(metal,x,.114,z+k*.094,.68,.022,.032);
    }
    limb(a,b,size*.167,size*.126);limb(b,fork,size*.13,size*.109);
    const n=avenue?8:6;
    for(let i=0;i<n;i++){
      const angle=i*2.4+L*6,spread=(.77+rand()*.35)*(1-i/n*.79);
      const y=H+size*(.6+i*.224+rand()*.19);
      const mid=P(cos(angle)*spread*.65,y,L+sin(angle)*spread*.8);
      limb(fork,mid,size*.083,.048*size);
      for(let j=0;j<(avenue?4:3);j++){
        const dir=angle+(j-1)*.69,rr=spread+rand()*.44;
        const tip=P(cos(dir)*rr,y+size*(.48+rand()*.77),L+sin(dir)*rr*1.35);
        limb(mid,tip,.05*size,.016*size);
        const fire=avenue?Math.max(0,1-Math.hypot(tip.z-z-1.6,tip.y-3.85,tip.x-x)/2.55):.07;
        cluster(tip,(.65+rand()*.45)*size,rand()*2.9,fire);
        if(avenue)cluster(tip,(.58+rand()*.31)*size,rand()*.6-.3,fire*.78);
      }
    }
  }
  return {tree,flush};
}
