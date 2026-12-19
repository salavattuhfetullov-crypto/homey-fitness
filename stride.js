import * as T from "./assets/vendor/three/three.module.min.js";

const tau=Math.PI*2;
const {lerp:mix,clamp,damp,smoothstep}=T.MathUtils;
const wave=p=>Math.sin(tau*p);
const cycle=p=>p-Math.floor(p);
const distance=(a,b)=>Math.hypot(a.y-b.y,a.z-b.z);
const pitch=v=>Math.atan2(-v.z,-v.y);

// Contact-space correction for the 21-joint leopard. The authored clips supply
// the trunk motion. Each two-link leg is solved after the spine has moved.
export function makeStride(cat,feet,mixer,walk,run) {
  const bone=name=>cat.getObjectByName(name);
  const pelvis=bone("Pelvis"), spine=bone("Spine"), chest=bone("Chest");
  const head=bone("Head"), neck=bone("Neck");
  const tail=["TailBase","TailMiddle","TailLower","TailTip"].map(bone);
  const last=new T.Vector3(), local=new T.Vector3(), world=new T.Vector3();
  const target=new T.Vector3(), projected=new T.Vector3();
  const parentRotation=new T.Quaternion(), wrist=new T.Quaternion();
  const axis=new T.Vector3(1,0,0);
  let seeded=false, prevYaw=0, phase=.07, speed=0, time=0, lastDir=1, idle=0;
  for(const [i,f] of feet.entries()) {
    const lower=f.bone.parent, upper=lower.parent;
    Object.assign(f,{
      upper,lower,bindUpper:upper.position.clone(),
      upperLen:Math.hypot(lower.position.y,lower.position.z),
      lowerLen:Math.hypot(f.bind.y,f.bind.z),
      a0:pitch(lower.position), b0:pitch(f.bind),
      fore:i<2,side:i%2?1:-1,
      sole:i<2?.0775:.0705,
      lateral:i<2?.147:.156,
      base:i<2?.408:-.25, stance:false, release:false, plantedRotation:new T.Quaternion(),
    });
  }

  function solve(f,point,curl) {
    // All the leg joints share the trunk's sagittal plane. Lateral offset
    // comes from the sliding scapula rather than stretching the paw.
    const {upper,lower,bindUpper,upperLen:a,lowerLen:b,a0,b0}=f;
    upper.position.copy(bindUpper);
    upper.parent.worldToLocal(target.copy(point));
    upper.position.x=target.x-lower.position.x-f.bind.x;
    const excursion=target.z-bindUpper.z;
    upper.position.z+=excursion*(f.fore?.33:.28);
    let len=distance(target,upper.position);
    if(len>a+b-.005) {
      const transfer=1-(a+b-.005)/len;
      upper.position.y+=transfer*(target.y-upper.position.y);
      upper.position.z+=transfer*(target.z-upper.position.z);
      len=distance(target,upper.position);
    }
    const line=Math.atan2(upper.position.z-target.z,upper.position.y-target.y);
    const bend=Math.acos(clamp((len*len-a*a-b*b)/(2*a*b),-1,1));
    const top=line+Math.atan2(b*Math.sin(bend),a+b*Math.cos(bend));
    upper.rotation.set(top-a0,0,0);
    lower.rotation.set(-bend+a0-b0,0,0);
    wrist.copy(f.stance?f.plantedRotation:cat.quaternion).multiply(parentRotation.setFromAxisAngle(axis,curl));
    lower.getWorldQuaternion(parentRotation);
    f.bone.quaternion.copy(parentRotation.invert()).multiply(wrist);
    f.bone.updateWorldMatrix(true,false);
  }

  return function pose(dt,animate,dir,reset) {
    const yaw=cat.rotation.y;
    if(!seeded||reset||!animate) {
      last.copy(cat.position);prevYaw=yaw;seeded=true;
      feet.forEach(f=>{f.stance=false; f.release=false;});
    }
    const yawDiff=yaw-prevYaw;
    const distanceStep=Math.hypot(cat.position.x-last.x,cat.position.z-last.z,.32*yawDiff);
    const travel=distanceStep*dir;
    speed=damp(speed,Math.min(11,distanceStep/dt),14,dt);
    const sprint=smoothstep(speed,.56,2.42);
    const moving=smoothstep(speed,.02,.28);
    const stride=mix(.88,2.18,sprint)+.86*smoothstep(speed,3.8,8.5);
    const delta=travel/stride;
    phase+=delta;
    if(animate) time+=dt;
    idle=speed<.034?idle+dt:0;
    last.copy(cat.position);prevYaw=yaw;
    const runWeight=animate?sprint:0;
    walk.setEffectiveWeight(1-runWeight);
    run.setEffectiveWeight(runWeight);
    run.time=cycle(phase)*run.getClip().duration;
    walk.time=cycle(phase)*walk.getClip().duration;
    mixer.update(0);
    const breathing=animate?Math.sin(time*2.85):0;
    // Loading the haunches, flight, forefoot compression, spinal recovery.
    const bound=wave(phase-.245);
    const flex=wave(phase+.066);
    pelvis.position.y=.185-.029*runWeight+.006*breathing+moving*(mix(.012*wave(phase*2),.052*bound,runWeight));
    pelvis.position.x=.008*wave(phase)*moving;
    spine.rotation.x=spine.rotation.x*.35+runWeight*(.125*flex-.038);
    chest.rotation.x=chest.rotation.x*.35+runWeight*(.082*flex+.035);
    neck.rotation.x=-.57*spine.rotation.x-.43*chest.rotation.x-.011*breathing;
    head.rotation.x=-.54*spine.rotation.x-.63*chest.rotation.x+.008*breathing;
    head.rotation.y=(animate?.026*Math.sin(time*1.49):0)*(1.-moving)+.015*wave(phase);
    for(const [i,b] of tail.entries()){
      b.rotation.x=mix([.06,-.07,-.04,.21][i],[.55,.18,-.21,-.35][i],runWeight)
        +(.045+.105*runWeight)*wave(phase-.13*i)+.047*Math.sin(2*time-i*.7);
      b.rotation.y=.17*Math.sin(2.18*time-.54*i)+.075*wave(phase-.15*i);
    }
    cat.updateMatrixWorld(true);
    for(const f of feet) {
      const right=f.side>0;
      const shift=mix((f.fore?.26:0)+(right?.5:0),(f.fore?.51:.015)+(right?.145:0),runWeight);
      const load=mix(.565,.217,runWeight);
      const q=cycle(phase-shift);
      const reach=Math.min(.286,.5*stride*load);
      const swing=clamp((q-load)/(1-load),0,1);
      const arc=Math.sin(Math.PI*swing);
      const contact=q<=load;

      const adjust=.028*f.side;
      const rec=smoothstep(swing,0,1);
      const travelZ=contact?reach*(1-2*q/load):reach*(2*rec-1)-.058*wave(swing)*runWeight;
      // Extend well beyond the support window, then gather under the ribs.
      const reachBoost=f.fore?(swing<.5?.012:.19):(swing<.5?.19:.049);
      const drive=-runWeight*reachBoost*wave(swing)*arc;
      let height=arc*arc*mix(.104,f.fore?.172:.195,runWeight);
      let z=f.base+adjust+travelZ+drive;
      const lateral=f.lateral-(f.fore?.039:.009)*runWeight;
      let curl=arc*mix(.28,.65,runWeight)*Math.cos(swing*2.16);
      height=Math.max(height,.133*Math.max(0,Math.sin(curl))+.075*(Math.cos(curl)-1));
      if(!animate || idle>.015) {
        const recover=animate?smoothstep(idle,.015,.32):1;
        height*=1-recover;curl*=1-recover;
        if(!f.stance) z=mix(z,f.base+adjust,recover);
      }
      local.set(f.side*lateral,f.sole+height-cat.position.y,z);
      cat.localToWorld(world.copy(local));
      const settled=idle>=.32||!animate;
      let loaded=contact||settled;
      const gap=world.distanceTo(f.plant);
      if(!contact||settled) f.release=false;
      // A contact can end early as the animal turns or accelerates.
      // Never drag the old pad or pull the shoulder to a skipped step.
      if(f.stance && !settled && contact &&
        (gap>.145 || Math.abs(delta)>load || dir!==lastDir)) f.release=true;
      if(f.release) {
        loaded=false;
        world.y+=.057;
      }
      if(loaded && !f.stance) {
        f.plant.copy(world);
        f.plant.y=f.sole;
        f.plantedRotation.copy(cat.quaternion);
      }
      if(loaded) {
        world.copy(f.plant);
        curl=0;
      } else if(f.stance && gap<.115 && arc<.28) {
        world.x=mix(f.plant.x,world.x,arc/.28);
        world.z=mix(f.plant.z,world.z,arc/.28);
        world.y=Math.max(world.y,f.sole+.022);
      }
      f.stance=loaded;
      solve(f,world,curl);
      const foot=f.bone.getWorldPosition(projected);
      const contactHeight=Math.max(0,foot.y-f.sole);
      f.spot.position.set(foot.x+.033*Math.sin(yaw),.035,foot.z+.033*Math.cos(yaw));
      f.spot.rotation.z=yaw-Math.PI/2;
      f.spot.visible=cat.visible;
      f.spot.material.opacity=1-smoothstep(contactHeight,.003,.118);
    }
    lastDir=dir;
    return cycle(phase);
  };
}
