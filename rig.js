// Both renderers use the same metre-space dolly and shared geometry.
const {sin,cos,hypot,PI}=Math;
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
export function deliveryPose(u){
  const lift=3.45*(1-smooth(0,.45,u));
  return {lift,swing:smooth(.49,.70,u),lock:smooth(.45,.503,u),hook:smooth(.483,.69,u)};
}
// Sample the support points of the coupe, including both contact patches,
// bumper corners and the roof arc, in the camera's own perspective.
const rim=[];
for(const k of [-1,1]){
  for(const [x,y,z] of [[.23,.25,2.4],[.86,.24,2.18],[.88,.75,2.05],[.91,.81,-2.16],[.73,.26,-2.34],[.39,.86,-2.39],[.94,.39,-1.7],[.94,.37,1.52],[.68,1.33,.16],[.52,1.39,-.47],[.64,1.32,-1],[1.025,.96,.63]])rim.push([k*x,y,z]);
  for(const z of [-1.424,1.432])for(const dz of [-.12,0,.12])rim.push([k*.92,.012,z+dz]);
}
// Single wet bend. All quantities are reversible functions of distance.
export function slideAt(m,direction){
  const load=smooth(7,19.5,m)*(1-smooth(20,34,m));
  const slip=direction*load*14*PI/180;
  const lateral=-direction*.54*load;
  const correction=smooth(10,19,m)*(1-smooth(20,29,m));
  return {slip,lateral,correction,load};
}
export function cameraRig(m,w,entry=1,h=844,slip=0){
  const exit=smooth(-8.98,-3.3,m),pan=smooth(0,40,m),turn=smooth(60.1,68,m);
  const bay=smooth(87,142.9,m),look=smooth(166,208,m);
  const dolly=1-smooth(-.028,.69,entry);
  const distance=7.30+22.9*dolly**1.18+.68*(1-exit)+1.35*pan-.65*turn+4.4*bay-4.1*look;
  const chase=smooth(0,17,m)*(1-smooth(21,39.8,m));
  const elevation=.92+1.43*chase+5.73*(1-smooth(.015,.66,entry))+.32*exit+.38*pan-.52*turn+2.94*bay-1.82*look;
  const angle=(8.5+64*chase+15*(1-smooth(.04,.64,entry))+40*exit-10.5*smooth(-3.3,0,m)+51*pan+40*turn+115*bay-91*look)*PI/180-slip;
  const aimY=.72+.47*(1-exit)+5.16*(1-smooth(.05,.49,entry));
  const len=hypot(distance,elevation-aimY),s=sin(angle),c=cos(angle),f=distance/len,g=(aimY-elevation)/len;
  let l=Infinity,r=-Infinity,b=Infinity,t=-Infinity;
  for(const [x,y,z] of rim){
    const toward=x*s+z*c, scale=len/(len-toward*f+(y-aimY)*g);
    const X=(x*c-z*s)*scale,Y=((y-aimY)*f+toward*g)*scale;
    l=Math.min(l,X);r=Math.max(r,X);b=Math.min(b,Y);t=Math.max(t,Y);
  }
  const framing=smooth(-8.55,-2.65,m);
  const width=Math.max(5.18,(r-l)/.735);
  const viewWidth=(distance*(.791-.052*smooth(.17,.48,entry))*(1-framing)+width*framing)*Math.max(1,w/690,w/h*(1.12-.43*framing));
  const focus=aimY+(b+t)*.5*framing,shift=-(r+l)*.5*framing/viewWidth;
  return {exit,distance,elevation,focus,viewWidth,angle,aimY,shift};
}

// Shared truss and station canopy. Beams are batched by finish.
export function yardKit(box,beam){
  const dusk=0x343448,rim=0x9b8399,lit=0xffe6bc,pink=0xff82b5,iron=0x171724,red=0xc45379;
  const x=-6.66,z=-9.22;
  for(const i of [-1,1])for(const j of [-1,1]){
    box(x+i*.79,8.35,z+j*.79,.158,16.7,.158,i*j>0?red:rim);
    box(x+i*.79,.32,z+j*.79,.61,.64,.61,dusk);
  }
  for(let i=0;i<10;i++){
    const y=1.6*i,a=i%2?-.79:.79;
    for(const k of [-1,1]){
      beam([x+a,y,z+k*.79],[x-a,y+1.6,z+k*.79],.112,red);
      beam([x+k*.79,y,z+a],[x+k*.79,y+1.6,z-a],.108,rim);
    }
    box(x,y+.12,z,1.8,.101,1.8,dusk);
    if(!(i%3))box(x,y+.16,z+.91,1.81,.062,.032,pink);
  }
  // Foundation pads, service ladder and the safety cage.
  box(x,.17,z,3.65,.34,3.18,iron);
  for(const a of [-1,1]){
    box(x+a*1.35,.27,z,.31,.54,3.04,rim);
    box(x+a*.24,7.91,z+.39,.048,15.28,.05,iron);
    box(x+a*1.46,16.71,z+1.18,.047,1.28,.047,rim);
    beam([x+a*1.44,.36,z+1.31],[x+a*.77,2.64,z+.81],.194,red);
  }
  for(let j=0;j<39;j++)box(x,.62+j*.38,z+.39,.51,.041,.046,rim);
  box(x,17.27,z+1.18,3.46,.062,.054,rim);
  // Slewing ring, counterweights, operator cabin and overhead stays.
  box(x,15.92,z,3.8,.58,2.52,dusk);
  box(x,15.76,z+1.27,3.8,.07,.07,lit);
  box(x-3.18,16.33,z,2.42,1.36,1.66,iron);
  for(let j=0;j<4;j++)box(x-4+j*.48,16.24,z+.88,.36,1.15,.18,rim);
  box(x+1.36,15.16,z+1,1.16,1.63,1.27,iron);
  box(x+1.36,15.32,z+1.65,.99,.96,.04,lit);
  box(x+1.96,15.32,z+1,.04,.96,1.09,lit);
  for(let j=0;j<3;j++)box(x+1.08+j*.31,15.32,z+1.69,.041,1,.05,dusk);
  for(const k of [-1,1]){
    box(-.48,16.32,z+.53*k,20.8,.145,.145,red);
    beam([x+.97*k,16.28,z],[x,19.74,z],.176,rim);
  }
  box(-.48,17.26,z,20.85,.13,.13,rim);
  for(let i=0;i<26;i++){
    const a=-10.88+.8*i;
    for(const k of [-1,1])beam([a,16.32,z+.53*k],[a+(i%2?.8:-.8),17.26,z],.077,red);
    if(i%3===0)box(a,16.23,z+.54,.31,.069,.086,lit);
  }
  for(const a of [-10.7,.55,9.58])beam([x,19.7,z],[a,17.28,z],.056,rim);
  for(const [a,b] of [[x,19.88],[-10.8,17.4],[9.8,17.4]])box(a,b,z,.18,.19,.2,pink);
  box(0,16.09,z,1.46,.41,1.52,dusk);
  for(const a of [-.51,.51])box(a,15.85,z+.64,.18,.11,.14,lit);
  // Near awning, lamps and foreground rail.
  for(const k of [0,1,2]){
    box(5.19,8.88+.23*k,15.22-.85*k,4,.26,.81,iron);
    box(7.19,8.72+.23*k,15.22-.85*k,.1,.049,.79,lit);
  }
  for(const [a,b] of [[-5.65,-3.6],[5.41,-16.5],[-5.65,-22],[7.48,4.7],[-5.5,6.6]]){
    box(a,2.42,b,.091,4.84,.091,dusk);
    box(a,.36,b,.167,.72,.167,iron);
    box(a,4.65,b,.32,.49,.32,lit);
    for(const y of [4.39,4.94])box(a,y,b,.42,.071,.42,iron);
    box(a,5.02,b,.26,.12,.26,rim);
  }
}
export function ropes(u,box,beam){
  const {lift,hook}=deliveryPose(u),z=-9.22,Y=6.33+lift+hook*6.66;
  const dark=0x807992,accent=0xff82b5;
  for(const k of [-1,1]){
    beam([.37*k,16,z],[.19*k,Y+.06,z],.048,dark);
    for(const j of [-1,1]){
      const zz=z+(j===1?2.88:-2.84);
      const end=[1.25*k,lift+2.59+hook*7.7,zz-j*hook*2.35];
      const slack=smooth(.45,.483,u)*(1-hook);
      const mid=[k*((1.25-1.25*hook)*.5+.18*slack),.5*(Y-.5+end[1])-.29*slack-.12*hook, (z+end[2])*.5];
      beam([0,Y-.5,z],mid,.04,dark);
      beam(mid,end,.04,dark);
    }
  }
  box(0,Y,z,.68,.59,.56,0x542d4b);
  for(const x of [-.21,0,.21])box(x,Y,z+.29,.089,.42,.026,accent);
  beam([0,Y-.22,z],[0,Y-.55,z],.1,dark);
  beam([0,Y-.55,z],[.2,Y-.49,z],.095,dark);
}
