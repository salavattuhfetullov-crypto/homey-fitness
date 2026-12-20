// Both levels of detail use this outside tracking rig in vehicle coordinates.
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
export function cameraRig(m,w){
  const exit=smooth(-8.98,-3.3,m),pan=smooth(0,40,m),turn=smooth(60.1,68,m);
  const bay=smooth(87,142.9,m),look=smooth(166,208,m);
  const distance=7.3+.78*(1-exit)+1.35*pan-.65*turn+4.4*bay-4.1*look;
  const elevation=.85+.39*exit+.38*pan-.52*turn+2.94*bay-1.82*look;
  const focus=1.36-.67*exit+.20*turn+1.46*bay-1.56*look;
  const wide=w>700;
  const viewWidth=(6.55-1.27*exit+.75*pan+.07*turn+6.6*bay-6.46*look)*Math.max(1,w/740)*(wide?1-(1-pan)*.28:1);
  const angle=(3+35*exit+51*pan+40*turn+115*bay-91*look)*Math.PI/180;
  const aimY=focus+(elevation-focus)*turn*(1-bay);
  const shift=(wide?.205:.045)*(1-pan)*(wide?1:exit);
  return {exit,distance,elevation,focus,viewWidth,angle,aimY,shift};
}
