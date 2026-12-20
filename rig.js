// Road metres, hoist and dolly are shared between the two WebGL renderers.
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
export function deliveryPose(u){
  const lift=.86*(1-Math.min(u/.45,1)**2);
  return {lift,swing:smooth(.49,.70,u),lock:smooth(.45,.503,u),hook:smooth(.45,.67,u)};
}
export function cameraRig(m,w,entry=1){
  const exit=smooth(-8.98,-3.3,m),pan=smooth(0,40,m),turn=smooth(60.1,68,m);
  const bay=smooth(87,142.9,m),look=smooth(166,208,m);
  // A 15.6 m physical truck with a short, slow tail through the release.
  const approach=15.6*Math.pow(Math.max(0,1-entry/.84),2.27);
  const distance=7.3+.78*(1-exit)+approach+1.35*pan-.65*turn+4.4*bay-4.1*look;
  const elevation=.92+.48*(1-smooth(0,.68,entry))+.32*exit+.38*pan-.52*turn+2.94*bay-1.82*look;
  const focus=1.36+.19*(1-smooth(0,.45,entry))-.67*exit+.20*turn+1.46*bay-1.56*look;
  const wide=w>700;
  const viewWidth=(distance*.797-.538*exit-.326*pan+.588*turn+3.095*bay-3.19*look)*Math.max(1,w/740)*(wide?1-(1-pan)*.28:1);
  const angle=(4.8+3.7*smooth(.06,.68,entry)+40*exit-10.5*smooth(-3.3,0,m)+51*pan+40*turn+115*bay-91*look)*Math.PI/180;
  const aimY=focus+(elevation-focus)*pan*(1-bay);
  const shift=(wide?.205:.045)*(1-pan)*(wide?1:exit);
  return {exit,distance,elevation,focus,viewWidth,angle,aimY,shift};
}

// Shared world-space yard kit. Distant lamps, gantry cable guides and
// pavement joints stay put through a change in detail, even mid-lift.
export function yardKit(box){
  const iron=0x323743, rail=0x717789, warm=0xffe6bc, slate=0x535866;
  for(const z of [-6.34,-12.06]){
    for(const k of [-1,1]){
      const x=3.36*k;
      box(x,2.52,z,.255,5.04,.34,iron);
      box(x-.074*k,2.5,z+.18,.042,4.95,.023,rail);
      box(x,.24,z,.55,.48,.64,slate);
      for(let j=0;j<3;j++)box(x,.59+j*.16,z+.18,.26,.061,.02,0xc89055);
      box(x*.936,4.66,z,.41,.38,.28,iron);
      box(x*.908,4.41,z,.23,.055,.23,warm);
      box(k*1.25,4.75,z,.38,.36,.33,iron);
    }
    box(0,5.06,z,7.36,.34,.34,slate);
    box(0,5.24,z,7.4,.046,.42,rail);
    box(0,4.88,z,7.4,.053,.41,iron);
    box(0,5.047,z+.177,2.1,.035,.01,warm);
    for(let i=0;i<6;i++)box(2.94-.17*i,5.059,z+.176,.08,.23,.018,0xcb9964);
  }
  for(const k of [-1,1])box(k*3.36,5.06,-9.2,.31,.32,5.73,iron);
  box(4.53,.042,10,3.8,.084,6.6,slate);
  for(let i=0;i<9;i++)box(2.62,.052,7.08+i*.73,.20,.106,.714,i%3?0x87838a:0x74747b);
  for(const [x,z] of [[2.98,9.5],[-5.65,-3.6],[5.41,-16.5],[-5.65,-22]]){
    box(x,2.42,z,.091,4.84,.091,iron);
    box(x,.36,z,.167,.72,.167,iron);
    box(x,.76,z,.15,.036,.15,rail);
    box(x,4.65,z,.32,.49,.32,warm);
    for(const y of [4.39,4.94])box(x,y,z,.42,.071,.42,iron);
    box(x,5.02,z,.26,.12,.26,slate);
  }
}
