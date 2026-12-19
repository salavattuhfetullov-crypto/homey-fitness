// Bind the original coat detail to the skinned mesh in rest space.
// The coordinates travel with the head, not with the camera.
export function coat(mesh, texture) {
  const m=mesh.material;
  mesh.frustumCulled=false;
  m.metalnessMap=null;
  m.roughnessMap=null;
  m.metalness=0;
  m.roughness=.97;
  m.normalScale?.set(.25,.25);
  m.onBeforeCompile=shader=>{
    shader.uniforms.pelt={value:texture};
    shader.vertexShader="varying vec3 rest;\n"+shader.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      rest=position;
      transformed.y-=smoothstep(.24,.41,position.y)*(1.-smoothstep(.45,.64,position.z))*.08;
      float snout=smoothstep(.88,.947,position.z)*(1.-smoothstep(.06,.17,position.y));
      transformed.z+=snout*.027;
      transformed.x*=1.+snout*.09;
    `);
    shader.fragmentShader="varying vec3 rest; uniform sampler2D pelt;\n"+shader.fragmentShader
      .replace("#include <map_fragment>",`
      #include <map_fragment>
      vec3 p=rest;
      float u=abs(p.x);
      float muzzle=1.-smoothstep(.06,.15,p.y);
      float brow=smoothstep(.165,.295,p.y);
      float ear=smoothstep(.225,.285,p.y)*smoothstep(.093,.153,u);
      float px=566.+p.x*(1690.+muzzle*61.+brow*129.)-p.x*ear*85.;
      float py=388.-(p.y-.153)*(1950.+muzzle*135.)+brow*17.-ear*8.;
      vec2 uvPortrait=vec2(px/1122.,1.-py/1402.);
      vec3 fur=texture2D(pelt,uvPortrait).rgb;
      float front=smoothstep(.69,.842,p.z+ear*.055);
      float mask=front*(1.-smoothstep(.174,.20,u));
      vec2 iris=vec2((px-(px<566.?439.:697.))/35.,(py-387.)/30.);
      float eyes=(1.-smoothstep(.84,1.3,length(iris)))*mask;
      float glint=(1.-smoothstep(.02,.17,length(iris-vec2(-.31,-.23))))*eyes;
      // Break up highlights with short fibres flowing from shoulders to rump.
      vec2 st=mix(p.zy,p.xy,smoothstep(.58,.8,p.z));
      st+=vec2(.31,-.42)*p.x+.011*sin(31.*st.yx+4.*p.z);
      vec2 flow=st+vec2(.014*sin(39.*st.y),.016*sin(24.*st.x+32.*p.x));
      vec2 tex=.5-.5*cos(flow*vec2(33.,21.)+p.x*11.);
      vec2 uvLock=vec2(.646+.151*tex.x,.24+.169*tex.y);
      vec3 lock=texture2D(pelt,uvLock).rgb;
      float fibre=clamp(dot(lock,vec3(.22,.62,.16))*6.,0.,.65);
      vec2 cell=flow*vec2(13.,14.);
      vec2 id=floor(cell);
      vec2 jitter=fract(sin(vec2(dot(id,vec2(12.,73.)),dot(id,vec2(67.,90.))))*587.3);
      float radius=length((fract(cell)-.5+(jitter-.5)*.24)*vec2(.91,1.1));
      float spots=(1.-smoothstep(.025,.127,abs(radius-.235+(fibre-.5)*.216)))*(.45+.55*jitter.x);
      float velvet=(.46+fibre*.72)*(1.-.65*spots);
      float base=clamp(dot(diffuseColor.rgb,vec3(.32,.44,.24)),0.,.12);
      diffuseColor.rgb=vec3(.77,.79,1.)*(.009+base*.24)*velvet;
      `).replace("#include <opaque_fragment>",`
      vec3 viewDir=normalize(vViewPosition);
      float falloff=1.-clamp(dot(normal,viewDir),0.,1.);
      float fringe=pow(falloff,3.);
      float key=clamp(-normal.x*.68+normal.y*.67+.23,0.,1.);
      float rim=pow(max(0.,normal.x*.90+normal.y*.21),3.);
      vec3 edge=mix(vec3(.25,.26,.38),vec3(.88,.008,.087),smoothstep(.2,.82,normal.x));
      vec3 silk=(fringe*edge*.66+key*vec3(.021,.022,.035)+rim*vec3(.235,.002,.025))*velvet;
      float side=1.-smoothstep(.59,.91,p.z);
      float muscle=.66+.34*sin(19.*p.z+sin(18.*p.y));
      vec3 silver=vec3(.056,.057,.086)*(.25+.75*key)*(.52+.48*muscle);
      vec3 undercoat=outgoingLight*.36+silk+silver*side*velvet;
      undercoat+=vec3(.069,.07,.111)*side*pow(max(0.,normal.y),3.)*velvet;
      undercoat+=vec3(.12,.002,.013)*side*pow(max(0.,normal.x),6.)*velvet;
      vec3 muzzleLight=fur*(.93+.37*key)+.002*key+silk*.16;
      muzzleLight+=eyes*fur*.32+glint*vec3(.75,.69,.52);
      outgoingLight=mix(undercoat,muzzleLight,mask);
      #include <opaque_fragment>
      `).replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          float mist=smoothstep(5.8,14.,vFogDepth);
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,mist);
        #endif
      `);
  };
}
