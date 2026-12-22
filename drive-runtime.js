var H0=Object.defineProperty;var j0=(a,e)=>{for(var t in e)H0(a,t,{get:e[t],enumerable:!0})};var ku={body:"m4-drive-v2.bin",light:"sunset-pmrem-v2.bin",sight:"m4-sight-v1.bin",bend:"m4-turn-v1.bin"},If;async function ua(a){if(typeof DecompressionStream>"u")throw Error("No streaming gzip");let e=new URL("assets/"+ku[a],import.meta.url),t,n,i=!1,r=e;try{if(If??=caches.open("homey-drive-v1"),t=await If,n=await t.match(e),!n&&e.pathname.endsWith("-v2.bin")){let l=new URL(e.href.replace("-v2.bin","-v1.bin"));n=await t.match(l),n&&(r=l,i=!0)}}catch{}let s=!!n;if(n??=await fetch(e,{priority:a==="sight"||a==="bend"?"low":"high"}),!n.ok)throw Error(n.status);let o=!s&&t?n.clone():null;try{let l=await new Response(n.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return o&&t.put(e,o).catch(()=>{}),{buffer:l,legacy:i}}catch(l){throw s&&t.delete(r).catch(()=>{}),l}}var _l={};j0(_l,{ACESFilmicToneMapping:()=>Lh,AddEquation:()=>Kr,AddOperation:()=>lp,AdditiveAnimationBlendMode:()=>xu,AdditiveBlending:()=>Xr,AgXToneMapping:()=>Fh,AlphaFormat:()=>hp,AlwaysCompare:()=>xp,AlwaysDepth:()=>Sh,AlwaysStencilFunc:()=>xg,AmbientLight:()=>Bo,AnimationAction:()=>Yo,AnimationClip:()=>Hn,AnimationLoader:()=>Uc,AnimationMixer:()=>Jo,AnimationObjectGroup:()=>Wc,AnimationUtils:()=>Nc,ArcCurve:()=>co,ArrayCamera:()=>Wo,ArrowHelper:()=>fh,AttachedBindMode:()=>vc,Audio:()=>Xo,AudioAnalyser:()=>jc,AudioContext:()=>us,AudioListener:()=>Vc,AudioLoader:()=>zc,AxesHelper:()=>mh,BackSide:()=>rn,BasicDepthPacking:()=>$m,BasicShadowMap:()=>Hm,BatchedMesh:()=>no,BezierInterpolant:()=>Fo,Bone:()=>Ji,BooleanKeyframeTrack:()=>ri,Box2:()=>nh,Box3:()=>Ct,Box3Helper:()=>dh,BoxGeometry:()=>tn,BoxHelper:()=>uh,BufferAttribute:()=>Je,BufferGeometry:()=>Fe,BufferGeometryLoader:()=>Ho,ByteType:()=>Uh,Cache:()=>Bn,Camera:()=>Vr,CameraHelper:()=>hh,CanvasTexture:()=>Ha,CapsuleGeometry:()=>ao,CatmullRomCurve3:()=>Ri,CineonToneMapping:()=>Ih,CircleGeometry:()=>so,ClampToEdgeWrapping:()=>en,Clock:()=>Qc,Color:()=>ye,ColorKeyframeTrack:()=>as,ColorManagement:()=>et,Compatibility:()=>Dg,CompressedArrayTexture:()=>Lc,CompressedCubeTexture:()=>Dc,CompressedTexture:()=>Ur,CompressedTextureLoader:()=>Oc,ConeGeometry:()=>qa,ConstantAlphaFactor:()=>rp,ConstantColorFactor:()=>np,Controls:()=>bh,CubeCamera:()=>jo,CubeDepthTexture:()=>ro,CubeReflectionMapping:()=>Pi,CubeRefractionMapping:()=>er,CubeTexture:()=>Qi,CubeTextureLoader:()=>Bc,CubeUVReflectionMapping:()=>nr,CubicBezierCurve:()=>Xa,CubicBezierCurve3:()=>ho,CubicInterpolant:()=>Lo,CullFaceBack:()=>_h,CullFaceFront:()=>Bd,CullFaceFrontBack:()=>Vm,CullFaceNone:()=>Od,Curve:()=>cn,CurvePath:()=>po,CustomBlending:()=>zd,CustomToneMapping:()=>Dh,CylinderGeometry:()=>Wa,Cylindrical:()=>eh,Data3DTexture:()=>Rr,DataArrayTexture:()=>Ar,DataTexture:()=>Kt,DataTextureLoader:()=>os,DataUtils:()=>Si,DecrementStencilOp:()=>cg,DecrementWrapStencilOp:()=>ug,DefaultLoadingManager:()=>Ep,DepthFormat:()=>Ii,DepthStencilFormat:()=>rr,DepthTexture:()=>Ei,DetachedBindMode:()=>cp,DirectionalLight:()=>Wr,DirectionalLightHelper:()=>ch,DiscreteInterpolant:()=>Do,DodecahedronGeometry:()=>oo,DoubleSide:()=>an,DstAlphaFactor:()=>Zd,DstColorFactor:()=>$d,DynamicCopyUsage:()=>Ag,DynamicDrawUsage:()=>yg,DynamicReadUsage:()=>Tg,EdgesGeometry:()=>lo,EllipseCurve:()=>Or,EqualCompare:()=>bp,EqualDepth:()=>wh,EqualStencilFunc:()=>mg,EquirectangularReflectionMapping:()=>tr,EquirectangularRefractionMapping:()=>el,Euler:()=>ln,EventDispatcher:()=>mn,ExternalTexture:()=>ja,ExtrudeGeometry:()=>bo,FileLoader:()=>nn,Float16BufferAttribute:()=>Ac,Float32BufferAttribute:()=>Ee,FloatType:()=>Ft,Fog:()=>Qs,FogExp2:()=>Zs,FramebufferTexture:()=>Ic,FrontSide:()=>Ci,Frustum:()=>wi,FrustumArray:()=>to,GLBufferAttribute:()=>Jc,GLSL1:()=>Cg,GLSL3:()=>Mu,GreaterCompare:()=>vp,GreaterDepth:()=>Ah,GreaterEqualCompare:()=>ul,GreaterEqualDepth:()=>Eh,GreaterEqualStencilFunc:()=>_g,GreaterStencilFunc:()=>bg,GridHelper:()=>oh,Group:()=>gt,HalfFloatType:()=>Vt,HemisphereLight:()=>Uo,HemisphereLightHelper:()=>sh,IcosahedronGeometry:()=>vo,ImageBitmapLoader:()=>hs,ImageLoader:()=>$i,ImageUtils:()=>Js,IncrementStencilOp:()=>lg,IncrementWrapStencilOp:()=>hg,InstancedBufferAttribute:()=>Sn,InstancedBufferGeometry:()=>Vo,InstancedInterleavedBuffer:()=>Yc,InstancedMesh:()=>ci,Int16BufferAttribute:()=>wc,Int32BufferAttribute:()=>Ec,Int8BufferAttribute:()=>Mc,IntType:()=>nl,InterleavedBuffer:()=>li,InterleavedBufferAttribute:()=>zn,Interpolant:()=>Gn,InterpolateBezier:()=>_c,InterpolateDiscrete:()=>qi,InterpolateLinear:()=>Xi,InterpolateSmooth:()=>qs,InterpolationSamplingMode:()=>Lg,InterpolationSamplingType:()=>Ig,InvertStencilOp:()=>dg,KeepStencilOp:()=>Vi,KeyframeTrack:()=>$t,LOD:()=>eo,LatheGeometry:()=>_o,Layers:()=>Cr,LessCompare:()=>gp,LessDepth:()=>Th,LessEqualCompare:()=>hl,LessEqualDepth:()=>Qo,LessEqualStencilFunc:()=>gg,LessStencilFunc:()=>fg,Light:()=>jn,LightProbe:()=>zo,Line:()=>gn,Line3:()=>ih,LineBasicMaterial:()=>Nt,LineCurve:()=>Ka,LineCurve3:()=>uo,LineDashedMaterial:()=>Io,LineLoop:()=>Fr,LineSegments:()=>jt,LinearFilter:()=>lt,LinearInterpolant:()=>rs,LinearMipMapLinearFilter:()=>Km,LinearMipMapNearestFilter:()=>Xm,LinearMipmapLinearFilter:()=>vn,LinearMipmapNearestFilter:()=>Yr,LinearSRGBColorSpace:()=>At,LinearToneMapping:()=>Ch,LinearTransfer:()=>Fa,Loader:()=>Ot,LoaderUtils:()=>En,LoadingManager:()=>ss,LoopOnce:()=>Jm,LoopPingPong:()=>Qm,LoopRepeat:()=>Zm,MOUSE:()=>zm,Material:()=>Mt,MaterialBlending:()=>jm,MaterialLoader:()=>Go,MathUtils:()=>Li,Matrix2:()=>th,Matrix3:()=>Ve,Matrix4:()=>Le,MaxEquation:()=>jd,Mesh:()=>$e,MeshBasicMaterial:()=>pt,MeshDepthMaterial:()=>ns,MeshDistanceMaterial:()=>is,MeshLambertMaterial:()=>Gr,MeshMatcapMaterial:()=>Po,MeshNormalMaterial:()=>Co,MeshPhongMaterial:()=>Ao,MeshPhysicalMaterial:()=>Gt,MeshStandardMaterial:()=>bn,MeshToonMaterial:()=>Ro,MinEquation:()=>Hd,MirroredRepeatWrapping:()=>Wi,MixOperation:()=>op,MultiplyBlending:()=>yh,MultiplyOperation:()=>sp,NearestFilter:()=>Ut,NearestMipMapLinearFilter:()=>qm,NearestMipMapNearestFilter:()=>Wm,NearestMipmapLinearFilter:()=>ir,NearestMipmapNearestFilter:()=>tl,NeutralToneMapping:()=>Nh,NeverCompare:()=>mp,NeverDepth:()=>Mh,NeverStencilFunc:()=>pg,NoBlending:()=>Wn,NoColorSpace:()=>ar,NoNormalPacking:()=>ig,NoToneMapping:()=>An,NormalAnimationBlendMode:()=>dp,NormalBlending:()=>ps,NormalGAPacking:()=>ag,NormalRGPacking:()=>rg,NotEqualCompare:()=>_p,NotEqualDepth:()=>Rh,NotEqualStencilFunc:()=>vg,NumberKeyframeTrack:()=>Vn,Object3D:()=>it,ObjectLoader:()=>kc,ObjectSpaceNormalMap:()=>fp,OctahedronGeometry:()=>$a,OneFactor:()=>qd,OneMinusConstantAlphaFactor:()=>ap,OneMinusConstantColorFactor:()=>ip,OneMinusDstAlphaFactor:()=>Qd,OneMinusDstColorFactor:()=>ep,OneMinusSrcAlphaFactor:()=>Jd,OneMinusSrcColorFactor:()=>Kd,OrthographicCamera:()=>hi,PCFShadowMap:()=>ds,PCFSoftShadowMap:()=>kd,PMREMGenerator:()=>gl,Path:()=>Br,PerspectiveCamera:()=>mt,Plane:()=>Nn,PlaneGeometry:()=>hn,PlaneHelper:()=>ph,PointLight:()=>jr,PointLightHelper:()=>ah,Points:()=>Nr,PointsMaterial:()=>Zi,PolarGridHelper:()=>lh,PolyhedronGeometry:()=>Ai,PositionalAudio:()=>Hc,PropertyBinding:()=>ot,PropertyMixer:()=>Ko,QuadraticBezierCurve:()=>Ya,QuadraticBezierCurve3:()=>Ja,Quaternion:()=>bt,QuaternionKeyframeTrack:()=>Tn,QuaternionLinearInterpolant:()=>No,R11_EAC_Format:()=>Yh,RED_GREEN_RGTC2_Format:()=>vu,RED_RGTC1_Format:()=>gu,REVISION:()=>Ud,RG11_EAC_Format:()=>Zh,RGBADepthPacking:()=>eg,RGBAFormat:()=>Ht,RGBAIntegerFormat:()=>Gh,RGBA_ASTC_10x10_Format:()=>hu,RGBA_ASTC_10x5_Format:()=>ou,RGBA_ASTC_10x6_Format:()=>lu,RGBA_ASTC_10x8_Format:()=>cu,RGBA_ASTC_12x10_Format:()=>uu,RGBA_ASTC_12x12_Format:()=>du,RGBA_ASTC_4x4_Format:()=>$h,RGBA_ASTC_5x4_Format:()=>eu,RGBA_ASTC_5x5_Format:()=>tu,RGBA_ASTC_6x5_Format:()=>nu,RGBA_ASTC_6x6_Format:()=>iu,RGBA_ASTC_8x5_Format:()=>ru,RGBA_ASTC_8x6_Format:()=>au,RGBA_ASTC_8x8_Format:()=>su,RGBA_BPTC_Format:()=>pu,RGBA_ETC2_EAC_Format:()=>Kh,RGBA_PVRTC_2BPPV1_Format:()=>Wh,RGBA_PVRTC_4BPPV1_Format:()=>jh,RGBA_S3TC_DXT1_Format:()=>ol,RGBA_S3TC_DXT3_Format:()=>ll,RGBA_S3TC_DXT5_Format:()=>cl,RGBDepthPacking:()=>tg,RGBFormat:()=>up,RGBIntegerFormat:()=>Ym,RGB_BPTC_SIGNED_Format:()=>fu,RGB_BPTC_UNSIGNED_Format:()=>mu,RGB_ETC1_Format:()=>qh,RGB_ETC2_Format:()=>Xh,RGB_PVRTC_2BPPV1_Format:()=>Hh,RGB_PVRTC_4BPPV1_Format:()=>Vh,RGB_S3TC_DXT1_Format:()=>sl,RGDepthPacking:()=>ng,RGFormat:()=>Qr,RGIntegerFormat:()=>zh,RawShaderMaterial:()=>ts,Ray:()=>Ti,Raycaster:()=>Zc,RectAreaLight:()=>ko,RedFormat:()=>al,RedIntegerFormat:()=>fs,ReinhardToneMapping:()=>Ph,RenderTarget:()=>ka,RenderTarget3D:()=>qc,RepeatWrapping:()=>oi,ReplaceStencilOp:()=>og,ReverseSubtractEquation:()=>Vd,RingGeometry:()=>xo,SIGNED_R11_EAC_Format:()=>Jh,SIGNED_RED_GREEN_RGTC2_Format:()=>_u,SIGNED_RED_RGTC1_Format:()=>bu,SIGNED_RG11_EAC_Format:()=>Qh,SRGBColorSpace:()=>xt,SRGBTransfer:()=>ct,Scene:()=>Ir,ShaderChunk:()=>Ze,ShaderLib:()=>Xn,ShaderMaterial:()=>St,ShadowMaterial:()=>Eo,Shape:()=>si,ShapeGeometry:()=>yo,ShapePath:()=>gh,ShapeUtils:()=>Mn,ShortType:()=>Oh,Skeleton:()=>Dr,SkeletonHelper:()=>Zo,SkinnedMesh:()=>Lr,Source:()=>On,Sphere:()=>Et,SphereGeometry:()=>es,Spherical:()=>$c,SphericalHarmonics3:()=>cs,SplineCurve:()=>Za,SpotLight:()=>Hr,SpotLightHelper:()=>rh,Sprite:()=>$s,SpriteMaterial:()=>Va,SrcAlphaFactor:()=>Yd,SrcAlphaSaturateFactor:()=>tp,SrcColorFactor:()=>Xd,StaticCopyUsage:()=>Eg,StaticDrawUsage:()=>Na,StaticReadUsage:()=>Sg,StereoCamera:()=>Gc,StreamCopyUsage:()=>Rg,StreamDrawUsage:()=>Mg,StreamReadUsage:()=>wg,StringKeyframeTrack:()=>ai,SubtractEquation:()=>Gd,SubtractiveBlending:()=>xh,TOUCH:()=>Gm,TangentSpaceNormalMap:()=>pp,TetrahedronGeometry:()=>Mo,Texture:()=>vt,TextureLoader:()=>ls,TextureUtils:()=>vh,Timer:()=>qo,TimestampQuery:()=>Pg,TorusGeometry:()=>So,TorusKnotGeometry:()=>To,Triangle:()=>Un,TriangleFanDrawMode:()=>$r,TriangleStripDrawMode:()=>ms,TrianglesDrawMode:()=>yu,TubeGeometry:()=>zr,UVMapping:()=>$o,Uint16BufferAttribute:()=>za,Uint32BufferAttribute:()=>Ga,Uint8BufferAttribute:()=>Sc,Uint8ClampedBufferAttribute:()=>Tc,Uniform:()=>Xc,UniformsGroup:()=>Kc,UniformsLib:()=>Se,UniformsUtils:()=>Tp,UnsignedByteType:()=>un,UnsignedInt101111Type:()=>kh,UnsignedInt248Type:()=>Zr,UnsignedInt5999Type:()=>Bh,UnsignedIntType:()=>qn,UnsignedShort4444Type:()=>il,UnsignedShort5551Type:()=>rl,UnsignedShortType:()=>Jr,VSMShadowMap:()=>qr,Vector2:()=>le,Vector3:()=>L,Vector4:()=>ut,VectorKeyframeTrack:()=>wn,VideoFrameTexture:()=>Pc,VideoTexture:()=>io,WebGL3DRenderTarget:()=>yc,WebGLArrayRenderTarget:()=>xc,WebGLCoordinateSystem:()=>kn,WebGLCubeRenderTarget:()=>bl,WebGLRenderTarget:()=>Yt,WebGLRenderer:()=>vl,WebGLUtils:()=>x0,WebGPUCoordinateSystem:()=>Ki,WebXRController:()=>Pr,WireframeGeometry:()=>wo,WrapAroundEnding:()=>Da,ZeroCurvatureEnding:()=>Hi,ZeroFactor:()=>Wd,ZeroSlopeEnding:()=>ji,ZeroStencilOp:()=>sg,createCanvasElement:()=>yp,error:()=>Ie,getConsoleFunction:()=>Ug,log:()=>Oa,setConsoleFunction:()=>Ng,warn:()=>xe,warnOnce:()=>Ba});var Ud="183",zm={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Gm={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Od=0,_h=1,Bd=2,Vm=3,Hm=0,ds=1,kd=2,qr=3,Ci=0,rn=1,an=2,Wn=0,ps=1,Xr=2,xh=3,yh=4,zd=5,jm=6,Kr=100,Gd=101,Vd=102,Hd=103,jd=104,Wd=200,qd=201,Xd=202,Kd=203,Yd=204,Jd=205,Zd=206,Qd=207,$d=208,ep=209,tp=210,np=211,ip=212,rp=213,ap=214,Mh=0,Sh=1,Th=2,Qo=3,wh=4,Eh=5,Ah=6,Rh=7,sp=0,op=1,lp=2,An=0,Ch=1,Ph=2,Ih=3,Lh=4,Dh=5,Fh=6,Nh=7,vc="attached",cp="detached",$o=300,Pi=301,er=302,tr=303,el=304,nr=306,oi=1e3,en=1001,Wi=1002,Ut=1003,tl=1004,Wm=1004,ir=1005,qm=1005,lt=1006,Yr=1007,Xm=1007,vn=1008,Km=1008,un=1009,Uh=1010,Oh=1011,Jr=1012,nl=1013,qn=1014,Ft=1015,Vt=1016,il=1017,rl=1018,Zr=1020,Bh=35902,kh=35899,hp=1021,up=1022,Ht=1023,Ii=1026,rr=1027,al=1028,fs=1029,Qr=1030,zh=1031,Ym=1032,Gh=1033,sl=33776,ol=33777,ll=33778,cl=33779,Vh=35840,Hh=35841,jh=35842,Wh=35843,qh=36196,Xh=37492,Kh=37496,Yh=37488,Jh=37489,Zh=37490,Qh=37491,$h=37808,eu=37809,tu=37810,nu=37811,iu=37812,ru=37813,au=37814,su=37815,ou=37816,lu=37817,cu=37818,hu=37819,uu=37820,du=37821,pu=36492,fu=36494,mu=36495,gu=36283,bu=36284,vu=36285,_u=36286,Jm=2200,Zm=2201,Qm=2202,qi=2300,Xi=2301,qs=2302,_c=2303,Hi=2400,ji=2401,Da=2402,dp=2500,xu=2501,yu=0,ms=1,$r=2,$m=3200,eg=3201,tg=3202,ng=3203,pp=0,fp=1,ar="",xt="srgb",At="srgb-linear",Fa="linear",ct="srgb",ig="",rg="rg",ag="ga",sg=0,Vi=7680,og=7681,lg=7682,cg=7683,hg=34055,ug=34056,dg=5386,pg=512,fg=513,mg=514,gg=515,bg=516,vg=517,_g=518,xg=519,mp=512,gp=513,bp=514,hl=515,vp=516,_p=517,ul=518,xp=519,Na=35044,yg=35048,Mg=35040,Sg=35045,Tg=35049,wg=35041,Eg=35046,Ag=35050,Rg=35042,Cg="100",Mu="300 es",kn=2e3,Ki=2001,Pg={COMPUTE:"compute",RENDER:"render"},Ig={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Lg={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Dg={TEXTURE_COMPARE:"depthTextureCompare"},W0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Ia(a,e){return new W0[a](e)}function Fg(a){return ArrayBuffer.isView(a)&&!(a instanceof DataView)}function Ua(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function yp(){let a=Ua("canvas");return a.style.display="block",a}var Lf={},Yi=null;function Ng(a){Yi=a}function Ug(){return Yi}function Oa(...a){let e="THREE."+a.shift();Yi?Yi("log",e,...a):console.log(e,...a)}function Og(a){let e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function xe(...a){let e="THREE."+(a=Og(a)).shift();if(Yi)Yi("warn",e,...a);else{let t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function Ie(...a){let e="THREE."+(a=Og(a)).shift();if(Yi)Yi("error",e,...a);else{let t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function Ba(...a){let e=a.join(" ");e in Lf||(Lf[e]=!0,xe(...a))}function Bg(a,e,t){return new Promise(function(n,i){setTimeout(function r(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:i();break;case a.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var kg={[Mh]:1,[Th]:6,[wh]:7,[Qo]:5,[Sh]:0,[Ah]:2,[Rh]:4,[Eh]:3},mn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Df=1234567,wr=Math.PI/180,Er=180/Math.PI;function fn(){let a=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Wt[255&a]+Wt[a>>8&255]+Wt[a>>16&255]+Wt[a>>24&255]+"-"+Wt[255&e]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[63&t|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[255&n]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Be(a,e,t){return Math.max(e,Math.min(t,a))}function Td(a,e){return(a%e+e)%e}function Xs(a,e,t){return(1-t)*a+t*e}function Qt(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function Ke(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(4294967295*a);case Uint16Array:return Math.round(65535*a);case Uint8Array:return Math.round(255*a);case Int32Array:return Math.round(2147483647*a);case Int16Array:return Math.round(32767*a);case Int8Array:return Math.round(127*a);default:throw new Error("Invalid component type.")}}var Li={DEG2RAD:wr,RAD2DEG:Er,generateUUID:fn,clamp:Be,euclideanModulo:Td,mapLinear:function(a,e,t,n,i){return n+(a-e)*(i-n)/(t-e)},inverseLerp:function(a,e,t){return a!==e?(t-a)/(e-a):0},lerp:Xs,damp:function(a,e,t,n){return Xs(a,e,1-Math.exp(-t*n))},pingpong:function(a,e=1){return e-Math.abs(Td(a,2*e)-e)},smoothstep:function(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e))*a*(3-2*a)},smootherstep:function(a,e,t){return a<=e?0:a>=t?1:(a=(a-e)/(t-e))*a*a*(a*(6*a-15)+10)},randInt:function(a,e){return a+Math.floor(Math.random()*(e-a+1))},randFloat:function(a,e){return a+Math.random()*(e-a)},randFloatSpread:function(a){return a*(.5-Math.random())},seededRandom:function(a){a!==void 0&&(Df=a);let e=Df+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296},degToRad:function(a){return a*wr},radToDeg:function(a){return a*Er},isPowerOfTwo:function(a){return!(a&a-1)&&a!==0},ceilPowerOfTwo:function(a){return Math.pow(2,Math.ceil(Math.log(a)/Math.LN2))},floorPowerOfTwo:function(a){return Math.pow(2,Math.floor(Math.log(a)/Math.LN2))},setQuaternionFromProperEuler:function(a,e,t,n,i){let r=Math.cos,s=Math.sin,o=r(t/2),l=s(t/2),c=r((e+n)/2),h=s((e+n)/2),u=r((e-n)/2),d=s((e-n)/2),p=r((n-e)/2),f=s((n-e)/2);switch(i){case"XYX":a.set(o*h,l*u,l*d,o*c);break;case"YZY":a.set(l*d,o*h,l*u,o*c);break;case"ZXZ":a.set(l*u,l*d,o*h,o*c);break;case"XZX":a.set(o*h,l*f,l*p,o*c);break;case"YXY":a.set(l*p,o*h,l*f,o*c);break;case"ZYZ":a.set(l*f,l*p,o*h,o*c);break;default:xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}},normalize:Ke,denormalize:Qt},le=class a{constructor(e=0,t=0){a.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[s+0],p=r[s+1],f=r[s+2],m=r[s+3];if(u!==m||l!==d||c!==p||h!==f){let v=l*d+c*p+h*f+u*m;v<0&&(d=-d,p=-p,f=-f,m=-m,v=-v);let b=1-o;if(v<.9995){let g=Math.acos(v),_=Math.sin(g);b=Math.sin(b*g)/_,l=l*b+d*(o=Math.sin(o*g)/_),c=c*b+p*o,h=h*b+f*o,u=u*b+m*o}else{l=l*b+d*o,c=c*b+p*o,h=h*b+f*o,u=u*b+m*o;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,s){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[s],d=r[s+1],p=r[s+2],f=r[s+3];return e[t]=o*f+h*u+l*p-c*d,e[t+1]=l*f+h*d+c*u-o*p,e[t+2]=c*f+h*p+o*d-l*u,e[t+3]=h*f-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),p=l(i/2),f=l(r/2);switch(s){case"XYZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"YXZ":this._x=d*h*u+c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"ZXY":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u-d*p*f;break;case"ZYX":this._x=d*h*u-c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u+d*p*f;break;case"YZX":this._x=d*h*u+c*p*f,this._y=c*p*u+d*h*f,this._z=c*h*f-d*p*u,this._w=c*h*u-d*p*f;break;case"XZY":this._x=d*h*u-c*p*f,this._y=c*p*u-d*h*f,this._z=c*h*f+d*p*u,this._w=c*h*u+d*p*f;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],s=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(s-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(s-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Be(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,s=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+s*o+i*c-r*l,this._y=i*h+s*l+r*o-n*c,this._z=r*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,s=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,s=-s,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class a{constructor(e=0,t=0,n=0){a.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*i-o*n),h=2*(o*t-r*i),u=2*(r*n-s*t);return this.x=t+l*c+s*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,s=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Be(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new L,Ff=new bt,Ve=class a{constructor(e,t,n,i,r,s,o,l,c){a.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,l,c)}set(e,t,n,i,r,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],f=n[8],m=i[0],v=i[3],b=i[6],g=i[1],_=i[4],x=i[7],M=i[2],y=i[5],P=i[8];return r[0]=s*m+o*g+l*M,r[3]=s*v+o*_+l*y,r[6]=s*b+o*x+l*P,r[1]=c*m+h*g+u*M,r[4]=c*v+h*_+u*y,r[7]=c*b+h*x+u*P,r[2]=d*m+p*g+f*M,r[5]=d*v+p*_+f*y,r[8]=d*b+p*x+f*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*s*h-t*o*c-n*r*h+n*o*l+i*r*c-i*s*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*r,p=c*r-s*l,f=t*u+n*d+i*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=u*m,e[1]=(i*c-h*n)*m,e[2]=(o*n-i*s)*m,e[3]=d*m,e[4]=(h*t-i*l)*m,e[5]=(i*r-o*t)*m,e[6]=p*m,e[7]=(n*l-c*t)*m,e[8]=(s*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,s,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*s+c*o)+s+e,-i*c,i*l,-i*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Gu.makeScale(e,t)),this}rotate(e){return this.premultiply(Gu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gu=new Ve,Nf=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uf=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q0(){let a={enabled:!0,workingColorSpace:At,spaces:{},convert:function(i,r,s){return this.enabled!==!1&&r!==s&&r&&s&&(this.spaces[r].transfer===ct&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===ct&&(i.r=La(i.r),i.g=La(i.g),i.b=La(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Fa:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ba("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ba("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return a.define({[At]:{primaries:e,whitePoint:n,transfer:Fa,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:ct,toXYZ:Nf,fromXYZ:Uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),a}var et=q0();function Mi(a){return a<.04045?.0773993808*a:Math.pow(.9478672986*a+.0521327014,2.4)}function La(a){return a<.0031308?12.92*a:1.055*Math.pow(a,.41666)-.055}var da,Js=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{da===void 0&&(da=Ua("canvas")),da.width=e.width,da.height=e.height;let i=da.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=da}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=255*Mi(r[s]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Mi(t[n]/255)):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},X0=0,On=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=fn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(Vu(i[s].image)):r.push(Vu(i[s]))}else r=Vu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vu(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?Js.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var K0=0,Hu=new L,vt=class a extends mn{constructor(e=a.DEFAULT_IMAGE,t=a.DEFAULT_MAPPING,n=1001,i=1001,r=1006,s=1008,o=1023,l=1009,c=a.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=fn(),this.name="",this.source=new On(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:xe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$o)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case oi:e.x=e.x-Math.floor(e.x);break;case en:e.x=e.x<0?0:1;break;case Wi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case oi:e.y=e.y-Math.floor(e.y);break;case en:e.y=e.y<0?0:1;break;case Wi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vt.DEFAULT_IMAGE=null,vt.DEFAULT_MAPPING=$o,vt.DEFAULT_ANISOTROPY=1;var ut=class a{constructor(e=0,t=0,n=0,i=1){a.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*t+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*t+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*t+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],f=l[9],m=l[2],v=l[6],b=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(f-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(f+v)<.1&&Math.abs(c+p+b-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,M=(b+1)/2,y=(h+d)/4,P=(u+m)/4,I=(f+v)/4;return _>x&&_>M?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=y/n,r=P/n):x>M?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=y/i,r=I/i):M<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(M),n=P/r,i=I/r),this.set(n,i,r,t),this}let g=Math.sqrt((v-f)*(v-f)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-f)/g,this.y=(u-m)/g,this.z=(d-h)/g,this.w=Math.acos((c+p+b-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Be(this.x,e.x,t.x),this.y=Be(this.y,e.y,t.y),this.z=Be(this.z,e.z,t.z),this.w=Be(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Be(this.x,e,t),this.y=Be(this.y,e,t),this.z=Be(this.z,e,t),this.w=Be(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Be(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends mn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:lt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let i={width:e,height:t,depth:n.depth},r=new vt(i),s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:lt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new On(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yt=class extends ka{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ar=class extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xc=class extends Yt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Ar(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Rr=class extends vt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=en,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yc=class extends Yt{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new Rr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Le=class a{constructor(e,t,n,i,r,s,o,l,c,h,u,d,p,f,m,v){a.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,s,o,l,c,h,u,d,p,f,m,v)}set(e,t,n,i,r,s,o,l,c,h,u,d,p,f,m,v){let b=this.elements;return b[0]=e,b[4]=t,b[8]=n,b[12]=i,b[1]=r,b[5]=s,b[9]=o,b[13]=l,b[2]=c,b[6]=h,b[10]=u,b[14]=d,b[3]=p,b[7]=f,b[11]=m,b[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new a().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,i=1/pa.setFromMatrixColumn(e,0).length(),r=1/pa.setFromMatrixColumn(e,1).length(),s=1/pa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=s*h,p=s*u,f=o*h,m=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+f*c,t[5]=d-m*c,t[9]=-o*l,t[2]=m-d*c,t[6]=f+p*c,t[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,f=c*h,m=c*u;t[0]=d+m*o,t[4]=f*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*h,t[9]=-o,t[2]=p*o-f,t[6]=m+d*o,t[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,f=c*h,m=c*u;t[0]=d-m*o,t[4]=-s*u,t[8]=f+p*o,t[1]=p+f*o,t[5]=s*h,t[9]=m-d*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,f=o*h,m=o*u;t[0]=l*h,t[4]=f*c-p,t[8]=d*c+m,t[1]=l*u,t[5]=m*c+d,t[9]=p*c-f,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,f=o*l,m=o*c;t[0]=l*h,t[4]=m-d*u,t[8]=f*u+p,t[1]=u,t[5]=s*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+f,t[10]=d-m*u}else if(e.order==="XZY"){let d=s*l,p=s*c,f=o*l,m=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+m,t[5]=s*h,t[9]=p*u-f,t[2]=f*u-p,t[6]=o*h,t[10]=m*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y0,e,J0)}lookAt(e,t,n){let i=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),Ni.crossVectors(n,dn),Ni.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),Ni.crossVectors(n,dn)),Ni.normalize(),Rl.crossVectors(dn,Ni),i[0]=Ni.x,i[4]=Rl.x,i[8]=dn.x,i[1]=Ni.y,i[5]=Rl.y,i[9]=dn.y,i[2]=Ni.z,i[6]=Rl.z,i[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],f=n[2],m=n[6],v=n[10],b=n[14],g=n[3],_=n[7],x=n[11],M=n[15],y=i[0],P=i[4],I=i[8],E=i[12],N=i[1],S=i[5],D=i[9],B=i[13],U=i[2],V=i[6],z=i[10],q=i[14],ie=i[3],de=i[7],pe=i[11],fe=i[15];return r[0]=s*y+o*N+l*U+c*ie,r[4]=s*P+o*S+l*V+c*de,r[8]=s*I+o*D+l*z+c*pe,r[12]=s*E+o*B+l*q+c*fe,r[1]=h*y+u*N+d*U+p*ie,r[5]=h*P+u*S+d*V+p*de,r[9]=h*I+u*D+d*z+p*pe,r[13]=h*E+u*B+d*q+p*fe,r[2]=f*y+m*N+v*U+b*ie,r[6]=f*P+m*S+v*V+b*de,r[10]=f*I+m*D+v*z+b*pe,r[14]=f*E+m*B+v*q+b*fe,r[3]=g*y+_*N+x*U+M*ie,r[7]=g*P+_*S+x*V+M*de,r[11]=g*I+_*D+x*z+M*pe,r[15]=g*E+_*B+x*q+M*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],f=e[3],m=e[7],v=e[11],b=e[15],g=l*p-c*d,_=o*p-c*u,x=o*d-l*u,M=s*p-c*h,y=s*d-l*h,P=s*u-o*h;return t*(m*g-v*_+b*x)-n*(f*g-v*M+b*y)+i*(f*_-m*M+b*P)-r*(f*x-m*y+v*P)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],f=e[12],m=e[13],v=e[14],b=e[15],g=t*o-n*s,_=t*l-i*s,x=t*c-r*s,M=n*l-i*o,y=n*c-r*o,P=i*c-r*l,I=h*m-u*f,E=h*v-d*f,N=h*b-p*f,S=u*v-d*m,D=u*b-p*m,B=d*b-p*v,U=g*B-_*D+x*S+M*N-y*E+P*I;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(o*B-l*D+c*S)*V,e[1]=(i*D-n*B-r*S)*V,e[2]=(m*P-v*y+b*M)*V,e[3]=(d*y-u*P-p*M)*V,e[4]=(l*N-s*B-c*E)*V,e[5]=(t*B-i*N+r*E)*V,e[6]=(v*x-f*P-b*_)*V,e[7]=(h*P-d*x+p*_)*V,e[8]=(s*D-o*N+c*I)*V,e[9]=(n*N-t*D-r*I)*V,e[10]=(f*y-m*x+b*g)*V,e[11]=(u*x-h*y-p*g)*V,e[12]=(o*E-s*S-l*I)*V,e[13]=(t*S-n*E+i*I)*V,e[14]=(m*_-f*M-v*g)*V,e[15]=(h*M-u*_+d*g)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,s=e.x,o=e.y,l=e.z,c=r*s,h=r*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,s=t._y,o=t._z,l=t._w,c=r+r,h=s+s,u=o+o,d=r*c,p=r*h,f=r*u,m=s*h,v=s*u,b=o*u,g=l*c,_=l*h,x=l*u,M=n.x,y=n.y,P=n.z;return i[0]=(1-(m+b))*M,i[1]=(p+x)*M,i[2]=(f-_)*M,i[3]=0,i[4]=(p-x)*y,i[5]=(1-(d+b))*y,i[6]=(v+g)*y,i[7]=0,i[8]=(f+_)*P,i[9]=(v-g)*P,i[10]=(1-(d+m))*P,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinant();if(r===0)return n.set(1,1,1),t.identity(),this;let s=pa.set(i[0],i[1],i[2]).length(),o=pa.set(i[4],i[5],i[6]).length(),l=pa.set(i[8],i[9],i[10]).length();r<0&&(s=-s),Ln.copy(this);let c=1/s,h=1/o,u=1/l;return Ln.elements[0]*=c,Ln.elements[1]*=c,Ln.elements[2]*=c,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,s,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),f,m;if(l)f=r/(s-r),m=s*r/(s-r);else if(o===kn)f=-(s+r)/(s-r),m=-2*s*r/(s-r);else{if(o!==Ki)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);f=-s/(s-r),m=-s*r/(s-r)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,s,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),f,m;if(l)f=1/(s-r),m=s/(s-r);else if(o===kn)f=-2/(s-r),m=-(s+r)/(s-r);else{if(o!==Ki)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);f=-1/(s-r),m=-r/(s-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},pa=new L,Ln=new Le,Y0=new L(0,0,0),J0=new L(1,1,1),Ni=new L,Rl=new L,dn=new L,Of=new Le,Bf=new bt,ln=class a{constructor(e=0,t=0,n=0,i=a.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Be(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Of.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Of,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Cr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Z0=0,kf=new L,fa=new bt,mi=new Le,Cl=new L,Ds=new L,Q0=new L,$0=new bt,zf=new L(1,0,0),Gf=new L(0,1,0),Vf=new L(0,0,1),Hf={type:"added"},eb={type:"removed"},ma={type:"childadded",child:null},ju={type:"childremoved",child:null},it=class a extends mn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=fn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=a.DEFAULT_UP.clone();let e=new L,t=new ln,n=new bt,i=new L(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ve}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=a.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=a.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.multiply(fa),this}rotateOnWorldAxis(e,t){return fa.setFromAxisAngle(e,t),this.quaternion.premultiply(fa),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(Gf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(Gf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cl.copy(e):Cl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Ds,Cl,this.up):mi.lookAt(Cl,Ds,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),fa.setFromRotationMatrix(mi),this.quaternion.premultiply(fa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hf),ma.child=e,this.dispatchEvent(ma),ma.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eb),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hf),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,e,Q0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,$0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),this.static!==!1&&(i.static=this.static),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),f=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),f.length>0&&(n.nodes=f)}return n.object=i,n;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),e.pivot!==null&&(this.pivot=e.pivot.clone()),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};it.DEFAULT_UP=new L(0,1,0),it.DEFAULT_MATRIX_AUTO_UPDATE=!0,it.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gt=class extends it{constructor(){super(),this.isGroup=!0,this.type="Group"}},tb={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,s=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(let m of e.hand.values()){let v=t.getJointPose(m,n),b=this._getHandJoint(c,m);v!==null&&(b.matrix.fromArray(v.transform.matrix),b.matrix.decompose(b.position,b.rotation,b.scale),b.matrixWorldNeedsUpdate=!0,b.jointRadius=v.radius),b.visible=v!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,f=.005;c.inputState.pinching&&d>p+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tb)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Pl={h:0,s:0,l:0};function Wu(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+6*(e-a)*t:t<.5?e:t<2/3?a+6*(e-a)*(2/3-t):a}var ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=et.workingColorSpace){if(e=Td(e,1),t=Be(t,0,1),n=Be(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,s=2*n-r;this.r=Wu(s,r,e+1/3),this.g=Wu(s,r,e),this.b=Wu(s,r,e-1/3)}return et.colorSpaceToWorking(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:xe("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(r,16),t);xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=zg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return et.workingToColorSpace(qt.copy(this),e),65536*Math.round(Be(255*qt.r,0,255))+256*Math.round(Be(255*qt.g,0,255))+Math.round(Be(255*qt.b,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(qt.copy(this),t);let n=qt.r,i=qt.g,r=qt.b,s=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+s)/2;if(o===s)l=0,c=0;else{let u=s-o;switch(c=h<=.5?u/(s+o):u/(2-s-o),s){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(qt.copy(this),t),e.r=qt.r,e.g=qt.g,e.b=qt.b,e}getStyle(e=xt){et.workingToColorSpace(qt.copy(this),e);let t=qt.r,n=qt.g,i=qt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Pl);let n=Xs(Ui.h,Pl.h,t),i=Xs(Ui.s,Pl.s,t),r=Xs(Ui.l,Pl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qt=new ye;ye.NAMES=zg;var Zs=class a{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=t}clone(){return new a(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Qs=class a{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ye(e),this.near=t,this.far=n}clone(){return new a(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ir=class extends it{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new L,gi=new L,qu=new L,bi=new L,ga=new L,ba=new L,jf=new L,Xu=new L,Ku=new L,Yu=new L,Ju=new ut,Zu=new ut,Qu=new ut,Un=class a{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Dn.subVectors(i,t),gi.subVectors(n,t),qu.subVectors(e,t);let s=Dn.dot(Dn),o=Dn.dot(gi),l=Dn.dot(qu),c=gi.dot(gi),h=gi.dot(qu),u=s*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,f=(s*h-o*l)*d;return r.set(1-p-f,f,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,bi)!==null&&bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,n,i,r,s,o,l){return this.getBarycoord(e,t,n,i,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(s,bi.y),l.addScaledVector(o,bi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,s){return Ju.setScalar(0),Zu.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),Zu.fromBufferAttribute(e,n),Qu.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Ju,r.x),s.addScaledVector(Zu,r.y),s.addScaledVector(Qu,r.z),s}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),gi.subVectors(e,t),Dn.cross(gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),.5*Dn.cross(gi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return a.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return a.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return a.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return a.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return a.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,s,o;ga.subVectors(i,n),ba.subVectors(r,n),Xu.subVectors(e,n);let l=ga.dot(Xu),c=ba.dot(Xu);if(l<=0&&c<=0)return t.copy(n);Ku.subVectors(e,i);let h=ga.dot(Ku),u=ba.dot(Ku);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),t.copy(n).addScaledVector(ga,s);Yu.subVectors(e,r);let p=ga.dot(Yu),f=ba.dot(Yu);if(f>=0&&p<=f)return t.copy(r);let m=p*c-l*f;if(m<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(n).addScaledVector(ba,o);let v=h*f-p*u;if(v<=0&&u-h>=0&&p-f>=0)return jf.subVectors(r,i),o=(u-h)/(u-h+(p-f)),t.copy(i).addScaledVector(jf,o);let b=1/(v+m+d);return s=m*b,o=d*b,t.copy(n).addScaledVector(ga,s).addScaledVector(ba,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ct=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Fn):Fn.fromBufferAttribute(r,s),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Il.copy(n.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),Ll.subVectors(this.max,Fs),va.subVectors(e.a,Fs),_a.subVectors(e.b,Fs),xa.subVectors(e.c,Fs),Oi.subVectors(_a,va),Bi.subVectors(xa,_a),dr.subVectors(va,xa);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-dr.z,dr.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,dr.z,0,-dr.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-dr.y,dr.x,0];return!!$u(t,va,_a,xa,Ll)&&(t=[1,0,0,0,1,0,0,0,1],!!$u(t,va,_a,xa,Ll)&&(Dl.crossVectors(Oi,Bi),t=[Dl.x,Dl.y,Dl.z],$u(t,va,_a,xa,Ll)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Fn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vi=[new L,new L,new L,new L,new L,new L,new L,new L],Fn=new L,Il=new Ct,va=new L,_a=new L,xa=new L,Oi=new L,Bi=new L,dr=new L,Fs=new L,Ll=new L,Dl=new L,pr=new L;function $u(a,e,t,n,i){for(let r=0,s=a.length-3;r<=s;r+=3){pr.fromArray(a,r);let o=i.x*Math.abs(pr.x)+i.y*Math.abs(pr.y)+i.z*Math.abs(pr.z),l=e.dot(pr),c=t.dot(pr),h=n.dot(pr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var yi=nb();function nb(){let a=new ArrayBuffer(4),e=new Float32Array(a),t=new Uint32Array(a),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:s,offsetTable:o}}function on(a){Math.abs(a)>65504&&xe("DataUtils.toHalfFloat(): Value out of range."),a=Be(a,-65504,65504),yi.floatView[0]=a;let e=yi.uint32View[0],t=e>>23&511;return yi.baseTable[t]+((8388607&e)>>yi.shiftTable[t])}function js(a){let e=a>>10;return yi.uint32View[0]=yi.mantissaTable[yi.offsetTable[e]+(1023&a)]+yi.exponentTable[e],yi.floatView[0]}var Si=class{static toHalfFloat(e){return on(e)}static fromHalfFloat(e){return js(e)}},Dt=new L,Fl=new le,ib=0,Je=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ib++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Na,this.updateRanges=[],this.gpuType=Ft,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Na&&(e.usage=this.usage),e}},Mc=class extends Je{constructor(e,t,n){super(new Int8Array(e),t,n)}},Sc=class extends Je{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Tc=class extends Je{constructor(e,t,n){super(new Uint8ClampedArray(e),t,n)}},wc=class extends Je{constructor(e,t,n){super(new Int16Array(e),t,n)}},za=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ec=class extends Je{constructor(e,t,n){super(new Int32Array(e),t,n)}},Ga=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ac=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n),this.isFloat16BufferAttribute=!0}getX(e){let t=js(this.array[e*this.itemSize]);return this.normalized&&(t=Qt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=on(t),this}getY(e){let t=js(this.array[e*this.itemSize+1]);return this.normalized&&(t=Qt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=on(t),this}getZ(e){let t=js(this.array[e*this.itemSize+2]);return this.normalized&&(t=Qt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=on(t),this}getW(e){let t=js(this.array[e*this.itemSize+3]);return this.normalized&&(t=Qt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=on(t),this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=on(t),this.array[e+1]=on(n),this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[e+0]=on(t),this.array[e+1]=on(n),this.array[e+2]=on(i),this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[e+0]=on(t),this.array[e+1]=on(n),this.array[e+2]=on(i),this.array[e+3]=on(r),this}},Ee=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},rb=new Ct,Ns=new L,ed=new L,Et=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rb.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);let t=Ns.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Ns,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(ed)),this.expandByPoint(Ns.copy(e.center).sub(ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ab=0,yn=new Le,td=new it,ya=new L,pn=new Ct,Us=new Ct,zt=new L,Fe=class a extends mn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ab++}),this.uuid=fn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new((function(t){for(let n=t.length-1;n>=0;--n)if(t[n]>=65535)return!0;return!1})(e)?Ga:za)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return td.lookAt(e),td.updateMatrix(),this.applyMatrix4(td.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ya).negate(),this.translate(ya.x,ya.y,ya.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new L,1/0);if(e){let n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,s=t.length;r<s;r++){let o=t[r];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(pn.min,Us.min),pn.expandByPoint(zt),zt.addVectors(pn.max,Us.max),pn.expandByPoint(zt)):(pn.expandByPoint(Us.min),pn.expandByPoint(Us.max))}pn.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(zt));if(t)for(let r=0,s=t.length;r<s;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(ya.fromBufferAttribute(e,c),zt.add(ya)),i=Math.max(i,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new L,l[I]=new L;let c=new L,h=new L,u=new L,d=new le,p=new le,f=new le,m=new L,v=new L;function b(I,E,N){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,N),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,E),f.fromBufferAttribute(r,N),h.sub(c),u.sub(c),p.sub(d),f.sub(d);let S=1/(p.x*f.y-f.x*p.y);isFinite(S)&&(m.copy(h).multiplyScalar(f.y).addScaledVector(u,-p.y).multiplyScalar(S),v.copy(u).multiplyScalar(p.x).addScaledVector(h,-f.x).multiplyScalar(S),o[I].add(m),o[E].add(m),o[N].add(m),l[I].add(v),l[E].add(v),l[N].add(v))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let I=0,E=g.length;I<E;++I){let N=g[I],S=N.start;for(let D=S,B=S+N.count;D<B;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new L,x=new L,M=new L,y=new L;function P(I){M.fromBufferAttribute(i,I),y.copy(M);let E=o[I];_.copy(E),_.sub(M.multiplyScalar(M.dot(E))).normalize(),x.crossVectors(y,E);let N=x.dot(l[I])<0?-1:1;s.setXYZW(I,_.x,_.y,_.z,N)}for(let I=0,E=g.length;I<E;++I){let N=g[I],S=N.start;for(let D=S,B=S+N.count;D<B;D+=3)P(e.getX(D+0)),P(e.getX(D+1)),P(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,s=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let f=e.getX(d+0),m=e.getX(d+1),v=e.getX(d+2);i.fromBufferAttribute(t,f),r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),h.subVectors(s,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),s.fromBufferAttribute(t,d+2),h.subVectors(s,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,f=0;for(let m=0,v=l.length;m<v;m++){p=o.isInterleavedBufferAttribute?l[m]*o.data.stride+o.offset:l[m]*h;for(let b=0;b<h;b++)d[f++]=c[p++]}return new Je(d,h,u)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new a,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Na,this.updateRanges=[],this.version=0,this.uuid=fn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Zt=new L,zn=class a{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Qt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Je(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new a(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ma,sb=0,Mt=class extends mn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sb++}),this.uuid=fn(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vi,this.stencilZFail=Vi,this.stencilZPass=Vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){xe(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:xe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Va=class extends Mt{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Os=new L,Sa=new L,Ta=new L,wa=new le,Bs=new le,Gg=new Le,Nl=new L,ks=new L,Ul=new L,Wf=new le,nd=new le,qf=new le,$s=class extends it{constructor(e=new Va){if(super(),this.isSprite=!0,this.type="Sprite",Ma===void 0){Ma=new Fe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new li(t,5);Ma.setIndex([0,1,2,0,2,3]),Ma.setAttribute("position",new zn(n,3,0,!1)),Ma.setAttribute("uv",new zn(n,2,3,!1))}this.geometry=Ma,this.material=e,this.center=new le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&Ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sa.setFromMatrixScale(this.matrixWorld),Gg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sa.multiplyScalar(-Ta.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let s=this.center;Ol(Nl.set(-.5,-.5,0),Ta,s,Sa,i,r),Ol(ks.set(.5,-.5,0),Ta,s,Sa,i,r),Ol(Ul.set(.5,.5,0),Ta,s,Sa,i,r),Wf.set(0,0),nd.set(1,0),qf.set(1,1);let o=e.ray.intersectTriangle(Nl,ks,Ul,!1,Os);if(o===null&&(Ol(ks.set(-.5,.5,0),Ta,s,Sa,i,r),nd.set(0,1),o=e.ray.intersectTriangle(Nl,Ul,ks,!1,Os),o===null))return;let l=e.ray.origin.distanceTo(Os);l<e.near||l>e.far||t.push({distance:l,point:Os.clone(),uv:Un.getInterpolation(Os,Nl,ks,Ul,Wf,nd,qf,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ol(a,e,t,n,i,r){wa.subVectors(a,t).addScalar(.5).multiply(n),i!==void 0?(Bs.x=r*wa.x-i*wa.y,Bs.y=i*wa.x+r*wa.y):Bs.copy(wa),a.copy(e),a.x+=Bs.x,a.y+=Bs.y,a.applyMatrix4(Gg)}var Bl=new L,Xf=new L,eo=class extends it{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,i=t.length;n<i;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let i=this.levels,r;for(r=0;r<i.length&&!(t<i[r].distance);r++);return i.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let i=t.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,i;for(n=1,i=t.length;n<i;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){Bl.setFromMatrixPosition(this.matrixWorld);let n=e.ray.origin.distanceTo(Bl);this.getObjectForDistance(n).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){Bl.setFromMatrixPosition(e.matrixWorld),Xf.setFromMatrixPosition(this.matrixWorld);let n=Bl.distanceTo(Xf)/e.zoom,i,r;for(t[0].object.visible=!0,i=1,r=t.length;i<r;i++){let s=t[i].distance;if(t[i].object.visible&&(s-=s*t[i].hysteresis),!(n>=s))break;t[i-1].object.visible=!1,t[i].object.visible=!0}for(this._currentLevel=i-1;i<r;i++)t[i].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let i=0,r=n.length;i<r;i++){let s=n[i];t.object.levels.push({object:s.object.uuid,distance:s.distance,hysteresis:s.hysteresis})}return t}},_i=new L,id=new L,kl=new L,ki=new L,rd=new L,zl=new L,ad=new L,Ti=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){id.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(id);let r=.5*e.distanceTo(t),s=-this.direction.dot(kl),o=ki.dot(this.direction),l=-ki.dot(kl),c=ki.lengthSq(),h=Math.abs(1-s*s),u,d,p,f;if(h>0)if(u=s*l-o,d=s*o-l,f=r*h,u>=0)if(d>=-f)if(d<=f){let m=1/h;u*=m,d*=m,p=u*(u+s*d+2*o)+d*(s*u+d+2*l)+c}else d=r,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-f?(u=Math.max(0,-(-s*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=f?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(s*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=s>0?-r:r,u=Math.max(0,-(s*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(id).addScaledVector(kl,d),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),i=_i.dot(_i)-n*n,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,s,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),n>s||r>i?null:((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,i,r){rd.subVectors(t,e),zl.subVectors(n,e),ad.crossVectors(rd,zl);let s,o=this.direction.dot(ad);if(o>0){if(i)return null;s=1}else{if(!(o<0))return null;s=-1,o=-o}ki.subVectors(this.origin,e);let l=s*this.direction.dot(zl.crossVectors(ki,zl));if(l<0)return null;let c=s*this.direction.dot(rd.cross(ki));if(c<0||l+c>o)return null;let h=-s*ki.dot(ad);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pt=class extends Mt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Kf=new Le,fr=new Ti,Gl=new Et,Yf=new L,Vl=new L,Hl=new L,jl=new L,sd=new L,Wl=new L,Jf=new L,ql=new L,$e=class extends it{constructor(e=new Fe,t=new pt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Wl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(sd.fromBufferAttribute(u,e),s?Wl.addScaledVector(sd,h):Wl.addScaledVector(sd.sub(t),h))}t.add(Wl)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Gl.copy(n.boundingSphere),Gl.applyMatrix4(r),fr.copy(e.ray).recast(e.near),Gl.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Gl,Yf)===null||fr.origin.distanceToSquared(Yf)>(e.far-e.near)**2))return;Kf.copy(r).invert(),fr.copy(e.ray).applyMatrix4(Kf),n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,fr)}}_computeIntersections(e,t,n){let i,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let f=0,m=d.length;f<m;f++){let v=d[f],b=s[v.materialIndex];for(let g=Math.max(v.start,p.start),_=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));g<_;g+=3)i=Xl(this,b,e,n,c,h,u,o.getX(g),o.getX(g+1),o.getX(g+2)),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),m=Math.min(o.count,p.start+p.count);f<m;f+=3)i=Xl(this,s,e,n,c,h,u,o.getX(f),o.getX(f+1),o.getX(f+2)),i&&(i.faceIndex=Math.floor(f/3),t.push(i));else if(l!==void 0)if(Array.isArray(s))for(let f=0,m=d.length;f<m;f++){let v=d[f],b=s[v.materialIndex];for(let g=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));g<_;g+=3)i=Xl(this,b,e,n,c,h,u,g,g+1,g+2),i&&(i.faceIndex=Math.floor(g/3),i.face.materialIndex=v.materialIndex,t.push(i))}else for(let f=Math.max(0,p.start),m=Math.min(l.count,p.start+p.count);f<m;f+=3)i=Xl(this,s,e,n,c,h,u,f,f+1,f+2),i&&(i.faceIndex=Math.floor(f/3),t.push(i))}};function Xl(a,e,t,n,i,r,s,o,l,c){a.getVertexPosition(o,Vl),a.getVertexPosition(l,Hl),a.getVertexPosition(c,jl);let h=(function(u,d,p,f,m,v,b,g){let _;if(_=d.side===1?f.intersectTriangle(b,v,m,!0,g):f.intersectTriangle(m,v,b,d.side===0,g),_===null)return null;ql.copy(g),ql.applyMatrix4(u.matrixWorld);let x=p.ray.origin.distanceTo(ql);return x<p.near||x>p.far?null:{distance:x,point:ql.clone(),object:u}})(a,e,t,n,Vl,Hl,jl,Jf);if(h){let u=new L;Un.getBarycoord(Jf,Vl,Hl,jl,u),i&&(h.uv=Un.getInterpolatedAttribute(i,o,l,c,u,new le)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,u,new le)),s&&(h.normal=Un.getInterpolatedAttribute(s,o,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};Un.getNormal(Vl,Hl,jl,d.normal),h.face=d,h.barycoord=u}return h}var Zf=new L,Qf=new ut,$f=new ut,ob=new L,em=new Le,Kl=new L,od=new Et,tm=new Le,ld=new Ti,Lr=class extends $e{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=vc,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ct),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingBox.expandByPoint(Kl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Et),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Kl),this.boundingSphere.expandByPoint(Kl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),od.copy(this.boundingSphere),od.applyMatrix4(i),e.ray.intersectsSphere(od)!==!1&&(tm.copy(i).invert(),ld.copy(e.ray).applyMatrix4(tm),this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1||this._computeIntersections(e,t,ld)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===vc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cp?this.bindMatrixInverse.copy(this.bindMatrix).invert():xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Qf.fromBufferAttribute(i.attributes.skinIndex,e),$f.fromBufferAttribute(i.attributes.skinWeight,e),Zf.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let s=$f.getComponent(r);if(s!==0){let o=Qf.getComponent(r);em.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(ob.copy(Zf).applyMatrix4(em),s)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ji=class extends it{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kt=class extends vt{constructor(e=null,t=1,n=1,i,r,s,o,l,c=1003,h=1003,u,d){super(null,s,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},nm=new Le,lb=new Le,Dr=class a{constructor(e=[],t=[]){this.uuid=fn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(16*e.length),t.length===0)this.calculateInverses();else if(e.length!==t.length){xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,s=e.length;r<s;r++){let o=e[r]?e[r].matrixWorld:lb;nm.multiplyMatrices(o,t[r]),nm.toArray(n,16*r)}i!==null&&(i.needsUpdate=!0)}clone(){return new a(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(4*this.bones.length);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Kt(t,e,e,Ht,Ft);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],s=t[r];s===void 0&&(xe("Skeleton: No bone found with UUID:",r),s=new Ji),this.bones.push(s),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let s=t[i];e.bones.push(s.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Sn=class extends Je{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ea=new Le,im=new Le,Yl=[],rm=new Ct,cb=new Le,zs=new $e,Gs=new Et,ci=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(16*n),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,cb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ct),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ea),rm.copy(e.boundingBox).applyMatrix4(Ea),this.boundingBox.union(rm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Et),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ea),Gs.copy(e.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let s=0;s<n.length;s++)n[s]=i[r+s]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ea),im.multiplyMatrices(n,Ea),zs.matrixWorld=im,zs.raycast(e,Yl);for(let s=0,o=Yl.length;s<o;s++){let l=Yl[s];l.instanceId=r,l.object=this,t.push(l)}Yl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,16*e)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Kt(new Float32Array(i*this.count),i,this.count,al,Ft));let r=this.morphTexture.source.data.data,s=0;for(let c=0;c<n.length;c++)s+=n[c];let o=this.geometry.morphTargetsRelative?1:1-s,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cd=new L,hb=new L,ub=new Ve,Nn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=cd.subVectors(n,t).cross(hb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(cd),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ub.getNormalMatrix(e),i=this.coplanarPoint(cd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},mr=new Et,db=new le(.5,.5),Jl=new L,wi=class{constructor(e=new Nn,t=new Nn,n=new Nn,i=new Nn,r=new Nn,s=new Nn){this.planes=[e,t,n,i,r,s]}set(e,t,n,i,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],f=r[8],m=r[9],v=r[10],b=r[11],g=r[12],_=r[13],x=r[14],M=r[15];if(i[0].setComponents(c-s,p-h,b-f,M-g).normalize(),i[1].setComponents(c+s,p+h,b+f,M+g).normalize(),i[2].setComponents(c+o,p+u,b+m,M+_).normalize(),i[3].setComponents(c-o,p-u,b-m,M-_).normalize(),n)i[4].setComponents(l,d,v,x).normalize(),i[5].setComponents(c-l,p-d,b-v,M-x).normalize();else if(i[4].setComponents(c-l,p-d,b-v,M-x).normalize(),t===kn)i[5].setComponents(c+l,p+d,b+v,M+x).normalize();else{if(t!==Ki)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,d,v,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(e){mr.center.set(0,0,0);let t=db.distanceTo(e.center);return mr.radius=.7071067811865476+t,mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Jl.x=i.normal.x>0?e.max.x:e.min.x,Jl.y=i.normal.y>0?e.max.y:e.min.y,Jl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Jl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ti=new Le,ni=new wi,to=class a{constructor(){this.coordinateSystem=kn}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ni.setFromProjectionMatrix(ti,i.coordinateSystem,i.reversedDepth),ni.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ni.setFromProjectionMatrix(ti,i.coordinateSystem,i.reversedDepth),ni.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ni.setFromProjectionMatrix(ti,i.coordinateSystem,i.reversedDepth),ni.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ni.setFromProjectionMatrix(ti,i.coordinateSystem,i.reversedDepth),ni.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let n=0;n<t.cameras.length;n++){let i=t.cameras[n];if(ti.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),ni.setFromProjectionMatrix(ti,i.coordinateSystem,i.reversedDepth),ni.containsPoint(e))return!0}return!1}clone(){return new a}};function hd(a,e){return a-e}function pb(a,e){return a.z-e.z}function fb(a,e){return e.z-a.z}var wd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,s=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];s.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},sn=new Le,mb=new ye(1,1,1),am=new wi,gb=new to,Zl=new Ct,gr=new Et,Vs=new L,sm=new L,bb=new L,ud=new wd,Xt=new $e,Ql=[];function vb(a,e,t=0){let n=e.itemSize;if(a.isInterleavedBufferAttribute||a.array.constructor!==e.array.constructor){let i=a.count;for(let r=0;r<i;r++)for(let s=0;s<n;s++)e.setComponent(r+t,s,a.getComponent(r,s))}else e.array.set(a.array,t*n);e.needsUpdate=!0}function br(a,e){if(a.constructor!==e.constructor){let t=Math.min(a.length,e.length);for(let n=0;n<t;n++)e[n]=a[n]}else{let t=Math.min(a.length,e.length);e.set(new a.constructor(a.buffer,0,t))}}var no=class extends $e{constructor(e,t,n=2*t,i){super(new Fe,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(4*this._maxInstanceCount);e=4*Math.ceil(e/4),e=Math.max(e,4);let t=new Float32Array(e*e*4),n=new Kt(t,e,e,Ht,Ft);this._matricesTexture=n}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),n=new Kt(t,e,e,fs,qn);this._indirectTexture=n}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),n=new Kt(t,e,e,Ht,Ft);n.colorSpace=et.workingColorSpace,this._colorsTexture=n}_initializeGeometry(e){let t=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in e.attributes){let s=e.getAttribute(r),{array:o,itemSize:l,normalized:c}=s,h=new o.constructor(n*l),u=new Je(h,l,c);t.setAttribute(r,u)}if(e.getIndex()!==null){let r=n>65535?new Uint32Array(i):new Uint16Array(i);t.setIndex(new Je(r,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in t.attributes){if(!e.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let i=e.getAttribute(n),r=t.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ct);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,sn),this.getBoundingBoxAt(r,Zl).applyMatrix4(sn),e.union(Zl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Et);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let n=0,i=t.length;n<i;n++){if(t[n].active===!1)continue;let r=t[n].geometryIndex;this.getMatrixAt(n,sn),this.getBoundingSphereAt(r,gr).applyMatrix4(sn),e.union(gr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let t={visible:!0,active:!0,geometryIndex:e},n=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(hd),n=this._availableInstanceIds.shift(),this._instanceInfo[n]=t):(n=this._instanceInfo.length,this._instanceInfo.push(t));let i=this._matricesTexture;sn.identity().toArray(i.image.data,16*n),i.needsUpdate=!0;let r=this._colorsTexture;return r&&(mb.toArray(r.image.data,4*n),r.needsUpdate=!0),this._visibilityChanged=!0,n}addGeometry(e,t=-1,n=-1){this._initializeGeometry(e),this._validateGeometry(e);let i={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;i.vertexStart=this._nextVertexStart,i.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let s=e.getIndex();if(s!==null&&(i.indexStart=this._nextIndexStart,i.reservedIndexCount=n===-1?s.count:n),i.indexStart!==-1&&i.indexStart+i.reservedIndexCount>this._maxIndexCount||i.vertexStart+i.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let o;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(hd),o=this._availableGeometryIds.shift(),r[o]=i):(o=this._geometryCount,this._geometryCount++,r.push(i)),this.setGeometryAt(o,e),this._nextIndexStart=i.indexStart+i.reservedIndexCount,this._nextVertexStart=i.vertexStart+i.reservedVertexCount,o}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),s=t.getIndex(),o=this._geometryInfo[e];if(i&&s.count>o.reservedIndexCount||t.attributes.position.count>o.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=o.vertexStart,c=o.reservedVertexCount;o.vertexCount=t.getAttribute("position").count;for(let h in n.attributes){let u=t.getAttribute(h),d=n.getAttribute(h);vb(u,d,l);let p=u.itemSize;for(let f=u.count,m=c;f<m;f++){let v=l+f;for(let b=0;b<p;b++)d.setComponent(v,b,0)}d.needsUpdate=!0,d.addUpdateRange(l*p,c*p)}if(i){let h=o.indexStart,u=o.reservedIndexCount;o.indexCount=t.getIndex().count;for(let d=0;d<s.count;d++)r.setX(h+d,l+s.getX(d));for(let d=s.count,p=u;d<p;d++)r.setX(h+d,l);r.needsUpdate=!0,r.addUpdateRange(h,o.reservedIndexCount)}return o.start=i?o.indexStart:o.vertexStart,o.count=i?o.indexCount:o.vertexCount,o.boundingBox=null,t.boundingBox!==null&&(o.boundingBox=t.boundingBox.clone()),o.boundingSphere=null,t.boundingSphere!==null&&(o.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let n=this._instanceInfo;for(let i=0,r=n.length;i<r;i++)n[i].active&&n[i].geometryIndex===e&&this.deleteInstance(i);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,n=this._geometryInfo,i=n.map((s,o)=>o).sort((s,o)=>n[s].vertexStart-n[o].vertexStart),r=this.geometry;for(let s=0,o=n.length;s<o;s++){let l=i[s],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=c,p=r.index,f=p.array,m=e-u;for(let v=h;v<h+d;v++)f[v]=f[v]+m;p.array.copyWithin(t,h,h+d),p.addUpdateRange(t,d),p.needsUpdate=!0,c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=c,d=r.attributes;for(let p in d){let f=d[p],{array:m,itemSize:v}=f;m.copyWithin(e*v,h*v,(h+u)*v),f.addUpdateRange(e*v,u*v),f.needsUpdate=!0}c.vertexStart=e}e+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=t,this._nextVertexStart=e,this._visibilityChanged=!0,this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingBox===null){let r=new Ct,s=n.index,o=n.attributes.position;for(let l=i.start,c=i.start+i.count;l<c;l++){let h=l;s&&(h=s.getX(h)),r.expandByPoint(Vs.fromBufferAttribute(o,h))}i.boundingBox=r}return t.copy(i.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let n=this.geometry,i=this._geometryInfo[e];if(i.boundingSphere===null){let r=new Et;this.getBoundingBoxAt(e,Zl),Zl.getCenter(r.center);let s=n.index,o=n.attributes.position,l=0;for(let c=i.start,h=i.start+i.count;c<h;c++){let u=c;s&&(u=s.getX(u)),Vs.fromBufferAttribute(o,u),l=Math.max(l,r.center.distanceToSquared(Vs))}r.radius=Math.sqrt(l),i.boundingSphere=r}return t.copy(i.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let n=this._matricesTexture,i=this._matricesTexture.image.data;return t.toArray(i,16*e),n.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,16*e)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,4*e),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,4*e)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t||(this._instanceInfo[e].visible=t,this._visibilityChanged=!0),this}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let n=this._geometryInfo[e];return t.vertexStart=n.vertexStart,t.vertexCount=n.vertexCount,t.reservedVertexCount=n.reservedVertexCount,t.indexStart=n.indexStart,t.indexCount=n.indexCount,t.reservedIndexCount=n.reservedIndexCount,t.start=n.start,t.count=n.count,t}setInstanceCount(e){let t=this._availableInstanceIds,n=this._instanceInfo;for(t.sort(hd);t[t.length-1]===n.length-1;)n.pop(),t.pop();if(e<n.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let i=new Int32Array(e),r=new Int32Array(e);br(this._multiDrawCounts,i),br(this._multiDrawStarts,r),this._multiDrawCounts=i,this._multiDrawStarts=r,this._maxInstanceCount=e;let s=this._indirectTexture,o=this._matricesTexture,l=this._colorsTexture;s.dispose(),this._initIndirectTexture(),br(s.image.data,this._indirectTexture.image.data),o.dispose(),this._initMatricesTexture(),br(o.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),br(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let n=[...this._geometryInfo].filter(s=>s.active);if(Math.max(...n.map(s=>s.vertexStart+s.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(s=>s.indexStart+s.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let i=this.geometry;i.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Fe,this._initializeGeometry(i));let r=this.geometry;i.index&&br(i.index.array,r.index.array);for(let s in i.attributes)br(i.attributes[s].array,r.attributes[s].array)}raycast(e,t){let n=this._instanceInfo,i=this._geometryInfo,r=this.matrixWorld,s=this.geometry;Xt.material=this.material,Xt.geometry.index=s.index,Xt.geometry.attributes=s.attributes,Xt.geometry.boundingBox===null&&(Xt.geometry.boundingBox=new Ct),Xt.geometry.boundingSphere===null&&(Xt.geometry.boundingSphere=new Et);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;let c=n[o].geometryIndex,h=i[c];Xt.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Xt.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Xt.geometry.boundingBox),this.getBoundingSphereAt(c,Xt.geometry.boundingSphere),Xt.raycast(e,Ql);for(let u=0,d=Ql.length;u<d;u++){let p=Ql[u];p.object=this,p.batchId=o,t.push(p)}Ql.length=0}Xt.material=null,Xt.geometry.index=null,Xt.geometry.attributes={},Xt.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let s=i.getIndex(),o=s===null?1:s.array.BYTES_PER_ELEMENT,l=1;r.wireframe&&(l=2,o=i.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,u=this._multiDrawCounts,d=this._geometryInfo,p=this.perObjectFrustumCulled,f=this._indirectTexture,m=f.image.data,v=n.isArrayCamera?gb:am;p&&!n.isArrayCamera&&(sn.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),am.setFromProjectionMatrix(sn,n.coordinateSystem,n.reversedDepth));let b=0;if(this.sortObjects){sn.copy(this.matrixWorld).invert(),Vs.setFromMatrixPosition(n.matrixWorld).applyMatrix4(sn),sm.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(sn);for(let x=0,M=c.length;x<M;x++)if(c[x].visible&&c[x].active){let y=c[x].geometryIndex;this.getMatrixAt(x,sn),this.getBoundingSphereAt(y,gr).applyMatrix4(sn);let P=!1;if(p&&(P=!v.intersectsSphere(gr,n)),!P){let I=d[y],E=bb.subVectors(gr.center,Vs).dot(sm);ud.push(I.start,I.count,E,x)}}let g=ud.list,_=this.customSort;_===null?g.sort(r.transparent?fb:pb):_.call(this,g,n);for(let x=0,M=g.length;x<M;x++){let y=g[x];h[b]=y.start*o*l,u[b]=y.count*l,m[b]=y.index,b++}ud.reset()}else for(let g=0,_=c.length;g<_;g++)if(c[g].visible&&c[g].active){let x=c[g].geometryIndex,M=!1;if(p&&(this.getMatrixAt(g,sn),this.getBoundingSphereAt(x,gr).applyMatrix4(sn),M=!v.intersectsSphere(gr,n)),!M){let y=d[x];h[b]=y.start*o*l,u[b]=y.count*l,m[b]=g,b++}}f.needsUpdate=!0,this._multiDrawCount=b,this._visibilityChanged=!1}onBeforeShadow(e,t,n,i,r,s){this.onBeforeRender(e,null,i,r,s)}},Nt=class extends Mt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Rc=new L,Cc=new L,om=new Le,Hs=new Ti,$l=new Et,dd=new L,lm=new L,gn=class extends it{constructor(e=new Fe,t=new Nt){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Rc.fromBufferAttribute(t,i-1),Cc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Rc.distanceTo(Cc);e.setAttribute("lineDistance",new Ee(n,1))}else xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(i),$l.radius+=r,e.ray.intersectsSphere($l)===!1)return;om.copy(i).invert(),Hs.copy(e.ray).applyMatrix4(om);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let f=d,m=p-1;f<m;f+=c){let v=h.getX(f),b=h.getX(f+1),g=ec(this,e,Hs,l,v,b,f);g&&t.push(g)}if(this.isLineLoop){let f=h.getX(p-1),m=h.getX(d),v=ec(this,e,Hs,l,f,m,p-1);v&&t.push(v)}}else{let d=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let f=d,m=p-1;f<m;f+=c){let v=ec(this,e,Hs,l,f,f+1,f);v&&t.push(v)}if(this.isLineLoop){let f=ec(this,e,Hs,l,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function ec(a,e,t,n,i,r,s){let o=a.geometry.attributes.position;if(Rc.fromBufferAttribute(o,i),Cc.fromBufferAttribute(o,r),t.distanceSqToSegment(Rc,Cc,dd,lm)>n)return;dd.applyMatrix4(a.matrixWorld);let l=e.ray.origin.distanceTo(dd);return l<e.near||l>e.far?void 0:{distance:l,point:lm.clone().applyMatrix4(a.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:a}}var cm=new L,hm=new L,jt=class extends gn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)cm.fromBufferAttribute(t,i),hm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+cm.distanceTo(hm);e.setAttribute("lineDistance",new Ee(n,1))}else xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fr=class extends gn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Zi=class extends Mt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ye(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},um=new Le,Ed=new Ti,tc=new Et,nc=new L,Nr=class extends it{constructor(e=new Fe,t=new Zi){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tc.copy(n.boundingSphere),tc.applyMatrix4(i),tc.radius+=r,e.ray.intersectsSphere(tc)===!1)return;um.copy(i).invert(),Ed.copy(e.ray).applyMatrix4(um);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null)for(let u=Math.max(0,s.start),d=Math.min(c.count,s.start+s.count);u<d;u++){let p=c.getX(u);nc.fromBufferAttribute(h,p),dm(nc,p,l,i,e,t,this)}else for(let u=Math.max(0,s.start),d=Math.min(h.count,s.start+s.count);u<d;u++)nc.fromBufferAttribute(h,u),dm(nc,u,l,i,e,t,this)}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let s=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=i}}}}};function dm(a,e,t,n,i,r,s){let o=Ed.distanceSqToPoint(a);if(o<t){let l=new L;Ed.closestPointToPoint(a,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var io=class extends vt{constructor(e,t,n,i,r=1006,s=1006,o,l,c){super(e,t,n,i,r,s,o,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;"requestVideoFrameCallback"in e&&(this._requestVideoFrameCallbackId=e.requestVideoFrameCallback(function u(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=e.requestVideoFrameCallback(u)}))}clone(){return new this.constructor(this.image).copy(this)}update(){let e=this.image;!("requestVideoFrameCallback"in e)&&e.readyState>=e.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},Pc=class extends io{constructor(e,t,n,i,r,s,o,l){super({},e,t,n,i,r,s,o,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(e){this.image=e,this.needsUpdate=!0}},Ic=class extends vt{constructor(e,t){super({width:e,height:t}),this.isFramebufferTexture=!0,this.magFilter=Ut,this.minFilter=Ut,this.generateMipmaps=!1,this.needsUpdate=!0}},Ur=class extends vt{constructor(e,t,n,i,r,s,o,l,c,h,u,d){super(null,s,o,l,c,h,i,r,u,d),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}},Lc=class extends Ur{constructor(e,t,n,i,r,s){super(e,t,n,r,s),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=en,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Dc=class extends Ur{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,Pi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}},Qi=class extends vt{constructor(e=[],t=301,n,i,r,s,o,l,c,h){super(e,t,n,i,r,s,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ha=class extends vt{constructor(e,t,n,i,r,s,o,l,c){super(e,t,n,i,r,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ei=class extends vt{constructor(e,t,n=1014,i,r,s,o=1003,l=1003,c,h=1026,u=1){if(h!==Ii&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,r,s,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new On(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ro=class extends Ei{constructor(e,t=1014,n=301,i,r,s=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ja=class extends vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tn=class a extends Fe{constructor(e=1,t=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;function f(m,v,b,g,_,x,M,y,P,I,E){let N=x/P,S=M/I,D=x/2,B=M/2,U=y/2,V=P+1,z=I+1,q=0,ie=0,de=new L;for(let pe=0;pe<z;pe++){let fe=pe*S-B;for(let K=0;K<V;K++){let X=K*N-D;de[m]=X*g,de[v]=fe*_,de[b]=U,c.push(de.x,de.y,de.z),de[m]=0,de[v]=0,de[b]=y>0?1:-1,h.push(de.x,de.y,de.z),u.push(K/P),u.push(1-pe/I),q+=1}}for(let pe=0;pe<I;pe++)for(let fe=0;fe<P;fe++){let K=d+fe+V*pe,X=d+fe+V*(pe+1),ne=d+(fe+1)+V*(pe+1),ae=d+(fe+1)+V*pe;l.push(K,X,ae),l.push(X,ne,ae),ie+=6}o.addGroup(p,ie,E),p+=ie,d+=q}f("z","y","x",-1,-1,n,t,e,s,r,0),f("z","y","x",1,-1,n,t,-e,s,r,1),f("x","z","y",1,1,e,n,t,i,s,2),f("x","z","y",1,-1,e,n,-t,i,s,3),f("x","y","z",1,-1,e,t,n,i,r,4),f("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ao=class a extends Fe{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let s=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,f=2*n+r,m=i+1,v=new L,b=new L;for(let g=0;g<=f;g++){let _=0,x=0,M=0,y=0;if(g<=n){let E=g/n,N=E*Math.PI/2;x=-h-e*Math.cos(N),M=e*Math.sin(N),y=-e*Math.cos(N),_=E*u}else if(g<=n+r){let E=(g-n)/r;x=E*t-h,M=e,y=0,_=u+E*d}else{let E=(g-n-r)/n,N=E*Math.PI/2;x=h+e*Math.sin(N),M=e*Math.cos(N),y=e*Math.sin(N),_=u+d+E*u}let P=Math.max(0,Math.min(1,_/p)),I=0;g===0?I=.5/i:g===f&&(I=-.5/i);for(let E=0;E<=i;E++){let N=E/i,S=N*Math.PI*2,D=Math.sin(S),B=Math.cos(S);b.x=-M*B,b.y=x,b.z=M*D,o.push(b.x,b.y,b.z),v.set(-M*B,y,M*D),v.normalize(),l.push(v.x,v.y,v.z),c.push(N+I,P)}if(g>0){let E=(g-1)*m;for(let N=0;N<i;N++){let S=E+N,D=E+N+1,B=g*m+N,U=g*m+N+1;s.push(S,D,B),s.push(D,U,B)}}}this.setIndex(s),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(l,3)),this.setAttribute("uv",new Ee(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},so=class a extends Fe{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],s=[],o=[],l=[],c=new L,h=new le;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[d]/e+1)/2,h.y=(s[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ee(s,3)),this.setAttribute("normal",new Ee(o,3)),this.setAttribute("uv",new Ee(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Wa=class a extends Fe{constructor(e=1,t=1,n=1,i=32,r=1,s=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],f=0,m=[],v=n/2,b=0;function g(_){let x=f,M=new le,y=new L,P=0,I=_===!0?e:t,E=_===!0?1:-1;for(let S=1;S<=i;S++)u.push(0,v*E,0),d.push(0,E,0),p.push(.5,.5),f++;let N=f;for(let S=0;S<=i;S++){let D=S/i*l+o,B=Math.cos(D),U=Math.sin(D);y.x=I*U,y.y=v*E,y.z=I*B,u.push(y.x,y.y,y.z),d.push(0,E,0),M.x=.5*B+.5,M.y=.5*U*E+.5,p.push(M.x,M.y),f++}for(let S=0;S<i;S++){let D=x+S,B=N+S;_===!0?h.push(B,B+1,D):h.push(B+1,B,D),P+=3}c.addGroup(b,P,_===!0?1:2),b+=P}(function(){let _=new L,x=new L,M=0,y=(t-e)/n;for(let P=0;P<=r;P++){let I=[],E=P/r,N=E*(t-e)+e;for(let S=0;S<=i;S++){let D=S/i,B=D*l+o,U=Math.sin(B),V=Math.cos(B);x.x=N*U,x.y=-E*n+v,x.z=N*V,u.push(x.x,x.y,x.z),_.set(U,y,V).normalize(),d.push(_.x,_.y,_.z),p.push(D,1-E),I.push(f++)}m.push(I)}for(let P=0;P<i;P++)for(let I=0;I<r;I++){let E=m[I][P],N=m[I+1][P],S=m[I+1][P+1],D=m[I][P+1];(e>0||I!==0)&&(h.push(E,N,D),M+=3),(t>0||I!==r-1)&&(h.push(N,S,D),M+=3)}c.addGroup(b,M,0),b+=M})(),s===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},qa=class a extends Wa{constructor(e=1,t=1,n=32,i=1,r=!1,s=0,o=2*Math.PI){super(0,e,t,n,i,r,s,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:s,thetaLength:o}}static fromJSON(e){return new a(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ai=class a extends Fe{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],s=[];function o(p,f,m,v){let b=v+1,g=[];for(let _=0;_<=b;_++){g[_]=[];let x=p.clone().lerp(m,_/b),M=f.clone().lerp(m,_/b),y=b-_;for(let P=0;P<=y;P++)g[_][P]=P===0&&_===b?x:x.clone().lerp(M,P/y)}for(let _=0;_<b;_++)for(let x=0;x<2*(b-_)-1;x++){let M=Math.floor(x/2);x%2==0?(l(g[_][M+1]),l(g[_+1][M]),l(g[_][M])):(l(g[_][M+1]),l(g[_+1][M+1]),l(g[_+1][M]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,f){let m=3*p;f.x=e[m+0],f.y=e[m+1],f.z=e[m+2]}function h(p,f,m,v){v<0&&p.x===1&&(s[f]=p.x-1),m.x===0&&m.z===0&&(s[f]=v/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let f=new L,m=new L,v=new L;for(let b=0;b<t.length;b+=3)c(t[b+0],f),c(t[b+1],m),c(t[b+2],v),o(f,m,v,p)})(i),(function(p){let f=new L;for(let m=0;m<r.length;m+=3)f.x=r[m+0],f.y=r[m+1],f.z=r[m+2],f.normalize().multiplyScalar(p),r[m+0]=f.x,r[m+1]=f.y,r[m+2]=f.z})(n),(function(){let p=new L;for(let f=0;f<r.length;f+=3){p.x=r[f+0],p.y=r[f+1],p.z=r[f+2];let m=u(p)/2/Math.PI+.5,v=d(p)/Math.PI+.5;s.push(m,1-v)}(function(){let f=new L,m=new L,v=new L,b=new L,g=new le,_=new le,x=new le;for(let M=0,y=0;M<r.length;M+=9,y+=6){f.set(r[M+0],r[M+1],r[M+2]),m.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),g.set(s[y+0],s[y+1]),_.set(s[y+2],s[y+3]),x.set(s[y+4],s[y+5]),b.copy(f).add(m).add(v).divideScalar(3);let P=u(b);h(g,y+0,f,P),h(_,y+2,m,P),h(x,y+4,v,P)}})(),(function(){for(let f=0;f<s.length;f+=6){let m=s[f+0],v=s[f+2],b=s[f+4],g=Math.max(m,v,b),_=Math.min(m,v,b);g>.9&&_<.1&&(m<.2&&(s[f+0]+=1),v<.2&&(s[f+2]+=1),b<.2&&(s[f+4]+=1))}})()})(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.vertices,e.indices,e.radius,e.detail)}},oo=class a extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},ic=new L,rc=new L,pd=new L,ac=new Un,lo=class extends Fe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(wr*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let f=0;f<l;f+=3){s?(c[0]=s.getX(f),c[1]=s.getX(f+1),c[2]=s.getX(f+2)):(c[0]=f,c[1]=f+1,c[2]=f+2);let{a:m,b:v,c:b}=ac;if(m.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),b.fromBufferAttribute(o,c[2]),ac.getNormal(pd),u[0]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[1]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[2]=`${Math.round(b.x*i)},${Math.round(b.y*i)},${Math.round(b.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let g=0;g<3;g++){let _=(g+1)%3,x=u[g],M=u[_],y=ac[h[g]],P=ac[h[_]],I=`${x}_${M}`,E=`${M}_${x}`;E in d&&d[E]?(pd.dot(d[E].normal)<=r&&(p.push(y.x,y.y,y.z),p.push(P.x,P.y,P.z)),d[E]=null):I in d||(d[I]={index0:c[g],index1:c[_],normal:pd.clone()})}}for(let f in d)if(d[f]){let{index0:m,index1:v}=d[f];ic.fromBufferAttribute(o,m),rc.fromBufferAttribute(o,v),p.push(ic.x,ic.y,ic.z),p.push(rc.x,rc.y,rc.z)}this.setAttribute("position",new Ee(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let s=1;s<=e;s++)n=this.getPoint(s/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,s;s=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-s,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===s)return i/(r-1);let h=n[i];return(i+(s-h)/(n[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let s=this.getPoint(i),o=this.getPoint(r),l=t||(s.isVector2?new le:new L);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,i=[],r=[],s=[],o=new L,l=new Le;for(let p=0;p<=e;p++){let f=p/e;i[p]=this.getTangentAt(f,new L)}r[0]=new L,s[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),s[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),s[p]=s[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(Be(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,f))}s[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Be(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(i[f],p*f)),s[f].crossVectors(i[f],r[f])}return{tangents:i,normals:r,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Or=class extends cn{constructor(e=0,t=0,n=1,i=1,r=0,s=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,s=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=s?0:i),this.aClockwise!==!0||s||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},co=class extends Or{constructor(e,t,n,i,r,s){super(e,t,n,n,i,r,s),this.isArcCurve=!0,this.type="ArcCurve"}};function Mp(){let a=0,e=0,t=0,n=0;function i(r,s,o,l){a=r,e=o,t=-3*r+3*s-2*o-l,n=2*r-2*s+o+l}return{initCatmullRom:function(r,s,o,l,c){i(s,o,c*(o-r),c*(l-s))},initNonuniformCatmullRom:function(r,s,o,l,c,h,u){let d=(s-r)/c-(o-r)/(c+h)+(o-s)/h,p=(o-s)/h-(l-s)/(h+u)+(l-o)/u;d*=h,p*=h,i(s,o,d,p)},calc:function(r){let s=r*r;return a+e*r+t*s+n*(s*r)}}}var sc=new L,fd=new Mp,md=new Mp,gd=new Mp,Ri=class extends cn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){let n=t,i=this.points,r=i.length,s=(r-(this.closed?0:1))*e,o,l,c=Math.floor(s),h=s-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=i[(c-1)%r]:(sc.subVectors(i[0],i[1]).add(i[0]),o=sc);let u=i[c%r],d=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(sc.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=sc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,f=Math.pow(o.distanceToSquared(u),p),m=Math.pow(u.distanceToSquared(d),p),v=Math.pow(d.distanceToSquared(l),p);m<1e-4&&(m=1),f<1e-4&&(f=m),v<1e-4&&(v=m),fd.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,f,m,v),md.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,f,m,v),gd.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,f,m,v)}else this.curveType==="catmullrom"&&(fd.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),md.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),gd.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(fd.calc(h),md.calc(h),gd.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pm(a,e,t,n,i){let r=.5*(n-e),s=.5*(i-t),o=a*a;return(2*t-2*n+r+s)*(a*o)+(-3*t+3*n-2*r-s)*o+r*a+t}function Ks(a,e,t,n){return(function(i,r){let s=1-i;return s*s*r})(a,e)+(function(i,r){return 2*(1-i)*i*r})(a,t)+(function(i,r){return i*i*r})(a,n)}function Ys(a,e,t,n,i){return(function(r,s){let o=1-r;return o*o*o*s})(a,e)+(function(r,s){let o=1-r;return 3*o*o*r*s})(a,t)+(function(r,s){return 3*(1-r)*r*r*s})(a,n)+(function(r,s){return r*r*r*s})(a,i)}var Xa=class extends cn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(Ys(e,i.x,r.x,s.x,o.x),Ys(e,i.y,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ho=class extends cn{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,s=this.v2,o=this.v3;return n.set(Ys(e,i.x,r.x,s.x,o.x),Ys(e,i.y,r.y,s.y,o.y),Ys(e,i.z,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends cn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uo=class extends cn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends cn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Ks(e,i.x,r.x,s.x),Ks(e,i.y,r.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends cn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,i=this.v0,r=this.v1,s=this.v2;return n.set(Ks(e,i.x,r.x,s.x),Ks(e,i.y,r.y,s.y),Ks(e,i.z,r.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Za=class extends cn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,s=Math.floor(r),o=r-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],u=i[s>i.length-3?i.length-1:s+2];return n.set(pm(o,l.x,c.x,h.x,u.x),pm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:co,CatmullRomCurve3:Ri,CubicBezierCurve:Xa,CubicBezierCurve3:ho,EllipseCurve:Or,LineCurve:Ka,LineCurve3:uo,QuadraticBezierCurve:Ya,QuadraticBezierCurve3:Ja,SplineCurve:Za}),po=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let s=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let s=r[i],o=s.isEllipseCurve?2*e:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Fc[i.type]().fromJSON(i))}return this}},Br=class extends po{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ka(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ya(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,s){let o=new Xa(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,s));return this.curves.push(o),this.currentPoint.set(r,s),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Za(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,s){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,s),this}absarc(e,t,n,i,r,s){return this.absellipse(e,t,n,n,i,r,s),this}ellipse(e,t,n,i,r,s,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,s,o,l),this}absellipse(e,t,n,i,r,s,o,l){let c=new Or(e,t,n,i,r,s,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},si=class extends Br{constructor(e){super(e),this.uuid=fn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Br().fromJSON(i))}return this}};function _b(a,e,t=2){let n=e&&e.length,i=n?e[0]*t:a.length,r=fm(a,0,i,t,!0),s=[];if(!r||r.next===r.prev)return s;let o,l,c;if(n&&(r=(function(h,u,d,p){let f=[];for(let m=0,v=u.length;m<v;m++){let b=fm(h,u[m]*p,m<v-1?u[m+1]*p:h.length,p,!1);b===b.next&&(b.steiner=!0),f.push(Ab(b))}f.sort(Tb);for(let m=0;m<f.length;m++)d=wb(f[m],d);return d})(a,e,r,t)),a.length>80*t){o=a[0],l=a[1];let h=o,u=l;for(let d=t;d<i;d+=t){let p=a[d],f=a[d+1];p<o&&(o=p),f<l&&(l=f),p>h&&(h=p),f>u&&(u=f)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return fo(r,s,t,o,l,c,0),s}function fm(a,e,t,n,i){let r;if(i===(function(s,o,l,c){let h=0;for(let u=o,d=l-c;u<l;u+=c)h+=(s[d]-s[u])*(s[u+1]+s[d+1]),d=u;return h})(a,e,t,n)>0)for(let s=e;s<t;s+=n)r=mm(s/n|0,a[s],a[s+1],r);else for(let s=t-n;s>=e;s-=n)r=mm(s/n|0,a[s],a[s+1],r);return r&&Qa(r,r.next)&&(go(r),r=r.next),r}function kr(a,e){if(!a)return a;e||(e=a);let t,n=a;do if(t=!1,n.steiner||!Qa(n,n.next)&&yt(n.prev,n,n.next)!==0)n=n.next;else{if(go(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function fo(a,e,t,n,i,r,s){if(!a)return;!s&&r&&(function(l,c,h,u){let d=l;do d.z===0&&(d.z=Ad(d.x,d.y,c,h,u)),d.prevZ=d.prev,d.nextZ=d.next,d=d.next;while(d!==l);d.prevZ.nextZ=null,d.prevZ=null,(function(p){let f,m=1;do{let v,b=p;p=null;let g=null;for(f=0;b;){f++;let _=b,x=0;for(let y=0;y<m&&(x++,_=_.nextZ,_);y++);let M=m;for(;x>0||M>0&&_;)x!==0&&(M===0||!_||b.z<=_.z)?(v=b,b=b.nextZ,x--):(v=_,_=_.nextZ,M--),g?g.nextZ=v:p=v,v.prevZ=g,g=v;b=_}g.nextZ=null,m*=2}while(f>1)})(d)})(a,n,i,r);let o=a;for(;a.prev!==a.next;){let l=a.prev,c=a.next;if(r?yb(a,n,i,r):xb(a))e.push(l.i,a.i,c.i),go(a),a=c.next,o=c.next;else if((a=c)===o){s?s===1?fo(a=Mb(kr(a),e),e,t,n,i,r,2):s===2&&Sb(a,e,t,n,i,r):fo(kr(a),e,t,n,i,r,1);break}}}function xb(a){let e=a.prev,t=a,n=a.next;if(yt(e,t,n)>=0)return!1;let i=e.x,r=t.x,s=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,s),u=Math.min(o,l,c),d=Math.max(i,r,s),p=Math.max(o,l,c),f=n.next;for(;f!==e;){if(f.x>=h&&f.x<=d&&f.y>=u&&f.y<=p&&Ws(i,o,r,l,s,c,f.x,f.y)&&yt(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function yb(a,e,t,n){let i=a.prev,r=a,s=a.next;if(yt(i,r,s)>=0)return!1;let o=i.x,l=r.x,c=s.x,h=i.y,u=r.y,d=s.y,p=Math.min(o,l,c),f=Math.min(h,u,d),m=Math.max(o,l,c),v=Math.max(h,u,d),b=Ad(p,f,e,t,n),g=Ad(m,v,e,t,n),_=a.prevZ,x=a.nextZ;for(;_&&_.z>=b&&x&&x.z<=g;){if(_.x>=p&&_.x<=m&&_.y>=f&&_.y<=v&&_!==i&&_!==s&&Ws(o,h,l,u,c,d,_.x,_.y)&&yt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=m&&x.y>=f&&x.y<=v&&x!==i&&x!==s&&Ws(o,h,l,u,c,d,x.x,x.y)&&yt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=b;){if(_.x>=p&&_.x<=m&&_.y>=f&&_.y<=v&&_!==i&&_!==s&&Ws(o,h,l,u,c,d,_.x,_.y)&&yt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=g;){if(x.x>=p&&x.x<=m&&x.y>=f&&x.y<=v&&x!==i&&x!==s&&Ws(o,h,l,u,c,d,x.x,x.y)&&yt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Mb(a,e){let t=a;do{let n=t.prev,i=t.next.next;!Qa(n,i)&&Hg(n,t,t.next,i)&&mo(n,i)&&mo(i,n)&&(e.push(n.i,t.i,i.i),go(t),go(t.next),t=a=i),t=t.next}while(t!==a);return kr(t)}function Sb(a,e,t,n,i,r){let s=a;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Rb(s,o)){let l=jg(s,o);return s=kr(s,s.next),l=kr(l,l.next),fo(s,e,t,n,i,r,0),void fo(l,e,t,n,i,r,0)}o=o.next}s=s.next}while(s!==a)}function Tb(a,e){let t=a.x-e.x;return t===0&&(t=a.y-e.y,t===0)&&(t=(a.next.y-a.y)/(a.next.x-a.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function wb(a,e){let t=(function(i,r){let s=r,o=i.x,l=i.y,c,h=-1/0;if(Qa(i,s))return s;do{if(Qa(i,s.next))return s.next;if(l<=s.y&&l>=s.next.y&&s.next.y!==s.y){let m=s.x+(l-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(m<=o&&m>h&&(h=m,c=s.x<s.next.x?s:s.next,m===o))return c}s=s.next}while(s!==r);if(!c)return null;let u=c,d=c.x,p=c.y,f=1/0;s=c;do{if(o>=s.x&&s.x>=d&&o!==s.x&&Vg(l<p?o:h,l,d,p,l<p?h:o,l,s.x,s.y)){let m=Math.abs(l-s.y)/(o-s.x);mo(s,i)&&(m<f||m===f&&(s.x>c.x||s.x===c.x&&Eb(c,s)))&&(c=s,f=m)}s=s.next}while(s!==u);return c})(a,e);if(!t)return e;let n=jg(t,a);return kr(n,n.next),kr(t,t.next)}function Eb(a,e){return yt(a.prev,a,e.prev)<0&&yt(e.next,a,a.next)<0}function Ad(a,e,t,n,i){return(a=1431655765&((a=858993459&((a=252645135&((a=16711935&((a=(a-t)*i|0)|a<<8))|a<<4))|a<<2))|a<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Ab(a){let e=a,t=a;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==a);return t}function Vg(a,e,t,n,i,r,s,o){return(i-s)*(e-o)>=(a-s)*(r-o)&&(a-s)*(n-o)>=(t-s)*(e-o)&&(t-s)*(r-o)>=(i-s)*(n-o)}function Ws(a,e,t,n,i,r,s,o){return!(a===s&&e===o)&&Vg(a,e,t,n,i,r,s,o)}function Rb(a,e){return a.next.i!==e.i&&a.prev.i!==e.i&&!(function(t,n){let i=t;do{if(i.i!==t.i&&i.next.i!==t.i&&i.i!==n.i&&i.next.i!==n.i&&Hg(i,i.next,t,n))return!0;i=i.next}while(i!==t);return!1})(a,e)&&(mo(a,e)&&mo(e,a)&&(function(t,n){let i=t,r=!1,s=(t.x+n.x)/2,o=(t.y+n.y)/2;do i.y>o!=i.next.y>o&&i.next.y!==i.y&&s<(i.next.x-i.x)*(o-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==t);return r})(a,e)&&(yt(a.prev,a,e.prev)||yt(a,e.prev,e))||Qa(a,e)&&yt(a.prev,a,a.next)>0&&yt(e.prev,e,e.next)>0)}function yt(a,e,t){return(e.y-a.y)*(t.x-e.x)-(e.x-a.x)*(t.y-e.y)}function Qa(a,e){return a.x===e.x&&a.y===e.y}function Hg(a,e,t,n){let i=lc(yt(a,e,t)),r=lc(yt(a,e,n)),s=lc(yt(t,n,a)),o=lc(yt(t,n,e));return i!==r&&s!==o||!(i!==0||!oc(a,t,e))||!(r!==0||!oc(a,n,e))||!(s!==0||!oc(t,a,n))||!(o!==0||!oc(t,e,n))}function oc(a,e,t){return e.x<=Math.max(a.x,t.x)&&e.x>=Math.min(a.x,t.x)&&e.y<=Math.max(a.y,t.y)&&e.y>=Math.min(a.y,t.y)}function lc(a){return a>0?1:a<0?-1:0}function mo(a,e){return yt(a.prev,a,a.next)<0?yt(a,e,a.next)>=0&&yt(a,a.prev,e)>=0:yt(a,e,a.prev)<0||yt(a,a.next,e)<0}function jg(a,e){let t=Rd(a.i,a.x,a.y),n=Rd(e.i,e.x,e.y),i=a.next,r=e.prev;return a.next=e,e.prev=a,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function mm(a,e,t,n){let i=Rd(a,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function go(a){a.next.prev=a.prev,a.prev.next=a.next,a.prevZ&&(a.prevZ.nextZ=a.nextZ),a.nextZ&&(a.nextZ.prevZ=a.prevZ)}function Rd(a,e,t){return{i:a,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var Cd=class{static triangulate(e,t,n=2){return _b(e,t,n)}},Mn=class a{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return a.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];gm(e),bm(n,e);let s=e.length;t.forEach(gm);for(let l=0;l<t.length;l++)i.push(s),s+=t[l].length,bm(n,t[l]);let o=Cd.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function gm(a){let e=a.length;e>2&&a[e-1].equals(a[0])&&a.pop()}function bm(a,e){for(let t=0;t<e.length;t++)a.push(e[t].x),a.push(e[t].y)}var bo=class a extends Fe{constructor(e=new si([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++)s(e[o]);function s(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:p-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,b=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:Cb,_,x,M,y,P,I=!1;if(b){_=b.getSpacedPoints(h),I=!0,d=!1;let k=!!b.isCatmullRomCurve3&&b.closed;x=b.computeFrenetFrames(h,k),M=new L,y=new L,P=new L}d||(v=0,p=0,f=0,m=0);let E=o.extractPoints(c),N=E.shape,S=E.holes;if(!Mn.isClockWise(N)){N=N.reverse();for(let k=0,w=S.length;k<w;k++){let F=S[k];Mn.isClockWise(F)&&(S[k]=F.reverse())}}function D(k){let w=10000000000000001e-36,F=k[0];for(let H=1;H<=k.length;H++){let j=H%k.length,ee=k[j],te=ee.x-F.x,Q=ee.y-F.y,ce=te*te+Q*Q,re=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(F.x),Math.abs(F.y));ce<=w*re*re?(k.splice(j,1),H--):F=ee}}D(N),S.forEach(D);let B=S.length,U=N;for(let k=0;k<B;k++){let w=S[k];N=N.concat(w)}function V(k,w,F){return w||Ie("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(w,F)}let z=N.length;function q(k,w,F){let H,j,ee,te=k.x-w.x,Q=k.y-w.y,ce=F.x-k.x,re=F.y-k.y,he=te*te+Q*Q,ue=te*re-Q*ce;if(Math.abs(ue)>Number.EPSILON){let be=Math.sqrt(he),Ne=Math.sqrt(ce*ce+re*re),Ge=w.x-Q/be,at=w.y+te/be,De=((F.x-re/Ne-Ge)*re-(F.y+ce/Ne-at)*ce)/(te*re-Q*ce);H=Ge+te*De-k.x,j=at+Q*De-k.y;let Ce=H*H+j*j;if(Ce<=2)return new le(H,j);ee=Math.sqrt(Ce/2)}else{let be=!1;te>Number.EPSILON?ce>Number.EPSILON&&(be=!0):te<-Number.EPSILON?ce<-Number.EPSILON&&(be=!0):Math.sign(Q)===Math.sign(re)&&(be=!0),be?(H=-Q,j=te,ee=Math.sqrt(he)):(H=te,j=Q,ee=Math.sqrt(he/2))}return new le(H/ee,j/ee)}let ie=[];for(let k=0,w=U.length,F=w-1,H=k+1;k<w;k++,F++,H++)F===w&&(F=0),H===w&&(H=0),ie[k]=q(U[k],U[F],U[H]);let de=[],pe,fe,K=ie.concat();for(let k=0,w=B;k<w;k++){let F=S[k];pe=[];for(let H=0,j=F.length,ee=j-1,te=H+1;H<j;H++,ee++,te++)ee===j&&(ee=0),te===j&&(te=0),pe[H]=q(F[H],F[ee],F[te]);de.push(pe),K=K.concat(pe)}if(v===0)fe=Mn.triangulateShape(U,S);else{let k=[],w=[];for(let F=0;F<v;F++){let H=F/v,j=p*Math.cos(H*Math.PI/2),ee=f*Math.sin(H*Math.PI/2)+m;for(let te=0,Q=U.length;te<Q;te++){let ce=V(U[te],ie[te],ee);ve(ce.x,ce.y,-j),H===0&&k.push(ce)}for(let te=0,Q=B;te<Q;te++){let ce=S[te];pe=de[te];let re=[];for(let he=0,ue=ce.length;he<ue;he++){let be=V(ce[he],pe[he],ee);ve(be.x,be.y,-j),H===0&&re.push(be)}H===0&&w.push(re)}}fe=Mn.triangulateShape(k,w)}let X=fe.length,ne=f+m;for(let k=0;k<z;k++){let w=d?V(N[k],K[k],ne):N[k];I?(y.copy(x.normals[0]).multiplyScalar(w.x),M.copy(x.binormals[0]).multiplyScalar(w.y),P.copy(_[0]).add(y).add(M),ve(P.x,P.y,P.z)):ve(w.x,w.y,0)}for(let k=1;k<=h;k++)for(let w=0;w<z;w++){let F=d?V(N[w],K[w],ne):N[w];I?(y.copy(x.normals[k]).multiplyScalar(F.x),M.copy(x.binormals[k]).multiplyScalar(F.y),P.copy(_[k]).add(y).add(M),ve(P.x,P.y,P.z)):ve(F.x,F.y,u/h*k)}for(let k=v-1;k>=0;k--){let w=k/v,F=p*Math.cos(w*Math.PI/2),H=f*Math.sin(w*Math.PI/2)+m;for(let j=0,ee=U.length;j<ee;j++){let te=V(U[j],ie[j],H);ve(te.x,te.y,u+F)}for(let j=0,ee=S.length;j<ee;j++){let te=S[j];pe=de[j];for(let Q=0,ce=te.length;Q<ce;Q++){let re=V(te[Q],pe[Q],H);I?ve(re.x,re.y+_[h-1].y,_[h-1].x+F):ve(re.x,re.y,u+F)}}}function ae(k,w){let F=k.length;for(;--F>=0;){let H=F,j=F-1;j<0&&(j=k.length-1);for(let ee=0,te=h+2*v;ee<te;ee++){let Q=z*ee,ce=z*(ee+1);R(w+H+Q,w+j+Q,w+j+ce,w+H+ce)}}}function ve(k,w,F){l.push(k),l.push(w),l.push(F)}function Re(k,w,F){A(k),A(w),A(F);let H=i.length/3,j=g.generateTopUV(n,i,H-3,H-2,H-1);G(j[0]),G(j[1]),G(j[2])}function R(k,w,F,H){A(k),A(w),A(H),A(w),A(F),A(H);let j=i.length/3,ee=g.generateSideWallUV(n,i,j-6,j-3,j-2,j-1);G(ee[0]),G(ee[1]),G(ee[3]),G(ee[1]),G(ee[2]),G(ee[3])}function A(k){i.push(l[3*k+0]),i.push(l[3*k+1]),i.push(l[3*k+2])}function G(k){r.push(k.x),r.push(k.y)}(function(){let k=i.length/3;if(d){let w=0,F=z*w;for(let H=0;H<X;H++){let j=fe[H];Re(j[2]+F,j[1]+F,j[0]+F)}w=h+2*v,F=z*w;for(let H=0;H<X;H++){let j=fe[H];Re(j[0]+F,j[1]+F,j[2]+F)}}else{for(let w=0;w<X;w++){let F=fe[w];Re(F[2],F[1],F[0])}for(let w=0;w<X;w++){let F=fe[w];Re(F[0]+z*h,F[1]+z*h,F[2]+z*h)}}n.addGroup(k,i.length/3-k,0)})(),(function(){let k=i.length/3,w=0;ae(U,w),w+=U.length;for(let F=0,H=S.length;F<H;F++){let j=S[F];ae(j,w),w+=j.length}n.addGroup(k,i.length/3-k,1)})()}this.setAttribute("position",new Ee(i,3)),this.setAttribute("uv",new Ee(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n,i){if(i.shapes=[],Array.isArray(t))for(let r=0,s=t.length;r<s;r++){let o=t[r];i.shapes.push(o.uuid)}else i.shapes.push(t.uuid);return i.options=Object.assign({},n),n.extrudePath!==void 0&&(i.options.extrudePath=n.extrudePath.toJSON()),i})(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Fc[i.type]().fromJSON(i)),new a(n,e.options)}},Cb={generateTopUV:function(a,e,t,n,i){let r=e[3*t],s=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new le(r,s),new le(o,l),new le(c,h)]},generateSideWallUV:function(a,e,t,n,i,r){let s=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*i],p=e[3*i+1],f=e[3*i+2],m=e[3*r],v=e[3*r+1],b=e[3*r+2];return Math.abs(o-h)<Math.abs(s-c)?[new le(s,1-l),new le(c,1-u),new le(d,1-f),new le(m,1-b)]:[new le(o,1-l),new le(h,1-u),new le(p,1-f),new le(v,1-b)]}},vo=class a extends Ai{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},_o=class a extends Fe{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Be(i,0,2*Math.PI);let r=[],s=[],o=[],l=[],c=[],h=1/t,u=new L,d=new le,p=new L,f=new L,m=new L,v=0,b=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:v=e[g+1].x-e[g].x,b=e[g+1].y-e[g].y,p.x=1*b,p.y=-v,p.z=0*b,m.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(m.x,m.y,m.z);break;default:v=e[g+1].x-e[g].x,b=e[g+1].y-e[g].y,p.x=1*b,p.y=-v,p.z=0*b,f.copy(p),p.x+=m.x,p.y+=m.y,p.z+=m.z,p.normalize(),l.push(p.x,p.y,p.z),m.copy(f)}for(let g=0;g<=t;g++){let _=n+g*h*i,x=Math.sin(_),M=Math.cos(_);for(let y=0;y<=e.length-1;y++){u.x=e[y].x*x,u.y=e[y].y,u.z=e[y].x*M,s.push(u.x,u.y,u.z),d.x=g/t,d.y=y/(e.length-1),o.push(d.x,d.y);let P=l[3*y+0]*x,I=l[3*y+1],E=l[3*y+0]*M;c.push(P,I,E)}}for(let g=0;g<t;g++)for(let _=0;_<e.length-1;_++){let x=_+g*e.length,M=x,y=x+e.length,P=x+e.length+1,I=x+1;r.push(M,y,I),r.push(P,I,y)}this.setIndex(r),this.setAttribute("position",new Ee(s,3)),this.setAttribute("uv",new Ee(o,2)),this.setAttribute("normal",new Ee(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class a extends Ai{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},hn=class a extends Fe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,s=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,p=[],f=[],m=[],v=[];for(let b=0;b<h;b++){let g=b*d-s;for(let _=0;_<c;_++){let x=_*u-r;f.push(x,-g,0),m.push(0,0,1),v.push(_/o),v.push(1-b/l)}}for(let b=0;b<l;b++)for(let g=0;g<o;g++){let _=g+c*b,x=g+c*(b+1),M=g+1+c*(b+1),y=g+1+c*b;p.push(_,x,y),p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.width,e.height,e.widthSegments,e.heightSegments)}},xo=class a extends Fe{constructor(e=.5,t=1,n=32,i=1,r=0,s=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:s},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(i=Math.max(1,i)),p=new L,f=new le;for(let m=0;m<=i;m++){for(let v=0;v<=n;v++){let b=r+v/n*s;p.x=u*Math.cos(b),p.y=u*Math.sin(b),l.push(p.x,p.y,p.z),c.push(0,0,1),f.x=(p.x/t+1)/2,f.y=(p.y/t+1)/2,h.push(f.x,f.y)}u+=d}for(let m=0;m<i;m++){let v=m*(n+1);for(let b=0;b<n;b++){let g=b+v,_=g,x=g+n+1,M=g+n+2,y=g+1;o.push(_,x,y),o.push(x,M,y)}}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},yo=class a extends Fe{constructor(e=new si([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],s=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,d=h.extractPoints(t),p=d.shape,f=d.holes;Mn.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,b=f.length;v<b;v++){let g=f[v];Mn.isClockWise(g)===!0&&(f[v]=g.reverse())}let m=Mn.triangulateShape(p,f);for(let v=0,b=f.length;v<b;v++){let g=f[v];p=p.concat(g)}for(let v=0,b=p.length;v<b;v++){let g=p[v];i.push(g.x,g.y,0),r.push(0,0,1),s.push(g.x,g.y)}for(let v=0,b=m.length;v<b;v++){let g=m[v],_=g[0]+u,x=g[1]+u,M=g[2]+u;n.push(_,x,M),l+=3}}this.setIndex(n),this.setAttribute("position",new Ee(i,3)),this.setAttribute("normal",new Ee(r,3)),this.setAttribute("uv",new Ee(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return(function(t,n){if(n.shapes=[],Array.isArray(t))for(let i=0,r=t.length;i<r;i++){let s=t[i];n.shapes.push(s.uuid)}else n.shapes.push(t.uuid);return n})(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let s=t[e.shapes[i]];n.push(s)}return new a(n,e.curveSegments)}},es=class a extends Fe{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),c=0,h=[],u=new L,d=new L,p=[],f=[],m=[],v=[];for(let b=0;b<=n;b++){let g=[],_=b/n,x=0;b===0&&s===0?x=.5/t:b===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let y=M/t;u.x=-e*Math.cos(i+y*r)*Math.sin(s+_*o),u.y=e*Math.cos(s+_*o),u.z=e*Math.sin(i+y*r)*Math.sin(s+_*o),f.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),v.push(y+x,1-_),g.push(c++)}h.push(g)}for(let b=0;b<n;b++)for(let g=0;g<t;g++){let _=h[b][g+1],x=h[b][g],M=h[b+1][g],y=h[b+1][g+1];(b!==0||s>0)&&p.push(_,x,y),(b!==n-1||l<Math.PI)&&p.push(x,M,y)}this.setIndex(p),this.setAttribute("position",new Ee(f,3)),this.setAttribute("normal",new Ee(m,3)),this.setAttribute("uv",new Ee(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Mo=class a extends Ai{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new a(e.radius,e.detail)}},So=class a extends Fe{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI,s=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:s,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new L,p=new L,f=new L;for(let m=0;m<=n;m++){let v=s+m/n*o;for(let b=0;b<=i;b++){let g=b/i*r;p.x=(e+t*Math.cos(v))*Math.cos(g),p.y=(e+t*Math.cos(v))*Math.sin(g),p.z=t*Math.sin(v),c.push(p.x,p.y,p.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),f.subVectors(p,d).normalize(),h.push(f.x,f.y,f.z),u.push(b/i),u.push(m/n)}}for(let m=1;m<=n;m++)for(let v=1;v<=i;v++){let b=(i+1)*m+v-1,g=(i+1)*(m-1)+v-1,_=(i+1)*(m-1)+v,x=(i+1)*m+v;l.push(b,g,x),l.push(g,_,x)}this.setIndex(l),this.setAttribute("position",new Ee(c,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},To=class a extends Fe{constructor(e=1,t=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new L,d=new L,p=new L,f=new L,m=new L,v=new L,b=new L;for(let _=0;_<=n;++_){let x=_/n*r*Math.PI*2;g(x,r,s,e,p),g(x+.01,r,s,e,f),v.subVectors(f,p),b.addVectors(f,p),m.crossVectors(v,b),b.crossVectors(m,v),m.normalize(),b.normalize();for(let M=0;M<=i;++M){let y=M/i*Math.PI*2,P=-t*Math.cos(y),I=t*Math.sin(y);u.x=p.x+(P*b.x+I*m.x),u.y=p.y+(P*b.y+I*m.y),u.z=p.z+(P*b.z+I*m.z),l.push(u.x,u.y,u.z),d.subVectors(u,p).normalize(),c.push(d.x,d.y,d.z),h.push(_/n),h.push(M/i)}}for(let _=1;_<=n;_++)for(let x=1;x<=i;x++){let M=(i+1)*(_-1)+(x-1),y=(i+1)*_+(x-1),P=(i+1)*_+x,I=(i+1)*(_-1)+x;o.push(M,y,I),o.push(y,P,I)}function g(_,x,M,y,P){let I=Math.cos(_),E=Math.sin(_),N=M/x*_,S=Math.cos(N);P.x=y*(2+S)*.5*I,P.y=y*(2+S)*E*.5,P.z=y*Math.sin(N)*.5}this.setIndex(o),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new a(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},zr=class a extends Fe{constructor(e=new Ja(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let s=e.computeFrenetFrames(t,r);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new L,l=new L,c=new le,h=new L,u=[],d=[],p=[],f=[];function m(v){h=e.getPointAt(v/t,h);let b=s.normals[v],g=s.binormals[v];for(let _=0;_<=i;_++){let x=_/i*Math.PI*2,M=Math.sin(x),y=-Math.cos(x);l.x=y*b.x+M*g.x,l.y=y*b.y+M*g.y,l.z=y*b.z+M*g.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let v=0;v<t;v++)m(v);m(r===!1?t:0),(function(){for(let v=0;v<=t;v++)for(let b=0;b<=i;b++)c.x=v/t,c.y=b/i,p.push(c.x,c.y)})(),(function(){for(let v=1;v<=t;v++)for(let b=1;b<=i;b++){let g=(i+1)*(v-1)+(b-1),_=(i+1)*v+(b-1),x=(i+1)*v+b,M=(i+1)*(v-1)+b;f.push(g,_,M),f.push(_,x,M)}})()})(),this.setIndex(f),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new a(new Fc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},wo=class extends Fe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new L,r=new L;if(e.index!==null){let s=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let p=d,f=d+u.count;p<f;p+=3)for(let m=0;m<3;m++){let v=o.getX(p+m),b=o.getX(p+(m+1)%3);i.fromBufferAttribute(s,v),r.fromBufferAttribute(s,b),vm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(s,h),r.fromBufferAttribute(s,u),vm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ee(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function vm(a,e,t){let n=`${a.x},${a.y},${a.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${a.x},${a.y},${a.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var _m=Object.freeze({__proto__:null,BoxGeometry:tn,CapsuleGeometry:ao,CircleGeometry:so,ConeGeometry:qa,CylinderGeometry:Wa,DodecahedronGeometry:oo,EdgesGeometry:lo,ExtrudeGeometry:bo,IcosahedronGeometry:vo,LatheGeometry:_o,OctahedronGeometry:$a,PlaneGeometry:hn,PolyhedronGeometry:Ai,RingGeometry:xo,ShapeGeometry:yo,SphereGeometry:es,TetrahedronGeometry:Mo,TorusGeometry:So,TorusKnotGeometry:To,TubeGeometry:zr,WireframeGeometry:wo}),Eo=class extends Mt{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ye(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ea(a){let e={};for(let t in a){e[t]={};for(let n in a[t]){let i=a[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function Jt(a){let e={};for(let t=0;t<a.length;t++){let n=ea(a[t]);for(let i in n)e[i]=n[i]}return e}function Sp(a){let e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Tp={clone:ea,merge:Jt},St=class extends Mt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,this.fragmentShader=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ea(e.uniforms),this.uniformsGroups=(function(t){let n=[];for(let i=0;i<t.length;i++)n.push(t[i].clone());return n})(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ts=class extends St{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bn=class extends Mt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Gt=class extends bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ao=class extends Mt{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ye(16777215),this.specular=new ye(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends Mt{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new ye(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Co=class extends Mt{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Gr=class extends Mt{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ns=class extends Mt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},is=class extends Mt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Po=class extends Mt{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new ye(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}},Io=class extends Nt{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Tr(a,e){return a&&a.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(a):Array.prototype.slice.call(a):a}function Wg(a){let e=a.length,t=new Array(e);for(let n=0;n!==e;++n)t[n]=n;return t.sort(function(n,i){return a[n]-a[i]}),t}function Pd(a,e,t){let n=a.length,i=new a.constructor(n);for(let r=0,s=0;s!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[s++]=a[o+l]}return i}function wp(a,e,t,n){let i=1,r=a[0];for(;r!==void 0&&r[n]===void 0;)r=a[i++];if(r===void 0)return;let s=r[n];if(s!==void 0)if(Array.isArray(s))do s=r[n],s!==void 0&&(e.push(r.time),t.push(...s)),r=a[i++];while(r!==void 0);else if(s.toArray!==void 0)do s=r[n],s!==void 0&&(e.push(r.time),s.toArray(t,t.length)),r=a[i++];while(r!==void 0);else do s=r[n],s!==void 0&&(e.push(r.time),t.push(s)),r=a[i++];while(r!==void 0)}var Nc=class{static convertArray(e,t){return Tr(e,t)}static isTypedArray(e){return Fg(e)}static getKeyframeOrder(e){return Wg(e)}static sortedArray(e,t,n){return Pd(e,t,n)}static flattenJSON(e,t,n,i){wp(e,t,n,i)}static subclip(e,t,n,i,r=30){return(function(s,o,l,c,h=30){let u=s.clone();u.name=o;let d=[];for(let f=0;f<u.tracks.length;++f){let m=u.tracks[f],v=m.getValueSize(),b=[],g=[];for(let _=0;_<m.times.length;++_){let x=m.times[_]*h;if(!(x<l||x>=c)){b.push(m.times[_]);for(let M=0;M<v;++M)g.push(m.values[_*v+M])}}b.length!==0&&(m.times=Tr(b,m.times.constructor),m.values=Tr(g,m.values.constructor),d.push(m))}u.tracks=d;let p=1/0;for(let f=0;f<u.tracks.length;++f)p>u.tracks[f].times[0]&&(p=u.tracks[f].times[0]);for(let f=0;f<u.tracks.length;++f)u.tracks[f].shift(-1*p);return u.resetDuration(),u})(e,t,n,i,r)}static makeClipAdditive(e,t=0,n=e,i=30){return(function(r,s=0,o=r,l=30){l<=0&&(l=30);let c=o.tracks.length,h=s/l;for(let u=0;u<c;++u){let d=o.tracks[u],p=d.ValueTypeName;if(p==="bool"||p==="string")continue;let f=r.tracks.find(function(y){return y.name===d.name&&y.ValueTypeName===p});if(f===void 0)continue;let m=0,v=d.getValueSize();d.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(m=v/3);let b=0,g=f.getValueSize();f.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(b=g/3);let _=d.times.length-1,x;if(h<=d.times[0]){let y=m,P=v-m;x=d.values.slice(y,P)}else if(h>=d.times[_]){let y=_*v+m,P=y+v-m;x=d.values.slice(y,P)}else{let y=d.createInterpolant(),P=m,I=v-m;y.evaluate(h),x=y.resultBuffer.slice(P,I)}p==="quaternion"&&new bt().fromArray(x).normalize().conjugate().toArray(x);let M=f.times.length;for(let y=0;y<M;++y){let P=y*g+b;if(p==="quaternion")bt.multiplyQuaternionsFlat(f.values,P,x,0,f.values,P);else{let I=g-2*b;for(let E=0;E<I;++E)f.values[P+E]-=x[E]}}}return r.blendMode=xu,r})(e,t,n,i)}},Gn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let s;n:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break t}s=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break t}s=n,n=0;break n}break e}for(;n<s;){let o=n+s>>>1;e<t[o]?s=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)t[s]=n[r+s];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lo=class extends Gn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hi,endingEnd:Hi}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,s=e+1,o=i[r],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case ji:r=e,o=2*t-n;break;case Da:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ji:s=e,l=2*n-t;break;case Da:s=1,l=n+i[1]-i[0];break;default:s=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=s*h}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,f=(n-t)/(i-t),m=f*f,v=m*f,b=-d*v+2*d*m-d*f,g=(1+d)*v+(-1.5-2*d)*m+(-.5+d)*f+1,_=(-1-p)*v+(1.5+p)*m+.5*f,x=p*v-p*m;for(let M=0;M!==o;++M)r[M]=b*s[h+M]+g*s[c+M]+_*s[l+M]+x*s[u+M];return r}},rs=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=s[c+d]*u+s[l+d]*h;return r}},Do=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Fo=class extends Gn{interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.settings||this.DefaultSettings_,u=h.inTangents,d=h.outTangents;if(!u||!d){let m=(n-t)/(i-t),v=1-m;for(let b=0;b!==o;++b)r[b]=s[c+b]*v+s[l+b]*m;return r}let p=2*o,f=e-1;for(let m=0;m!==o;++m){let v=s[c+m],b=s[l+m],g=f*p+2*m,_=d[g],x=d[g+1],M=e*p+2*m,y=u[M],P=u[M+1],I,E,N,S,D,B=(n-t)/(i-t);for(let U=0;U<8;U++){I=B*B,E=I*B,N=1-B,S=N*N,D=S*N;let V=D*t+3*S*B*_+3*N*I*y+E*i-n;if(Math.abs(V)<1e-10)break;let z=3*S*(_-t)+6*N*B*(y-_)+3*I*(i-y);if(Math.abs(z)<1e-10)break;B-=V/z,B=Math.max(0,Math.min(1,B))}r[m]=D*v+3*S*B*x+3*N*I*P+E*b}return r}},$t=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Fo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case qi:t=this.InterpolantFactoryMethodDiscrete;break;case Xi:t=this.InterpolantFactoryMethodLinear;break;case qs:t=this.InterpolantFactoryMethodSmooth;break;case _c:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qi;case this.InterpolantFactoryMethodLinear:return Xi;case this.InterpolantFactoryMethodSmooth:return qs;case this.InterpolantFactoryMethodBezier:return _c}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>t;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(i!==void 0&&Fg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===qs,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let f=t[h+p];if(f!==t[u+p]||f!==t[d+p]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,u=s*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,l=s*n,c=0;c!==n;++c)t[l+c]=t[o+c];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=t.slice(0,s*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};$t.prototype.ValueTypeName="",$t.prototype.TimeBufferType=Float32Array,$t.prototype.ValueBufferType=Float32Array,$t.prototype.DefaultInterpolation=Xi;var ri=class extends $t{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="bool",ri.prototype.ValueBufferType=Array,ri.prototype.DefaultInterpolation=qi,ri.prototype.InterpolantFactoryMethodLinear=void 0,ri.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};as.prototype.ValueTypeName="color";var Vn=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};Vn.prototype.ValueTypeName="number";var No=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)bt.slerpFlat(r,0,s,c-o,s,c,l);return r}},Tn=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new No(this.times,this.values,this.getValueSize(),e)}};Tn.prototype.ValueTypeName="quaternion",Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends $t{constructor(e,t,n){super(e,t,n)}};ai.prototype.ValueTypeName="string",ai.prototype.ValueBufferType=Array,ai.prototype.DefaultInterpolation=qi,ai.prototype.InterpolantFactoryMethodLinear=void 0,ai.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends $t{constructor(e,t,n,i){super(e,t,n,i)}};wn.prototype.ValueTypeName="vector";var Hn=class{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=fn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let s=0,o=n.length;s!==o;++s)t.push(Pb(n[s]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,s=n.length;r!==s;++r)t.push($t.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,s=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Wg(l);l=Pd(l,1,h),c=Pd(c,1,h),i||l[0]!==0||(l.push(r),c.push(c[0])),s.push(new Vn(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,s)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let s=[];for(let o in i)s.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return s}static parseAnimation(e,t){if(xe("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return Ie("AnimationClip: No animation in JSONLoader data."),null;let n=function(h,u,d,p,f){if(d.length!==0){let m=[],v=[];wp(d,m,v,p),m.length!==0&&f.push(new h(u,m,v))}},i=[],r=e.name||"default",s=e.fps||30,o=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let u=c[h].keys;if(u&&u.length!==0)if(u[0].morphTargets){let d={},p;for(p=0;p<u.length;p++)if(u[p].morphTargets)for(let f=0;f<u[p].morphTargets.length;f++)d[u[p].morphTargets[f]]=-1;for(let f in d){let m=[],v=[];for(let b=0;b!==u[p].morphTargets.length;++b){let g=u[p];m.push(g.time),v.push(g.morphTarget===f?1:0)}i.push(new Vn(".morphTargetInfluence["+f+"]",m,v))}l=d.length*s}else{let d=".bones["+t[h].name+"]";n(wn,d+".position",u,"pos",i),n(Tn,d+".quaternion",u,"rot",i),n(wn,d+".scale",u,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){let e=0;for(let t=0,n=this.tracks.length;t!==n;++t){let i=this.tracks[t];e=Math.max(e,i.times[i.times.length-1])}return this.duration=e,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Pb(a){if(a.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=(function(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return wn;case"color":return as;case"quaternion":return Tn;case"bool":case"boolean":return ri;case"string":return ai}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)})(a.type);if(a.times===void 0){let t=[],n=[];wp(a.keys,t,n,"value"),a.times=t,a.values=n}return e.parse!==void 0?e.parse(a):new e(a.name,a.times,a.values,a.interpolation)}var Bn={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(xm(a)||(this.files[a]=e))},get:function(a){if(this.enabled!==!1&&!xm(a))return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};function xm(a){try{let e=a.slice(a.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ss=class{constructor(e,t,n){let i=this,r,s=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,l),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],f=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ep=new ss,Ot=class{constructor(e){this.manager=e!==void 0?e:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ot.DEFAULT_MATERIAL_NAME="__DEFAULT";var xi={},Id=class extends Error{constructor(e,t){super(e),this.response=t}},nn=class extends Ot{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Bn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(xi[e]!==void 0)return void xi[e].push({onLoad:t,onProgress:n,onError:i});xi[e]=[],xi[e].push({onLoad:t,onProgress:n,onError:i});let s=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(s).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=xi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,f=p!==0,m=0,v=new ReadableStream({start(b){(function g(){u.read().then(({done:_,value:x})=>{if(_)b.close();else{m+=x.byteLength;let M=new ProgressEvent("progress",{lengthComputable:f,loaded:m,total:p});for(let y=0,P=h.length;y<P;y++){let I=h[y];I.onProgress&&I.onProgress(M)}b.enqueue(x),g()}},_=>{b.error(_)})})()}});return new Response(v)}throw new Id(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{Bn.add(`file:${e}`,c);let h=xi[e];delete xi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=xi[e];if(h===void 0)throw this.manager.itemError(e),c;delete xi[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Uc=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=this,s=new nn(this.manager);s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ie(l),r.manager.itemError(e)}},n,i)}parse(e){let t=[];for(let n=0;n<e.length;n++){let i=Hn.parse(e[n]);t.push(i)}return t}},Oc=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=this,s=[],o=new Ur,l=new nn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(e[u],function(d){let p=r.parse(d,!0);s[u]={width:p.width,height:p.height,format:p.format,mipmaps:p.mipmaps},c+=1,c===6&&(p.mipmapCount===1&&(o.minFilter=lt),o.image=s,o.format=p.format,o.needsUpdate=!0,t&&t(o))},n,i)}if(Array.isArray(e))for(let u=0,d=e.length;u<d;++u)h(u);else l.load(e,function(u){let d=r.parse(u,!0);if(d.isCubemap){let p=d.mipmaps.length/d.mipmapCount;for(let f=0;f<p;f++){s[f]={mipmaps:[]};for(let m=0;m<d.mipmapCount;m++)s[f].mipmaps.push(d.mipmaps[f*d.mipmapCount+m]),s[f].format=d.format,s[f].width=d.width,s[f].height=d.height}o.image=s}else o.image.width=d.width,o.image.height=d.height,o.mipmaps=d.mipmaps;d.mipmapCount===1&&(o.minFilter=lt),o.format=d.format,o.needsUpdate=!0,t&&t(o)},n,i);return o}},Aa=new WeakMap,$i=class extends Ot{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=Bn.get(`image:${e}`);if(s!==void 0){if(s.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0);else{let u=Aa.get(s);u===void 0&&(u=[],Aa.set(s,u)),u.push({onLoad:t,onError:i})}return s}let o=Ua("img");function l(){h(),t&&t(this);let u=Aa.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Aa.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),Bn.remove(`image:${e}`);let d=Aa.get(this)||[];for(let p=0;p<d.length;p++){let f=d[p];f.onError&&f.onError(u)}Aa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Bn.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}},Bc=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=new Qi;r.colorSpace=xt;let s=new $i(this.manager);s.setCrossOrigin(this.crossOrigin),s.setPath(this.path);let o=0;function l(c){s.load(e[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,t&&t(r))},void 0,i)}for(let c=0;c<e.length;++c)l(c);return r}},os=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=this,s=new Kt,o=new nn(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){if(i===void 0)return void h(h);i(h)}c.image!==void 0?s.image=c.image:c.data!==void 0&&(s.image.width=c.width,s.image.height=c.height,s.image.data=c.data),s.wrapS=c.wrapS!==void 0?c.wrapS:en,s.wrapT=c.wrapT!==void 0?c.wrapT:en,s.magFilter=c.magFilter!==void 0?c.magFilter:lt,s.minFilter=c.minFilter!==void 0?c.minFilter:lt,s.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(s.colorSpace=c.colorSpace),c.flipY!==void 0&&(s.flipY=c.flipY),c.format!==void 0&&(s.format=c.format),c.type!==void 0&&(s.type=c.type),c.mipmaps!==void 0&&(s.mipmaps=c.mipmaps,s.minFilter=vn),c.mipmapCount===1&&(s.minFilter=lt),c.generateMipmaps!==void 0&&(s.generateMipmaps=c.generateMipmaps),s.needsUpdate=!0,t&&t(s,c)},n,i),s}},ls=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=new vt,s=new $i(this.manager);return s.setCrossOrigin(this.crossOrigin),s.setPath(this.path),s.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},jn=class extends it{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Uo=class extends jn{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},bd=new Le,ym=new L,Mm=new L,Oo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=un,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wi,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;ym.setFromMatrixPosition(e.matrixWorld),t.position.copy(ym),Mm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mm),t.updateMatrixWorld(),bd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Ki||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),this.mapSize.x===512&&this.mapSize.y===512||(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},cc=new L,hc=new bt,ii=new L,Vr=class extends it{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(cc,hc,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,hc,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(cc,hc,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(cc,hc,ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new L,Sm=new le,Tm=new le,mt=class extends Vr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Er*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*wr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Er*Math.atan(Math.tan(.5*wr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Sm,Tm),t.subVectors(Tm,Sm)}setViewOffset(e,t,n,i,r,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*wr*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,c=s.fullHeight;r+=s.offsetX*i/l,t-=s.offsetY*n/c,i*=s.width/l,n*=s.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ld=class extends Oo{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=2*Er*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;n===t.fov&&i===t.aspect&&r===t.far||(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Hr=class extends jn{constructor(e,t,n=0,i=Math.PI/3,r=0,s=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.distance=n,this.angle=i,this.penumbra=r,this.decay=s,this.map=null,this.shadow=new Ld}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dd=class extends Oo{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0}},jr=class extends jn{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Dd}get power(){return 4*this.intensity*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hi=class extends Vr{constructor(e=-1,t=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,s=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,s=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fd=class extends Oo{constructor(){super(new hi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends jn{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(it.DEFAULT_UP),this.updateMatrix(),this.target=new it,this.shadow=new Fd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Bo=class extends jn{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}},ko=class extends jn{constructor(e,t,n=10,i=10){super(e,t),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(e){this.intensity=e/(this.width*this.height*Math.PI)}copy(e){return super.copy(e),this.width=e.width,this.height=e.height,this}toJSON(e){let t=super.toJSON(e);return t.object.width=this.width,t.object.height=this.height,t}},cs=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let e=0;e<9;e++)this.coefficients.push(new L)}set(e){for(let t=0;t<9;t++)this.coefficients[t].copy(e[t]);return this}zero(){for(let e=0;e<9;e++)this.coefficients[e].set(0,0,0);return this}getAt(e,t){let n=e.x,i=e.y,r=e.z,s=this.coefficients;return t.copy(s[0]).multiplyScalar(.282095),t.addScaledVector(s[1],.488603*i),t.addScaledVector(s[2],.488603*r),t.addScaledVector(s[3],.488603*n),t.addScaledVector(s[4],n*i*1.092548),t.addScaledVector(s[5],i*r*1.092548),t.addScaledVector(s[6],.315392*(3*r*r-1)),t.addScaledVector(s[7],n*r*1.092548),t.addScaledVector(s[8],.546274*(n*n-i*i)),t}getIrradianceAt(e,t){let n=e.x,i=e.y,r=e.z,s=this.coefficients;return t.copy(s[0]).multiplyScalar(.886227),t.addScaledVector(s[1],1.023328*i),t.addScaledVector(s[2],1.023328*r),t.addScaledVector(s[3],1.023328*n),t.addScaledVector(s[4],.858086*n*i),t.addScaledVector(s[5],.858086*i*r),t.addScaledVector(s[6],.743125*r*r-.247708),t.addScaledVector(s[7],.858086*n*r),t.addScaledVector(s[8],.429043*(n*n-i*i)),t}add(e){for(let t=0;t<9;t++)this.coefficients[t].add(e.coefficients[t]);return this}addScaledSH(e,t){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(e.coefficients[n],t);return this}scale(e){for(let t=0;t<9;t++)this.coefficients[t].multiplyScalar(e);return this}lerp(e,t){for(let n=0;n<9;n++)this.coefficients[n].lerp(e.coefficients[n],t);return this}equals(e){for(let t=0;t<9;t++)if(!this.coefficients[t].equals(e.coefficients[t]))return!1;return!0}copy(e){return this.set(e.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(e,t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(e,t+3*i);return this}toArray(e=[],t=0){let n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(e,t+3*i);return e}static getBasisAt(e,t){let n=e.x,i=e.y,r=e.z;t[0]=.282095,t[1]=.488603*i,t[2]=.488603*r,t[3]=.488603*n,t[4]=1.092548*n*i,t[5]=1.092548*i*r,t[6]=.315392*(3*r*r-1),t[7]=1.092548*n*r,t[8]=.546274*(n*n-i*i)}},zo=class extends jn{constructor(e=new cs,t=1){super(void 0,t),this.isLightProbe=!0,this.sh=e}copy(e){return super.copy(e),this.sh.copy(e.sh),this}toJSON(e){let t=super.toJSON(e);return t.object.sh=this.sh.toArray(),t}},Go=class a extends Ot{constructor(e){super(e),this.textures={}}load(e,t,n,i){let r=this,s=new nn(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ie(l),r.manager.itemError(e)}},n,i)}parse(e){let t=this.textures;function n(r){return t[r]===void 0&&xe("MaterialLoader: Undefined texture",r),t[r]}let i=this.createMaterialFromType(e.type);if(e.uuid!==void 0&&(i.uuid=e.uuid),e.name!==void 0&&(i.name=e.name),e.color!==void 0&&i.color!==void 0&&i.color.setHex(e.color),e.roughness!==void 0&&(i.roughness=e.roughness),e.metalness!==void 0&&(i.metalness=e.metalness),e.sheen!==void 0&&(i.sheen=e.sheen),e.sheenColor!==void 0&&(i.sheenColor=new ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(i.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(e.emissive),e.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(e.specular),e.specularIntensity!==void 0&&(i.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(i.shininess=e.shininess),e.clearcoat!==void 0&&(i.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(i.dispersion=e.dispersion),e.iridescence!==void 0&&(i.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(i.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(i.transmission=e.transmission),e.thickness!==void 0&&(i.thickness=e.thickness),e.attenuationDistance!==void 0&&(i.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(i.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(i.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(i.fog=e.fog),e.flatShading!==void 0&&(i.flatShading=e.flatShading),e.blending!==void 0&&(i.blending=e.blending),e.combine!==void 0&&(i.combine=e.combine),e.side!==void 0&&(i.side=e.side),e.shadowSide!==void 0&&(i.shadowSide=e.shadowSide),e.opacity!==void 0&&(i.opacity=e.opacity),e.transparent!==void 0&&(i.transparent=e.transparent),e.alphaTest!==void 0&&(i.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(i.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(i.depthFunc=e.depthFunc),e.depthTest!==void 0&&(i.depthTest=e.depthTest),e.depthWrite!==void 0&&(i.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(i.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(i.blendSrc=e.blendSrc),e.blendDst!==void 0&&(i.blendDst=e.blendDst),e.blendEquation!==void 0&&(i.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(i.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(i.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(i.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(i.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(i.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(i.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(i.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(i.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(i.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(i.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(i.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(i.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(i.rotation=e.rotation),e.linewidth!==void 0&&(i.linewidth=e.linewidth),e.dashSize!==void 0&&(i.dashSize=e.dashSize),e.gapSize!==void 0&&(i.gapSize=e.gapSize),e.scale!==void 0&&(i.scale=e.scale),e.polygonOffset!==void 0&&(i.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(i.dithering=e.dithering),e.alphaToCoverage!==void 0&&(i.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(i.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(i.allowOverride=e.allowOverride),e.visible!==void 0&&(i.visible=e.visible),e.toneMapped!==void 0&&(i.toneMapped=e.toneMapped),e.userData!==void 0&&(i.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?i.vertexColors=e.vertexColors>0:i.vertexColors=e.vertexColors),e.uniforms!==void 0)for(let r in e.uniforms){let s=e.uniforms[r];switch(i.uniforms[r]={},s.type){case"t":i.uniforms[r].value=n(s.value);break;case"c":i.uniforms[r].value=new ye().setHex(s.value);break;case"v2":i.uniforms[r].value=new le().fromArray(s.value);break;case"v3":i.uniforms[r].value=new L().fromArray(s.value);break;case"v4":i.uniforms[r].value=new ut().fromArray(s.value);break;case"m3":i.uniforms[r].value=new Ve().fromArray(s.value);break;case"m4":i.uniforms[r].value=new Le().fromArray(s.value);break;default:i.uniforms[r].value=s.value}}if(e.defines!==void 0&&(i.defines=e.defines),e.vertexShader!==void 0&&(i.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(i.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(i.glslVersion=e.glslVersion),e.extensions!==void 0)for(let r in e.extensions)i.extensions[r]=e.extensions[r];if(e.lights!==void 0&&(i.lights=e.lights),e.clipping!==void 0&&(i.clipping=e.clipping),e.size!==void 0&&(i.size=e.size),e.sizeAttenuation!==void 0&&(i.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(i.map=n(e.map)),e.matcap!==void 0&&(i.matcap=n(e.matcap)),e.alphaMap!==void 0&&(i.alphaMap=n(e.alphaMap)),e.bumpMap!==void 0&&(i.bumpMap=n(e.bumpMap)),e.bumpScale!==void 0&&(i.bumpScale=e.bumpScale),e.normalMap!==void 0&&(i.normalMap=n(e.normalMap)),e.normalMapType!==void 0&&(i.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new le().fromArray(r)}return e.displacementMap!==void 0&&(i.displacementMap=n(e.displacementMap)),e.displacementScale!==void 0&&(i.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(i.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(i.roughnessMap=n(e.roughnessMap)),e.metalnessMap!==void 0&&(i.metalnessMap=n(e.metalnessMap)),e.emissiveMap!==void 0&&(i.emissiveMap=n(e.emissiveMap)),e.emissiveIntensity!==void 0&&(i.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(i.specularMap=n(e.specularMap)),e.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(e.specularIntensityMap)),e.specularColorMap!==void 0&&(i.specularColorMap=n(e.specularColorMap)),e.envMap!==void 0&&(i.envMap=n(e.envMap)),e.envMapRotation!==void 0&&i.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(i.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(i.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(i.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(i.lightMap=n(e.lightMap)),e.lightMapIntensity!==void 0&&(i.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(i.aoMap=n(e.aoMap)),e.aoMapIntensity!==void 0&&(i.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(i.gradientMap=n(e.gradientMap)),e.clearcoatMap!==void 0&&(i.clearcoatMap=n(e.clearcoatMap)),e.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(e.clearcoatRoughnessMap)),e.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(e.clearcoatNormalMap)),e.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(i.iridescenceMap=n(e.iridescenceMap)),e.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(e.iridescenceThicknessMap)),e.transmissionMap!==void 0&&(i.transmissionMap=n(e.transmissionMap)),e.thicknessMap!==void 0&&(i.thicknessMap=n(e.thicknessMap)),e.anisotropyMap!==void 0&&(i.anisotropyMap=n(e.anisotropyMap)),e.sheenColorMap!==void 0&&(i.sheenColorMap=n(e.sheenColorMap)),e.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(e.sheenRoughnessMap)),i}setTextures(e){return this.textures=e,this}createMaterialFromType(e){return a.createMaterialFromType(e)}static createMaterialFromType(e){return new{ShadowMaterial:Eo,SpriteMaterial:Va,RawShaderMaterial:ts,ShaderMaterial:St,PointsMaterial:Zi,MeshPhysicalMaterial:Gt,MeshStandardMaterial:bn,MeshPhongMaterial:Ao,MeshToonMaterial:Ro,MeshNormalMaterial:Co,MeshLambertMaterial:Gr,MeshDepthMaterial:ns,MeshDistanceMaterial:is,MeshBasicMaterial:pt,MeshMatcapMaterial:Po,LineDashedMaterial:Io,LineBasicMaterial:Nt,Material:Mt}[e]}},En=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Vo=class extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Ho=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=this,s=new nn(r.manager);s.setPath(r.path),s.setRequestHeader(r.requestHeader),s.setWithCredentials(r.withCredentials),s.load(e,function(o){try{t(r.parse(JSON.parse(o)))}catch(l){i?i(l):Ie(l),r.manager.itemError(e)}},n,i)}parse(e){let t={},n={};function i(u,d){if(t[d]!==void 0)return t[d];let p=u.interleavedBuffers[d],f=(function(b,g){if(n[g]!==void 0)return n[g];let _=b.arrayBuffers,x=_[g],M=new Uint32Array(x).buffer;return n[g]=M,M})(u,p.buffer),m=Ia(p.type,f),v=new li(m,p.stride);return v.uuid=p.uuid,t[d]=v,v}let r=e.isInstancedBufferGeometry?new Vo:new Fe,s=e.data.index;if(s!==void 0){let u=Ia(s.type,s.array);r.setIndex(new Je(u,1))}let o=e.data.attributes;for(let u in o){let d=o[u],p;if(d.isInterleavedBufferAttribute){let f=i(e.data,d.data);p=new zn(f,d.itemSize,d.offset,d.normalized)}else{let f=Ia(d.type,d.array);p=new(d.isInstancedBufferAttribute?Sn:Je)(f,d.itemSize,d.normalized)}d.name!==void 0&&(p.name=d.name),d.usage!==void 0&&p.setUsage(d.usage),r.setAttribute(u,p)}let l=e.data.morphAttributes;if(l)for(let u in l){let d=l[u],p=[];for(let f=0,m=d.length;f<m;f++){let v=d[f],b;if(v.isInterleavedBufferAttribute){let g=i(e.data,v.data);b=new zn(g,v.itemSize,v.offset,v.normalized)}else{let g=Ia(v.type,v.array);b=new Je(g,v.itemSize,v.normalized)}v.name!==void 0&&(b.name=v.name),p.push(b)}r.morphAttributes[u]=p}e.data.morphTargetsRelative&&(r.morphTargetsRelative=!0);let c=e.data.groups||e.data.drawcalls||e.data.offsets;if(c!==void 0)for(let u=0,d=c.length;u!==d;++u){let p=c[u];r.addGroup(p.start,p.count,p.materialIndex)}let h=e.data.boundingSphere;return h!==void 0&&(r.boundingSphere=new Et().fromJSON(h)),e.name&&(r.name=e.name),e.userData&&(r.userData=e.userData),r}},kc=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=this,s=this.path===""?En.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||s;let o=new nn(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(l){let c=null;try{c=JSON.parse(l)}catch(u){return i!==void 0&&i(u),void u("ObjectLoader: Can't parse "+e+".",u.message)}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry")return i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+e)),void Ie("ObjectLoader: Can't load "+e);r.parse(c,t)},n,i)}async loadAsync(e,t){let n=this.path===""?En.extractUrlBase(e):this.path;this.resourcePath=this.resourcePath||n;let i=new nn(this.manager);i.setPath(this.path),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials);let r=await i.loadAsync(e,t),s;try{s=JSON.parse(r)}catch(l){throw new Error("ObjectLoader: Can't parse "+e+". "+l.message)}let o=s.metadata;if(o===void 0||o.type===void 0||o.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+e);return await this.parseAsync(s)}parse(e,t){let n=this.parseAnimations(e.animations),i=this.parseShapes(e.shapes),r=this.parseGeometries(e.geometries,i),s=this.parseImages(e.images,function(){t!==void 0&&t(c)}),o=this.parseTextures(e.textures,s),l=this.parseMaterials(e.materials,o),c=this.parseObject(e.object,r,l,o,n),h=this.parseSkeletons(e.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),t!==void 0){let u=!1;for(let d in s)if(s[d].data instanceof HTMLImageElement){u=!0;break}u===!1&&t(c)}return c}async parseAsync(e){let t=this.parseAnimations(e.animations),n=this.parseShapes(e.shapes),i=this.parseGeometries(e.geometries,n),r=await this.parseImagesAsync(e.images),s=this.parseTextures(e.textures,r),o=this.parseMaterials(e.materials,s),l=this.parseObject(e.object,i,o,s,t),c=this.parseSkeletons(e.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(e){let t={};if(e!==void 0)for(let n=0,i=e.length;n<i;n++){let r=new si().fromJSON(e[n]);t[r.uuid]=r}return t}parseSkeletons(e,t){let n={},i={};if(t.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),e!==void 0)for(let r=0,s=e.length;r<s;r++){let o=new Dr().fromJSON(e[r],i);n[o.uuid]=o}return n}parseGeometries(e,t){let n={};if(e!==void 0){let i=new Ho;for(let r=0,s=e.length;r<s;r++){let o,l=e[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in _m?o=_m[l.type].fromJSON(l,t):xe(`ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(e,t){let n={},i={};if(e!==void 0){let r=new Go;r.setTextures(t);for(let s=0,o=e.length;s<o;s++){let l=e[s];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(e){let t={};if(e!==void 0)for(let n=0;n<e.length;n++){let i=e[n],r=Hn.parse(i);t[r.uuid]=r}return t}parseImages(e,t){let n=this,i={},r;function s(o){if(typeof o=="string"){let l=o;return(function(c){return n.manager.itemStart(c),r.load(c,function(){n.manager.itemEnd(c)},void 0,function(){n.manager.itemError(c),n.manager.itemEnd(c)})})(/^(\/\/)|([a-z]+:(\/\/)?)/i.test(l)?l:n.resourcePath+l)}return o.data?{data:Ia(o.type,o.data),width:o.width,height:o.height}:null}if(e!==void 0&&e.length>0){let o=new ss(t);r=new $i(o),r.setCrossOrigin(this.crossOrigin);for(let l=0,c=e.length;l<c;l++){let h=e[l],u=h.url;if(Array.isArray(u)){let d=[];for(let p=0,f=u.length;p<f;p++){let m=s(u[p]);m!==null&&(m instanceof HTMLImageElement?d.push(m):d.push(new Kt(m.data,m.width,m.height)))}i[h.uuid]=new On(d)}else{let d=s(h.url);i[h.uuid]=new On(d)}}}return i}async parseImagesAsync(e){let t=this,n={},i;async function r(s){if(typeof s=="string"){let o=s,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:t.resourcePath+o;return await i.loadAsync(l)}return s.data?{data:Ia(s.type,s.data),width:s.width,height:s.height}:null}if(e!==void 0&&e.length>0){i=new $i(this.manager),i.setCrossOrigin(this.crossOrigin);for(let s=0,o=e.length;s<o;s++){let l=e[s],c=l.url;if(Array.isArray(c)){let h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u],f=await r(p);f!==null&&(f instanceof HTMLImageElement?h.push(f):h.push(new Kt(f.data,f.width,f.height)))}n[l.uuid]=new On(h)}else{let h=await r(l.url);n[l.uuid]=new On(h)}}}return n}parseTextures(e,t){function n(r,s){return typeof r=="number"?r:(xe("ObjectLoader.parseTexture: Constant should be in numeric form.",r),s[r])}let i={};if(e!==void 0)for(let r=0,s=e.length;r<s;r++){let o=e[r];o.image===void 0&&xe('ObjectLoader: No "image" specified for',o.uuid),t[o.image]===void 0&&xe("ObjectLoader: Undefined image",o.image);let l=t[o.image],c=l.data,h;Array.isArray(c)?(h=new Qi,c.length===6&&(h.needsUpdate=!0)):(h=c&&c.data?new Kt:new vt,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,Ib)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],wm),h.wrapT=n(o.wrap[1],wm)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Em)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Em)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(e,t,n,i,r){let s,o,l;function c(d){return t[d]===void 0&&xe("ObjectLoader: Undefined geometry",d),t[d]}function h(d){if(d!==void 0){if(Array.isArray(d)){let p=[];for(let f=0,m=d.length;f<m;f++){let v=d[f];n[v]===void 0&&xe("ObjectLoader: Undefined material",v),p.push(n[v])}return p}return n[d]===void 0&&xe("ObjectLoader: Undefined material",d),n[d]}}function u(d){return i[d]===void 0&&xe("ObjectLoader: Undefined texture",d),i[d]}switch(e.type){case"Scene":s=new Ir,e.background!==void 0&&(Number.isInteger(e.background)?s.background=new ye(e.background):s.background=u(e.background)),e.environment!==void 0&&(s.environment=u(e.environment)),e.fog!==void 0&&(e.fog.type==="Fog"?s.fog=new Qs(e.fog.color,e.fog.near,e.fog.far):e.fog.type==="FogExp2"&&(s.fog=new Zs(e.fog.color,e.fog.density)),e.fog.name!==""&&(s.fog.name=e.fog.name)),e.backgroundBlurriness!==void 0&&(s.backgroundBlurriness=e.backgroundBlurriness),e.backgroundIntensity!==void 0&&(s.backgroundIntensity=e.backgroundIntensity),e.backgroundRotation!==void 0&&s.backgroundRotation.fromArray(e.backgroundRotation),e.environmentIntensity!==void 0&&(s.environmentIntensity=e.environmentIntensity),e.environmentRotation!==void 0&&s.environmentRotation.fromArray(e.environmentRotation);break;case"PerspectiveCamera":s=new mt(e.fov,e.aspect,e.near,e.far),e.focus!==void 0&&(s.focus=e.focus),e.zoom!==void 0&&(s.zoom=e.zoom),e.filmGauge!==void 0&&(s.filmGauge=e.filmGauge),e.filmOffset!==void 0&&(s.filmOffset=e.filmOffset),e.view!==void 0&&(s.view=Object.assign({},e.view));break;case"OrthographicCamera":s=new hi(e.left,e.right,e.top,e.bottom,e.near,e.far),e.zoom!==void 0&&(s.zoom=e.zoom),e.view!==void 0&&(s.view=Object.assign({},e.view));break;case"AmbientLight":s=new Bo(e.color,e.intensity);break;case"DirectionalLight":s=new Wr(e.color,e.intensity),s.target=e.target||"";break;case"PointLight":s=new jr(e.color,e.intensity,e.distance,e.decay);break;case"RectAreaLight":s=new ko(e.color,e.intensity,e.width,e.height);break;case"SpotLight":s=new Hr(e.color,e.intensity,e.distance,e.angle,e.penumbra,e.decay),s.target=e.target||"";break;case"HemisphereLight":s=new Uo(e.color,e.groundColor,e.intensity);break;case"LightProbe":let d=new cs().fromArray(e.sh);s=new zo(d,e.intensity);break;case"SkinnedMesh":o=c(e.geometry),l=h(e.material),s=new Lr(o,l),e.bindMode!==void 0&&(s.bindMode=e.bindMode),e.bindMatrix!==void 0&&s.bindMatrix.fromArray(e.bindMatrix),e.skeleton!==void 0&&(s.skeleton=e.skeleton);break;case"Mesh":o=c(e.geometry),l=h(e.material),s=new $e(o,l);break;case"InstancedMesh":o=c(e.geometry),l=h(e.material);let p=e.count,f=e.instanceMatrix,m=e.instanceColor;s=new ci(o,l,p),s.instanceMatrix=new Sn(new Float32Array(f.array),16),m!==void 0&&(s.instanceColor=new Sn(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":o=c(e.geometry),l=h(e.material),s=new no(e.maxInstanceCount,e.maxVertexCount,e.maxIndexCount,l),s.geometry=o,s.perObjectFrustumCulled=e.perObjectFrustumCulled,s.sortObjects=e.sortObjects,s._drawRanges=e.drawRanges,s._reservedRanges=e.reservedRanges,s._geometryInfo=e.geometryInfo.map(v=>{let b=null,g=null;return v.boundingBox!==void 0&&(b=new Ct().fromJSON(v.boundingBox)),v.boundingSphere!==void 0&&(g=new Et().fromJSON(v.boundingSphere)),{...v,boundingBox:b,boundingSphere:g}}),s._instanceInfo=e.instanceInfo,s._availableInstanceIds=e._availableInstanceIds,s._availableGeometryIds=e._availableGeometryIds,s._nextIndexStart=e.nextIndexStart,s._nextVertexStart=e.nextVertexStart,s._geometryCount=e.geometryCount,s._maxInstanceCount=e.maxInstanceCount,s._maxVertexCount=e.maxVertexCount,s._maxIndexCount=e.maxIndexCount,s._geometryInitialized=e.geometryInitialized,s._matricesTexture=u(e.matricesTexture.uuid),s._indirectTexture=u(e.indirectTexture.uuid),e.colorsTexture!==void 0&&(s._colorsTexture=u(e.colorsTexture.uuid)),e.boundingSphere!==void 0&&(s.boundingSphere=new Et().fromJSON(e.boundingSphere)),e.boundingBox!==void 0&&(s.boundingBox=new Ct().fromJSON(e.boundingBox));break;case"LOD":s=new eo;break;case"Line":s=new gn(c(e.geometry),h(e.material));break;case"LineLoop":s=new Fr(c(e.geometry),h(e.material));break;case"LineSegments":s=new jt(c(e.geometry),h(e.material));break;case"PointCloud":case"Points":s=new Nr(c(e.geometry),h(e.material));break;case"Sprite":s=new $s(h(e.material));break;case"Group":s=new gt;break;case"Bone":s=new Ji;break;default:s=new it}if(s.uuid=e.uuid,e.name!==void 0&&(s.name=e.name),e.matrix!==void 0?(s.matrix.fromArray(e.matrix),e.matrixAutoUpdate!==void 0&&(s.matrixAutoUpdate=e.matrixAutoUpdate),s.matrixAutoUpdate&&s.matrix.decompose(s.position,s.quaternion,s.scale)):(e.position!==void 0&&s.position.fromArray(e.position),e.rotation!==void 0&&s.rotation.fromArray(e.rotation),e.quaternion!==void 0&&s.quaternion.fromArray(e.quaternion),e.scale!==void 0&&s.scale.fromArray(e.scale)),e.up!==void 0&&s.up.fromArray(e.up),e.pivot!==void 0&&(s.pivot=new L().fromArray(e.pivot)),e.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),e.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=e.morphTargetInfluences.slice()),e.castShadow!==void 0&&(s.castShadow=e.castShadow),e.receiveShadow!==void 0&&(s.receiveShadow=e.receiveShadow),e.shadow&&(e.shadow.intensity!==void 0&&(s.shadow.intensity=e.shadow.intensity),e.shadow.bias!==void 0&&(s.shadow.bias=e.shadow.bias),e.shadow.normalBias!==void 0&&(s.shadow.normalBias=e.shadow.normalBias),e.shadow.radius!==void 0&&(s.shadow.radius=e.shadow.radius),e.shadow.mapSize!==void 0&&s.shadow.mapSize.fromArray(e.shadow.mapSize),e.shadow.camera!==void 0&&(s.shadow.camera=this.parseObject(e.shadow.camera))),e.visible!==void 0&&(s.visible=e.visible),e.frustumCulled!==void 0&&(s.frustumCulled=e.frustumCulled),e.renderOrder!==void 0&&(s.renderOrder=e.renderOrder),e.static!==void 0&&(s.static=e.static),e.userData!==void 0&&(s.userData=e.userData),e.layers!==void 0&&(s.layers.mask=e.layers),e.children!==void 0){let d=e.children;for(let p=0;p<d.length;p++)s.add(this.parseObject(d[p],t,n,i,r))}if(e.animations!==void 0){let d=e.animations;for(let p=0;p<d.length;p++){let f=d[p];s.animations.push(r[f])}}if(e.type==="LOD"){e.autoUpdate!==void 0&&(s.autoUpdate=e.autoUpdate);let d=e.levels;for(let p=0;p<d.length;p++){let f=d[p],m=s.getObjectByProperty("uuid",f.object);m!==void 0&&s.addLevel(m,f.distance,f.hysteresis)}}return s}bindSkeletons(e,t){Object.keys(t).length!==0&&e.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let i=t[n.skeleton];i===void 0?xe("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(e){e.traverse(function(t){if(t.isDirectionalLight||t.isSpotLight){let n=t.target,i=e.getObjectByProperty("uuid",n);t.target=i!==void 0?i:new it}})}},Ib={UVMapping:$o,CubeReflectionMapping:Pi,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,CubeUVReflectionMapping:306},wm={RepeatWrapping:oi,ClampToEdgeWrapping:en,MirroredRepeatWrapping:Wi},Em={NearestFilter:Ut,NearestMipmapNearestFilter:1004,NearestMipmapLinearFilter:1005,LinearFilter:lt,LinearMipmapNearestFilter:1007,LinearMipmapLinearFilter:vn},vd=new WeakMap,hs=class extends Ot{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,s=Bn.get(`image-bitmap:${e}`);if(s!==void 0)return r.manager.itemStart(e),s.then?void s.then(c=>{if(vd.has(s)!==!0)return t&&t(c),r.manager.itemEnd(e),c;i&&i(vd.get(s)),r.manager.itemError(e),r.manager.itemEnd(e)}):(setTimeout(function(){t&&t(s),r.manager.itemEnd(e)},0),s);let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Bn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),vd.set(l,c),Bn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Bn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},uc,us=class{static getContext(){return uc===void 0&&(uc=new(window.AudioContext||window.webkitAudioContext)),uc}static setContext(e){uc=e}},zc=class extends Ot{constructor(e){super(e)}load(e,t,n,i){let r=this,s=new nn(this.manager);function o(l){i?i(l):Ie(l),r.manager.itemError(e)}s.setResponseType("arraybuffer"),s.setPath(this.path),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(l){try{let c=l.slice(0);us.getContext().decodeAudioData(c,function(h){t(h)}).catch(o)}catch(c){o(c)}},n,i)}},Am=new Le,Rm=new Le,vr=new Le,Gc=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new mt,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new mt,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(e){let t=this._cache;if(t.focus!==e.focus||t.fov!==e.fov||t.aspect!==e.aspect*this.aspect||t.near!==e.near||t.far!==e.far||t.zoom!==e.zoom||t.eyeSep!==this.eyeSep){t.focus=e.focus,t.fov=e.fov,t.aspect=e.aspect*this.aspect,t.near=e.near,t.far=e.far,t.zoom=e.zoom,t.eyeSep=this.eyeSep,vr.copy(e.projectionMatrix);let n=t.eyeSep/2,i=n*t.near/t.focus,r=t.near*Math.tan(wr*t.fov*.5)/t.zoom,s,o;Rm.elements[12]=-n,Am.elements[12]=n,s=-r*t.aspect+i,o=r*t.aspect+i,vr.elements[0]=2*t.near/(o-s),vr.elements[8]=(o+s)/(o-s),this.cameraL.projectionMatrix.copy(vr),s=-r*t.aspect-i,o=r*t.aspect-i,vr.elements[0]=2*t.near/(o-s),vr.elements[8]=(o+s)/(o-s),this.cameraR.projectionMatrix.copy(vr)}this.cameraL.matrixWorld.copy(e.matrixWorld).multiply(Rm),this.cameraR.matrixWorld.copy(e.matrixWorld).multiply(Am)}},Ra=-90,jo=class extends it{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mt(Ra,1,e,t);i.layers=this.layers,this.add(i);let r=new mt(Ra,1,e,t);r.layers=this.layers,this.add(r);let s=new mt(Ra,1,e,t);s.layers=this.layers,this.add(s);let o=new mt(Ra,1,e,t);o.layers=this.layers,this.add(o);let l=new mt(Ra,1,e,t);l.layers=this.layers,this.add(l);let c=new mt(Ra,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,s,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==Ki)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let v=!1;v=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,2,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,i),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Wo=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},qo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Lb.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Lb(){this._document.hidden===!1&&this.reset()}var _r=new L,_d=new bt,Db=new L,xr=new L,yr=new L,Vc=class extends it{constructor(){super(),this.type="AudioListener",this.context=us.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new qo}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(e){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=e,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}updateMatrixWorld(e){super.updateMatrixWorld(e),this._timer.update();let t=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(_r,_d,Db),xr.set(0,0,-1).applyQuaternion(_d),yr.set(0,1,0).applyQuaternion(_d),t.positionX){let n=this.context.currentTime+this.timeDelta;t.positionX.linearRampToValueAtTime(_r.x,n),t.positionY.linearRampToValueAtTime(_r.y,n),t.positionZ.linearRampToValueAtTime(_r.z,n),t.forwardX.linearRampToValueAtTime(xr.x,n),t.forwardY.linearRampToValueAtTime(xr.y,n),t.forwardZ.linearRampToValueAtTime(xr.z,n),t.upX.linearRampToValueAtTime(yr.x,n),t.upY.linearRampToValueAtTime(yr.y,n),t.upZ.linearRampToValueAtTime(yr.z,n)}else t.setPosition(_r.x,_r.y,_r.z),t.setOrientation(xr.x,xr.y,xr.z,yr.x,yr.y,yr.z)}},Xo=class extends it{constructor(e){super(),this.type="Audio",this.listener=e,this.context=e.context,this.gain=this.context.createGain(),this.gain.connect(e.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(e){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=e,this.connect(),this}setMediaElementSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(e),this.connect(),this}setMediaStreamSource(e){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(e),this.connect(),this}setBuffer(e){return this.buffer=e,this.sourceType="buffer",this.autoplay&&this.play(),this}play(e=0){if(this.isPlaying===!0)return void xe("Audio: Audio is already playing.");if(this.hasPlaybackControl===!1)return void xe("Audio: this Audio has no playback control.");this._startedAt=this.context.currentTime+e;let t=this.context.createBufferSource();return t.buffer=this.buffer,t.loop=this.loop,t.loopStart=this.loopStart,t.loopEnd=this.loopEnd,t.onended=this.onEnded.bind(this),t.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=t,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl!==!1)return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this;xe("Audio: this Audio has no playback control.")}stop(e=0){if(this.hasPlaybackControl!==!1)return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+e),this.source.onended=null),this.isPlaying=!1,this;xe("Audio: this Audio has no playback control.")}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].connect(this.filters[e]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let e=1,t=this.filters.length;e<t;e++)this.filters[e-1].disconnect(this.filters[e]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(e){return e||(e=[]),this._connected===!0?(this.disconnect(),this.filters=e.slice(),this.connect()):this.filters=e.slice(),this}setDetune(e){return this.detune=e,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(e){return this.setFilters(e?[e]:[])}setPlaybackRate(e){if(this.hasPlaybackControl!==!1)return this.playbackRate=e,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this;xe("Audio: this Audio has no playback control.")}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(xe("Audio: this Audio has no playback control."),!1):this.loop}setLoop(e){if(this.hasPlaybackControl!==!1)return this.loop=e,this.isPlaying===!0&&(this.source.loop=this.loop),this;xe("Audio: this Audio has no playback control.")}setLoopStart(e){return this.loopStart=e,this}setLoopEnd(e){return this.loopEnd=e,this}getVolume(){return this.gain.gain.value}setVolume(e){return this.gain.gain.setTargetAtTime(e,this.context.currentTime,.01),this}copy(e,t){return super.copy(e,t),e.sourceType!=="buffer"?(xe("Audio: Audio source type cannot be copied."),this):(this.autoplay=e.autoplay,this.buffer=e.buffer,this.detune=e.detune,this.loop=e.loop,this.loopStart=e.loopStart,this.loopEnd=e.loopEnd,this.offset=e.offset,this.duration=e.duration,this.playbackRate=e.playbackRate,this.hasPlaybackControl=e.hasPlaybackControl,this.sourceType=e.sourceType,this.filters=e.filters.slice(),this)}clone(e){return new this.constructor(this.listener).copy(this,e)}},Mr=new L,Cm=new bt,Fb=new L,Sr=new L,Hc=class extends Xo{constructor(e){super(e),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(e){return this.panner.refDistance=e,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(e){return this.panner.rolloffFactor=e,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(e){return this.panner.distanceModel=e,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(e){return this.panner.maxDistance=e,this}setDirectionalCone(e,t,n){return this.panner.coneInnerAngle=e,this.panner.coneOuterAngle=t,this.panner.coneOuterGain=n,this}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Mr,Cm,Fb),Sr.set(0,0,1).applyQuaternion(Cm);let t=this.panner;if(t.positionX){let n=this.context.currentTime+this.listener.timeDelta;t.positionX.linearRampToValueAtTime(Mr.x,n),t.positionY.linearRampToValueAtTime(Mr.y,n),t.positionZ.linearRampToValueAtTime(Mr.z,n),t.orientationX.linearRampToValueAtTime(Sr.x,n),t.orientationY.linearRampToValueAtTime(Sr.y,n),t.orientationZ.linearRampToValueAtTime(Sr.z,n)}else t.setPosition(Mr.x,Mr.y,Mr.z),t.setOrientation(Sr.x,Sr.y,Sr.z)}},jc=class{constructor(e,t=2048){this.analyser=e.context.createAnalyser(),this.analyser.fftSize=t,this.data=new Uint8Array(this.analyser.frequencyBinCount),e.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let e=0,t=this.getFrequencyData();for(let n=0;n<t.length;n++)e+=t[n];return e/t.length}},Ko=class{constructor(e,t,n){let i,r,s;switch(this.binding=e,this.valueSize=n,t){case"quaternion":i=this._slerp,r=this._slerpAdditive,s=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(6*n),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,s=this._setAdditiveIdentityOther,this.buffer=new Array(5*n);break;default:i=this._lerp,r=this._lerpAdditive,s=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(5*n)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=s,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,i=this.valueSize,r=e*i+i,s=this.cumulativeWeight;if(s===0){for(let o=0;o!==i;++o)n[r+o]=n[o];s=t}else{s+=t;let o=t/s;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=s}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,s=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=t*this._origIndex;this._mixBufferRegion(n,i,l,1-r,t)}s>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,i);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,s=i;r!==s;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=3*this.valueSize;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let s=0;s!==r;++s)e[t+s]=e[n+s]}_slerp(e,t,n,i){bt.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){let s=this._workIndex*r;bt.multiplyQuaternionsFlat(e,s,e,t,e,n),bt.slerpFlat(e,t,e,t,e,s,i)}_lerp(e,t,n,i,r){let s=1-i;for(let o=0;o!==r;++o){let l=t+o;e[l]=e[l]*s+e[n+o]*i}}_lerpAdditive(e,t,n,i,r){for(let s=0;s!==r;++s){let o=t+s;e[o]=e[o]+e[n+s]*i}}},Ap="\\[\\]\\.:\\/",Nb=new RegExp("["+Ap+"]","g"),xd="[^"+Ap+"]",Ub="[^"+Ap.replace("\\.","")+"]",Ob=new RegExp("^"+/((?:WC+[\/:])*)/.source.replace("WC",xd)+/(WCOD+)?/.source.replace("WCOD",Ub)+/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xd)+/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xd)+"$"),Bb=["material","materials","bones","map"],ot=class a{constructor(e,t,n){this.path=t,this.parsedPath=n||a.parseTrackName(t),this.node=a.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new a.Composite(e,t,n):new a(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Nb,"")}static parseTrackName(e){let t=Ob.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Bb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=a.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void xe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let s=e[i];if(s===void 0)return void Ie("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+i+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=class{constructor(a,e,t){let n=t||ot.parseTrackName(e);this._targetGroup=a,this._bindings=a.subscribe_(e,n)}getValue(a,e){this.bind();let t=this._targetGroup.nCachedObjects_,n=this._bindings[t];n!==void 0&&n.getValue(a,e)}setValue(a,e){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].setValue(a,e)}bind(){let a=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=a.length;e!==t;++e)a[e].bind()}unbind(){let a=this._bindings;for(let e=this._targetGroup.nCachedObjects_,t=a.length;e!==t;++e)a[e].unbind()}},ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray],ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wc=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=fn(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let e={};this._indicesByUUID=e;for(let n=0,i=arguments.length;n!==i;++n)e[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let t=this;this.stats={objects:{get total(){return t._objects.length},get inUse(){return this.total-t.nCachedObjects_}},get bindingsPerObject(){return t._bindings.length}}}add(){let e=this._objects,t=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,s=r.length,o,l=e.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){let d=arguments[h],p=d.uuid,f=t[p];if(f===void 0){f=l++,t[p]=f,e.push(d);for(let m=0,v=s;m!==v;++m)r[m].push(new ot(d,n[m],i[m]))}else if(f<c){o=e[f];let m=--c,v=e[m];t[v.uuid]=f,e[f]=v,t[p]=m,e[m]=d;for(let b=0,g=s;b!==g;++b){let _=r[b],x=_[m],M=_[f];_[f]=x,M===void 0&&(M=new ot(d,n[b],i[b])),_[m]=M}}else e[f]!==o&&Ie("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_;for(let s=0,o=arguments.length;s!==o;++s){let l=arguments[s],c=l.uuid,h=t[c];if(h!==void 0&&h>=r){let u=r++,d=e[u];t[d.uuid]=h,e[h]=d,t[c]=u,e[u]=l;for(let p=0,f=i;p!==f;++p){let m=n[p],v=m[u],b=m[h];m[h]=v,m[u]=b}}}this.nCachedObjects_=r}uncache(){let e=this._objects,t=this._indicesByUUID,n=this._bindings,i=n.length,r=this.nCachedObjects_,s=e.length;for(let o=0,l=arguments.length;o!==l;++o){let c=arguments[o].uuid,h=t[c];if(h!==void 0)if(delete t[c],h<r){let u=--r,d=e[u],p=--s,f=e[p];t[d.uuid]=h,e[h]=d,t[f.uuid]=u,e[u]=f,e.pop();for(let m=0,v=i;m!==v;++m){let b=n[m],g=b[u],_=b[p];b[h]=g,b[u]=_,b.pop()}}else{let u=--s,d=e[u];u>0&&(t[d.uuid]=h),e[h]=d,e.pop();for(let p=0,f=i;p!==f;++p){let m=n[p];m[h]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(e,t){let n=this._bindingsIndicesByPath,i=n[e],r=this._bindings;if(i!==void 0)return r[i];let s=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[e]=i,s.push(e),o.push(t),r.push(u);for(let d=h,p=l.length;d!==p;++d){let f=l[d];u[d]=new ot(f,e,t)}return u}unsubscribe_(e){let t=this._bindingsIndicesByPath,n=t[e];if(n!==void 0){let i=this._paths,r=this._parsedPaths,s=this._bindings,o=s.length-1,l=s[o];t[e[o]]=n,s[n]=l,s.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}},Yo=class{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;let r=t.tracks,s=r.length,o=new Array(s),l={endingStart:Hi,endingEnd:Hi};for(let c=0;c!==s;++c){let h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(s),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let i=this._clip.duration,r=e._clip.duration,s=r/i,o=i/r;e.warp(1,s,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let i=this._mixer,r=i.time,s=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);let l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/s,c[1]=t/s,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled)return void this._updateWeight(e);let r=this._startTime;if(r!==null){let l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);let s=this._updateTime(t),o=this._updateWeight(e);if(o>0){let l=this._interpolants,c=this._propertyBindings;if(this.blendMode===xu)for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulateAdditive(o);else for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(s),c[h].accumulate(i,o)}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;n!==null&&(t*=n.evaluate(e)[0],e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t))}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,i=this.time+e,r=this._loopCount,s=n===2202;if(e===0)return r===-1||!s||1&~r?i:t-i;if(n===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else{if(!(i<0)){this.time=i;break e}i=0}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,s)):this._setEndings(this.repetitions===0,!0,s)),i>=t||i<0){let o=Math.floor(i/t);i-=t*o,r+=Math.abs(o);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){let c=e<0;this._setEndings(c,!c,s)}else this._setEndings(!1,!1,s);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(s&&!(1&~r))return t-i}return i}_setEndings(e,t,n){let i=this._interpolantSettings;n?(i.endingStart=ji,i.endingEnd=ji):(i.endingStart=e?this.zeroSlopeAtStart?ji:Hi:Da,i.endingEnd=t?this.zeroSlopeAtEnd?ji:Hi:Da)}_scheduleFading(e,t,n){let i=this._mixer,r=i.time,s=this._weightInterpolant;s===null&&(s=i._lendControlInterpolant(),this._weightInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}},kb=new Float32Array(1),Jo=class extends mn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,s=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){let d=i[u],p=d.name,f=h[p];if(f!==void 0)++f.referenceCount,s[u]=f;else{if(f=s[u],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,l,p));continue}let m=t&&t._propertyBindings[u].binding.parsedPath;f=new Ko(ot.create(n,p,m),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,l,p),s[u]=f}o[u].resultBuffer=f.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let i=this._actions,r=this._actionsByClip,s=r[t];if(s===void 0)s={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=s;else{let o=s.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=i.length,i.push(e),s.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,s=this._actionsByClip,o=s[r],l=o.knownActions,c=l[l.length-1],h=e._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),e._byClipCacheIndex=null,delete o.actionByRoot[(e._localRoot||this._root).uuid],l.length===0&&delete s[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let i=this._bindingsByRootAndName,r=this._bindings,s=i[t];s===void 0&&(s={},i[t]=s),s[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,s=this._bindingsByRootAndName,o=s[i],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete s[i]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new rs(new Float32Array(2),new Float32Array(2),1,kb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let i=t||this._root,r=i.uuid,s=typeof e=="string"?Hn.findByName(i,e):e,o=s!==null?s.uuid:e,l=this._actionsByClip[o],c=null;if(n===void 0&&(n=s!==null?s.blendMode:dp),l!==void 0){let u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],s===null&&(s=c._clip)}if(s===null)return null;let h=new Yo(this,s,t,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(e,t){let n=t||this._root,i=n.uuid,r=typeof e=="string"?Hn.findByName(n,e):e,s=r?r.uuid:e,o=this._actionsByClip[s];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){let e=this._actions;for(let t=this._nActiveActions-1;t>=0;--t)e[t].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),s=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(i,e,r,s);let o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(s);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){let s=r.knownActions;for(let o=0,l=s.length;o!==l;++o){let c=s[o];this._deactivateAction(c);let h=c._cacheIndex,u=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let r in n){let s=n[r].actionByRoot[t];s!==void 0&&(this._deactivateAction(s),this._removeInactiveAction(s))}let i=this._bindingsByRootAndName[t];if(i!==void 0)for(let r in i){let s=i[r];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},qc=class extends ka{constructor(e=1,t=1,n=1,i={}){super(e,t,i),this.isRenderTarget3D=!0,this.depth=n,this.texture=new Rr(null,e,t,n),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}},Xc=class a{constructor(e){this.value=e}clone(){return new a(this.value.clone===void 0?this.value:this.value.clone())}},zb=0,Kc=class extends mn{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:zb++}),this.name="",this.usage=Na,this.uniforms=[]}add(e){return this.uniforms.push(e),this}remove(e){let t=this.uniforms.indexOf(e);return t!==-1&&this.uniforms.splice(t,1),this}setName(e){return this.name=e,this}setUsage(e){return this.usage=e,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(e){this.name=e.name,this.usage=e.usage;let t=e.uniforms;this.uniforms.length=0;for(let n=0,i=t.length;n<i;n++){let r=Array.isArray(t[n])?t[n]:[t[n]];for(let s=0;s<r.length;s++)this.uniforms.push(r[s].clone())}return this}clone(){return new this.constructor().copy(this)}},Yc=class extends li{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},Jc=class{constructor(e,t,n,i,r,s=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=e,this.type=t,this.itemSize=n,this.elementSize=i,this.count=r,this.normalized=s,this.version=0}set needsUpdate(e){e===!0&&this.version++}setBuffer(e){return this.buffer=e,this}setType(e,t){return this.type=e,this.elementSize=t,this}setItemSize(e){return this.itemSize=e,this}setCount(e){return this.count=e,this}},Pm=new Le,Zc=class{constructor(e,t,n=0,i=1/0){this.ray=new Ti(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Cr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Ie("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Pm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Pm),this}intersectObject(e,t=!0,n=[]){return Nd(e,this,n,t),n.sort(Im),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Nd(e[i],this,n,t);return n.sort(Im),n}};function Im(a,e){return a.distance-e.distance}function Nd(a,e,t,n){let i=!0;if(a.layers.test(e.layers)&&a.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=a.children;for(let s=0,o=r.length;s<o;s++)Nd(r[s],e,t,!0)}}var Qc=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,xe("THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},$c=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Be(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Be(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},eh=class{constructor(e=1,t=0,n=0){this.radius=e,this.theta=t,this.y=n}set(e,t,n){return this.radius=e,this.theta=t,this.y=n,this}copy(e){return this.radius=e.radius,this.theta=e.theta,this.y=e.y,this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+n*n),this.theta=Math.atan2(e,n),this.y=t,this}clone(){return new this.constructor().copy(this)}},th=class a{constructor(e,t,n,i){a.prototype.isMatrix2=!0,this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}},Lm=new le,nh=class{constructor(e=new le(1/0,1/0),t=new le(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Lm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Lm).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Dm=new L,dc=new L,Ca=new L,Pa=new L,yd=new L,Gb=new L,Vb=new L,ih=class{constructor(e=new L,t=new L){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Dm.subVectors(e,this.start),dc.subVectors(this.end,this.start);let n=dc.dot(dc),i=dc.dot(Dm)/n;return t&&(i=Be(i,0,1)),i}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}distanceSqToLine3(e,t=Gb,n=Vb){let i=10000000000000001e-32,r,s,o=this.start,l=e.start,c=this.end,h=e.end;Ca.subVectors(c,o),Pa.subVectors(h,l),yd.subVectors(o,l);let u=Ca.dot(Ca),d=Pa.dot(Pa),p=Pa.dot(yd);if(u<=i&&d<=i)return t.copy(o),n.copy(l),t.sub(n),t.dot(t);if(u<=i)r=0,s=p/d,s=Be(s,0,1);else{let f=Ca.dot(yd);if(d<=i)s=0,r=Be(-f/u,0,1);else{let m=Ca.dot(Pa),v=u*d-m*m;r=v!==0?Be((m*p-f*d)/v,0,1):0,s=(m*r+p)/d,s<0?(s=0,r=Be(-f/u,0,1)):s>1&&(s=1,r=Be((m-f)/u,0,1))}}return t.copy(o).addScaledVector(Ca,r),n.copy(l).addScaledVector(Pa,s),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Fm=new L,rh=class extends it{constructor(e,t){super(),this.light=e,this.matrixAutoUpdate=!1,this.color=t,this.type="SpotLightHelper";let n=new Fe,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let s=0,o=1,l=32;s<l;s++,o++){let c=s/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Ee(i,3));let r=new Nt({fog:!1,toneMapped:!1});this.cone=new jt(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);let e=this.light.distance?this.light.distance:1e3,t=e*Math.tan(this.light.angle);this.cone.scale.set(t,t,e),Fm.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Fm),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},Gi=new L,pc=new Le,Md=new Le,Zo=class extends jt{constructor(e){let t=qg(e),n=new Fe,i=[],r=[];for(let l=0;l<t.length;l++){let c=t[l];c.parent&&c.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Ee(i,3)),n.setAttribute("color",new Ee(r,3)),super(n,new Nt({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0})),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=e,this.bones=t,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1;let s=new ye(255),o=new ye(65280);this.setColors(s,o)}updateMatrixWorld(e){let t=this.bones,n=this.geometry,i=n.getAttribute("position");Md.copy(this.root.matrixWorld).invert();for(let r=0,s=0;r<t.length;r++){let o=t[r];o.parent&&o.parent.isBone&&(pc.multiplyMatrices(Md,o.matrixWorld),Gi.setFromMatrixPosition(pc),i.setXYZ(s,Gi.x,Gi.y,Gi.z),pc.multiplyMatrices(Md,o.parent.matrixWorld),Gi.setFromMatrixPosition(pc),i.setXYZ(s+1,Gi.x,Gi.y,Gi.z),s+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(e)}setColors(e,t){let n=this.geometry.getAttribute("color");for(let i=0;i<n.count;i+=2)n.setXYZ(i,e.r,e.g,e.b),n.setXYZ(i+1,t.r,t.g,t.b);return n.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function qg(a){let e=[];a.isBone===!0&&e.push(a);for(let t=0;t<a.children.length;t++)e.push(...qg(a.children[t]));return e}var ah=class extends $e{constructor(e,t,n){super(new es(t,4,2),new pt({wireframe:!0,fog:!1,toneMapped:!1})),this.light=e,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},Hb=new L,Nm=new ye,Um=new ye,sh=class extends it{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let i=new $a(t);i.rotateY(.5*Math.PI),this.material=new pt({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=i.getAttribute("position"),s=new Float32Array(3*r.count);i.setAttribute("color",new Je(s,3)),this.add(new $e(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let e=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let t=e.geometry.getAttribute("color");Nm.copy(this.light.color),Um.copy(this.light.groundColor);for(let n=0,i=t.count;n<i;n++){let r=n<i/2?Nm:Um;t.setXYZ(n,r.r,r.g,r.b)}t.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),e.lookAt(Hb.setFromMatrixPosition(this.light.matrixWorld).negate())}},oh=class extends jt{constructor(e=10,t=10,n=4473924,i=8947848){n=new ye(n),i=new ye(i);let r=t/2,s=e/t,o=e/2,l=[],c=[];for(let u=0,d=0,p=-o;u<=t;u++,p+=s){l.push(-o,0,p,o,0,p),l.push(p,0,-o,p,0,o);let f=u===r?n:i;f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3,f.toArray(c,d),d+=3}let h=new Fe;h.setAttribute("position",new Ee(l,3)),h.setAttribute("color",new Ee(c,3)),super(h,new Nt({vertexColors:!0,toneMapped:!1})),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},lh=class extends jt{constructor(e=10,t=16,n=8,i=64,r=4473924,s=8947848){r=new ye(r),s=new ye(s);let o=[],l=[];if(t>1)for(let h=0;h<t;h++){let u=h/t*(2*Math.PI),d=Math.sin(u)*e,p=Math.cos(u)*e;o.push(0,0,0),o.push(d,0,p);let f=1&h?r:s;l.push(f.r,f.g,f.b),l.push(f.r,f.g,f.b)}for(let h=0;h<n;h++){let u=1&h?r:s,d=e-e/n*h;for(let p=0;p<i;p++){let f=p/i*(2*Math.PI),m=Math.sin(f)*d,v=Math.cos(f)*d;o.push(m,0,v),l.push(u.r,u.g,u.b),f=(p+1)/i*(2*Math.PI),m=Math.sin(f)*d,v=Math.cos(f)*d,o.push(m,0,v),l.push(u.r,u.g,u.b)}}let c=new Fe;c.setAttribute("position",new Ee(o,3)),c.setAttribute("color",new Ee(l,3)),super(c,new Nt({vertexColors:!0,toneMapped:!1})),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}},Om=new L,fc=new L,Bm=new L,ch=class extends it{constructor(e,t,n){super(),this.light=e,this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",t===void 0&&(t=1);let i=new Fe;i.setAttribute("position",new Ee([-t,t,0,t,t,0,t,-t,0,-t,-t,0,-t,t,0],3));let r=new Nt({fog:!1,toneMapped:!1});this.lightPlane=new gn(i,r),this.add(this.lightPlane),i=new Fe,i.setAttribute("position",new Ee([0,0,0,0,0,1],3)),this.targetLine=new gn(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Om.setFromMatrixPosition(this.light.matrixWorld),fc.setFromMatrixPosition(this.light.target.matrixWorld),Bm.subVectors(fc,Om),this.lightPlane.lookAt(fc),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(fc),this.targetLine.scale.z=Bm.length()}},mc=new L,wt=new Vr,hh=class extends jt{constructor(e){let t=new Fe,n=new Nt({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],s={};function o(f,m){l(f),l(m)}function l(f){i.push(0,0,0),r.push(0,0,0),s[f]===void 0&&(s[f]=[]),s[f].push(i.length/3-1)}o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4"),t.setAttribute("position",new Ee(i,3)),t.setAttribute("color",new Ee(r,3)),super(t,n),this.type="CameraHelper",this.camera=e,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=e.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=s,this.update();let c=new ye(16755200),h=new ye(16711680),u=new ye(43775),d=new ye(16777215),p=new ye(3355443);this.setColors(c,h,u,d,p)}setColors(e,t,n,i,r){let s=this.geometry.getAttribute("color");return s.setXYZ(0,e.r,e.g,e.b),s.setXYZ(1,e.r,e.g,e.b),s.setXYZ(2,e.r,e.g,e.b),s.setXYZ(3,e.r,e.g,e.b),s.setXYZ(4,e.r,e.g,e.b),s.setXYZ(5,e.r,e.g,e.b),s.setXYZ(6,e.r,e.g,e.b),s.setXYZ(7,e.r,e.g,e.b),s.setXYZ(8,e.r,e.g,e.b),s.setXYZ(9,e.r,e.g,e.b),s.setXYZ(10,e.r,e.g,e.b),s.setXYZ(11,e.r,e.g,e.b),s.setXYZ(12,e.r,e.g,e.b),s.setXYZ(13,e.r,e.g,e.b),s.setXYZ(14,e.r,e.g,e.b),s.setXYZ(15,e.r,e.g,e.b),s.setXYZ(16,e.r,e.g,e.b),s.setXYZ(17,e.r,e.g,e.b),s.setXYZ(18,e.r,e.g,e.b),s.setXYZ(19,e.r,e.g,e.b),s.setXYZ(20,e.r,e.g,e.b),s.setXYZ(21,e.r,e.g,e.b),s.setXYZ(22,e.r,e.g,e.b),s.setXYZ(23,e.r,e.g,e.b),s.setXYZ(24,t.r,t.g,t.b),s.setXYZ(25,t.r,t.g,t.b),s.setXYZ(26,t.r,t.g,t.b),s.setXYZ(27,t.r,t.g,t.b),s.setXYZ(28,t.r,t.g,t.b),s.setXYZ(29,t.r,t.g,t.b),s.setXYZ(30,t.r,t.g,t.b),s.setXYZ(31,t.r,t.g,t.b),s.setXYZ(32,n.r,n.g,n.b),s.setXYZ(33,n.r,n.g,n.b),s.setXYZ(34,n.r,n.g,n.b),s.setXYZ(35,n.r,n.g,n.b),s.setXYZ(36,n.r,n.g,n.b),s.setXYZ(37,n.r,n.g,n.b),s.setXYZ(38,i.r,i.g,i.b),s.setXYZ(39,i.r,i.g,i.b),s.setXYZ(40,r.r,r.g,r.b),s.setXYZ(41,r.r,r.g,r.b),s.setXYZ(42,r.r,r.g,r.b),s.setXYZ(43,r.r,r.g,r.b),s.setXYZ(44,r.r,r.g,r.b),s.setXYZ(45,r.r,r.g,r.b),s.setXYZ(46,r.r,r.g,r.b),s.setXYZ(47,r.r,r.g,r.b),s.setXYZ(48,r.r,r.g,r.b),s.setXYZ(49,r.r,r.g,r.b),s.needsUpdate=!0,this}update(){let e=this.geometry,t=this.pointMap,n,i;if(wt.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)n=1,i=0;else if(this.camera.coordinateSystem===kn)n=-1,i=1;else{if(this.camera.coordinateSystem!==Ki)throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);n=0,i=1}Rt("c",t,e,wt,0,0,n),Rt("t",t,e,wt,0,0,i),Rt("n1",t,e,wt,-1,-1,n),Rt("n2",t,e,wt,1,-1,n),Rt("n3",t,e,wt,-1,1,n),Rt("n4",t,e,wt,1,1,n),Rt("f1",t,e,wt,-1,-1,i),Rt("f2",t,e,wt,1,-1,i),Rt("f3",t,e,wt,-1,1,i),Rt("f4",t,e,wt,1,1,i),Rt("u1",t,e,wt,.7,1.1,n),Rt("u2",t,e,wt,-.7,1.1,n),Rt("u3",t,e,wt,0,2,n),Rt("cf1",t,e,wt,-1,0,i),Rt("cf2",t,e,wt,1,0,i),Rt("cf3",t,e,wt,0,-1,i),Rt("cf4",t,e,wt,0,1,i),Rt("cn1",t,e,wt,-1,0,n),Rt("cn2",t,e,wt,1,0,n),Rt("cn3",t,e,wt,0,-1,n),Rt("cn4",t,e,wt,0,1,n),e.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}};function Rt(a,e,t,n,i,r,s){mc.set(i,r,s).unproject(n);let o=e[a];if(o!==void 0){let l=t.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],mc.x,mc.y,mc.z)}}var gc=new Ct,uh=class extends jt{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Fe;r.setIndex(new Je(n,1)),r.setAttribute("position",new Je(i,3)),super(r,new Nt({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&gc.setFromObject(this.object),gc.isEmpty())return;let e=gc.min,t=gc.max,n=this.geometry.attributes.position,i=n.array;i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=e.x,i[4]=t.y,i[5]=t.z,i[6]=e.x,i[7]=e.y,i[8]=t.z,i[9]=t.x,i[10]=e.y,i[11]=t.z,i[12]=t.x,i[13]=t.y,i[14]=e.z,i[15]=e.x,i[16]=t.y,i[17]=e.z,i[18]=e.x,i[19]=e.y,i[20]=e.z,i[21]=t.x,i[22]=e.y,i[23]=e.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}},dh=class extends jt{constructor(e,t=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Fe;i.setIndex(new Je(n,1)),i.setAttribute("position",new Ee([1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],3)),super(i,new Nt({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}},ph=class extends gn{constructor(e,t=1,n=16776960){let i=n,r=new Fe;r.setAttribute("position",new Ee([1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],3)),r.computeBoundingSphere(),super(r,new Nt({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=e,this.size=t;let s=new Fe;s.setAttribute("position",new Ee([1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],3)),s.computeBoundingSphere(),this.add(new $e(s,new pt({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(e){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(e)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},km=new L,bc,Sd,fh=class extends it{constructor(e=new L(0,0,1),t=new L(0,0,0),n=1,i=16776960,r=.2*n,s=.2*r){super(),this.type="ArrowHelper",bc===void 0&&(bc=new Fe,bc.setAttribute("position",new Ee([0,0,0,0,1,0],3)),Sd=new qa(.5,1,5,1),Sd.translate(0,-.5,0)),this.position.copy(t),this.line=new gn(bc,new Nt({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new $e(Sd,new pt({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,s)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{km.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(km,t)}}setLength(e,t=.2*e,n=.2*t){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},mh=class extends jt{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],n=new Fe;n.setAttribute("position",new Ee(t,3)),n.setAttribute("color",new Ee([1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],3)),super(n,new Nt({vertexColors:!0,toneMapped:!1})),this.type="AxesHelper"}setColors(e,t,n){let i=new ye,r=this.geometry.attributes.color.array;return i.set(e),i.toArray(r,0),i.toArray(r,3),i.set(t),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}},gh=class{constructor(){this.type="ShapePath",this.color=new ye,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new Br,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,i){return this.currentPath.quadraticCurveTo(e,t,n,i),this}bezierCurveTo(e,t,n,i,r,s){return this.currentPath.bezierCurveTo(e,t,n,i,r,s),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(v,b){let g=b.length,_=!1;for(let x=g-1,M=0;M<g;x=M++){let y=b[x],P=b[M],I=P.x-y.x,E=P.y-y.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(y=b[M],I=-I,P=b[x],E=-E),v.y<y.y||v.y>P.y)continue;if(v.y===y.y){if(v.x===y.x)return!0}else{let N=E*(v.x-y.x)-I*(v.y-y.y);if(N===0)return!0;if(N<0)continue;_=!_}}else{if(v.y!==y.y)continue;if(P.x<=v.x&&v.x<=y.x||y.x<=v.x&&v.x<=P.x)return!0}}return _}let n=Mn.isClockWise,i=this.subPaths;if(i.length===0)return[];let r,s,o,l=[];if(i.length===1)return s=i[0],o=new si,o.curves=s.curves,l.push(o),l;let c=!n(i[0].getPoints());c=e?!c:c;let h=[],u=[],d,p,f=[],m=0;u[m]=void 0,f[m]=[];for(let v=0,b=i.length;v<b;v++)s=i[v],d=s.getPoints(),r=n(d),r=e?!r:r,r?(!c&&u[m]&&m++,u[m]={s:new si,p:d},u[m].s.curves=s.curves,c&&m++,f[m]=[]):f[m].push({h:s,p:d[0]});if(!u[0])return(function(v){let b=[];for(let g=0,_=v.length;g<_;g++){let x=v[g],M=new si;M.curves=x.curves,b.push(M)}return b})(i);if(u.length>1){let v=!1,b=0;for(let g=0,_=u.length;g<_;g++)h[g]=[];for(let g=0,_=u.length;g<_;g++){let x=f[g];for(let M=0;M<x.length;M++){let y=x[M],P=!0;for(let I=0;I<u.length;I++)t(y.p,u[I].p)&&(g!==I&&b++,P?(P=!1,h[I].push(y)):v=!0);P&&h[g].push(y)}}b>0&&v===!1&&(f=h)}for(let v=0,b=u.length;v<b;v++){o=u[v].s,l.push(o),p=f[v];for(let g=0,_=p.length;g<_;g++)o.holes.push(p[g].h)}return l}},bh=class extends mn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){e!==void 0?(this.domElement!==null&&this.disconnect(),this.domElement=e):xe("Controls: connect() now requires an element.")}disconnect(){}dispose(){}update(){}};function Su(a,e,t,n){let i=(function(r){switch(r){case un:case Uh:return{byteLength:1,components:1};case Jr:case Oh:case Vt:return{byteLength:2,components:1};case il:case rl:return{byteLength:2,components:4};case qn:case nl:case Ft:return{byteLength:4,components:1};case Bh:case kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)})(n);switch(t){case 1021:return a*e;case al:case fs:return a*e/i.components*i.byteLength;case 1030:case 1031:return a*e*2/i.components*i.byteLength;case 1022:return a*e*3/i.components*i.byteLength;case Ht:case 1033:return a*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(a,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(a,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:case 37808:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(a/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(a/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}var vh=class{static contain(e,t){return(function(n,i){let r=n.image&&n.image.width?n.image.width/n.image.height:1;return r>i?(n.repeat.x=1,n.repeat.y=r/i,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2):(n.repeat.x=i/r,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0),n})(e,t)}static cover(e,t){return(function(n,i){let r=n.image&&n.image.width?n.image.width/n.image.height:1;return r>i?(n.repeat.x=i/r,n.repeat.y=1,n.offset.x=(1-n.repeat.x)/2,n.offset.y=0):(n.repeat.x=1,n.repeat.y=r/i,n.offset.x=0,n.offset.y=(1-n.repeat.y)/2),n})(e,t)}static fill(e){return(function(t){return t.repeat.x=1,t.repeat.y=1,t.offset.x=0,t.offset.y=0,t})(e)}static getByteLength(e,t,n,i){return Su(e,t,n,i)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"183"}})),typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="183");function m0(){let a=null,e=!1,t=null,n=null;function i(r,s){t(r,s),n=a.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=a.requestAnimationFrame(i),e=!0)},stop:function(){a.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){a=r}}}function jb(a){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(a.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(r,s){let o=r.array,l=r.usage,c=o.byteLength,h=a.createBuffer(),u;if(a.bindBuffer(s,h),a.bufferData(s,o,l),r.onUploadCallback(),o instanceof Float32Array)u=a.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=a.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?a.HALF_FLOAT:a.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=a.SHORT;else if(o instanceof Uint32Array)u=a.UNSIGNED_INT;else if(o instanceof Int32Array)u=a.INT;else if(o instanceof Int8Array)u=a.BYTE;else if(o instanceof Uint8Array)u=a.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=a.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,s,o){let l=s.array,c=s.updateRanges;if(a.bindBuffer(o,r),c.length===0)a.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],p=c[u];p.start<=d.start+d.count+1?d.count=Math.max(d.count,p.start+p.count-d.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let p=c[u];a.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}s.clearUpdateRanges()}s.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var Ze={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Se={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Xn={basic:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ye(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Jt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Jt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Jt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Jt([Se.points,Se.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Jt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Jt([Se.common,Se.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Jt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Jt([Se.sprite,Se.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:Jt([Se.common,Se.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:Jt([Se.lights,Se.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Xn.physical={uniforms:Jt([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Tu={r:0,b:0,g:0},ta=new ln,Wb=new Le;function qb(a,e,t,n,i,r){let s=new ye(0),o,l,c=i===!0?0:1,h=null,u=0,d=null;function p(m){let v=m.isScene===!0?m.background:null;if(v&&v.isTexture){let b=m.backgroundBlurriness>0;v=e.get(v,b)}return v}function f(m,v){m.getRGB(Tu,Sp(a)),t.buffers.color.setClear(Tu.r,Tu.g,Tu.b,v,r)}return{getClearColor:function(){return s},setClearColor:function(m,v=1){s.set(m),c=v,f(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,f(s,c)},render:function(m){let v=!1,b=p(m);b===null?f(s,c):b&&b.isColor&&(f(b,1),v=!0);let g=a.xr.getEnvironmentBlendMode();g==="additive"?t.buffers.color.setClear(0,0,0,1,r):g==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(a.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))},addToRenderList:function(m,v){let b=p(v);b&&(b.isCubeTexture||b.mapping===nr)?(l===void 0&&(l=new $e(new tn(1,1,1),new St({name:"BackgroundCubeMaterial",uniforms:ea(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(g,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),ta.copy(v.backgroundRotation),ta.x*=-1,ta.y*=-1,ta.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ta.y*=-1,ta.z*=-1),l.material.uniforms.envMap.value=b,l.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Wb.makeRotationFromEuler(ta)),l.material.toneMapped=et.getTransfer(b.colorSpace)!==ct,h===b&&u===b.version&&d===a.toneMapping||(l.material.needsUpdate=!0,h=b,u=b.version,d=a.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null)):b&&b.isTexture&&(o===void 0&&(o=new $e(new hn(2,2),new St({name:"BackgroundMaterial",uniforms:ea(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=b,o.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,o.material.toneMapped=et.getTransfer(b.colorSpace)!==ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),o.material.uniforms.uvTransform.value.copy(b.matrix),h===b&&u===b.version&&d===a.toneMapping||(o.material.needsUpdate=!0,h=b,u=b.version,d=a.toneMapping),o.layers.enableAll(),m.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Xb(a,e){let t=a.getParameter(a.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,s=!1;function o(b){return a.bindVertexArray(b)}function l(b){return a.deleteVertexArray(b)}function c(b){let g=[],_=[],x=[];for(let M=0;M<t;M++)g[M]=0,_[M]=0,x[M]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:_,attributeDivisors:x,object:b,attributes:{},index:null}}function h(){let b=r.newAttributes;for(let g=0,_=b.length;g<_;g++)b[g]=0}function u(b){d(b,0)}function d(b,g){let _=r.newAttributes,x=r.enabledAttributes,M=r.attributeDivisors;_[b]=1,x[b]===0&&(a.enableVertexAttribArray(b),x[b]=1),M[b]!==g&&(a.vertexAttribDivisor(b,g),M[b]=g)}function p(){let b=r.newAttributes,g=r.enabledAttributes;for(let _=0,x=g.length;_<x;_++)g[_]!==b[_]&&(a.disableVertexAttribArray(_),g[_]=0)}function f(b,g,_,x,M,y,P){P===!0?a.vertexAttribIPointer(b,g,_,M,y):a.vertexAttribPointer(b,g,_,x,M,y)}function m(){v(),s=!0,r!==i&&(r=i,o(r.object))}function v(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(b,g,_,x,M){let y=!1,P=(function(I,E,N,S){let D=S.wireframe===!0,B=n[E.id];B===void 0&&(B={},n[E.id]=B);let U=I.isInstancedMesh===!0?I.id:0,V=B[U];V===void 0&&(V={},B[U]=V);let z=V[N.id];z===void 0&&(z={},V[N.id]=z);let q=z[D];return q===void 0&&(q=c(a.createVertexArray()),z[D]=q),q})(b,x,_,g);r!==P&&(r=P,o(r.object)),y=(function(I,E,N,S){let D=r.attributes,B=E.attributes,U=0,V=N.getAttributes();for(let z in V)if(V[z].location>=0){let q=D[z],ie=B[z];if(ie===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(ie=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(ie=I.instanceColor)),q===void 0||q.attribute!==ie||ie&&q.data!==ie.data)return!0;U++}return r.attributesNum!==U||r.index!==S})(b,x,_,M),y&&(function(I,E,N,S){let D={},B=E.attributes,U=0,V=N.getAttributes();for(let z in V)if(V[z].location>=0){let q=B[z];q===void 0&&(z==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),z==="instanceColor"&&I.instanceColor&&(q=I.instanceColor));let ie={};ie.attribute=q,q&&q.data&&(ie.data=q.data),D[z]=ie,U++}r.attributes=D,r.attributesNum=U,r.index=S})(b,x,_,M),M!==null&&e.update(M,a.ELEMENT_ARRAY_BUFFER),(y||s)&&(s=!1,(function(I,E,N,S){h();let D=S.attributes,B=N.getAttributes(),U=E.defaultAttributeValues;for(let V in B){let z=B[V];if(z.location>=0){let q=D[V];if(q===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let ie=q.normalized,de=q.itemSize,pe=e.get(q);if(pe===void 0)continue;let fe=pe.buffer,K=pe.type,X=pe.bytesPerElement,ne=K===a.INT||K===a.UNSIGNED_INT||q.gpuType===nl;if(q.isInterleavedBufferAttribute){let ae=q.data,ve=ae.stride,Re=q.offset;if(ae.isInstancedInterleavedBuffer){for(let R=0;R<z.locationSize;R++)d(z.location+R,ae.meshPerAttribute);I.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let R=0;R<z.locationSize;R++)u(z.location+R);a.bindBuffer(a.ARRAY_BUFFER,fe);for(let R=0;R<z.locationSize;R++)f(z.location+R,de/z.locationSize,K,ie,ve*X,(Re+de/z.locationSize*R)*X,ne)}else{if(q.isInstancedBufferAttribute){for(let ae=0;ae<z.locationSize;ae++)d(z.location+ae,q.meshPerAttribute);I.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ae=0;ae<z.locationSize;ae++)u(z.location+ae);a.bindBuffer(a.ARRAY_BUFFER,fe);for(let ae=0;ae<z.locationSize;ae++)f(z.location+ae,de/z.locationSize,K,ie,de*X,de/z.locationSize*ae*X,ne)}}else if(U!==void 0){let ie=U[V];if(ie!==void 0)switch(ie.length){case 2:a.vertexAttrib2fv(z.location,ie);break;case 3:a.vertexAttrib3fv(z.location,ie);break;case 4:a.vertexAttrib4fv(z.location,ie);break;default:a.vertexAttrib1fv(z.location,ie)}}}}p()})(b,g,_,x),M!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(M).buffer))},reset:m,resetDefaultState:v,dispose:function(){m();for(let b in n){let g=n[b];for(let _ in g){let x=g[_];for(let M in x){let y=x[M];for(let P in y)l(y[P].object),delete y[P];delete x[M]}}delete n[b]}},releaseStatesOfGeometry:function(b){if(n[b.id]===void 0)return;let g=n[b.id];for(let _ in g){let x=g[_];for(let M in x){let y=x[M];for(let P in y)l(y[P].object),delete y[P];delete x[M]}}delete n[b.id]},releaseStatesOfObject:function(b){for(let g in n){let _=n[g],x=b.isInstancedMesh===!0?b.id:0,M=_[x];if(M!==void 0){for(let y in M){let P=M[y];for(let I in P)l(P[I].object),delete P[I];delete M[y]}delete _[x],Object.keys(_).length===0&&delete n[g]}}},releaseStatesOfProgram:function(b){for(let g in n){let _=n[g];for(let x in _){let M=_[x];if(M[b.id]===void 0)continue;let y=M[b.id];for(let P in y)l(y[P].object),delete y[P];delete M[b.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Kb(a,e,t){let n;function i(r,s,o){o!==0&&(a.drawArraysInstanced(n,r,s,o),t.update(s,n,o))}this.setMode=function(r){n=r},this.render=function(r,s){a.drawArrays(n,r,s),t.update(s,n,1)},this.renderInstances=i,this.renderMultiDraw=function(r,s,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,r,0,s,0,o);let l=0;for(let c=0;c<o;c++)l+=s[c];t.update(l,n,1)},this.renderMultiDrawInstances=function(r,s,o,l){if(o===0)return;let c=e.get("WEBGL_multi_draw");if(c===null)for(let h=0;h<r.length;h++)i(r[h],s[h],l[h]);else{c.multiDrawArraysInstancedWEBGL(n,r,0,s,0,l,0,o);let h=0;for(let u=0;u<o;u++)h+=s[u]*l[u];t.update(h,n,1)}}}function Yb(a,e,t,n){let i;function r(l){if(l==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";l="mediump"}return l==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let s=t.precision!==void 0?t.precision:"highp",o=r(s);return o!==s&&(xe("WebGLRenderer:",s,"not supported, using",o,"instead."),s=o),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let l=e.get("EXT_texture_filter_anisotropic");i=a.getParameter(l.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,textureFormatReadable:function(l){return l===Ht||n.convert(l)===a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(l){let c=l===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(l!==un&&n.convert(l)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&l!==Ft&&!c)},precision:s,logarithmicDepthBuffer:t.logarithmicDepthBuffer===!0,reversedDepthBuffer:t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),maxTextures:a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:a.getParameter(a.MAX_TEXTURE_SIZE),maxCubemapSize:a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:a.getParameter(a.MAX_VERTEX_ATTRIBS),maxVertexUniforms:a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:a.getParameter(a.MAX_VARYING_VECTORS),maxFragmentUniforms:a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:a.getParameter(a.MAX_SAMPLES),samples:a.getParameter(a.SAMPLES)}}function Jb(a){let e=this,t=null,n=0,i=!1,r=!1,s=new Nn,o=new Ve,l={value:null,needsUpdate:!1};function c(h,u,d,p){let f=h!==null?h.length:0,m=null;if(f!==0){if(m=l.value,p!==!0||m===null){let v=d+4*f,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<v)&&(m=new Float32Array(v));for(let g=0,_=d;g!==f;++g,_+=4)s.copy(h[g]).applyMatrix4(b,o),s.normal.toArray(m,_),m[_+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=f,e.numIntersection=0,m}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||i;return i=u,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let p=h.clippingPlanes,f=h.clipIntersection,m=h.clipShadows,v=a.get(h);if(!i||p===null||p.length===0||r&&!m)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let b=r?0:n,g=4*b,_=v.clippingState||null;l.value=_,_=c(p,u,g,d);for(let x=0;x!==g;++x)_[x]=t[x];v.clippingState=_,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=b}}}var Xg=[.125,.215,.35,.446,.526,.582],dl=20,pl=new hi,Kg=new ye,Rp=null,Cp=0,Pp=0,Ip=!1,Zb=new L,gl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:s=256,position:o=Zb}=r;Rp=this._renderer.getRenderTarget(),Cp=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Rp,Cp,Pp),this._renderer.xr.enabled=Ip,e.scissorTest=!1,gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pi||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Rp=this._renderer.getRenderTarget(),Cp=this._renderer.getActiveCubeFace(),Pp=this._renderer.getActiveMipmapLevel(),Ip=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:lt,minFilter:lt,generateMipmaps:!1,type:Vt,format:Ht,colorSpace:At,depthBuffer:!1},i=Yg(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yg(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=(function(s){let o=[],l=[],c=[],h=s,u=s-4+1+Xg.length;for(let d=0;d<u;d++){let p=Math.pow(2,h);o.push(p);let f=1/p;d>s-4?f=Xg[d-s+4-1]:d===0&&(f=0),l.push(f);let m=1/(p-2),v=-m,b=1+m,g=[v,v,b,v,b,b,v,v,b,b,v,b],_=6,x=6,M=3,y=2,P=1,I=new Float32Array(M*x*_),E=new Float32Array(y*x*_),N=new Float32Array(P*x*_);for(let D=0;D<_;D++){let B=D%3*2/3-1,U=D>2?0:-1,V=[B,U,0,B+2/3,U,0,B+2/3,U+1,0,B,U,0,B+2/3,U+1,0,B,U+1,0];I.set(V,M*x*D),E.set(g,y*x*D);let z=[D,D,D,D,D,D];N.set(z,P*x*D)}let S=new Fe;S.setAttribute("position",new Je(I,M)),S.setAttribute("uv",new Je(E,y)),S.setAttribute("faceIndex",new Je(N,P)),c.push(new $e(S,null)),h>4&&h--}return{lodMeshes:c,sizeLods:o,sigmas:l}})(r)),this._blurMaterial=(function(s,o,l){let c=new Float32Array(dl),h=new L(0,1,0);return new St({name:"SphericalGaussianBlur",defines:{n:dl,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:c},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:h}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})})(r,e,t),this._ggxMaterial=(function(s,o,l){return new St({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:256,CUBEUV_TEXEL_WIDTH:1/o,CUBEUV_TEXEL_HEIGHT:1/l,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Eu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})})(r,e,t)}return i}_compileMaterial(e){let t=new $e(new Fe,e);this._renderer.compile(t,pl)}_sceneToCubeUV(e,t,n,i,r){let s=new mt(90,1,t,n),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,h=c.autoClear,u=c.toneMapping;c.getClearColor(Kg),c.toneMapping=An,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(i),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $e(new tn,new pt({name:"PMREM.Background",side:rn,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,p=d.material,f=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,f=!0):(p.color.copy(Kg),f=!0);for(let v=0;v<6;v++){let b=v%3;b===0?(s.up.set(0,o[v],0),s.position.set(r.x,r.y,r.z),s.lookAt(r.x+l[v],r.y,r.z)):b===1?(s.up.set(0,0,o[v]),s.position.set(r.x,r.y,r.z),s.lookAt(r.x,r.y+l[v],r.z)):(s.up.set(0,o[v],0),s.position.set(r.x,r.y,r.z),s.lookAt(r.x,r.y,r.z+l[v]));let g=this._cubeSize;gs(i,b*g,v>2?g:0,g,g),c.setRenderTarget(i),f&&c.render(d,s),c.render(e,s)}c.toneMapping=u,c.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Pi||e.mapping===er;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jg());let r=i?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=r,r.uniforms.envMap.value=e;let o=this._cubeSize;gs(t,0,0,3*o,2*o),n.setRenderTarget(t),n.render(s,pl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(e,r-1,r);t.autoClear=n}_applyGGXFilter(e,t,n){let i=this._renderer,r=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[n];o.material=s;let l=s.uniforms,c=n/(this._lodMeshes.length-1),h=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-h*h)*(0+1.25*c),{_lodMax:d}=this,p=this._sizeLods[n],f=3*p*(n>d-4?n-d+4:0),m=4*(this._cubeSize-p);l.envMap.value=e.texture,l.roughness.value=u,l.mipInt.value=d-t,gs(r,f,m,3*p,2*p),i.setRenderTarget(r),i.render(o,pl),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=d-n,gs(e,f,m,3*p,2*p),i.setRenderTarget(e),i.render(o,pl)}_blur(e,t,n,i,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,s,o){let l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&Ie("blur direction must be either latitudinal or longitudinal!");let h=this._lodMeshes[i];h.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/39,f=r/p,m=isFinite(r)?1+Math.floor(3*f):dl;m>dl&&xe(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to 20`);let v=[],b=0;for(let x=0;x<dl;++x){let M=x/f,y=Math.exp(-M*M/2);v.push(y),x===0?b+=y:x<m&&(b+=2*y)}for(let x=0;x<v.length;x++)v[x]=v[x]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=v,u.latitudinal.value=s==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:g}=this;u.dTheta.value=p,u.mipInt.value=g-n;let _=this._sizeLods[i];gs(t,3*_*(i>g-4?i-g+4:0),4*(this._cubeSize-_),3*_,2*_),l.setRenderTarget(t),l.render(h,pl)}};function Yg(a,e,t){let n=new Yt(a,e,t);return n.texture.mapping=nr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gs(a,e,t,n,i){a.viewport.set(e,t,n,i),a.scissor.set(e,t,n,i)}function Jg(){return new St({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Zg(){return new St({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function Eu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var bl=class extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Qi(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new tn(5,5,5),r=new St({name:"CubemapFromEquirect",uniforms:ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:Wn});r.uniforms.tEquirect.value=t;let s=new $e(i,r),o=t.minFilter;return t.minFilter===vn&&(t.minFilter=lt),new jo(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,i);e.setRenderTarget(r)}};function Qb(a){let e=new WeakMap,t=new WeakMap,n=null;function i(o,l){return l===tr?o.mapping=Pi:l===el&&(o.mapping=er),o}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture){let h=c.mapping,u=h===tr||h===el,d=h===Pi||h===er;if(u||d){let p=t.get(c),f=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return n===null&&(n=new gl(a)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let m=c.image;return u&&m&&m.height>0||d&&m&&(function(v){let b=0,g=6;for(let _=0;_<g;_++)v[_]!==void 0&&b++;return b===g})(m)?(n===null&&(n=new gl(a)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",s),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===tr||h===el){if(e.has(c))return i(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new bl(u.height);return d.fromEquirectangularTexture(a,c),e.set(c,d),c.addEventListener("dispose",r),i(d.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function $b(a){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=a.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ba("WebGLRenderer: "+n+" extension not supported."),i}}}function ev(a,e,t,n){let i={},r=new WeakMap;function s(l){let c=l.target;c.index!==null&&e.remove(c.index);for(let u in c.attributes)e.remove(c.attributes[u]);c.removeEventListener("dispose",s),delete i[c.id];let h=r.get(c);h&&(e.remove(h),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,t.memory.geometries--}function o(l){let c=[],h=l.index,u=l.attributes.position,d=0;if(u===void 0)return;if(h!==null){let m=h.array;d=h.version;for(let v=0,b=m.length;v<b;v+=3){let g=m[v+0],_=m[v+1],x=m[v+2];c.push(g,_,_,x,x,g)}}else{let m=u.array;d=u.version;for(let v=0,b=m.length/3-1;v<b;v+=3){let g=v+0,_=v+1,x=v+2;c.push(g,_,_,x,x,g)}}let p=new(u.count>=65535?Ga:za)(c,1);p.version=d;let f=r.get(l);f&&e.remove(f),r.set(l,p)}return{get:function(l,c){return i[c.id]===!0||(c.addEventListener("dispose",s),i[c.id]=!0,t.memory.geometries++),c},update:function(l){let c=l.attributes;for(let h in c)e.update(c[h],a.ARRAY_BUFFER)},getWireframeAttribute:function(l){let c=r.get(l);if(c){let h=l.index;h!==null&&c.version<h.version&&o(l)}else o(l);return r.get(l)}}}function tv(a,e,t){let n,i,r;function s(o,l,c){c!==0&&(a.drawElementsInstanced(n,l,i,o*r,c),t.update(l,n,c))}this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,r=o.bytesPerElement},this.render=function(o,l){a.drawElements(n,l,i,o*r),t.update(l,n,1)},this.renderInstances=s,this.renderMultiDraw=function(o,l,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,l,0,i,o,0,c);let h=0;for(let u=0;u<c;u++)h+=l[u];t.update(h,n,1)},this.renderMultiDrawInstances=function(o,l,c,h){if(c===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let d=0;d<o.length;d++)s(o[d]/r,l[d],h[d]);else{u.multiDrawElementsInstancedWEBGL(n,l,0,i,o,0,h,0,c);let d=0;for(let p=0;p<c;p++)d+=l[p]*h[p];t.update(d,n,1)}}}function nv(a){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case a.TRIANGLES:e.triangles+=i*(t/3);break;case a.LINES:e.lines+=i*(t/2);break;case a.LINE_STRIP:e.lines+=i*(t-1);break;case a.LINE_LOOP:e.lines+=i*t;break;case a.POINTS:e.points+=i*t;break;default:Ie("WebGLInfo: Unknown draw mode:",n)}}}}function iv(a,e,t){let n=new WeakMap,i=new ut;return{update:function(r,s,o){let l=r.morphTargetInfluences,c=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(s);if(u===void 0||u.count!==h){let I=function(){y.dispose(),n.delete(s),s.removeEventListener("dispose",I)};u!==void 0&&u.texture.dispose();let d=s.morphAttributes.position!==void 0,p=s.morphAttributes.normal!==void 0,f=s.morphAttributes.color!==void 0,m=s.morphAttributes.position||[],v=s.morphAttributes.normal||[],b=s.morphAttributes.color||[],g=0;d===!0&&(g=1),p===!0&&(g=2),f===!0&&(g=3);let _=s.attributes.position.count*g,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let M=new Float32Array(_*x*4*h),y=new Ar(M,_,x,h);y.type=Ft,y.needsUpdate=!0;let P=4*g;for(let E=0;E<h;E++){let N=m[E],S=v[E],D=b[E],B=_*x*4*E;for(let U=0;U<N.count;U++){let V=U*P;d===!0&&(i.fromBufferAttribute(N,U),M[B+V+0]=i.x,M[B+V+1]=i.y,M[B+V+2]=i.z,M[B+V+3]=0),p===!0&&(i.fromBufferAttribute(S,U),M[B+V+4]=i.x,M[B+V+5]=i.y,M[B+V+6]=i.z,M[B+V+7]=0),f===!0&&(i.fromBufferAttribute(D,U),M[B+V+8]=i.x,M[B+V+9]=i.y,M[B+V+10]=i.z,M[B+V+11]=D.itemSize===4?i.w:1)}}u={count:h,texture:y,size:new le(_,x)},n.set(s,u),s.addEventListener("dispose",I)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(a,"morphTexture",r.morphTexture,t);else{let d=0;for(let f=0;f<l.length;f++)d+=l[f];let p=s.morphTargetsRelative?1:1-d;o.getUniforms().setValue(a,"morphTargetBaseInfluence",p),o.getUniforms().setValue(a,"morphTargetInfluences",l)}o.getUniforms().setValue(a,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(a,"morphTargetsTextureSize",u.size)}}}function rv(a,e,t,n,i){let r=new WeakMap;function s(o){let l=o.target;l.removeEventListener("dispose",s),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=e.get(o,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",s)===!1&&o.addEventListener("dispose",s),r.get(o)!==l&&(t.update(o.instanceMatrix,a.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,a.ARRAY_BUFFER),r.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var av={[Ch]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Ih]:"CINEON_TONE_MAPPING",[Lh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Nh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function sv(a,e,t,n,i){let r=new Yt(e,t,{type:a,depthBuffer:n,stencilBuffer:i}),s=new Yt(e,t,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),o=new Fe;o.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let l=new ts({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),c=new $e(o,l),h=new hi(-1,1,1,-1,0,1),u,d=null,p=null,f=!1,m=null,v=[],b=!1;this.setSize=function(g,_){r.setSize(g,_),s.setSize(g,_);for(let x=0;x<v.length;x++){let M=v[x];M.setSize&&M.setSize(g,_)}},this.setEffects=function(g){v=g,b=v.length>0&&v[0].isRenderPass===!0;let _=r.width,x=r.height;for(let M=0;M<v.length;M++){let y=v[M];y.setSize&&y.setSize(_,x)}},this.begin=function(g,_){if(f||g.toneMapping===An&&v.length===0)return!1;if(m=_,_!==null){let x=_.width,M=_.height;r.width===x&&r.height===M||this.setSize(x,M)}return b===!1&&g.setRenderTarget(r),u=g.toneMapping,g.toneMapping=An,!0},this.hasRenderPass=function(){return b},this.end=function(g,_){g.toneMapping=u,f=!0;let x=r,M=s;for(let y=0;y<v.length;y++){let P=v[y];if(P.enabled!==!1&&(P.render(g,M,x,_),P.needsSwap!==!1)){let I=x;x=M,M=I}}if(d!==g.outputColorSpace||p!==g.toneMapping){d=g.outputColorSpace,p=g.toneMapping,l.defines={},et.getTransfer(d)===ct&&(l.defines.SRGB_TRANSFER="");let y=av[p];y&&(l.defines[y]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=x.texture,g.setRenderTarget(m),g.render(c,h),m=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){r.dispose(),s.dispose(),o.dispose(),l.dispose()}}var g0=new vt,Fp=new Ei(1,1),b0=new Ar,v0=new Rr,_0=new Qi,Qg=[],$g=[],e0=new Float32Array(16),t0=new Float32Array(9),n0=new Float32Array(4);function vs(a,e,t){let n=a[0];if(n<=0||n>0)return a;let i=e*t,r=Qg[i];if(r===void 0&&(r=new Float32Array(i),Qg[i]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=t,a[s].toArray(r,o)}return r}function Bt(a,e){if(a.length!==e.length)return!1;for(let t=0,n=a.length;t<n;t++)if(a[t]!==e[t])return!1;return!0}function kt(a,e){for(let t=0,n=e.length;t<n;t++)a[t]=e[t]}function Au(a,e){let t=$g[e];t===void 0&&(t=new Int32Array(e),$g[e]=t);for(let n=0;n!==e;++n)t[n]=a.allocateTextureUnit();return t}function ov(a,e){let t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function lv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;a.uniform2fv(this.addr,e),kt(t,e)}}function cv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;a.uniform3fv(this.addr,e),kt(t,e)}}function hv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;a.uniform4fv(this.addr,e),kt(t,e)}}function uv(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;n0.set(n),a.uniformMatrix2fv(this.addr,!1,n0),kt(t,n)}}function dv(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;t0.set(n),a.uniformMatrix3fv(this.addr,!1,t0),kt(t,n)}}function pv(a,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;e0.set(n),a.uniformMatrix4fv(this.addr,!1,e0),kt(t,n)}}function fv(a,e){let t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function mv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;a.uniform2iv(this.addr,e),kt(t,e)}}function gv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;a.uniform3iv(this.addr,e),kt(t,e)}}function bv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;a.uniform4iv(this.addr,e),kt(t,e)}}function vv(a,e){let t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function _v(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;a.uniform2uiv(this.addr,e),kt(t,e)}}function xv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;a.uniform3uiv(this.addr,e),kt(t,e)}}function yv(a,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;a.uniform4uiv(this.addr,e),kt(t,e)}}function Mv(a,e,t){let n=this.cache,i=t.allocateTextureUnit(),r;n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),this.type===a.SAMPLER_2D_SHADOW?(Fp.compareFunction=t.isReversedDepthBuffer()?ul:hl,r=Fp):r=g0,t.setTexture2D(e||r,i)}function Sv(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||v0,i)}function Tv(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||_0,i)}function wv(a,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(a.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||b0,i)}function Ev(a,e){a.uniform1fv(this.addr,e)}function Av(a,e){let t=vs(e,this.size,2);a.uniform2fv(this.addr,t)}function Rv(a,e){let t=vs(e,this.size,3);a.uniform3fv(this.addr,t)}function Cv(a,e){let t=vs(e,this.size,4);a.uniform4fv(this.addr,t)}function Pv(a,e){let t=vs(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function Iv(a,e){let t=vs(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function Lv(a,e){let t=vs(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function Dv(a,e){a.uniform1iv(this.addr,e)}function Fv(a,e){a.uniform2iv(this.addr,e)}function Nv(a,e){a.uniform3iv(this.addr,e)}function Uv(a,e){a.uniform4iv(this.addr,e)}function Ov(a,e){a.uniform1uiv(this.addr,e)}function Bv(a,e){a.uniform2uiv(this.addr,e)}function kv(a,e){a.uniform3uiv(this.addr,e)}function zv(a,e){a.uniform4uiv(this.addr,e)}function Gv(a,e,t){let n=this.cache,i=e.length,r=Au(t,i),s;Bt(n,r)||(a.uniform1iv(this.addr,r),kt(n,r)),s=this.type===a.SAMPLER_2D_SHADOW?Fp:g0;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||s,r[o])}function Vv(a,e,t){let n=this.cache,i=e.length,r=Au(t,i);Bt(n,r)||(a.uniform1iv(this.addr,r),kt(n,r));for(let s=0;s!==i;++s)t.setTexture3D(e[s]||v0,r[s])}function Hv(a,e,t){let n=this.cache,i=e.length,r=Au(t,i);Bt(n,r)||(a.uniform1iv(this.addr,r),kt(n,r));for(let s=0;s!==i;++s)t.setTextureCube(e[s]||_0,r[s])}function jv(a,e,t){let n=this.cache,i=e.length,r=Au(t,i);Bt(n,r)||(a.uniform1iv(this.addr,r),kt(n,r));for(let s=0;s!==i;++s)t.setTexture2DArray(e[s]||b0,r[s])}var Np=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=(function(i){switch(i){case 5126:return ov;case 35664:return lv;case 35665:return cv;case 35666:return hv;case 35674:return uv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return fv;case 35667:case 35671:return mv;case 35668:case 35672:return gv;case 35669:case 35673:return bv;case 5125:return vv;case 36294:return _v;case 36295:return xv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return wv}})(t.type)}},Up=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=(function(i){switch(i){case 5126:return Ev;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Fv;case 35668:case 35672:return Nv;case 35669:case 35673:return Uv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Hv;case 36289:case 36303:case 36311:case 36292:return jv}})(t.type)}},Op=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Lp=/(\w+)(\])?(\[|\.)?/g;function i0(a,e){a.seq.push(e),a.map[e.id]=e}function Wv(a,e,t){let n=a.name,i=n.length;for(Lp.lastIndex=0;;){let r=Lp.exec(n),s=Lp.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===i){i0(t,c===void 0?new Np(o,a,e):new Up(o,a,e));break}{let h=t.map[o];h===void 0&&(h=new Op(o),i0(t,h)),t=h}}}var bs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let o=e.getActiveUniform(t,s);Wv(o,e.getUniformLocation(t,o.name),this)}let i=[],r=[];for(let s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(s):r.push(s);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,s=t.length;r!==s;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in t&&n.push(s)}return n}};function r0(a,e,t){let n=a.createShader(e);return a.shaderSource(n,t),a.compileShader(n),n}var qv=0,a0=new Ve;function s0(a,e,t){let n=a.getShaderParameter(e,a.COMPILE_STATUS),i=(a.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let s=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+(function(o,l){let c=o.split(`
`),h=[],u=Math.max(l-6,0),d=Math.min(l+6,c.length);for(let p=u;p<d;p++){let f=p+1;h.push(`${f===l?">":" "} ${f}: ${c[p]}`)}return h.join(`
`)})(a.getShaderSource(e),s)}return i}function Xv(a,e){let t=(function(n){et._getMatrix(a0,et.workingColorSpace,n);let i=`mat3( ${a0.elements.map(r=>r.toFixed(4))} )`;switch(et.getTransfer(n)){case Fa:return[i,"LinearTransferOETF"];case ct:return[i,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",n),[i,"LinearTransferOETF"]}})(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}var Kv={[Ch]:"Linear",[Ph]:"Reinhard",[Ih]:"Cineon",[Lh]:"ACESFilmic",[Fh]:"AgX",[Nh]:"Neutral",[Dh]:"Custom"};function Yv(a,e){let t=Kv[e];return t===void 0?(xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wu=new L;function Jv(){return et.getLuminanceCoefficients(wu),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${wu.x.toFixed(4)}, ${wu.y.toFixed(4)}, ${wu.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fl(a){return a!==""}function o0(a,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function l0(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bp(a){return a.replace(Zv,$v)}var Qv=new Map;function $v(a,e){let t=Ze[e];if(t===void 0){let n=Qv.get(e);if(n===void 0)throw new Error("Can not resolve #include <"+e+">");t=Ze[n],xe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n)}return Bp(t)}var e1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c0(a){return a.replace(e1,t1)}function t1(a,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function h0(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var n1={[ds]:"SHADOWMAP_TYPE_PCF",[qr]:"SHADOWMAP_TYPE_VSM"},i1={[Pi]:"ENVMAP_TYPE_CUBE",[er]:"ENVMAP_TYPE_CUBE",[nr]:"ENVMAP_TYPE_CUBE_UV"},r1={[er]:"ENVMAP_MODE_REFRACTION"},a1={[sp]:"ENVMAP_BLENDING_MULTIPLY",[op]:"ENVMAP_BLENDING_MIX",[lp]:"ENVMAP_BLENDING_ADD"};function s1(a,e,t,n){let i=a.getContext(),r=t.defines,s=t.vertexShader,o=t.fragmentShader,l=(function(S){return n1[S.shadowMapType]||"SHADOWMAP_TYPE_BASIC"})(t),c=(function(S){return S.envMap===!1?"ENVMAP_TYPE_CUBE":i1[S.envMapMode]||"ENVMAP_TYPE_CUBE"})(t),h=(function(S){return S.envMap===!1?"ENVMAP_MODE_REFLECTION":r1[S.envMapMode]||"ENVMAP_MODE_REFLECTION"})(t),u=(function(S){return S.envMap===!1?"ENVMAP_BLENDING_NONE":a1[S.combine]||"ENVMAP_BLENDING_NONE"})(t),d=(function(S){let D=S.envMapCubeUVHeight;if(D===null)return null;let B=Math.log2(D)-2,U=1/D;return{texelWidth:1/(3*Math.max(Math.pow(2,B),112)),texelHeight:U,maxMip:B}})(t),p=(function(S){return[S.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",S.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)})(t),f=(function(S){let D=[];for(let B in S){let U=S[B];U!==!1&&D.push("#define "+B+" "+U)}return D.join(`
`)})(r),m=i.createProgram(),v,b,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fl).join(`
`),v.length>0&&(v+=`
`),b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(fl).join(`
`),b.length>0&&(b+=`
`)):(v=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),b=[h0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==An?"#define TONE_MAPPING":"",t.toneMapping!==An?Ze.tonemapping_pars_fragment:"",t.toneMapping!==An?Yv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,Xv("linearToOutputTexel",t.outputColorSpace),Jv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fl).join(`
`)),s=Bp(s),s=o0(s,t),s=l0(s,t),o=Bp(o),o=o0(o,t),o=l0(o,t),s=c0(s),o=c0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,b=["#define varying in",t.glslVersion===Mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let _=g+v+s,x=g+b+o,M=r0(i,i.VERTEX_SHADER,_),y=r0(i,i.FRAGMENT_SHADER,x);function P(S){if(a.debug.checkShaderErrors){let D=i.getProgramInfoLog(m)||"",B=i.getShaderInfoLog(M)||"",U=i.getShaderInfoLog(y)||"",V=D.trim(),z=B.trim(),q=U.trim(),ie=!0,de=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(ie=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(i,m,M,y);else{let pe=s0(i,M,"vertex"),fe=s0(i,y,"fragment");Ie("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+V+`
`+pe+`
`+fe)}else V!==""?xe("WebGLProgram: Program Info Log:",V):z!==""&&q!==""||(de=!1);de&&(S.diagnostics={runnable:ie,programLog:V,vertexShader:{log:z,prefix:v},fragmentShader:{log:q,prefix:b}})}i.deleteShader(M),i.deleteShader(y),I=new bs(i,m),E=(function(D,B){let U={},V=D.getProgramParameter(B,D.ACTIVE_ATTRIBUTES);for(let z=0;z<V;z++){let q=D.getActiveAttrib(B,z),ie=q.name,de=1;q.type===D.FLOAT_MAT2&&(de=2),q.type===D.FLOAT_MAT3&&(de=3),q.type===D.FLOAT_MAT4&&(de=4),U[ie]={type:q.type,location:D.getAttribLocation(B,ie),locationSize:de}}return U})(i,m)}let I,E;i.attachShader(m,M),i.attachShader(m,y),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m),this.getUniforms=function(){return I===void 0&&P(this),I},this.getAttributes=function(){return E===void 0&&P(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(m,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qv++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=y,this}var o1=0,kp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new zp(e),t.set(e,n)),n}},zp=class{constructor(e){this.id=o1++,this.code=e,this.usedTimes=0}};function l1(a,e,t,n,i,r){let s=new Cr,o=new kp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d=n.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}return{getParameters:function(m,v,b,g,_){let x=g.fog,M=_.geometry,y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?g.environment:null,P=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,I=e.get(m.envMap||y,P),E=I&&I.mapping===nr?I.image.height:null,N=p[m.type];m.precision!==null&&(d=n.getMaxPrecision(m.precision),d!==m.precision&&xe("WebGLProgram.getParameters:",m.precision,"not supported, using",d,"instead."));let S=M.morphAttributes.position||M.morphAttributes.normal||M.morphAttributes.color,D=S!==void 0?S.length:0,B,U,V,z,q=0;if(M.morphAttributes.position!==void 0&&(q=1),M.morphAttributes.normal!==void 0&&(q=2),M.morphAttributes.color!==void 0&&(q=3),N){let st=Xn[N];B=st.vertexShader,U=st.fragmentShader}else B=m.vertexShader,U=m.fragmentShader,o.update(m),V=o.getVertexShaderID(m),z=o.getFragmentShaderID(m);let ie=a.getRenderTarget(),de=a.state.buffers.depth.getReversed(),pe=_.isInstancedMesh===!0,fe=_.isBatchedMesh===!0,K=!!m.map,X=!!m.matcap,ne=!!I,ae=!!m.aoMap,ve=!!m.lightMap,Re=!!m.bumpMap,R=!!m.normalMap,A=!!m.displacementMap,G=!!m.emissiveMap,k=!!m.metalnessMap,w=!!m.roughnessMap,F=m.anisotropy>0,H=m.clearcoat>0,j=m.dispersion>0,ee=m.iridescence>0,te=m.sheen>0,Q=m.transmission>0,ce=F&&!!m.anisotropyMap,re=H&&!!m.clearcoatMap,he=H&&!!m.clearcoatNormalMap,ue=H&&!!m.clearcoatRoughnessMap,be=ee&&!!m.iridescenceMap,Ne=ee&&!!m.iridescenceThicknessMap,Ge=te&&!!m.sheenColorMap,at=te&&!!m.sheenRoughnessMap,De=!!m.specularMap,Ce=!!m.specularColorMap,qe=!!m.specularIntensityMap,Qe=Q&&!!m.transmissionMap,ft=Q&&!!m.thicknessMap,we=!!m.gradientMap,He=!!m.alphaMap,Xe=m.alphaTest>0,Yn=!!m.alphaHash,Jn=!!m.extensions,It=An;m.toneMapped&&(ie!==null&&ie.isXRRenderTarget!==!0||(It=a.toneMapping));let dt={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:B,fragmentShader:U,defines:m.defines,customVertexShaderID:V,customFragmentShaderID:z,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:d,batching:fe,batchingColor:fe&&_._colorsTexture!==null,instancing:pe,instancingColor:pe&&_.instanceColor!==null,instancingMorph:pe&&_.morphTexture!==null,outputColorSpace:ie===null?a.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:At,alphaToCoverage:!!m.alphaToCoverage,map:K,matcap:X,envMap:ne,envMapMode:ne&&I.mapping,envMapCubeUVHeight:E,aoMap:ae,lightMap:ve,bumpMap:Re,normalMap:R,displacementMap:A,emissiveMap:G,normalMapObjectSpace:R&&m.normalMapType===fp,normalMapTangentSpace:R&&m.normalMapType===pp,metalnessMap:k,roughnessMap:w,anisotropy:F,anisotropyMap:ce,clearcoat:H,clearcoatMap:re,clearcoatNormalMap:he,clearcoatRoughnessMap:ue,dispersion:j,iridescence:ee,iridescenceMap:be,iridescenceThicknessMap:Ne,sheen:te,sheenColorMap:Ge,sheenRoughnessMap:at,specularMap:De,specularColorMap:Ce,specularIntensityMap:qe,transmission:Q,transmissionMap:Qe,thicknessMap:ft,gradientMap:we,opaque:m.transparent===!1&&m.blending===ps&&m.alphaToCoverage===!1,alphaMap:He,alphaTest:Xe,alphaHash:Yn,combine:m.combine,mapUv:K&&f(m.map.channel),aoMapUv:ae&&f(m.aoMap.channel),lightMapUv:ve&&f(m.lightMap.channel),bumpMapUv:Re&&f(m.bumpMap.channel),normalMapUv:R&&f(m.normalMap.channel),displacementMapUv:A&&f(m.displacementMap.channel),emissiveMapUv:G&&f(m.emissiveMap.channel),metalnessMapUv:k&&f(m.metalnessMap.channel),roughnessMapUv:w&&f(m.roughnessMap.channel),anisotropyMapUv:ce&&f(m.anisotropyMap.channel),clearcoatMapUv:re&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:he&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&f(m.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(m.sheenRoughnessMap.channel),specularMapUv:De&&f(m.specularMap.channel),specularColorMapUv:Ce&&f(m.specularColorMap.channel),specularIntensityMapUv:qe&&f(m.specularIntensityMap.channel),transmissionMapUv:Qe&&f(m.transmissionMap.channel),thicknessMapUv:ft&&f(m.thicknessMap.channel),alphaMapUv:He&&f(m.alphaMap.channel),vertexTangents:!!M.attributes.tangent&&(R||F),vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!M.attributes.color&&M.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!M.attributes.uv&&(K||He),fog:!!x,useFog:m.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||M.attributes.normal===void 0&&R===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:de,skinning:_.isSkinnedMesh===!0,morphTargets:M.morphAttributes.position!==void 0,morphNormals:M.morphAttributes.normal!==void 0,morphColors:M.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:a.shadowMap.enabled&&b.length>0,shadowMapType:a.shadowMap.type,toneMapping:It,decodeVideoTexture:K&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===ct,decodeVideoTextureEmissive:G&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===ct,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===an,flipSided:m.side===rn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Jn&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jn&&m.extensions.multiDraw===!0||fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return dt.vertexUv1s=l.has(1),dt.vertexUv2s=l.has(2),dt.vertexUv3s=l.has(3),l.clear(),dt},getProgramCacheKey:function(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let b in m.defines)v.push(b),v.push(m.defines[b]);return m.isRawShaderMaterial===!1&&((function(b,g){b.push(g.precision),b.push(g.outputColorSpace),b.push(g.envMapMode),b.push(g.envMapCubeUVHeight),b.push(g.mapUv),b.push(g.alphaMapUv),b.push(g.lightMapUv),b.push(g.aoMapUv),b.push(g.bumpMapUv),b.push(g.normalMapUv),b.push(g.displacementMapUv),b.push(g.emissiveMapUv),b.push(g.metalnessMapUv),b.push(g.roughnessMapUv),b.push(g.anisotropyMapUv),b.push(g.clearcoatMapUv),b.push(g.clearcoatNormalMapUv),b.push(g.clearcoatRoughnessMapUv),b.push(g.iridescenceMapUv),b.push(g.iridescenceThicknessMapUv),b.push(g.sheenColorMapUv),b.push(g.sheenRoughnessMapUv),b.push(g.specularMapUv),b.push(g.specularColorMapUv),b.push(g.specularIntensityMapUv),b.push(g.transmissionMapUv),b.push(g.thicknessMapUv),b.push(g.combine),b.push(g.fogExp2),b.push(g.sizeAttenuation),b.push(g.morphTargetsCount),b.push(g.morphAttributeCount),b.push(g.numDirLights),b.push(g.numPointLights),b.push(g.numSpotLights),b.push(g.numSpotLightMaps),b.push(g.numHemiLights),b.push(g.numRectAreaLights),b.push(g.numDirLightShadows),b.push(g.numPointLightShadows),b.push(g.numSpotLightShadows),b.push(g.numSpotLightShadowsWithMaps),b.push(g.numLightProbes),b.push(g.shadowMapType),b.push(g.toneMapping),b.push(g.numClippingPlanes),b.push(g.numClipIntersection),b.push(g.depthPacking)})(v,m),(function(b,g){s.disableAll(),g.instancing&&s.enable(0),g.instancingColor&&s.enable(1),g.instancingMorph&&s.enable(2),g.matcap&&s.enable(3),g.envMap&&s.enable(4),g.normalMapObjectSpace&&s.enable(5),g.normalMapTangentSpace&&s.enable(6),g.clearcoat&&s.enable(7),g.iridescence&&s.enable(8),g.alphaTest&&s.enable(9),g.vertexColors&&s.enable(10),g.vertexAlphas&&s.enable(11),g.vertexUv1s&&s.enable(12),g.vertexUv2s&&s.enable(13),g.vertexUv3s&&s.enable(14),g.vertexTangents&&s.enable(15),g.anisotropy&&s.enable(16),g.alphaHash&&s.enable(17),g.batching&&s.enable(18),g.dispersion&&s.enable(19),g.batchingColor&&s.enable(20),g.gradientMap&&s.enable(21),b.push(s.mask),s.disableAll(),g.fog&&s.enable(0),g.useFog&&s.enable(1),g.flatShading&&s.enable(2),g.logarithmicDepthBuffer&&s.enable(3),g.reversedDepthBuffer&&s.enable(4),g.skinning&&s.enable(5),g.morphTargets&&s.enable(6),g.morphNormals&&s.enable(7),g.morphColors&&s.enable(8),g.premultipliedAlpha&&s.enable(9),g.shadowMapEnabled&&s.enable(10),g.doubleSided&&s.enable(11),g.flipSided&&s.enable(12),g.useDepthPacking&&s.enable(13),g.dithering&&s.enable(14),g.transmission&&s.enable(15),g.sheen&&s.enable(16),g.opaque&&s.enable(17),g.pointsUvs&&s.enable(18),g.decodeVideoTexture&&s.enable(19),g.decodeVideoTextureEmissive&&s.enable(20),g.alphaToCoverage&&s.enable(21),b.push(s.mask)})(v,m),v.push(a.outputColorSpace)),v.push(m.customProgramCacheKey),v.join()},getUniforms:function(m){let v=p[m.type],b;if(v){let g=Xn[v];b=Tp.clone(g.uniforms)}else b=m.uniforms;return b},acquireProgram:function(m,v){let b=h.get(v);return b!==void 0?++b.usedTimes:(b=new s1(a,v,m,i),c.push(b),h.set(v,b)),b},releaseProgram:function(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}},releaseShaderCache:function(m){o.remove(m)},programs:c,dispose:function(){o.dispose()}}}function c1(){let a=new WeakMap;return{has:function(e){return a.has(e)},get:function(e){let t=a.get(e);return t===void 0&&(t={},a.set(e,t)),t},remove:function(e){a.delete(e)},update:function(e,t,n){a.get(e)[t]=n},dispose:function(){a=new WeakMap}}}function h1(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function u0(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function d0(){let a=[],e=0,t=[],n=[],i=[];function r(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function s(o,l,c,h,u,d){let p=a[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:r(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:d},a[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=r(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=d),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,d){let p=s(o,l,c,h,u,d);c.transmission>0?n.push(p):c.transparent===!0?i.push(p):t.push(p)},unshift:function(o,l,c,h,u,d){let p=s(o,l,c,h,u,d);c.transmission>0?n.unshift(p):c.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=a.length;o<l;o++){let c=a[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||h1),n.length>1&&n.sort(l||u0),i.length>1&&i.sort(l||u0)}}}function u1(){let a=new WeakMap;return{get:function(e,t){let n=a.get(e),i;return n===void 0?(i=new d0,a.set(e,[i])):t>=n.length?(i=new d0,n.push(i)):i=n[t],i},dispose:function(){a=new WeakMap}}}function d1(){let a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ye};break;case"SpotLight":t={position:new L,direction:new L,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":t={color:new ye,position:new L,halfWidth:new L,halfHeight:new L}}return a[e.id]=t,t}}}var p1=0;function f1(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function m1(a){let e=new d1,t=(function(){let o={};return{get:function(l){if(o[l.id]!==void 0)return o[l.id];let c;switch(l.type){case"DirectionalLight":case"SpotLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":c={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return o[l.id]=c,c}}})(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new L);let i=new L,r=new Le,s=new Le;return{setup:function(o){let l=0,c=0,h=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let u=0,d=0,p=0,f=0,m=0,v=0,b=0,g=0,_=0,x=0,M=0;o.sort(f1);for(let P=0,I=o.length;P<I;P++){let E=o[P],N=E.color,S=E.intensity,D=E.distance,B=null;if(E.shadow&&E.shadow.map&&(B=E.shadow.map.texture.format===Qr?E.shadow.map.texture:E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)l+=N.r*S,c+=N.g*S,h+=N.b*S;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],S);M++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let V=E.shadow,z=t.get(E);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=B,n.directionalShadowMatrix[u]=E.shadow.matrix,v++}n.directional[u]=U,u++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(N).multiplyScalar(S),U.distance=D,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[p]=U;let V=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,V.updateMatrices(E),E.castShadow&&x++),n.spotLightMatrix[p]=V.matrix,E.castShadow){let z=t.get(E);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[p]=z,n.spotShadowMap[p]=B,g++}p++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(N).multiplyScalar(S),U.halfWidth.set(.5*E.width,0,0),U.halfHeight.set(0,.5*E.height,0),n.rectArea[f]=U,f++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let V=E.shadow,z=t.get(E);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=B,n.pointShadowMatrix[d]=E.shadow.matrix,b++}n.point[d]=U,d++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(S),U.groundColor.copy(E.groundColor).multiplyScalar(S),n.hemi[m]=U,m++}}f>0&&(a.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let y=n.hash;y.directionalLength===u&&y.pointLength===d&&y.spotLength===p&&y.rectAreaLength===f&&y.hemiLength===m&&y.numDirectionalShadows===v&&y.numPointShadows===b&&y.numSpotShadows===g&&y.numSpotMaps===_&&y.numLightProbes===M||(n.directional.length=u,n.spot.length=p,n.rectArea.length=f,n.point.length=d,n.hemi.length=m,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=g+_-x,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=x,n.numLightProbes=M,y.directionalLength=u,y.pointLength=d,y.spotLength=p,y.rectAreaLength=f,y.hemiLength=m,y.numDirectionalShadows=v,y.numPointShadows=b,y.numSpotShadows=g,y.numSpotMaps=_,y.numLightProbes=M,n.version=p1++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,p=0,f=l.matrixWorldInverse;for(let m=0,v=o.length;m<v;m++){let b=o[m];if(b.isDirectionalLight){let g=n.directional[c];g.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(f),c++}else if(b.isSpotLight){let g=n.spot[u];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),g.direction.sub(i),g.direction.transformDirection(f),u++}else if(b.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(f),s.identity(),r.copy(b.matrixWorld),r.premultiply(f),s.extractRotation(r),g.halfWidth.set(.5*b.width,0,0),g.halfHeight.set(0,.5*b.height,0),g.halfWidth.applyMatrix4(s),g.halfHeight.applyMatrix4(s),d++}else if(b.isPointLight){let g=n.point[h];g.position.setFromMatrixPosition(b.matrixWorld),g.position.applyMatrix4(f),h++}else if(b.isHemisphereLight){let g=n.hemi[p];g.direction.setFromMatrixPosition(b.matrixWorld),g.direction.transformDirection(f),p++}}},state:n}}function p0(a){let e=new m1(a),t=[],n=[],i={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:function(r){i.camera=r,t.length=0,n.length=0},state:i,setupLights:function(){e.setup(t)},setupLightsView:function(r){e.setupView(t,r)},pushLight:function(r){t.push(r)},pushShadow:function(r){n.push(r)}}}function g1(a){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),r;return i===void 0?(r=new p0(a),e.set(t,[r])):n>=i.length?(r=new p0(a),i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}var b1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],v1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],f0=new Le,ml=new L,Dp=new L;function _1(a,e,t){let n=new wi,i=new le,r=new le,s=new ut,o=new ns,l=new is,c={},h=t.maxTextureSize,u={[Ci]:rn,[rn]:Ci,[an]:an},d=new St({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fragmentShader:`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let f=new Fe;f.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new $e(f,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ds;let b=this.type;function g(y,P){let I=e.update(m);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Yt(i.x,i.y,{format:Qr,type:Vt})),d.uniforms.shadow_pass.value=y.map.depthTexture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,a.setRenderTarget(y.mapPass),a.clear(),a.renderBufferDirect(P,null,I,d,m,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,a.setRenderTarget(y.map),a.clear(),a.renderBufferDirect(P,null,I,p,m,null)}function _(y,P,I,E){let N=null,S=I.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(S!==void 0)N=S;else if(N=I.isPointLight===!0?l:o,a.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let D=N.uuid,B=P.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let V=U[B];V===void 0&&(V=N.clone(),U[B]=V,P.addEventListener("dispose",M)),N=V}return N.visible=P.visible,N.wireframe=P.wireframe,N.side=E===qr?P.shadowSide!==null?P.shadowSide:P.side:P.shadowSide!==null?P.shadowSide:u[P.side],N.alphaMap=P.alphaMap,N.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,N.map=P.map,N.clipShadows=P.clipShadows,N.clippingPlanes=P.clippingPlanes,N.clipIntersection=P.clipIntersection,N.displacementMap=P.displacementMap,N.displacementScale=P.displacementScale,N.displacementBias=P.displacementBias,N.wireframeLinewidth=P.wireframeLinewidth,N.linewidth=P.linewidth,I.isPointLight===!0&&N.isMeshDistanceMaterial===!0&&(a.properties.get(N).light=I),N}function x(y,P,I,E,N){if(y.visible===!1)return;if(y.layers.test(P.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&N===qr)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,y.matrixWorld);let D=e.update(y),B=y.material;if(Array.isArray(B)){let U=D.groups;for(let V=0,z=U.length;V<z;V++){let q=U[V],ie=B[q.materialIndex];if(ie&&ie.visible){let de=_(y,ie,E,N);y.onBeforeShadow(a,y,P,I,D,de,q),a.renderBufferDirect(I,null,D,de,y,q),y.onAfterShadow(a,y,P,I,D,de,q)}}}else if(B.visible){let U=_(y,B,E,N);y.onBeforeShadow(a,y,P,I,D,U,null),a.renderBufferDirect(I,null,D,U,y,null),y.onAfterShadow(a,y,P,I,D,U,null)}}let S=y.children;for(let D=0,B=S.length;D<B;D++)x(S[D],P,I,E,N)}function M(y){y.target.removeEventListener("dispose",M);for(let P in c){let I=c[P],E=y.target.uuid;E in I&&(I[E].dispose(),delete I[E])}}this.render=function(y,P,I){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||y.length===0)return;this.type===kd&&(xe("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=ds);let E=a.getRenderTarget(),N=a.getActiveCubeFace(),S=a.getActiveMipmapLevel(),D=a.state;D.setBlending(Wn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let B=b!==this.type;B&&P.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=y.length;U<V;U++){let z=y[U],q=z.shadow;if(q===void 0){xe("WebGLShadowMap:",z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;i.copy(q.mapSize);let ie=q.getFrameExtents();i.multiply(ie),r.copy(q.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,q.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,q.mapSize.y=r.y));let de=a.state.buffers.depth.getReversed();if(q.camera._reversedDepth=de,q.map===null||B===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===qr){if(z.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Yt(i.x,i.y,{format:Qr,type:Vt,minFilter:lt,magFilter:lt,generateMipmaps:!1}),q.map.texture.name=z.name+".shadowMap",q.map.depthTexture=new Ei(i.x,i.y,Ft),q.map.depthTexture.name=z.name+".shadowMapDepth",q.map.depthTexture.format=Ii,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ut,q.map.depthTexture.magFilter=Ut}else z.isPointLight?(q.map=new bl(i.x),q.map.depthTexture=new ro(i.x,qn)):(q.map=new Yt(i.x,i.y),q.map.depthTexture=new Ei(i.x,i.y,qn)),q.map.depthTexture.name=z.name+".shadowMap",q.map.depthTexture.format=Ii,this.type===ds?(q.map.depthTexture.compareFunction=de?ul:hl,q.map.depthTexture.minFilter=lt,q.map.depthTexture.magFilter=lt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ut,q.map.depthTexture.magFilter=Ut);q.camera.updateProjectionMatrix()}let pe=q.map.isWebGLCubeRenderTarget?6:1;for(let fe=0;fe<pe;fe++){if(q.map.isWebGLCubeRenderTarget)a.setRenderTarget(q.map,fe),a.clear();else{fe===0&&(a.setRenderTarget(q.map),a.clear());let K=q.getViewport(fe);s.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(s)}if(z.isPointLight){let K=q.camera,X=q.matrix,ne=z.distance||K.far;ne!==K.far&&(K.far=ne,K.updateProjectionMatrix()),ml.setFromMatrixPosition(z.matrixWorld),K.position.copy(ml),Dp.copy(K.position),Dp.add(b1[fe]),K.up.copy(v1[fe]),K.lookAt(Dp),K.updateMatrixWorld(),X.makeTranslation(-ml.x,-ml.y,-ml.z),f0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),q._frustum.setFromProjectionMatrix(f0,K.coordinateSystem,K.reversedDepth)}else q.updateMatrices(z);n=q.getFrustum(),x(P,I,q.camera,z,this.type)}q.isPointLightShadow!==!0&&this.type===qr&&g(q,I),q.needsUpdate=!1}b=this.type,v.needsUpdate=!1,a.setRenderTarget(E,N,S)}}function x1(a,e){let t=new function(){let w=!1,F=new ut,H=null,j=new ut(0,0,0,0);return{setMask:function(ee){H===ee||w||(a.colorMask(ee,ee,ee,ee),H=ee)},setLocked:function(ee){w=ee},setClear:function(ee,te,Q,ce,re){re===!0&&(ee*=ce,te*=ce,Q*=ce),F.set(ee,te,Q,ce),j.equals(F)===!1&&(a.clearColor(ee,te,Q,ce),j.copy(F))},reset:function(){w=!1,H=null,j.set(-1,0,0,0)}}},n=new function(){let w=!1,F=!1,H=null,j=null,ee=null;return{setReversed:function(te){if(F!==te){let Q=e.get("EXT_clip_control");te?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),F=te;let ce=ee;ee=null,this.setClear(ce)}},getReversed:function(){return F},setTest:function(te){te?ne(a.DEPTH_TEST):ae(a.DEPTH_TEST)},setMask:function(te){H===te||w||(a.depthMask(te),H=te)},setFunc:function(te){if(F&&(te=kg[te]),j!==te){switch(te){case Mh:a.depthFunc(a.NEVER);break;case Sh:a.depthFunc(a.ALWAYS);break;case Th:a.depthFunc(a.LESS);break;case Qo:a.depthFunc(a.LEQUAL);break;case wh:a.depthFunc(a.EQUAL);break;case Eh:a.depthFunc(a.GEQUAL);break;case Ah:a.depthFunc(a.GREATER);break;case Rh:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}j=te}},setLocked:function(te){w=te},setClear:function(te){ee!==te&&(ee=te,F&&(te=1-te),a.clearDepth(te))},reset:function(){w=!1,H=null,j=null,ee=null,F=!1}}},i=new function(){let w=!1,F=null,H=null,j=null,ee=null,te=null,Q=null,ce=null,re=null;return{setTest:function(he){w||(he?ne(a.STENCIL_TEST):ae(a.STENCIL_TEST))},setMask:function(he){F===he||w||(a.stencilMask(he),F=he)},setFunc:function(he,ue,be){H===he&&j===ue&&ee===be||(a.stencilFunc(he,ue,be),H=he,j=ue,ee=be)},setOp:function(he,ue,be){te===he&&Q===ue&&ce===be||(a.stencilOp(he,ue,be),te=he,Q=ue,ce=be)},setLocked:function(he){w=he},setClear:function(he){re!==he&&(a.clearStencil(he),re=he)},reset:function(){w=!1,F=null,H=null,j=null,ee=null,te=null,Q=null,ce=null,re=null}}},r=new WeakMap,s=new WeakMap,o={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,m=null,v=null,b=null,g=null,_=null,x=new ye(0,0,0),M=0,y=!1,P=null,I=null,E=null,N=null,S=null,D=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,U=0,V=a.getParameter(a.VERSION);V.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(V)[1]),B=U>=1):V.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),B=U>=2);let z=null,q={},ie=a.getParameter(a.SCISSOR_BOX),de=a.getParameter(a.VIEWPORT),pe=new ut().fromArray(ie),fe=new ut().fromArray(de);function K(w,F,H,j){let ee=new Uint8Array(4),te=a.createTexture();a.bindTexture(w,te),a.texParameteri(w,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(w,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Q=0;Q<H;Q++)w===a.TEXTURE_3D||w===a.TEXTURE_2D_ARRAY?a.texImage3D(F,0,a.RGBA,1,1,j,0,a.RGBA,a.UNSIGNED_BYTE,ee):a.texImage2D(F+Q,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,ee);return te}let X={};function ne(w){o[w]!==!0&&(a.enable(w),o[w]=!0)}function ae(w){o[w]!==!1&&(a.disable(w),o[w]=!1)}X[a.TEXTURE_2D]=K(a.TEXTURE_2D,a.TEXTURE_2D,1),X[a.TEXTURE_CUBE_MAP]=K(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[a.TEXTURE_2D_ARRAY]=K(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),X[a.TEXTURE_3D]=K(a.TEXTURE_3D,a.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ne(a.DEPTH_TEST),n.setFunc(Qo),A(!1),G(_h),ne(a.CULL_FACE),R(Wn);let ve={[Kr]:a.FUNC_ADD,[Gd]:a.FUNC_SUBTRACT,[Vd]:a.FUNC_REVERSE_SUBTRACT};ve[Hd]=a.MIN,ve[jd]=a.MAX;let Re={[Wd]:a.ZERO,[qd]:a.ONE,[Xd]:a.SRC_COLOR,[Yd]:a.SRC_ALPHA,[tp]:a.SRC_ALPHA_SATURATE,[$d]:a.DST_COLOR,[Zd]:a.DST_ALPHA,[Kd]:a.ONE_MINUS_SRC_COLOR,[Jd]:a.ONE_MINUS_SRC_ALPHA,[ep]:a.ONE_MINUS_DST_COLOR,[Qd]:a.ONE_MINUS_DST_ALPHA,[np]:a.CONSTANT_COLOR,[ip]:a.ONE_MINUS_CONSTANT_COLOR,[rp]:a.CONSTANT_ALPHA,[ap]:a.ONE_MINUS_CONSTANT_ALPHA};function R(w,F,H,j,ee,te,Q,ce,re,he){if(w!==Wn){if(d===!1&&(ne(a.BLEND),d=!0),w===zd)ee=ee||F,te=te||H,Q=Q||j,F===f&&ee===b||(a.blendEquationSeparate(ve[F],ve[ee]),f=F,b=ee),H===m&&j===v&&te===g&&Q===_||(a.blendFuncSeparate(Re[H],Re[j],Re[te],Re[Q]),m=H,v=j,g=te,_=Q),ce.equals(x)!==!1&&re===M||(a.blendColor(ce.r,ce.g,ce.b,re),x.copy(ce),M=re),p=w,y=!1;else if(w!==p||he!==y){if(f===Kr&&b===Kr||(a.blendEquation(a.FUNC_ADD),f=Kr,b=Kr),he)switch(w){case ps:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Xr:a.blendFunc(a.ONE,a.ONE);break;case xh:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case yh:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:Ie("WebGLState: Invalid blending: ",w)}else switch(w){case ps:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case Xr:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case xh:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yh:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",w)}m=null,v=null,g=null,_=null,x.set(0,0,0),M=0,p=w,y=he}}else d===!0&&(ae(a.BLEND),d=!1)}function A(w){P!==w&&(w?a.frontFace(a.CW):a.frontFace(a.CCW),P=w)}function G(w){w!==Od?(ne(a.CULL_FACE),w!==I&&(w===_h?a.cullFace(a.BACK):w===Bd?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):ae(a.CULL_FACE),I=w}function k(w,F,H){w?(ne(a.POLYGON_OFFSET_FILL),N===F&&S===H||(N=F,S=H,n.getReversed()&&(F=-F),a.polygonOffset(F,H))):ae(a.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ne,disable:ae,bindFramebuffer:function(w,F){return l[w]!==F&&(a.bindFramebuffer(w,F),l[w]=F,w===a.DRAW_FRAMEBUFFER&&(l[a.FRAMEBUFFER]=F),w===a.FRAMEBUFFER&&(l[a.DRAW_FRAMEBUFFER]=F),!0)},drawBuffers:function(w,F){let H=h,j=!1;if(w){H=c.get(F),H===void 0&&(H=[],c.set(F,H));let ee=w.textures;if(H.length!==ee.length||H[0]!==a.COLOR_ATTACHMENT0){for(let te=0,Q=ee.length;te<Q;te++)H[te]=a.COLOR_ATTACHMENT0+te;H.length=ee.length,j=!0}}else H[0]!==a.BACK&&(H[0]=a.BACK,j=!0);j&&a.drawBuffers(H)},useProgram:function(w){return u!==w&&(a.useProgram(w),u=w,!0)},setBlending:R,setMaterial:function(w,F){w.side===an?ae(a.CULL_FACE):ne(a.CULL_FACE);let H=w.side===rn;F&&(H=!H),A(H),w.blending===ps&&w.transparent===!1?R(Wn):R(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),n.setFunc(w.depthFunc),n.setTest(w.depthTest),n.setMask(w.depthWrite),t.setMask(w.colorWrite);let j=w.stencilWrite;i.setTest(j),j&&(i.setMask(w.stencilWriteMask),i.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),i.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),k(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?ne(a.SAMPLE_ALPHA_TO_COVERAGE):ae(a.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:A,setCullFace:G,setLineWidth:function(w){w!==E&&(B&&a.lineWidth(w),E=w)},setPolygonOffset:k,setScissorTest:function(w){w?ne(a.SCISSOR_TEST):ae(a.SCISSOR_TEST)},activeTexture:function(w){w===void 0&&(w=a.TEXTURE0+D-1),z!==w&&(a.activeTexture(w),z=w)},bindTexture:function(w,F,H){H===void 0&&(H=z===null?a.TEXTURE0+D-1:z);let j=q[H];j===void 0&&(j={type:void 0,texture:void 0},q[H]=j),j.type===w&&j.texture===F||(z!==H&&(a.activeTexture(H),z=H),a.bindTexture(w,F||X[w]),j.type=w,j.texture=F)},unbindTexture:function(){let w=q[z];w!==void 0&&w.type!==void 0&&(a.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)},compressedTexImage2D:function(){try{a.compressedTexImage2D(...arguments)}catch(w){Ie("WebGLState:",w)}},compressedTexImage3D:function(){try{a.compressedTexImage3D(...arguments)}catch(w){Ie("WebGLState:",w)}},texImage2D:function(){try{a.texImage2D(...arguments)}catch(w){Ie("WebGLState:",w)}},texImage3D:function(){try{a.texImage3D(...arguments)}catch(w){Ie("WebGLState:",w)}},updateUBOMapping:function(w,F){let H=s.get(F);H===void 0&&(H=new WeakMap,s.set(F,H));let j=H.get(w);j===void 0&&(j=a.getUniformBlockIndex(F,w.name),H.set(w,j))},uniformBlockBinding:function(w,F){let H=s.get(F).get(w);r.get(F)!==H&&(a.uniformBlockBinding(F,H,w.__bindingPointIndex),r.set(F,H))},texStorage2D:function(){try{a.texStorage2D(...arguments)}catch(w){Ie("WebGLState:",w)}},texStorage3D:function(){try{a.texStorage3D(...arguments)}catch(w){Ie("WebGLState:",w)}},texSubImage2D:function(){try{a.texSubImage2D(...arguments)}catch(w){Ie("WebGLState:",w)}},texSubImage3D:function(){try{a.texSubImage3D(...arguments)}catch(w){Ie("WebGLState:",w)}},compressedTexSubImage2D:function(){try{a.compressedTexSubImage2D(...arguments)}catch(w){Ie("WebGLState:",w)}},compressedTexSubImage3D:function(){try{a.compressedTexSubImage3D(...arguments)}catch(w){Ie("WebGLState:",w)}},scissor:function(w){pe.equals(w)===!1&&(a.scissor(w.x,w.y,w.z,w.w),pe.copy(w))},viewport:function(w){fe.equals(w)===!1&&(a.viewport(w.x,w.y,w.z,w.w),fe.copy(w))},reset:function(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),n.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),o={},z=null,q={},l={},c=new WeakMap,h=[],u=null,d=!1,p=null,f=null,m=null,v=null,b=null,g=null,_=null,x=new ye(0,0,0),M=0,y=!1,P=null,I=null,E=null,N=null,S=null,pe.set(0,0,a.canvas.width,a.canvas.height),fe.set(0,0,a.canvas.width,a.canvas.height),t.reset(),n.reset(),i.reset()}}}function y1(a,e,t,n,i,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(R,A){return p?new OffscreenCanvas(R,A):Ua("canvas")}function m(R,A,G){let k=1,w=Re(R);if((w.width>G||w.height>G)&&(k=G/Math.max(w.width,w.height)),k<1){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let F=Math.floor(k*w.width),H=Math.floor(k*w.height);u===void 0&&(u=f(F,H));let j=A?f(F,H):u;return j.width=F,j.height=H,j.getContext("2d").drawImage(R,0,0,F,H),xe("WebGLRenderer: Texture has been resized from ("+w.width+"x"+w.height+") to ("+F+"x"+H+")."),j}return"data"in R&&xe("WebGLRenderer: Image in DataTexture is too big ("+w.width+"x"+w.height+")."),R}return R}function v(R){return R.generateMipmaps}function b(R){a.generateMipmap(R)}function g(R){return R.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?a.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function _(R,A,G,k,w=!1){if(R!==null){if(a[R]!==void 0)return a[R];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let F=A;if(A===a.RED&&(G===a.FLOAT&&(F=a.R32F),G===a.HALF_FLOAT&&(F=a.R16F),G===a.UNSIGNED_BYTE&&(F=a.R8)),A===a.RED_INTEGER&&(G===a.UNSIGNED_BYTE&&(F=a.R8UI),G===a.UNSIGNED_SHORT&&(F=a.R16UI),G===a.UNSIGNED_INT&&(F=a.R32UI),G===a.BYTE&&(F=a.R8I),G===a.SHORT&&(F=a.R16I),G===a.INT&&(F=a.R32I)),A===a.RG&&(G===a.FLOAT&&(F=a.RG32F),G===a.HALF_FLOAT&&(F=a.RG16F),G===a.UNSIGNED_BYTE&&(F=a.RG8)),A===a.RG_INTEGER&&(G===a.UNSIGNED_BYTE&&(F=a.RG8UI),G===a.UNSIGNED_SHORT&&(F=a.RG16UI),G===a.UNSIGNED_INT&&(F=a.RG32UI),G===a.BYTE&&(F=a.RG8I),G===a.SHORT&&(F=a.RG16I),G===a.INT&&(F=a.RG32I)),A===a.RGB_INTEGER&&(G===a.UNSIGNED_BYTE&&(F=a.RGB8UI),G===a.UNSIGNED_SHORT&&(F=a.RGB16UI),G===a.UNSIGNED_INT&&(F=a.RGB32UI),G===a.BYTE&&(F=a.RGB8I),G===a.SHORT&&(F=a.RGB16I),G===a.INT&&(F=a.RGB32I)),A===a.RGBA_INTEGER&&(G===a.UNSIGNED_BYTE&&(F=a.RGBA8UI),G===a.UNSIGNED_SHORT&&(F=a.RGBA16UI),G===a.UNSIGNED_INT&&(F=a.RGBA32UI),G===a.BYTE&&(F=a.RGBA8I),G===a.SHORT&&(F=a.RGBA16I),G===a.INT&&(F=a.RGBA32I)),A===a.RGB&&(G===a.UNSIGNED_INT_5_9_9_9_REV&&(F=a.RGB9_E5),G===a.UNSIGNED_INT_10F_11F_11F_REV&&(F=a.R11F_G11F_B10F)),A===a.RGBA){let H=w?Fa:et.getTransfer(k);G===a.FLOAT&&(F=a.RGBA32F),G===a.HALF_FLOAT&&(F=a.RGBA16F),G===a.UNSIGNED_BYTE&&(F=H===ct?a.SRGB8_ALPHA8:a.RGBA8),G===a.UNSIGNED_SHORT_4_4_4_4&&(F=a.RGBA4),G===a.UNSIGNED_SHORT_5_5_5_1&&(F=a.RGB5_A1)}return F!==a.R16F&&F!==a.R32F&&F!==a.RG16F&&F!==a.RG32F&&F!==a.RGBA16F&&F!==a.RGBA32F||e.get("EXT_color_buffer_float"),F}function x(R,A){let G;return R?A===null||A===qn||A===Zr?G=a.DEPTH24_STENCIL8:A===Ft?G=a.DEPTH32F_STENCIL8:A===Jr&&(G=a.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===qn||A===Zr?G=a.DEPTH_COMPONENT24:A===Ft?G=a.DEPTH_COMPONENT32F:A===Jr&&(G=a.DEPTH_COMPONENT16),G}function M(R,A){return v(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ut&&R.minFilter!==lt?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function y(R){let A=R.target;A.removeEventListener("dispose",y),(function(G){let k=n.get(G);if(k.__webglInit===void 0)return;let w=G.source,F=d.get(w);if(F){let H=F[k.__cacheKey];H.usedTimes--,H.usedTimes===0&&I(G),Object.keys(F).length===0&&d.delete(w)}n.remove(G)})(A),A.isVideoTexture&&h.delete(A)}function P(R){let A=R.target;A.removeEventListener("dispose",P),(function(G){let k=n.get(G);if(G.depthTexture&&(G.depthTexture.dispose(),n.remove(G.depthTexture)),G.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(k.__webglFramebuffer[F]))for(let H=0;H<k.__webglFramebuffer[F].length;H++)a.deleteFramebuffer(k.__webglFramebuffer[F][H]);else a.deleteFramebuffer(k.__webglFramebuffer[F]);k.__webglDepthbuffer&&a.deleteRenderbuffer(k.__webglDepthbuffer[F])}else{if(Array.isArray(k.__webglFramebuffer))for(let F=0;F<k.__webglFramebuffer.length;F++)a.deleteFramebuffer(k.__webglFramebuffer[F]);else a.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&a.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&a.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let F=0;F<k.__webglColorRenderbuffer.length;F++)k.__webglColorRenderbuffer[F]&&a.deleteRenderbuffer(k.__webglColorRenderbuffer[F]);k.__webglDepthRenderbuffer&&a.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let w=G.textures;for(let F=0,H=w.length;F<H;F++){let j=n.get(w[F]);j.__webglTexture&&(a.deleteTexture(j.__webglTexture),s.memory.textures--),n.remove(w[F])}n.remove(G)})(A)}function I(R){let A=n.get(R);a.deleteTexture(A.__webglTexture);let G=R.source;delete d.get(G)[A.__cacheKey],s.memory.textures--}let E=0;function N(R,A){let G=n.get(R);if(R.isVideoTexture&&(function(k){let w=s.render.frame;h.get(k)!==w&&(h.set(k,w),k.update())})(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&G.__version!==R.version){let k=R.image;if(k===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else{if(k.complete!==!1)return void q(G,R,A);xe("WebGLRenderer: Texture marked for update but image is incomplete")}}else R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,G.__webglTexture,a.TEXTURE0+A)}let S={[oi]:a.REPEAT,[en]:a.CLAMP_TO_EDGE,[Wi]:a.MIRRORED_REPEAT},D={[Ut]:a.NEAREST,[tl]:a.NEAREST_MIPMAP_NEAREST,[ir]:a.NEAREST_MIPMAP_LINEAR,[lt]:a.LINEAR,[Yr]:a.LINEAR_MIPMAP_NEAREST,[vn]:a.LINEAR_MIPMAP_LINEAR},B={[mp]:a.NEVER,[xp]:a.ALWAYS,[gp]:a.LESS,[hl]:a.LEQUAL,[bp]:a.EQUAL,[ul]:a.GEQUAL,[vp]:a.GREATER,[_p]:a.NOTEQUAL};function U(R,A){if(A.type!==Ft||e.has("OES_texture_float_linear")!==!1||A.magFilter!==lt&&A.magFilter!==Yr&&A.magFilter!==ir&&A.magFilter!==vn&&A.minFilter!==lt&&A.minFilter!==Yr&&A.minFilter!==ir&&A.minFilter!==vn||xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(R,a.TEXTURE_WRAP_S,S[A.wrapS]),a.texParameteri(R,a.TEXTURE_WRAP_T,S[A.wrapT]),R!==a.TEXTURE_3D&&R!==a.TEXTURE_2D_ARRAY||a.texParameteri(R,a.TEXTURE_WRAP_R,S[A.wrapR]),a.texParameteri(R,a.TEXTURE_MAG_FILTER,D[A.magFilter]),a.texParameteri(R,a.TEXTURE_MIN_FILTER,D[A.minFilter]),A.compareFunction&&(a.texParameteri(R,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(R,a.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ut||A.minFilter!==ir&&A.minFilter!==vn||A.type===Ft&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");a.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function V(R,A){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",y));let k=A.source,w=d.get(k);w===void 0&&(w={},d.set(k,w));let F=(function(H){let j=[];return j.push(H.wrapS),j.push(H.wrapT),j.push(H.wrapR||0),j.push(H.magFilter),j.push(H.minFilter),j.push(H.anisotropy),j.push(H.internalFormat),j.push(H.format),j.push(H.type),j.push(H.generateMipmaps),j.push(H.premultiplyAlpha),j.push(H.flipY),j.push(H.unpackAlignment),j.push(H.colorSpace),j.join()})(A);if(F!==R.__cacheKey){w[F]===void 0&&(w[F]={texture:a.createTexture(),usedTimes:0},s.memory.textures++,G=!0),w[F].usedTimes++;let H=w[R.__cacheKey];H!==void 0&&(w[R.__cacheKey].usedTimes--,H.usedTimes===0&&I(A)),R.__cacheKey=F,R.__webglTexture=w[F].texture}return G}function z(R,A,G){return Math.floor(Math.floor(R/G)/A)}function q(R,A,G){let k=a.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(k=a.TEXTURE_2D_ARRAY),A.isData3DTexture&&(k=a.TEXTURE_3D);let w=V(R,A),F=A.source;t.bindTexture(k,R.__webglTexture,a.TEXTURE0+G);let H=n.get(F);if(F.version!==H.__version||w===!0){t.activeTexture(a.TEXTURE0+G);let j=et.getPrimaries(et.workingColorSpace),ee=A.colorSpace===ar?null:et.getPrimaries(A.colorSpace),te=A.colorSpace===ar||j===ee?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,A.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,A.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Q=m(A.image,!1,i.maxTextureSize);Q=ve(A,Q);let ce=r.convert(A.format,A.colorSpace),re=r.convert(A.type),he,ue=_(A.internalFormat,ce,re,A.colorSpace,A.isVideoTexture);U(k,A);let be=A.mipmaps,Ne=A.isVideoTexture!==!0,Ge=H.__version===void 0||w===!0,at=F.dataReady,De=M(A,Q);if(A.isDepthTexture)ue=x(A.format===rr,A.type),Ge&&(Ne?t.texStorage2D(a.TEXTURE_2D,1,ue,Q.width,Q.height):t.texImage2D(a.TEXTURE_2D,0,ue,Q.width,Q.height,0,ce,re,null));else if(A.isDataTexture)if(be.length>0){Ne&&Ge&&t.texStorage2D(a.TEXTURE_2D,De,ue,be[0].width,be[0].height);for(let Ce=0,qe=be.length;Ce<qe;Ce++)he=be[Ce],Ne?at&&t.texSubImage2D(a.TEXTURE_2D,Ce,0,0,he.width,he.height,ce,re,he.data):t.texImage2D(a.TEXTURE_2D,Ce,ue,he.width,he.height,0,ce,re,he.data);A.generateMipmaps=!1}else Ne?(Ge&&t.texStorage2D(a.TEXTURE_2D,De,ue,Q.width,Q.height),at&&(function(Ce,qe,Qe,ft){let we=Ce.updateRanges;if(we.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,qe.width,qe.height,Qe,ft,qe.data);else{we.sort((It,dt)=>It.start-dt.start);let He=0;for(let It=1;It<we.length;It++){let dt=we[He],st=we[It],Lt=dt.start+dt.count,W=z(st.start,qe.width,4),pi=z(dt.start,qe.width,4);st.start<=Lt+1&&W===pi&&z(st.start+st.count-1,qe.width,4)===W?dt.count=Math.max(dt.count,st.start+st.count-dt.start):(++He,we[He]=st)}we.length=He+1;let Xe=a.getParameter(a.UNPACK_ROW_LENGTH),Yn=a.getParameter(a.UNPACK_SKIP_PIXELS),Jn=a.getParameter(a.UNPACK_SKIP_ROWS);a.pixelStorei(a.UNPACK_ROW_LENGTH,qe.width);for(let It=0,dt=we.length;It<dt;It++){let st=we[It],Lt=Math.floor(st.start/4),W=Math.ceil(st.count/4),pi=Lt%qe.width,Zn=Math.floor(Lt/qe.width),je=W;a.pixelStorei(a.UNPACK_SKIP_PIXELS,pi),a.pixelStorei(a.UNPACK_SKIP_ROWS,Zn),t.texSubImage2D(a.TEXTURE_2D,0,pi,Zn,je,1,Qe,ft,qe.data)}Ce.clearUpdateRanges(),a.pixelStorei(a.UNPACK_ROW_LENGTH,Xe),a.pixelStorei(a.UNPACK_SKIP_PIXELS,Yn),a.pixelStorei(a.UNPACK_SKIP_ROWS,Jn)}})(A,Q,ce,re)):t.texImage2D(a.TEXTURE_2D,0,ue,Q.width,Q.height,0,ce,re,Q.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ne&&Ge&&t.texStorage3D(a.TEXTURE_2D_ARRAY,De,ue,be[0].width,be[0].height,Q.depth);for(let Ce=0,qe=be.length;Ce<qe;Ce++)if(he=be[Ce],A.format!==Ht)if(ce!==null)if(Ne){if(at)if(A.layerUpdates.size>0){let Qe=Su(he.width,he.height,A.format,A.type);for(let ft of A.layerUpdates){let we=he.data.subarray(ft*Qe/he.data.BYTES_PER_ELEMENT,(ft+1)*Qe/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ce,0,0,ft,he.width,he.height,1,ce,we)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,Ce,0,0,0,he.width,he.height,Q.depth,ce,he.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,Ce,ue,he.width,he.height,Q.depth,0,he.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?at&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,Ce,0,0,0,he.width,he.height,Q.depth,ce,re,he.data):t.texImage3D(a.TEXTURE_2D_ARRAY,Ce,ue,he.width,he.height,Q.depth,0,ce,re,he.data)}else{Ne&&Ge&&t.texStorage2D(a.TEXTURE_2D,De,ue,be[0].width,be[0].height);for(let Ce=0,qe=be.length;Ce<qe;Ce++)he=be[Ce],A.format!==Ht?ce!==null?Ne?at&&t.compressedTexSubImage2D(a.TEXTURE_2D,Ce,0,0,he.width,he.height,ce,he.data):t.compressedTexImage2D(a.TEXTURE_2D,Ce,ue,he.width,he.height,0,he.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?at&&t.texSubImage2D(a.TEXTURE_2D,Ce,0,0,he.width,he.height,ce,re,he.data):t.texImage2D(a.TEXTURE_2D,Ce,ue,he.width,he.height,0,ce,re,he.data)}else if(A.isDataArrayTexture)if(Ne){if(Ge&&t.texStorage3D(a.TEXTURE_2D_ARRAY,De,ue,Q.width,Q.height,Q.depth),at)if(A.layerUpdates.size>0){let Ce=Su(Q.width,Q.height,A.format,A.type);for(let qe of A.layerUpdates){let Qe=Q.data.subarray(qe*Ce/Q.data.BYTES_PER_ELEMENT,(qe+1)*Ce/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,qe,Q.width,Q.height,1,ce,re,Qe)}A.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,re,Q.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,ue,Q.width,Q.height,Q.depth,0,ce,re,Q.data);else if(A.isData3DTexture)Ne?(Ge&&t.texStorage3D(a.TEXTURE_3D,De,ue,Q.width,Q.height,Q.depth),at&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,re,Q.data)):t.texImage3D(a.TEXTURE_3D,0,ue,Q.width,Q.height,Q.depth,0,ce,re,Q.data);else if(A.isFramebufferTexture){if(Ge)if(Ne)t.texStorage2D(a.TEXTURE_2D,De,ue,Q.width,Q.height);else{let Ce=Q.width,qe=Q.height;for(let Qe=0;Qe<De;Qe++)t.texImage2D(a.TEXTURE_2D,Qe,ue,Ce,qe,0,ce,re,null),Ce>>=1,qe>>=1}}else if(be.length>0){if(Ne&&Ge){let Ce=Re(be[0]);t.texStorage2D(a.TEXTURE_2D,De,ue,Ce.width,Ce.height)}for(let Ce=0,qe=be.length;Ce<qe;Ce++)he=be[Ce],Ne?at&&t.texSubImage2D(a.TEXTURE_2D,Ce,0,0,ce,re,he):t.texImage2D(a.TEXTURE_2D,Ce,ue,ce,re,he);A.generateMipmaps=!1}else if(Ne){if(Ge){let Ce=Re(Q);t.texStorage2D(a.TEXTURE_2D,De,ue,Ce.width,Ce.height)}at&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,ce,re,Q)}else t.texImage2D(a.TEXTURE_2D,0,ue,ce,re,Q);v(A)&&b(k),H.__version=F.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ie(R,A,G,k,w,F){let H=r.convert(G.format,G.colorSpace),j=r.convert(G.type),ee=_(G.internalFormat,H,j,G.colorSpace),te=n.get(A),Q=n.get(G);if(Q.__renderTarget=A,!te.__hasExternalTextures){let ce=Math.max(1,A.width>>F),re=Math.max(1,A.height>>F);w===a.TEXTURE_3D||w===a.TEXTURE_2D_ARRAY?t.texImage3D(w,F,ee,ce,re,A.depth,0,H,j,null):t.texImage2D(w,F,ee,ce,re,0,H,j,null)}t.bindFramebuffer(a.FRAMEBUFFER,R),ae(A)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,k,w,Q.__webglTexture,0,ne(A)):(w===a.TEXTURE_2D||w>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&w<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,k,w,Q.__webglTexture,F),t.bindFramebuffer(a.FRAMEBUFFER,null)}function de(R,A,G){if(a.bindRenderbuffer(a.RENDERBUFFER,R),A.depthBuffer){let k=A.depthTexture,w=k&&k.isDepthTexture?k.type:null,F=x(A.stencilBuffer,w),H=A.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;ae(A)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ne(A),F,A.width,A.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,ne(A),F,A.width,A.height):a.renderbufferStorage(a.RENDERBUFFER,F,A.width,A.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,H,a.RENDERBUFFER,R)}else{let k=A.textures;for(let w=0;w<k.length;w++){let F=k[w],H=r.convert(F.format,F.colorSpace),j=r.convert(F.type),ee=_(F.internalFormat,H,j,F.colorSpace);ae(A)?o.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,ne(A),ee,A.width,A.height):G?a.renderbufferStorageMultisample(a.RENDERBUFFER,ne(A),ee,A.width,A.height):a.renderbufferStorage(a.RENDERBUFFER,ee,A.width,A.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function pe(R,A,G){let k=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,R),!A.depthTexture||!A.depthTexture.isDepthTexture)throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let w=n.get(A.depthTexture);if(w.__renderTarget=A,w.__webglTexture&&A.depthTexture.image.width===A.width&&A.depthTexture.image.height===A.height||(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k){if(w.__webglInit===void 0&&(w.__webglInit=!0,A.depthTexture.addEventListener("dispose",y)),w.__webglTexture===void 0){w.__webglTexture=a.createTexture(),t.bindTexture(a.TEXTURE_CUBE_MAP,w.__webglTexture),U(a.TEXTURE_CUBE_MAP,A.depthTexture);let te=r.convert(A.depthTexture.format),Q=r.convert(A.depthTexture.type),ce;A.depthTexture.format===Ii?ce=a.DEPTH_COMPONENT24:A.depthTexture.format===rr&&(ce=a.DEPTH24_STENCIL8);for(let re=0;re<6;re++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,ce,A.width,A.height,0,te,Q,null)}}else N(A.depthTexture,0);let F=w.__webglTexture,H=ne(A),j=k?a.TEXTURE_CUBE_MAP_POSITIVE_X+G:a.TEXTURE_2D,ee=A.depthTexture.format===rr?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ii)ae(A)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ee,j,F,0,H):a.framebufferTexture2D(a.FRAMEBUFFER,ee,j,F,0);else{if(A.depthTexture.format!==rr)throw new Error("Unknown depthTexture format");ae(A)?o.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,ee,j,F,0,H):a.framebufferTexture2D(a.FRAMEBUFFER,ee,j,F,0)}}function fe(R){let A=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let k=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),k){let w=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,k.removeEventListener("dispose",w)};k.addEventListener("dispose",w),A.__depthDisposeCallback=w}A.__boundDepthTexture=k}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(G)for(let k=0;k<6;k++)pe(A.__webglFramebuffer[k],R,k);else{let k=R.texture.mipmaps;k&&k.length>0?pe(A.__webglFramebuffer[0],R,0):pe(A.__webglFramebuffer,R,0)}else if(G){A.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(t.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer[k]),A.__webglDepthbuffer[k]===void 0)A.__webglDepthbuffer[k]=a.createRenderbuffer(),de(A.__webglDepthbuffer[k],R,!1);else{let w=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,F=A.__webglDepthbuffer[k];a.bindRenderbuffer(a.RENDERBUFFER,F),a.framebufferRenderbuffer(a.FRAMEBUFFER,w,a.RENDERBUFFER,F)}}else{let k=R.texture.mipmaps;if(k&&k.length>0?t.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=a.createRenderbuffer(),de(A.__webglDepthbuffer,R,!1);else{let w=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,F=A.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,F),a.framebufferRenderbuffer(a.FRAMEBUFFER,w,a.RENDERBUFFER,F)}}t.bindFramebuffer(a.FRAMEBUFFER,null)}let K=[],X=[];function ne(R){return Math.min(i.maxSamples,R.samples)}function ae(R){let A=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ve(R,A){let G=R.colorSpace,k=R.format,w=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==At&&G!==ar&&(et.getTransfer(G)===ct?k===Ht&&w===un||xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",G)),A}function Re(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=function(){let R=E;return R>=i.maxTextures&&xe("WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),E+=1,R},this.resetTextureUnits=function(){E=0},this.setTexture2D=N,this.setTexture2DArray=function(R,A){let G=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version?q(G,R,A):(R.isExternalTexture&&(G.__webglTexture=R.sourceTexture?R.sourceTexture:null),t.bindTexture(a.TEXTURE_2D_ARRAY,G.__webglTexture,a.TEXTURE0+A))},this.setTexture3D=function(R,A){let G=n.get(R);R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version?q(G,R,A):t.bindTexture(a.TEXTURE_3D,G.__webglTexture,a.TEXTURE0+A)},this.setTextureCube=function(R,A){let G=n.get(R);R.isCubeDepthTexture!==!0&&R.version>0&&G.__version!==R.version?(function(k,w,F){if(w.image.length!==6)return;let H=V(k,w),j=w.source;t.bindTexture(a.TEXTURE_CUBE_MAP,k.__webglTexture,a.TEXTURE0+F);let ee=n.get(j);if(j.version!==ee.__version||H===!0){t.activeTexture(a.TEXTURE0+F);let te=et.getPrimaries(et.workingColorSpace),Q=w.colorSpace===ar?null:et.getPrimaries(w.colorSpace),ce=w.colorSpace===ar||te===Q?a.NONE:a.BROWSER_DEFAULT_WEBGL;a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,w.flipY),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),a.pixelStorei(a.UNPACK_ALIGNMENT,w.unpackAlignment),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let re=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,ue=[];for(let we=0;we<6;we++)ue[we]=re||he?he?w.image[we].image:w.image[we]:m(w.image[we],!0,i.maxCubemapSize),ue[we]=ve(w,ue[we]);let be=ue[0],Ne=r.convert(w.format,w.colorSpace),Ge=r.convert(w.type),at=_(w.internalFormat,Ne,Ge,w.colorSpace),De=w.isVideoTexture!==!0,Ce=ee.__version===void 0||H===!0,qe=j.dataReady,Qe,ft=M(w,be);if(U(a.TEXTURE_CUBE_MAP,w),re){De&&Ce&&t.texStorage2D(a.TEXTURE_CUBE_MAP,ft,at,be.width,be.height);for(let we=0;we<6;we++){Qe=ue[we].mipmaps;for(let He=0;He<Qe.length;He++){let Xe=Qe[He];w.format!==Ht?Ne!==null?De?qe&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,0,0,Xe.width,Xe.height,Ne,Xe.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,at,Xe.width,Xe.height,0,Xe.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?qe&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,0,0,Xe.width,Xe.height,Ne,Ge,Xe.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He,at,Xe.width,Xe.height,0,Ne,Ge,Xe.data)}}}else{if(Qe=w.mipmaps,De&&Ce){Qe.length>0&&ft++;let we=Re(ue[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,ft,at,we.width,we.height)}for(let we=0;we<6;we++)if(he){De?qe&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ue[we].width,ue[we].height,Ne,Ge,ue[we].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,at,ue[we].width,ue[we].height,0,Ne,Ge,ue[we].data);for(let He=0;He<Qe.length;He++){let Xe=Qe[He].image[we].image;De?qe&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,0,0,Xe.width,Xe.height,Ne,Ge,Xe.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,at,Xe.width,Xe.height,0,Ne,Ge,Xe.data)}}else{De?qe&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ne,Ge,ue[we]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,at,Ne,Ge,ue[we]);for(let He=0;He<Qe.length;He++){let Xe=Qe[He];De?qe&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,0,0,Ne,Ge,Xe.image[we]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+we,He+1,at,Ne,Ge,Xe.image[we])}}}v(w)&&b(a.TEXTURE_CUBE_MAP),ee.__version=j.version,w.onUpdate&&w.onUpdate(w)}k.__version=w.version})(G,R,A):t.bindTexture(a.TEXTURE_CUBE_MAP,G.__webglTexture,a.TEXTURE0+A)},this.rebindTextures=function(R,A,G){let k=n.get(R);A!==void 0&&ie(k.__webglFramebuffer,R,R.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),G!==void 0&&fe(R)},this.setupRenderTarget=function(R){let A=R.texture,G=n.get(R),k=n.get(A);R.addEventListener("dispose",P);let w=R.textures,F=R.isWebGLCubeRenderTarget===!0,H=w.length>1;if(H||(k.__webglTexture===void 0&&(k.__webglTexture=a.createTexture()),k.__version=A.version,s.memory.textures++),F){G.__webglFramebuffer=[];for(let j=0;j<6;j++)if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer[j]=[];for(let ee=0;ee<A.mipmaps.length;ee++)G.__webglFramebuffer[j][ee]=a.createFramebuffer()}else G.__webglFramebuffer[j]=a.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){G.__webglFramebuffer=[];for(let j=0;j<A.mipmaps.length;j++)G.__webglFramebuffer[j]=a.createFramebuffer()}else G.__webglFramebuffer=a.createFramebuffer();if(H)for(let j=0,ee=w.length;j<ee;j++){let te=n.get(w[j]);te.__webglTexture===void 0&&(te.__webglTexture=a.createTexture(),s.memory.textures++)}if(R.samples>0&&ae(R)===!1){G.__webglMultisampledFramebuffer=a.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let j=0;j<w.length;j++){let ee=w[j];G.__webglColorRenderbuffer[j]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,G.__webglColorRenderbuffer[j]);let te=r.convert(ee.format,ee.colorSpace),Q=r.convert(ee.type),ce=_(ee.internalFormat,te,Q,ee.colorSpace,R.isXRRenderTarget===!0),re=ne(R);a.renderbufferStorageMultisample(a.RENDERBUFFER,re,ce,R.width,R.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+j,a.RENDERBUFFER,G.__webglColorRenderbuffer[j])}a.bindRenderbuffer(a.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=a.createRenderbuffer(),de(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(F){t.bindTexture(a.TEXTURE_CUBE_MAP,k.__webglTexture),U(a.TEXTURE_CUBE_MAP,A);for(let j=0;j<6;j++)if(A.mipmaps&&A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)ie(G.__webglFramebuffer[j][ee],R,A,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+j,ee);else ie(G.__webglFramebuffer[j],R,A,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);v(A)&&b(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let j=0,ee=w.length;j<ee;j++){let te=w[j],Q=n.get(te),ce=a.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ce=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),U(ce,te),ie(G.__webglFramebuffer,R,te,a.COLOR_ATTACHMENT0+j,ce,0),v(te)&&b(ce)}t.unbindTexture()}else{let j=a.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(j=R.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(j,k.__webglTexture),U(j,A),A.mipmaps&&A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)ie(G.__webglFramebuffer[ee],R,A,a.COLOR_ATTACHMENT0,j,ee);else ie(G.__webglFramebuffer,R,A,a.COLOR_ATTACHMENT0,j,0);v(A)&&b(j),t.unbindTexture()}R.depthBuffer&&fe(R)},this.updateRenderTargetMipmap=function(R){let A=R.textures;for(let G=0,k=A.length;G<k;G++){let w=A[G];if(v(w)){let F=g(R),H=n.get(w).__webglTexture;t.bindTexture(F,H),b(F),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(R){if(R.samples>0){if(ae(R)===!1){let A=R.textures,G=R.width,k=R.height,w=a.COLOR_BUFFER_BIT,F=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,H=n.get(R),j=A.length>1;if(j)for(let te=0;te<A.length;te++)t.bindFramebuffer(a.FRAMEBUFFER,H.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+te,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,H.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+te,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let ee=R.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let te=0;te<A.length;te++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(w|=a.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(w|=a.STENCIL_BUFFER_BIT)),j){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,H.__webglColorRenderbuffer[te]);let Q=n.get(A[te]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Q,0)}a.blitFramebuffer(0,0,G,k,0,0,G,k,w,a.NEAREST),l===!0&&(K.length=0,X.length=0,K.push(a.COLOR_ATTACHMENT0+te),R.depthBuffer&&R.resolveDepthBuffer===!1&&(K.push(F),X.push(F),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,X)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),j)for(let te=0;te<A.length;te++){t.bindFramebuffer(a.FRAMEBUFFER,H.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+te,a.RENDERBUFFER,H.__webglColorRenderbuffer[te]);let Q=n.get(A[te]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,H.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+te,a.TEXTURE_2D,Q,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let A=R.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[A])}}},this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=ae,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function x0(a,e){return{convert:function(t,n=ar){let i,r=et.getTransfer(n);if(t===un)return a.UNSIGNED_BYTE;if(t===il)return a.UNSIGNED_SHORT_4_4_4_4;if(t===rl)return a.UNSIGNED_SHORT_5_5_5_1;if(t===Bh)return a.UNSIGNED_INT_5_9_9_9_REV;if(t===kh)return a.UNSIGNED_INT_10F_11F_11F_REV;if(t===Uh)return a.BYTE;if(t===Oh)return a.SHORT;if(t===Jr)return a.UNSIGNED_SHORT;if(t===nl)return a.INT;if(t===qn)return a.UNSIGNED_INT;if(t===Ft)return a.FLOAT;if(t===Vt)return a.HALF_FLOAT;if(t===hp)return a.ALPHA;if(t===up)return a.RGB;if(t===Ht)return a.RGBA;if(t===Ii)return a.DEPTH_COMPONENT;if(t===rr)return a.DEPTH_STENCIL;if(t===al)return a.RED;if(t===fs)return a.RED_INTEGER;if(t===Qr)return a.RG;if(t===zh)return a.RG_INTEGER;if(t===Gh)return a.RGBA_INTEGER;if(t===sl||t===ol||t===ll||t===cl)if(r===ct){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===sl)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ol)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ll)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===cl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===sl)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ol)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ll)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===cl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Vh||t===Hh||t===jh||t===Wh){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Vh)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Hh)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===jh)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Wh)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===qh||t===Xh||t===Kh||t===Yh||t===Jh||t===Zh||t===Qh){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===qh||t===Xh)return r===ct?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Kh)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(t===Yh)return i.COMPRESSED_R11_EAC;if(t===Jh)return i.COMPRESSED_SIGNED_R11_EAC;if(t===Zh)return i.COMPRESSED_RG11_EAC;if(t===Qh)return i.COMPRESSED_SIGNED_RG11_EAC}if(t===$h||t===eu||t===tu||t===nu||t===iu||t===ru||t===au||t===su||t===ou||t===lu||t===cu||t===hu||t===uu||t===du){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===$h)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===eu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===tu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===nu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===iu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===ru)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===au)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===su)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===ou)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===lu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===cu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===hu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===uu)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===du)return r===ct?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===pu||t===fu||t===mu){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===pu)return r===ct?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===fu)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===mu)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===gu||t===bu||t===vu||t===_u){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===gu)return i.COMPRESSED_RED_RGTC1_EXT;if(t===bu)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===vu)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===_u)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Zr?a.UNSIGNED_INT_24_8:a[t]!==void 0?a[t]:null}}}var Gp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ja(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new St({vertexShader:`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fragmentShader:`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vp=class extends mn{constructor(e,t){super();let n=this,i=null,r=1,s=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,f=null,m=typeof XRWebGLBinding<"u",v=new Gp,b={},g=t.getContextAttributes(),_=null,x=null,M=[],y=[],P=new le,I=null,E=new mt;E.viewport=new ut;let N=new mt;N.viewport=new ut;let S=[E,N],D=new Wo,B=null,U=null;function V(X){let ne=y.indexOf(X.inputSource);if(ne===-1)return;let ae=M[ne];ae!==void 0&&(ae.update(X.inputSource,X.frame,c||s),ae.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",q);for(let X=0;X<M.length;X++){let ne=y[X];ne!==null&&(y[X]=null,M[X].disconnect(ne))}B=null,U=null,v.reset();for(let X in b)delete b[X];e.setRenderTarget(_),p=null,d=null,u=null,i=null,x=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}function q(X){for(let ne=0;ne<X.removed.length;ne++){let ae=X.removed[ne],ve=y.indexOf(ae);ve>=0&&(y[ve]=null,M[ve].disconnect(ae))}for(let ne=0;ne<X.added.length;ne++){let ae=X.added[ne],ve=y.indexOf(ae);if(ve===-1){for(let R=0;R<M.length;R++){if(R>=y.length){y.push(ae),ve=R;break}if(y[R]===null){y[R]=ae,ve=R;break}}if(ve===-1)break}let Re=M[ve];Re&&Re.connect(ae)}}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=M[X];return ne===void 0&&(ne=new Pr,M[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=M[X];return ne===void 0&&(ne=new Pr,M[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=M[X];return ne===void 0&&(ne=new Pr,M[X]=ne),ne.getHandSpace()},this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",z),i.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ae=null,ve=null;g.depth&&(ve=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?rr:Ii,ae=g.stencil?Zr:qn);let Re={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Re),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Yt(d.textureWidth,d.textureHeight,{format:Ht,type:un,depthTexture:new Ei(d.textureWidth,d.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,ne),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Yt(p.framebufferWidth,p.framebufferHeight,{format:Ht,type:un,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await i.requestReferenceSpace(o),K.setContext(i),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};let ie=new L,de=new L;function pe(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let ne=X.near,ae=X.far;v.texture!==null&&(v.depthNear>0&&(ne=v.depthNear),v.depthFar>0&&(ae=v.depthFar)),D.near=N.near=E.near=ne,D.far=N.far=E.far=ae,B===D.near&&U===D.far||(i.updateRenderState({depthNear:D.near,depthFar:D.far}),B=D.near,U=D.far),D.layers.mask=6|X.layers.mask,E.layers.mask=-5&D.layers.mask,N.layers.mask=-3&D.layers.mask;let ve=X.parent,Re=D.cameras;pe(D,ve);for(let R=0;R<Re.length;R++)pe(Re[R],ve);Re.length===2?(function(R,A,G){ie.setFromMatrixPosition(A.matrixWorld),de.setFromMatrixPosition(G.matrixWorld);let k=ie.distanceTo(de),w=A.projectionMatrix.elements,F=G.projectionMatrix.elements,H=w[14]/(w[10]-1),j=w[14]/(w[10]+1),ee=(w[9]+1)/w[5],te=(w[9]-1)/w[5],Q=(w[8]-1)/w[0],ce=(F[8]+1)/F[0],re=H*Q,he=H*ce,ue=k/(-Q+ce),be=ue*-Q;if(A.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(be),R.translateZ(ue),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),w[10]===-1)R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse);else{let Ne=H+ue,Ge=j+ue,at=re-be,De=he+(k-be),Ce=ee*j/Ge*Ne,qe=te*j/Ge*Ne;R.projectionMatrix.makePerspective(at,De,Ce,qe,Ne,Ge),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}})(D,E,N):D.projectionMatrix.copy(E.projectionMatrix),(function(R,A,G){G===null?R.matrix.copy(A.matrixWorld):(R.matrix.copy(G.matrixWorld),R.matrix.invert(),R.matrix.multiply(A.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(A.projectionMatrix),R.projectionMatrixInverse.copy(A.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=2*Er*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)})(X,D,ve)},this.getCamera=function(){return D},this.getFoveation=function(){if(d!==null||p!==null)return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(X){return b[X]};let fe=null,K=new m0;K.setAnimationLoop(function(X,ne){if(h=ne.getViewerPose(c||s),f=ne,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ve=!1;ae.length!==D.cameras.length&&(D.cameras.length=0,ve=!0);for(let R=0;R<ae.length;R++){let A=ae[R],G=null;if(p!==null)G=p.getViewport(A);else{let w=u.getViewSubImage(d,A);G=w.viewport,R===0&&(e.setRenderTargetTextures(x,w.colorTexture,w.depthStencilTexture),e.setRenderTarget(x))}let k=S[R];k===void 0&&(k=new mt,k.layers.enable(R),k.viewport=new ut,S[R]=k),k.matrix.fromArray(A.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(A.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(G.x,G.y,G.width,G.height),R===0&&(D.matrix.copy(k.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ve===!0&&D.cameras.push(k)}let Re=i.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){u=n.getBinding();let R=u.getDepthInformation(ae[0]);R&&R.isValid&&R.texture&&v.init(R,i.renderState)}if(Re&&Re.includes("camera-access")&&m){e.state.unbindTexture(),u=n.getBinding();for(let R=0;R<ae.length;R++){let A=ae[R].camera;if(A){let G=b[A];G||(G=new ja,b[A]=G);let k=u.getCameraImage(A);G.sourceTexture=k}}}}for(let ae=0;ae<M.length;ae++){let ve=y[ae],Re=M[ae];ve!==null&&Re!==void 0&&Re.update(ve,ne,c||s)}fe&&fe(X,ne),ne.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ne}),f=null}),this.setAnimationLoop=function(X){fe=X},this.dispose=function(){}}},na=new ln,M1=new Le;function S1(a,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===rn&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===rn&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let s=e.get(r),o=s.envMap,l=s.envMapRotation;o&&(i.envMap.value=o,na.copy(l),na.x*=-1,na.y*=-1,na.z*=-1,o.isCubeTexture&&o.isRenderTargetTexture===!1&&(na.y*=-1,na.z*=-1),i.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler(na)),i.flipEnvMap.value=o.isCubeTexture&&o.isRenderTargetTexture===!1?-1:1,i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap&&(i.lightMap.value=r.lightMap,i.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,i.lightMapTransform)),r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,Sp(a)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,s,o,l){r.isMeshBasicMaterial?n(i,r):r.isMeshLambertMaterial?(n(i,r),r.envMap&&(i.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(i,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,r),r.envMap&&(i.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(i,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===rn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],c.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,r,l)):r.isMeshMatcapMaterial?(n(i,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r,s,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function T1(a,e,t,n){let i={},r={},s=[],o=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function l(u,d,p,f){let m=u.value,v=d+"_"+p;if(f[v]===void 0)return f[v]=typeof m=="number"||typeof m=="boolean"?m:m.clone(),!0;{let b=f[v];if(typeof m=="number"||typeof m=="boolean"){if(b!==m)return f[v]=m,!0}else if(b.equals(m)===!1)return b.copy(m),!0}return!1}function c(u){let d={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(d.boundary=4,d.storage=4):u.isVector2?(d.boundary=8,d.storage=8):u.isVector3||u.isColor?(d.boundary=16,d.storage=12):u.isVector4?(d.boundary=16,d.storage=16):u.isMatrix3?(d.boundary=48,d.storage=48):u.isMatrix4?(d.boundary=64,d.storage=64):u.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):xe("WebGLRenderer: Unsupported uniform value type.",u),d}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=s.indexOf(d.__bindingPointIndex);s.splice(p,1),a.deleteBuffer(i[d.id]),delete i[d.id],delete r[d.id]}return{bind:function(u,d){let p=d.program;n.uniformBlockBinding(u,p)},update:function(u,d){let p=i[u.id];p===void 0&&((function(v){let b=v.uniforms,g=0,_=16;for(let M=0,y=b.length;M<y;M++){let P=Array.isArray(b[M])?b[M]:[b[M]];for(let I=0,E=P.length;I<E;I++){let N=P[I],S=Array.isArray(N.value)?N.value:[N.value];for(let D=0,B=S.length;D<B;D++){let U=c(S[D]),V=g%_,z=V%U.boundary,q=V+z;g+=z,q!==0&&_-q<U.storage&&(g+=_-q),N.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=g,g+=U.storage}}}let x=g%_;x>0&&(g+=_-x),v.__size=g,v.__cache={}})(u),p=(function(v){let b=(function(){for(let M=0;M<o;M++)if(s.indexOf(M)===-1)return s.push(M),M;return Ie("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0})();v.__bindingPointIndex=b;let g=a.createBuffer(),_=v.__size,x=v.usage;return a.bindBuffer(a.UNIFORM_BUFFER,g),a.bufferData(a.UNIFORM_BUFFER,_,x),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,b,g),g})(u),i[u.id]=p,u.addEventListener("dispose",h));let f=d.program;n.updateUBOMapping(u,f);let m=e.render.frame;r[u.id]!==m&&((function(v){let b=i[v.id],g=v.uniforms,_=v.__cache;a.bindBuffer(a.UNIFORM_BUFFER,b);for(let x=0,M=g.length;x<M;x++){let y=Array.isArray(g[x])?g[x]:[g[x]];for(let P=0,I=y.length;P<I;P++){let E=y[P];if(l(E,x,P,_)===!0){let N=E.__offset,S=Array.isArray(E.value)?E.value:[E.value],D=0;for(let B=0;B<S.length;B++){let U=S[B],V=c(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,a.bufferSubData(a.UNIFORM_BUFFER,N+D,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,D),D+=V.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,N,E.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)})(u),r[u.id]=m)},dispose:function(){for(let u in i)a.deleteBuffer(i[u]);s=[],i={},r={}}}}var w1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null,vl=class{constructor(e={}){let{canvas:t=yp(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:p=un}=e,f;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=s;let m=p,v=new Set([Gh,zh,fs]),b=new Set([un,qn,Jr,Zr,il,rl]),g=new Uint32Array(4),_=new Int32Array(4),x=null,M=null,y=[],P=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,N=!1;this._outputColorSpace=xt;let S=0,D=0,B=null,U=-1,V=null,z=new ut,q=new ut,ie=null,de=new ye(0),pe=0,fe=t.width,K=t.height,X=1,ne=null,ae=null,ve=new ut(0,0,fe,K),Re=new ut(0,0,fe,K),R=!1,A=new wi,G=!1,k=!1,w=new Le,F=new L,H=new ut,j={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function te(){return B===null?X:1}let Q,ce,re,he,ue,be,Ne,Ge,at,De,Ce,qe,Qe,ft,we,He,Xe,Yn,Jn,It,dt,st,Lt,W=n;function pi(T,O){return t.getContext(T,O)}try{let T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"183"}`),t.addEventListener("webglcontextlost",sa,!1),t.addEventListener("webglcontextrestored",Ss,!1),t.addEventListener("webglcontextcreationerror",wl,!1),W===null){let O="webgl2";if(W=pi(O,T),W===null)throw pi(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw Ie("WebGLRenderer: "+T.message),T}function Zn(){Q=new $b(W),Q.init(),dt=new x0(W,Q),ce=new Yb(W,Q,e,dt),re=new x1(W,Q),ce.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),he=new nv(W),ue=new c1,be=new y1(W,Q,re,ue,ce,dt,he),Ne=new Qb(E),Ge=new jb(W),st=new Xb(W,Ge),at=new ev(W,Ge,he,st),De=new rv(W,at,Ge,st,he),Yn=new iv(W,ce,be),we=new Jb(ue),Ce=new l1(E,Ne,Q,ce,st,we),qe=new S1(E,ue),Qe=new u1,ft=new g1(Q),Xe=new qb(E,Ne,re,De,f,l),He=new _1(E,De,ce),Lt=new T1(W,he,ce,re),Jn=new Kb(W,Q,he),It=new tv(W,Q,he),he.programs=Ce.programs,E.capabilities=ce,E.extensions=Q,E.properties=ue,E.renderLists=Qe,E.shadowMap=He,E.state=re,E.info=he}Zn(),m!==un&&(I=new sv(m,t.width,t.height,i,r));let je=new Vp(E,W);function sa(T){T.preventDefault(),Oa("WebGLRenderer: Context Lost."),N=!0}function Ss(){Oa("WebGLRenderer: Context Restored."),N=!1;let T=he.autoReset,O=He.enabled,Y=He.autoUpdate,$=He.needsUpdate,Z=He.type;Zn(),he.autoReset=T,He.enabled=O,He.autoUpdate=Y,He.needsUpdate=$,He.type=Z}function wl(T){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ts(T){let O=T.target;O.removeEventListener("dispose",Ts),(function(Y){(function($){let Z=ue.get($).programs;Z!==void 0&&(Z.forEach(function(se){Ce.releaseProgram(se)}),$.isShaderMaterial&&Ce.releaseShaderCache($))})(Y),ue.remove(Y)})(O)}function or(T,O,Y){T.transparent===!0&&T.side===an&&T.forceSinglePass===!1?(T.side=rn,T.needsUpdate=!0,_n(T,O,Y),T.side=Ci,T.needsUpdate=!0,_n(T,O,Y),T.side=an):_n(T,O,Y)}this.xr=je,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(fe,K,!1))},this.getSize=function(T){return T.set(fe,K)},this.setSize=function(T,O,Y=!0){je.isPresenting?xe("WebGLRenderer: Can't change size while VR device is presenting."):(fe=T,K=O,t.width=Math.floor(T*X),t.height=Math.floor(O*X),Y===!0&&(t.style.width=T+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,T,O))},this.getDrawingBufferSize=function(T){return T.set(fe*X,K*X).floor()},this.setDrawingBufferSize=function(T,O,Y){fe=T,K=O,X=Y,t.width=Math.floor(T*Y),t.height=Math.floor(O*Y),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(m!==un){if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])}else console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,O,Y,$){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,O,Y,$),re.viewport(z.copy(ve).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,O,Y,$){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,O,Y,$),re.scissor(q.copy(Re).multiplyScalar(X).round())},this.getScissorTest=function(){return R},this.setScissorTest=function(T){re.setScissorTest(R=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){ae=T},this.getClearColor=function(T){return T.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Y=!0){let $=0;if(T){let Z=!1;if(B!==null){let se=B.texture.format;Z=v.has(se)}if(Z){let se=B.texture.type,oe=b.has(se),Te=Xe.getClearColor(),ge=Xe.getClearAlpha(),me=Te.r,Me=Te.g,Pe=Te.b;oe?(g[0]=me,g[1]=Me,g[2]=Pe,g[3]=ge,W.clearBufferuiv(W.COLOR,0,g)):(_[0]=me,_[1]=Me,_[2]=Pe,_[3]=ge,W.clearBufferiv(W.COLOR,0,_))}else $|=W.COLOR_BUFFER_BIT}O&&($|=W.DEPTH_BUFFER_BIT),Y&&($|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&W.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",sa,!1),t.removeEventListener("webglcontextrestored",Ss,!1),t.removeEventListener("webglcontextcreationerror",wl,!1),Xe.dispose(),Qe.dispose(),ft.dispose(),ue.dispose(),Ne.dispose(),De.dispose(),st.dispose(),Lt.dispose(),Ce.dispose(),je.dispose(),je.removeEventListener("sessionstart",ws),je.removeEventListener("sessionend",Es),Qn.stop()},this.renderBufferDirect=function(T,O,Y,$,Z,se){O===null&&(O=j);let oe=Z.isMesh&&Z.matrixWorld.determinant()<0,Te=(function(Ue,ht,Ye,ke,ze){ht.isScene!==!0&&(ht=j),be.resetTextureUnits();let Cn=ht.fog,Fu=ke.isMeshStandardMaterial||ke.isMeshLambertMaterial||ke.isMeshPhongMaterial?ht.environment:null,Al=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:At,Is=ke.isMeshStandardMaterial||ke.isMeshLambertMaterial&&!ke.envMap||ke.isMeshPhongMaterial&&!ke.envMap,$n=Ne.get(ke.envMap||Fu,Is),ca=ke.vertexColors===!0&&!!Ye.attributes.color&&Ye.attributes.color.itemSize===4,fi=!!Ye.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),Nu=!!Ye.morphAttributes.position,ha=!!Ye.morphAttributes.normal,z0=!!Ye.morphAttributes.color,Af=An;ke.toneMapped&&(B!==null&&B.isXRRenderTarget!==!0||(Af=E.toneMapping));let Rf=Ye.morphAttributes.position||Ye.morphAttributes.normal||Ye.morphAttributes.color,G0=Rf!==void 0?Rf.length:0,nt=ue.get(ke),hr=M.state.lights;if(G===!0&&(k===!0||Ue!==V)){let xn=Ue===V&&ke.id===U;we.setState(ke,Ue,xn)}let Pn=!1;ke.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==hr.state.version||nt.outputColorSpace!==Al||ze.isBatchedMesh&&nt.batching===!1?Pn=!0:ze.isBatchedMesh||nt.batching!==!0?ze.isBatchedMesh&&nt.batchingColor===!0&&ze.colorTexture===null||ze.isBatchedMesh&&nt.batchingColor===!1&&ze.colorTexture!==null||ze.isInstancedMesh&&nt.instancing===!1?Pn=!0:ze.isInstancedMesh||nt.instancing!==!0?ze.isSkinnedMesh&&nt.skinning===!1?Pn=!0:ze.isSkinnedMesh||nt.skinning!==!0?ze.isInstancedMesh&&nt.instancingColor===!0&&ze.instanceColor===null||ze.isInstancedMesh&&nt.instancingColor===!1&&ze.instanceColor!==null||ze.isInstancedMesh&&nt.instancingMorph===!0&&ze.morphTexture===null||ze.isInstancedMesh&&nt.instancingMorph===!1&&ze.morphTexture!==null||nt.envMap!==$n||ke.fog===!0&&nt.fog!==Cn?Pn=!0:nt.numClippingPlanes===void 0||nt.numClippingPlanes===we.numPlanes&&nt.numIntersection===we.numIntersection?(nt.vertexAlphas!==ca||nt.vertexTangents!==fi||nt.morphTargets!==Nu||nt.morphNormals!==ha||nt.morphColors!==z0||nt.toneMapping!==Af||nt.morphTargetsCount!==G0)&&(Pn=!0):Pn=!0:Pn=!0:Pn=!0:Pn=!0:(Pn=!0,nt.__version=ke.version);let ur=nt.currentProgram;Pn===!0&&(ur=_n(ke,ht,ze));let Cf=!1,Ls=!1,Uu=!1,_t=ur.getUniforms(),Fi=nt.uniforms;if(re.useProgram(ur.program)&&(Cf=!0,Ls=!0,Uu=!0),ke.id!==U&&(U=ke.id,Ls=!0),Cf||V!==Ue){re.buffers.depth.getReversed()&&Ue.reversedDepth!==!0&&(Ue._reversedDepth=!0,Ue.updateProjectionMatrix()),_t.setValue(W,"projectionMatrix",Ue.projectionMatrix),_t.setValue(W,"viewMatrix",Ue.matrixWorldInverse);let xn=_t.map.cameraPosition;xn!==void 0&&xn.setValue(W,F.setFromMatrixPosition(Ue.matrixWorld)),ce.logarithmicDepthBuffer&&_t.setValue(W,"logDepthBufFC",2/(Math.log(Ue.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&_t.setValue(W,"isOrthographic",Ue.isOrthographicCamera===!0),V!==Ue&&(V=Ue,Ls=!0,Uu=!0)}if(nt.needsLights&&(hr.state.directionalShadowMap.length>0&&_t.setValue(W,"directionalShadowMap",hr.state.directionalShadowMap,be),hr.state.spotShadowMap.length>0&&_t.setValue(W,"spotShadowMap",hr.state.spotShadowMap,be),hr.state.pointShadowMap.length>0&&_t.setValue(W,"pointShadowMap",hr.state.pointShadowMap,be)),ze.isSkinnedMesh){_t.setOptional(W,ze,"bindMatrix"),_t.setOptional(W,ze,"bindMatrixInverse");let xn=ze.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),_t.setValue(W,"boneTexture",xn.boneTexture,be))}ze.isBatchedMesh&&(_t.setOptional(W,ze,"batchingTexture"),_t.setValue(W,"batchingTexture",ze._matricesTexture,be),_t.setOptional(W,ze,"batchingIdTexture"),_t.setValue(W,"batchingIdTexture",ze._indirectTexture,be),_t.setOptional(W,ze,"batchingColorTexture"),ze._colorsTexture!==null&&_t.setValue(W,"batchingColorTexture",ze._colorsTexture,be));let Ou=Ye.morphAttributes;Ou.position===void 0&&Ou.normal===void 0&&Ou.color===void 0||Yn.update(ze,Ye,ur),(Ls||nt.receiveShadow!==ze.receiveShadow)&&(nt.receiveShadow=ze.receiveShadow,_t.setValue(W,"receiveShadow",ze.receiveShadow)),(ke.isMeshStandardMaterial||ke.isMeshLambertMaterial||ke.isMeshPhongMaterial)&&ke.envMap===null&&ht.environment!==null&&(Fi.envMapIntensity.value=ht.environmentIntensity),Fi.dfgLUT!==void 0&&(Fi.dfgLUT.value=(ui===null&&(ui=new Kt(w1,16,16,Qr,Vt),ui.name="DFG_LUT",ui.minFilter=lt,ui.magFilter=lt,ui.wrapS=en,ui.wrapT=en,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui)),Ls&&(_t.setValue(W,"toneMappingExposure",E.toneMappingExposure),nt.needsLights&&(In=Uu,(ei=Fi).ambientLightColor.needsUpdate=In,ei.lightProbe.needsUpdate=In,ei.directionalLights.needsUpdate=In,ei.directionalLightShadows.needsUpdate=In,ei.pointLights.needsUpdate=In,ei.pointLightShadows.needsUpdate=In,ei.spotLights.needsUpdate=In,ei.spotLightShadows.needsUpdate=In,ei.rectAreaLights.needsUpdate=In,ei.hemisphereLights.needsUpdate=In),Cn&&ke.fog===!0&&qe.refreshFogUniforms(Fi,Cn),qe.refreshMaterialUniforms(Fi,ke,X,K,M.state.transmissionRenderTarget[Ue.id]),bs.upload(W,Ps(nt),Fi,be));var ei,In;if(ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(bs.upload(W,Ps(nt),Fi,be),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&_t.setValue(W,"center",ze.center),_t.setValue(W,"modelViewMatrix",ze.modelViewMatrix),_t.setValue(W,"normalMatrix",ze.normalMatrix),_t.setValue(W,"modelMatrix",ze.matrixWorld),ke.isShaderMaterial||ke.isRawShaderMaterial){let xn=ke.uniformsGroups;for(let Bu=0,V0=xn.length;Bu<V0;Bu++){let Pf=xn[Bu];Lt.update(Pf,ur),Lt.bind(Pf,ur)}}return ur})(T,O,Y,$,Z);re.setMaterial($,oe);let ge=Y.index,me=1;if($.wireframe===!0){if(ge=at.getWireframeAttribute(Y),ge===void 0)return;me=2}let Me=Y.drawRange,Pe=Y.attributes.position,_e=Me.start*me,Ae=(Me.start+Me.count)*me;se!==null&&(_e=Math.max(_e,se.start*me),Ae=Math.min(Ae,(se.start+se.count)*me)),ge!==null?(_e=Math.max(_e,0),Ae=Math.min(Ae,ge.count)):Pe!=null&&(_e=Math.max(_e,0),Ae=Math.min(Ae,Pe.count));let Oe=Ae-_e;if(Oe<0||Oe===1/0)return;let rt;st.setup(Z,$,Te,Y,ge);let We=Jn;if(ge!==null&&(rt=Ge.get(ge),We=It,We.setIndex(rt)),Z.isMesh)$.wireframe===!0?(re.setLineWidth($.wireframeLinewidth*te()),We.setMode(W.LINES)):We.setMode(W.TRIANGLES);else if(Z.isLine){let Ue=$.linewidth;Ue===void 0&&(Ue=1),re.setLineWidth(Ue*te()),Z.isLineSegments?We.setMode(W.LINES):Z.isLineLoop?We.setMode(W.LINE_LOOP):We.setMode(W.LINE_STRIP)}else Z.isPoints?We.setMode(W.POINTS):Z.isSprite&&We.setMode(W.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ba("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),We.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))We.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Ue=Z._multiDrawStarts,ht=Z._multiDrawCounts,Ye=Z._multiDrawCount,ke=ge?Ge.get(ge).bytesPerElement:1,ze=ue.get($).currentProgram.getUniforms();for(let Cn=0;Cn<Ye;Cn++)ze.setValue(W,"_gl_DrawID",Cn),We.render(Ue[Cn]/ke,ht[Cn])}else if(Z.isInstancedMesh)We.renderInstances(_e,Oe,Z.count);else if(Y.isInstancedBufferGeometry){let Ue=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ht=Math.min(Y.instanceCount,Ue);We.renderInstances(_e,Oe,ht)}else We.render(_e,Oe)},this.compile=function(T,O,Y=null){Y===null&&(Y=T),M=ft.get(Y),M.init(O),P.push(M),Y.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),T!==Y&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights();let $=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let se=Z.material;if(se)if(Array.isArray(se))for(let oe=0;oe<se.length;oe++){let Te=se[oe];or(Te,Y,Z),$.add(Te)}else or(se,Y,Z),$.add(se)}),M=P.pop(),$},this.compileAsync=function(T,O,Y=null){let $=this.compile(T,O,Y);return new Promise(Z=>{function se(){$.forEach(function(oe){ue.get(oe).currentProgram.isReady()&&$.delete(oe)}),$.size!==0?setTimeout(se,10):Z(T)}Q.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let lr=null;function ws(){Qn.stop()}function Es(){Qn.start()}let Qn=new m0;function oa(T,O,Y,$){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||A.intersectsSprite(T)){$&&H.setFromMatrixPosition(T.matrixWorld).applyMatrix4(w);let se=De.update(T),oe=T.material;oe.visible&&x.push(T,se,oe,Y,H.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||A.intersectsObject(T))){let se=De.update(T),oe=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),H.copy(T.boundingSphere.center)):(se.boundingSphere===null&&se.computeBoundingSphere(),H.copy(se.boundingSphere.center)),H.applyMatrix4(T.matrixWorld).applyMatrix4(w)),Array.isArray(oe)){let Te=se.groups;for(let ge=0,me=Te.length;ge<me;ge++){let Me=Te[ge],Pe=oe[Me.materialIndex];Pe&&Pe.visible&&x.push(T,se,Pe,Y,H.z,Me)}}else oe.visible&&x.push(T,se,oe,Y,H.z,null)}}let Z=T.children;for(let se=0,oe=Z.length;se<oe;se++)oa(Z[se],O,Y,$)}function As(T,O,Y,$){let{opaque:Z,transmissive:se,transparent:oe}=T;M.setupLightsView(Y),G===!0&&we.setGlobalState(E.clippingPlanes,Y),$&&re.viewport(z.copy($)),Z.length>0&&cr(Z,O,Y),se.length>0&&cr(se,O,Y),oe.length>0&&cr(oe,O,Y),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Rs(T,O,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[$.id]===void 0){let Pe=Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[$.id]=new Yt(1,1,{generateMipmaps:!0,type:Pe?Vt:un,minFilter:vn,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace})}let Z=M.state.transmissionRenderTarget[$.id],se=$.viewport||z;Z.setSize(se.z*E.transmissionResolutionScale,se.w*E.transmissionResolutionScale);let oe=E.getRenderTarget(),Te=E.getActiveCubeFace(),ge=E.getActiveMipmapLevel();E.setRenderTarget(Z),E.getClearColor(de),pe=E.getClearAlpha(),pe<1&&E.setClearColor(16777215,.5),E.clear(),ee&&Xe.render(Y);let me=E.toneMapping;E.toneMapping=An;let Me=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),M.setupLightsView($),G===!0&&we.setGlobalState(E.clippingPlanes,$),cr(T,Y,$),be.updateMultisampleRenderTarget(Z),be.updateRenderTargetMipmap(Z),Q.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let _e=0,Ae=O.length;_e<Ae;_e++){let Oe=O[_e],{object:rt,geometry:We,material:Ue,group:ht}=Oe;if(Ue.side===an&&rt.layers.test($.layers)){let Ye=Ue.side;Ue.side=rn,Ue.needsUpdate=!0,Cs(rt,Y,$,We,Ue,ht),Ue.side=Ye,Ue.needsUpdate=!0,Pe=!0}}Pe===!0&&(be.updateMultisampleRenderTarget(Z),be.updateRenderTargetMipmap(Z))}E.setRenderTarget(oe,Te,ge),E.setClearColor(de,pe),Me!==void 0&&($.viewport=Me),E.toneMapping=me}function cr(T,O,Y){let $=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,se=T.length;Z<se;Z++){let oe=T[Z],{object:Te,geometry:ge,group:me}=oe,Me=oe.material;Me.allowOverride===!0&&$!==null&&(Me=$),Te.layers.test(Y.layers)&&Cs(Te,O,Y,ge,Me,me)}}function Cs(T,O,Y,$,Z,se){T.onBeforeRender(E,O,Y,$,Z,se),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(E,O,Y,$,T,se),Z.transparent===!0&&Z.side===an&&Z.forceSinglePass===!1?(Z.side=rn,Z.needsUpdate=!0,E.renderBufferDirect(Y,O,$,Z,T,se),Z.side=Ci,Z.needsUpdate=!0,E.renderBufferDirect(Y,O,$,Z,T,se),Z.side=an):E.renderBufferDirect(Y,O,$,Z,T,se),T.onAfterRender(E,O,Y,$,Z,se)}function _n(T,O,Y){O.isScene!==!0&&(O=j);let $=ue.get(T),Z=M.state.lights,se=M.state.shadowsArray,oe=Z.state.version,Te=Ce.getParameters(T,Z.state,se,O,Y),ge=Ce.getProgramCacheKey(Te),me=$.programs;$.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,$.fog=O.fog;let Me=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;$.envMap=Ne.get(T.envMap||$.environment,Me),$.envMapRotation=$.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,me===void 0&&(T.addEventListener("dispose",Ts),me=new Map,$.programs=me);let Pe=me.get(ge);if(Pe!==void 0){if($.currentProgram===Pe&&$.lightsStateVersion===oe)return El(T,Te),Pe}else Te.uniforms=Ce.getUniforms(T),T.onBeforeCompile(Te,E),Pe=Ce.acquireProgram(Te,ge),me.set(ge,Pe),$.uniforms=Te.uniforms;let _e=$.uniforms;return(T.isShaderMaterial||T.isRawShaderMaterial)&&T.clipping!==!0||(_e.clippingPlanes=we.uniform),El(T,Te),$.needsLights=(function(Ae){return Ae.isMeshLambertMaterial||Ae.isMeshToonMaterial||Ae.isMeshPhongMaterial||Ae.isMeshStandardMaterial||Ae.isShadowMaterial||Ae.isShaderMaterial&&Ae.lights===!0})(T),$.lightsStateVersion=oe,$.needsLights&&(_e.ambientLightColor.value=Z.state.ambient,_e.lightProbe.value=Z.state.probe,_e.directionalLights.value=Z.state.directional,_e.directionalLightShadows.value=Z.state.directionalShadow,_e.spotLights.value=Z.state.spot,_e.spotLightShadows.value=Z.state.spotShadow,_e.rectAreaLights.value=Z.state.rectArea,_e.ltc_1.value=Z.state.rectAreaLTC1,_e.ltc_2.value=Z.state.rectAreaLTC2,_e.pointLights.value=Z.state.point,_e.pointLightShadows.value=Z.state.pointShadow,_e.hemisphereLights.value=Z.state.hemi,_e.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,_e.spotLightMatrix.value=Z.state.spotLightMatrix,_e.spotLightMap.value=Z.state.spotLightMap,_e.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.currentProgram=Pe,$.uniformsList=null,Pe}function Ps(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=bs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function El(T,O){let Y=ue.get(T);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}Qn.setAnimationLoop(function(T){lr&&lr(T)}),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(T){lr=T,je.setAnimationLoop(T),T===null?Qn.stop():Qn.start()},je.addEventListener("sessionstart",ws),je.addEventListener("sessionend",Es),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0)return void Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(N===!0)return;let Y=je.enabled===!0&&je.isPresenting===!0,$=I!==null&&(B===null||Y)&&I.begin(E,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),je.enabled!==!0||je.isPresenting!==!0||I!==null&&I.isCompositing()!==!1||(je.cameraAutoUpdate===!0&&je.updateCamera(O),O=je.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,O,B),M=ft.get(T,P.length),M.init(O),P.push(M),w.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),A.setFromProjectionMatrix(w,kn,O.reversedDepth),k=this.localClippingEnabled,G=we.init(this.clippingPlanes,k),x=Qe.get(T,y.length),x.init(),y.push(x),je.enabled===!0&&je.isPresenting===!0){let se=E.xr.getDepthSensingMesh();se!==null&&oa(se,O,-1/0,E.sortObjects)}oa(T,O,0,E.sortObjects),x.finish(),E.sortObjects===!0&&x.sort(ne,ae),ee=je.enabled===!1||je.isPresenting===!1||je.hasDepthSensing()===!1,ee&&Xe.addToRenderList(x,T),this.info.render.frame++,G===!0&&we.beginShadows();let Z=M.state.shadowsArray;if(He.render(Z,T,O),G===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset(),($&&I.hasRenderPass())===!1){let se=x.opaque,oe=x.transmissive;if(M.setupLights(),O.isArrayCamera){let Te=O.cameras;if(oe.length>0)for(let ge=0,me=Te.length;ge<me;ge++)Rs(se,oe,T,Te[ge]);ee&&Xe.render(T);for(let ge=0,me=Te.length;ge<me;ge++){let Me=Te[ge];As(x,T,Me,Me.viewport)}}else oe.length>0&&Rs(se,oe,T,O),ee&&Xe.render(T),As(x,T,O)}B!==null&&D===0&&(be.updateMultisampleRenderTarget(B),be.updateRenderTargetMipmap(B)),$&&I.end(E),T.isScene===!0&&T.onAfterRender(E,T,O),st.resetDefaultState(),U=-1,V=null,P.pop(),P.length>0?(M=P[P.length-1],G===!0&&we.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,y.pop(),x=y.length>0?y[y.length-1]:null},this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,O,Y){let $=ue.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ue.get(T.texture).__webglTexture=O,ue.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let Y=ue.get(T);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0};let la=W.createFramebuffer();this.setRenderTarget=function(T,O=0,Y=0){B=T,S=O,D=Y;let $=null,Z=!1,se=!1;if(T){let oe=ue.get(T);if(oe.__useDefaultFramebuffer!==void 0)return re.bindFramebuffer(W.FRAMEBUFFER,oe.__webglFramebuffer),z.copy(T.viewport),q.copy(T.scissor),ie=T.scissorTest,re.viewport(z),re.scissor(q),re.setScissorTest(ie),void(U=-1);if(oe.__webglFramebuffer===void 0)be.setupRenderTarget(T);else if(oe.__hasExternalTextures)be.rebindTextures(T,ue.get(T.texture).__webglTexture,ue.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let me=T.depthTexture;if(oe.__boundDepthTexture!==me){if(me!==null&&ue.has(me)&&(T.width!==me.image.width||T.height!==me.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(T)}}let Te=T.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(se=!0);let ge=ue.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?($=Array.isArray(ge[O])?ge[O][Y]:ge[O],Z=!0):$=T.samples>0&&be.useMultisampledRTT(T)===!1?ue.get(T).__webglMultisampledFramebuffer:Array.isArray(ge)?ge[Y]:ge,z.copy(T.viewport),q.copy(T.scissor),ie=T.scissorTest}else z.copy(ve).multiplyScalar(X).floor(),q.copy(Re).multiplyScalar(X).floor(),ie=R;if(Y!==0&&($=la),re.bindFramebuffer(W.FRAMEBUFFER,$)&&re.drawBuffers(T,$),re.viewport(z),re.scissor(q),re.setScissorTest(ie),Z){let oe=ue.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+O,oe.__webglTexture,Y)}else if(se){let oe=O;for(let Te=0;Te<T.textures.length;Te++){let ge=ue.get(T.textures[Te]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Te,ge.__webglTexture,Y,oe)}}else if(T!==null&&Y!==0){let oe=ue.get(T.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,oe.__webglTexture,Y)}U=-1},this.readRenderTargetPixels=function(T,O,Y,$,Z,se,oe,Te=0){if(!T||!T.isWebGLRenderTarget)return void Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&oe!==void 0&&(ge=ge[oe]),ge){re.bindFramebuffer(W.FRAMEBUFFER,ge);try{let me=T.textures[Te],Me=me.format,Pe=me.type;if(T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Te),!ce.textureFormatReadable(Me))return void Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Pe))return void Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");O>=0&&O<=T.width-$&&Y>=0&&Y<=T.height-Z&&W.readPixels(O,Y,$,Z,dt.convert(Me),dt.convert(Pe),se)}finally{let me=B!==null?ue.get(B).__webglFramebuffer:null;re.bindFramebuffer(W.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(T,O,Y,$,Z,se,oe,Te=0){if(!T||!T.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=ue.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&oe!==void 0&&(ge=ge[oe]),ge){if(O>=0&&O<=T.width-$&&Y>=0&&Y<=T.height-Z){re.bindFramebuffer(W.FRAMEBUFFER,ge);let me=T.textures[Te],Me=me.format,Pe=me.type;if(T.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Te),!ce.textureFormatReadable(Me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _e=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.bufferData(W.PIXEL_PACK_BUFFER,se.byteLength,W.STREAM_READ),W.readPixels(O,Y,$,Z,dt.convert(Me),dt.convert(Pe),0);let Ae=B!==null?ue.get(B).__webglFramebuffer:null;re.bindFramebuffer(W.FRAMEBUFFER,Ae);let Oe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Bg(W,Oe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,_e),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,se),W.deleteBuffer(_e),W.deleteSync(Oe),se}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,Y=0){let $=Math.pow(2,-Y),Z=Math.floor(T.image.width*$),se=Math.floor(T.image.height*$),oe=O!==null?O.x:0,Te=O!==null?O.y:0;be.setTexture2D(T,0),W.copyTexSubImage2D(W.TEXTURE_2D,Y,0,0,oe,Te,Z,se),re.unbindTexture()};let C=W.createFramebuffer(),J=W.createFramebuffer();this.copyTextureToTexture=function(T,O,Y=null,$=null,Z=0,se=0){let oe,Te,ge,me,Me,Pe,_e,Ae,Oe,rt=T.isCompressedTexture?T.mipmaps[se]:T.image;if(Y!==null)oe=Y.max.x-Y.min.x,Te=Y.max.y-Y.min.y,ge=Y.isBox3?Y.max.z-Y.min.z:1,me=Y.min.x,Me=Y.min.y,Pe=Y.isBox3?Y.min.z:0;else{let $n=Math.pow(2,-Z);oe=Math.floor(rt.width*$n),Te=Math.floor(rt.height*$n),ge=T.isDataArrayTexture?rt.depth:T.isData3DTexture?Math.floor(rt.depth*$n):1,me=0,Me=0,Pe=0}$!==null?(_e=$.x,Ae=$.y,Oe=$.z):(_e=0,Ae=0,Oe=0);let We=dt.convert(O.format),Ue=dt.convert(O.type),ht;O.isData3DTexture?(be.setTexture3D(O,0),ht=W.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(be.setTexture2DArray(O,0),ht=W.TEXTURE_2D_ARRAY):(be.setTexture2D(O,0),ht=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,O.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,O.unpackAlignment);let Ye=W.getParameter(W.UNPACK_ROW_LENGTH),ke=W.getParameter(W.UNPACK_IMAGE_HEIGHT),ze=W.getParameter(W.UNPACK_SKIP_PIXELS),Cn=W.getParameter(W.UNPACK_SKIP_ROWS),Fu=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,rt.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,rt.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,me),W.pixelStorei(W.UNPACK_SKIP_ROWS,Me),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Pe);let Al=T.isDataArrayTexture||T.isData3DTexture,Is=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let $n=ue.get(T),ca=ue.get(O),fi=ue.get($n.__renderTarget),Nu=ue.get(ca.__renderTarget);re.bindFramebuffer(W.READ_FRAMEBUFFER,fi.__webglFramebuffer),re.bindFramebuffer(W.DRAW_FRAMEBUFFER,Nu.__webglFramebuffer);for(let ha=0;ha<ge;ha++)Al&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ue.get(T).__webglTexture,Z,Pe+ha),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ue.get(O).__webglTexture,se,Oe+ha)),W.blitFramebuffer(me,Me,oe,Te,_e,Ae,oe,Te,W.DEPTH_BUFFER_BIT,W.NEAREST);re.bindFramebuffer(W.READ_FRAMEBUFFER,null),re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||ue.has(T)){let $n=ue.get(T),ca=ue.get(O);re.bindFramebuffer(W.READ_FRAMEBUFFER,C),re.bindFramebuffer(W.DRAW_FRAMEBUFFER,J);for(let fi=0;fi<ge;fi++)Al?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,$n.__webglTexture,Z,Pe+fi):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,$n.__webglTexture,Z),Is?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ca.__webglTexture,se,Oe+fi):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ca.__webglTexture,se),Z!==0?W.blitFramebuffer(me,Me,oe,Te,_e,Ae,oe,Te,W.COLOR_BUFFER_BIT,W.NEAREST):Is?W.copyTexSubImage3D(ht,se,_e,Ae,Oe+fi,me,Me,oe,Te):W.copyTexSubImage2D(ht,se,_e,Ae,me,Me,oe,Te);re.bindFramebuffer(W.READ_FRAMEBUFFER,null),re.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Is?T.isDataTexture||T.isData3DTexture?W.texSubImage3D(ht,se,_e,Ae,Oe,oe,Te,ge,We,Ue,rt.data):O.isCompressedArrayTexture?W.compressedTexSubImage3D(ht,se,_e,Ae,Oe,oe,Te,ge,We,rt.data):W.texSubImage3D(ht,se,_e,Ae,Oe,oe,Te,ge,We,Ue,rt):T.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,se,_e,Ae,oe,Te,We,Ue,rt.data):T.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,se,_e,Ae,rt.width,rt.height,We,rt.data):W.texSubImage2D(W.TEXTURE_2D,se,_e,Ae,oe,Te,We,Ue,rt);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ye),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ke),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ze),W.pixelStorei(W.UNPACK_SKIP_ROWS,Cn),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Fu),se===0&&O.generateMipmaps&&W.generateMipmap(ht),re.unbindTexture()},this.initRenderTarget=function(T){ue.get(T).__webglFramebuffer===void 0&&be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?be.setTextureCube(T,0):T.isData3DTexture?be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?be.setTexture2DArray(T,0):be.setTexture2D(T,0),re.unbindTexture()},this.resetState=function(){S=0,D=0,B=null,re.reset(),st.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var _s=(function(){var a="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuec:W:Odkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;lZkdbk;jYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbhodnawTmbaxa8Acd4fRbbhokaocFeGh5cbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q1jjbfcj1jjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bbarcwf9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfag9c8F1:NghcKtc8F91aicdfa8J9c8N1:Nfg8KRbbG86bbarcVfcba8KahcjeGcr4fghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fag9c8F1:NgicKtc8F91aha8J9c8N1:NfghRbbG86bbarc96fcbahaicjeGcr4fgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbb83bbarcwfaicwf8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbcbaocl49Rh8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E93aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:XseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk::ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxabaiarcefciGfcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGfgkcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkabaiarcufciGfcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkabakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K1jjbgeabcifc98GfgbBd:K1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;teeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiaeydlBdlaiaeydwBdwaiaeydxBdxaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk:3eedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdxaialBdwaialBdlaialBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk81dbcjwk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:Kwkl8WNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuec:q:6dkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:Ctklbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:183lYud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxavaialfgmar9Rgoad;8qbbcj;abad9Uc;WFbGcjdadca0EhPdndndnadTmbaoadfhscbhzinaeaz9nmdamax9RaD6miabazad2fhHaxaDfhOaPaeaz9RazaPfae6EgAcsfgocl4cifcd4hCavcj;cbfaoc9WGgXcetfhQavcj;cbfaXci2fhLavcj;cbfaXfhKcbhYaoc;ab6h8AincbhodnawTmbaxaYcd4fRbbhokaocFeGhEcbh3avcj;cbfh5indndndndnaEa3cet4ciGgoc9:fPdebdkamaO9RaX6mwavcj;cbfa3aX2faOaX;8qbbaOaAfhOxdkavcj;cbfa3aX2fcbaX;8kbxekamaO9RaC6moaoclVcbawEhraOaCfhocbhidna8Ambamao9Rc;Gb6mbcbhlina5alfhidndndndndndnaOalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaiczfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaoclffahc:q:yjjbfRbbfhoxikaicafaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaaaocwffahc:q:yjjbfRbbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaaaocdffahc:q:yjjbfRbbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaoclffaqc:q:yjjbfRbbfhoxikaic8Wfaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngicitc:q1jjbfpbibaic:q:yjjbfRbbgipsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spklbaiaocwffaqc:q:yjjbfRbbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitc:q1jjbfpbibaic:q:yjjbfRbbgipsaoRbegqcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqc:q:yjjbfRbbfhokalc;abfhialcjefaX0meaihlamao9Rc;Fb0mbkkdnaiaX9pmbaici4hlinamao9RcK6mwa5aifhqdndndndndndnaOaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLg8Ecdp:mea8EpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9og8Fpxiiiiiiiiiiiiiiiip8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaoclffahc:q:yjjbfRbbfhoxikaqaopbbwaopbbbg8Eclp:mea8EpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9og8Fpxssssssssssssssssp8Jg8Ep5b9cjF;8;4;W;G;ab9:9cU1:Ngacitc:q1jjbfpbibaac:q:yjjbfRbbgapsa8Ep5e9cjF;8;4;W;G;ab9:9cU1:Nghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPa8Fa8Ep9spkbbaaaocwffahc:q:yjjbfRbbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbgacitc:q1jjbfpbibaac:q:yjjbfRbbgapsaoRbeghcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPpkbbaaaocdffahc:q:yjjbfRbbfhokalcdfhlaiczfgiaX6mbkkaohOaoTmoka5aXfh5a3cefg3cl9hmbkdndndndnawTmbasaYcd4fRbbglciGPlbedwbkaXTmdavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep9Ta8Epxeeeeeeeeeeeeeeeeg8Fp9op9Hp9rg8Eagp9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Uggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp9Uggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp9Uggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep9Ta8Ea8Fp9op9Hp9rg8Ep9Ug8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9Ug8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9Uggp9AbbbaladfhlaoczfgoaX6mbxikkaXTmeavcjdfaYfhlavaYfpbdbhgcbhoinalavcj;cbfaofpblbg8JaKaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaQaofpblbg8MaLaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Ecep:nea8Epxebebebebebebebebg8Fp9op:bep9rg8Eagp:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8LaypmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeggp9Abbbaladfglaga8Ea8Epmlvorlvorlvorlvorp:oeggp9Abbbaladfglaga8Ea8EpmwDqkwDqkwDqkwDqkp:oeggp9Abbbaladfglaga8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9Abbbaladfglaga8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Ecep:nea8Ea8Fp9op:bep9rg8Ep:oeg8Fp9Abbbaladfgla8Fa8Ea8Epmlvorlvorlvorlvorp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmwDqkwDqkwDqkwDqkp:oeg8Fp9Abbbaladfgla8Fa8Ea8EpmxmPsxmPsxmPsxmPsp:oeggp9AbbbaladfhlaoczfgoaX6mbxdkkaXTmbcbhocbalcl4gl9Rc8FGhiavcjdfaYfhravaYfpbdbh8Finaravcj;cbfaofpblbggaKaofpblbg8JpmbzeHdOiAlCvXoQrLg8KaQaofpblbg8LaLaofpblbg8MpmbzeHdOiAlCvXoQrLg8NpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ea8Fp9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Fa8Ka8NpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwKDYq8AkEx3m5P8Es8Fgga8La8MpmwKDYq8AkEx3m5P8Es8Fg8JpmbezHdiOAlvCXorQLg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9Abbbaradfgra8Faga8JpmwDKYqk8AExm35Ps8E8Fg8Eaip:Rea8Ealp:Sep9qg8Ep9rg8Fp9Abbbaradfgra8Fa8Ea8Epmlvorlvorlvorlvorp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmwDqkwDqkwDqkwDqkp9rg8Fp9Abbbaradfgra8Fa8Ea8EpmxmPsxmPsxmPsxmPsp9rg8Fp9AbbbaradfhraoczfgoaX6mbkkaYclfgYad6mbkaHavcjdfaAad2;8qbbavavcjdfaAcufad2fad;8qbbaAazfhzc9:hoaOhxaOmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdaPaeao9RaoaPfae6Eaofgoae6mbkaial9Rhxkcbc99amax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbk:TseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbaxcefgOavaiaqaDcsGfRbbgscl49RcsGcdtfydbascz6gPEhDavaias9RcsGcdtfydbaOaPfgzascsGgOEhsaOThOdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiaPfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaOfhiazaOfhxxekaxcbalRbbgHEgAaDc;:eSgDfhzaHcsGhCaHcl4hXdndnaHcs0mbazcefhOxekazhOavaiaX9RcsGcdtfydbhzkdndnaCmbaOcefhxxekaOhxavaiaH9RcsGcdtfydbhOkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhAascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaAhDxekaDcefhDkasce4cbasceG9R7amfgmhAkdndnaXcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhzaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkazhsxekascefhskaPce4cbaPceG9R7amfgmhzkdndnaCcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhOaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkaOhlxekalcefhlkaPce4cbaPceG9R7amfgmhOkdndnadcd9hmbabarcetfgDaA87ebaDclfaO87ebaDcdfaz87ebxekabarcdtfgDaABdbaDcwfaOBdbaDclfazBdbkavc;abfaocitfgDazBdbaDaABdlavaicdtfaABdbavc;abfaocefcsGcitfgDaOBdbaDazBdlavaicefgicsGcdtfazBdbavc;abfaocdfcsGcitfgDaABdbaDaOBdlavaiaHcz6aXcsSVfgicsGcdtfaOBdbaiaCTaCcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnaecvfal9nmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:2Pliur97eue978Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskaipxFubbFubbFubbFubbgxpklbdnalTmbcbhvabhdinadczfgmampbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblbaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgopklbaiaopklbaiabalcitfgdaeciGglcitgv;8qbbaiaxpkladnalTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraipblaaDaopmlvorxmPsCXQL358E8Fp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgPp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;MeawaqawaPp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkadaiav;8qbbkk:Iwllue97euo978Jjjjjbca9Rhidnaec98GglTmbcbhvabhoinaocKfpx:ji:1S:ji:1S:ji:1S:ji:1SaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83ibawarp5bampEd:T:j83ibaocwfaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83ibaoaxp5bampEb:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiczfpxbbbbbbbbbbbbbbbbgmpklbaiampklbaiabalcitfgoaeciGgvcitgw;8qbbdnavTmbaipx:ji:1S:ji:1S:ji:1S:ji:1SaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkpxibbbibbbibbbibbbp9qgxp;6ep;Negmaxaxp:1ep;7egxaxp;KearaDpmbediwDqkzHOAKY8AEgxczp:Reczp:Sep;6egrarp;Meaxczp:Sep;6egDaDp;Meaqczp:Reczp:Sep;6egqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gxp;KepxFFbbFFbbFFbbFFbbgPp9oamaDp;Meaxp;Keczp:Rep9qgDamarp;Meaxp;KeaPp9oamaqp;Meaxp;Keczp:Rep9qgxpmwDKYqk8AExm35Ps8E8Fgrp5eakclp:RegmpEi:T:j83iKaiarp5bampEd:T:j83izaiaDaxpmbezHdiOAlvCXorQLgxp5eampEe:T:j83iwaiaxp5bampEb:T:j83ibkaoaiaw;8qbbkk;uddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaic8WfpxbbbbbbbbbbbbbbbbgopklbaicafaopklbaiczfaopklbaiaopklbaiabavcdtfgdalciGgecdtgv;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkadaiav;8qbbkk:CPvdue97euw97eu8Jjjjjbc8W9Rhiaec98Ghldndnadcl9hmbaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadpbbbhradpxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpkbbadczfhdaoclfgoal6mbkkalaeSmeaiavpklaaicafabalcdtfgdaeciGglcdtgo;8qbbaiavpklbdnalTmbaipblahraipxbbuJbbuJbbuJbbuJaipblbarcKp:Tep9qgwcep:Seawp9qgDcdp:SeaDp9qgDclp:SeaDp9qgqp;6ep;NegDarcwp:RecKp:SegkarpxFbbbFbbbFbbbFbbbgxp9ogmp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gPp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oaDamakp:Xearczp:RecKp:Segrp:Uep;6ep;MeaPp;Keaxp9op9qaDamakarp:Uep:Xep;6ep;MeaPp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qaDaqawcep:Rep9oawpxebbbebbbebbbebbbp9op9qp;6ep;MeaPp;KecKp:Rep9qpklakadaicafao;8qbbskaipxbbbbbbbbbbbbbbbbgvpklbdnalTmbcbhoabhdinadczfgspxbFu9hbFu9hbFu9hbFu9hadpbbbgDaspbbbgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblbp9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpkbbadaxarpmbezHdiOAlvCXorQLpkbbadcafhdaoclfgoal6mbkkalaeSmbaiczfpxbbbbbbbbbbbbbbbbgrpklbaiarpklbaiabalcitfgdaeciGglcitgo;8qbbaiavpkladnalTmbaipxbFu9hbFu9hbFu9hbFu9haipblbgDaipblzgPpmlvorxmPsCXQL358E8Fgmczp:Teaipblap9qgrcep:Searp9qgwcdp:Seawp9qgwclp:Seawp9qgwcwp:Seawp9qgqp;6ep;NegwaDaPpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbgPp9ogkaDczp:Segxp:Ueamczp:Reczp:Segmp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gDp;KeaPp9oawakaxamp:Uep:Xep;6ep;MeaDp;Keczp:Rep9qgxawaqarcep:Rep9oarpxebbbebbbebbbebbbp9op9qp;6ep;MeaDp;Keczp:Reawamakp:Uep;6ep;MeaDp;KeaPp9op9qgrpmwDKYqk8AExm35Ps8E8FpklzaiaxarpmbezHdiOAlvCXorQLpklbkadaiao;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?o(e):o(a),r,s=WebAssembly.instantiate(i,{}).then(function(b){r=b.instance,r.exports.__wasm_call_ctors()});function o(b){for(var g=new Uint8Array(b.length),_=0;_<b.length;++_){var x=b.charCodeAt(_);g[_]=x>96?x-97:x>64?x-39:x+4}for(var M=0,_=0;_<b.length;++_)g[M++]=g[_]<60?n[g[_]]:(g[_]-60)*64+g[++_];return g.buffer.slice(0,M)}function l(b,g,_,x,M,y,P){var I=b.exports.sbrk,E=x+3&-4,N=I(E*M),S=I(y.length),D=new Uint8Array(b.exports.memory.buffer);D.set(y,S);var B=g(N,x,M,S,y.length);if(B==0&&P&&P(N,E,M),_.set(D.subarray(N,N+x*M)),I(N-I(0)),B!=0)throw new Error("Malformed buffer data: "+B)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},u=[],d=0;function p(b){var g={object:new Worker(b),pending:0,requests:{}};return g.object.onmessage=function(_){var x=_.data;g.pending-=x.count,g.requests[x.id][x.action](x.value),delete g.requests[x.id]},g}function f(b){for(var g="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+v.name+";"+l.toString()+v.toString(),_=new Blob([g],{type:"text/javascript"}),x=URL.createObjectURL(_),M=u.length;M<b;++M)u[M]=p(x);for(var M=b;M<u.length;++M)u[M].object.postMessage({});u.length=b,URL.revokeObjectURL(x)}function m(b,g,_,x,M){for(var y=u[0],P=1;P<u.length;++P)u[P].pending<y.pending&&(y=u[P]);return new Promise(function(I,E){var N=new Uint8Array(_),S=++d;y.pending+=b,y.requests[S]={resolve:I,reject:E},y.object.postMessage({id:S,count:b,size:g,source:N,mode:x,filter:M},[N.buffer])})}function v(b){var g=b.data;if(!g.id)return self.close();self.ready.then(function(_){try{var x=new Uint8Array(g.count*g.size);l(_,_.exports[g.mode],x,g.count,g.size,g.source,_.exports[g.filter]),self.postMessage({id:g.id,count:g.count,action:"resolve",value:x},[x.buffer])}catch(M){self.postMessage({id:g.id,count:g.count,action:"reject",value:M})}})}return{ready:s,supported:!0,useWorkers:function(b){f(b)},decodeVertexBuffer:function(b,g,_,x,M){l(r,r.exports.meshopt_decodeVertexBuffer,b,g,_,x,r.exports[c[M]])},decodeIndexBuffer:function(b,g,_,x){l(r,r.exports.meshopt_decodeIndexBuffer,b,g,_,x)},decodeIndexSequence:function(b,g,_,x){l(r,r.exports.meshopt_decodeIndexSequence,b,g,_,x)},decodeGltfBuffer:function(b,g,_,x,M,y){l(r,r.exports[h[M]],b,g,_,x,r.exports[c[y]])},decodeGltfBufferAsync:function(b,g,_,x,M){return u.length>0?m(b,g,_,h[x],c[M]):s.then(function(){var y=new Uint8Array(b*g);return l(r,r.exports[h[x]],y,b,g,_,r.exports[c[M]]),y})}}})();var E1={supported:_s.supported,ready:_s.ready,async decodeGltfBufferAsync(a,e,t,n,i){if(n!=="DELTA")return _s.decodeGltfBufferAsync(a,e,t,n,i);let r=new Uint16Array(t.buffer,t.byteOffset,t.byteLength/2),s=new Uint16Array(a*4),o=a,l=0,c=0,h=0;for(let u=0;u<a;u++){let d=u*4,p=r[u]*4;p?(s[d]=s[d-p],s[d+1]=s[d+1-p],s[d+2]=s[d+2-p]):(s[d]=l+=r[o++],s[d+1]=c+=r[o++],s[d+2]=h+=r[o++])}if(o!==r.length)throw Error("Corrupt position stream");return s}};async function y0(a,e=ua){let{buffer:t}=await e("body"),n=new DataView(t).getUint32(8,!0);if(t.byteLength!==n+481538)throw Error("Wrong model cache length");return[await a.setMeshoptDecoder(E1).parseAsync(t.slice(0,n),""),new Uint8Array(t,n)]}async function M0(a=ua){let{buffer:e,legacy:t}=await a("light"),n=new Uint8Array(e),i=768*1024;if(n.length!==6*i)throw Error("Wrong sky cache length");let r=new Uint16Array(i*4);for(let o=0;o<3;o++){let l=2*i*o,c=0;for(let h=0,u=o;h<i;h++,u+=4){let d=n[l+h]|n[l+i+h]<<8;if(t){r[u]=c+=d;continue}let p=h%768===0;p&&(c=0);let f=h<768?0:r[u-3072],m=p||h<768?0:r[u-3076],v=Math.max(Math.min(c,f),Math.min(Math.max(c,f),c+f-m));r[u]=c=v+(d>>>1^-(d&1))&65535}}for(let o=0;o<r.length;o+=4)r[o]+=r[o+1],r[o+2]+=r[o+1],r[o+3]=15360;let s=new Kt(r,768,1024,Ht,Vt);return s.mapping=nr,s.colorSpace=At,s.magFilter=s.minFilter=lt,s.generateMipmaps=!1,s.flipY=!1,s.needsUpdate=!0,s}var{sin:A1,cos:R1,hypot:C1,PI:S0}=Math,Tt=(a,e,t)=>{let n=Math.min(1,Math.max(0,(t-a)/(e-a)));return n*n*(3-2*n)};function Ru(a){return{lift:3.45*(1-Tt(0,.45,a)),swing:Tt(.49,.7,a),lock:Tt(.45,.503,a),hook:Tt(.483,.69,a)}}var Hp=[];for(let a of[-1,1]){for(let[e,t,n]of[[.23,.25,2.4],[.86,.24,2.18],[.88,.75,2.05],[.91,.81,-2.16],[.73,.26,-2.34],[.39,.86,-2.39],[.94,.39,-1.7],[.94,.37,1.52],[.68,1.33,.16],[.52,1.39,-.47],[.64,1.32,-1],[1.025,.96,.63]])Hp.push([a*e,t,n]);for(let e of[-1.424,1.432])for(let t of[-.12,0,.12])Hp.push([a*.92,.012,e+t])}function T0(a,e){let t=Tt(7,19.5,a)*(1-Tt(20,34,a)),n=e*t*14*S0/180,i=-e*.54*t,r=Tt(10,19,a)*(1-Tt(20,29,a));return{slip:n,lateral:i,correction:r,load:t}}function w0(a,e,t=1,n=844,i=0){let r=Tt(-8.98,-3.3,a),s=Tt(0,40,a),o=Tt(60.1,68,a),l=Tt(87,142.9,a),c=Tt(166,208,a),u=7.3+22.9*(1-Tt(-.028,.69,t))**1.18+.68*(1-r)+1.35*s-.65*o+4.4*l-4.1*c,d=Tt(0,17,a)*(1-Tt(21,39.8,a)),p=.92+1.43*d+5.73*(1-Tt(.015,.66,t))+.32*r+.38*s-.52*o+2.94*l-1.82*c,f=(8.5+64*d+15*(1-Tt(.04,.64,t))+40*r-10.5*Tt(-3.3,0,a)+51*s+40*o+115*l-91*c)*S0/180-i,m=.72+.47*(1-r)+5.16*(1-Tt(.05,.49,t)),v=C1(u,p-m),b=A1(f),g=R1(f),_=u/v,x=(m-p)/v,M=1/0,y=-1/0,P=1/0,I=-1/0;for(let[U,V,z]of Hp){let q=U*b+z*g,ie=v/(v-q*_+(V-m)*x),de=(U*g-z*b)*ie,pe=((V-m)*_+q*x)*ie;M=Math.min(M,de),y=Math.max(y,de),P=Math.min(P,pe),I=Math.max(I,pe)}let E=Tt(-8.55,-2.65,a),N=Math.max(5.18,(y-M)/.735),S=(u*(.791-.052*Tt(.17,.48,t))*(1-E)+N*E)*Math.max(1,e/690,e/n*(1.12-.43*E)),D=m+(P+I)*.5*E,B=-(y+M)*.5*E/S;return{exit:r,distance:u,elevation:p,focus:D,viewWidth:S,angle:f,aimY:m,shift:B}}function E0(a,e){for(let h of[-1,1])for(let u of[-1,1])a(-6.66+h*.79,8.35,-9.22+u*.79,.158,16.7,.158,h*u>0?12866425:10191769),a(-6.66+h*.79,.32,-9.22+u*.79,.61,.64,.61,3421256);for(let h=0;h<10;h++){let u=1.6*h,d=h%2?-.79:.79;for(let p of[-1,1])e([-6.66+d,u,-9.22+p*.79],[-6.66-d,u+1.6,-9.22+p*.79],.112,12866425),e([-6.66+p*.79,u,-9.22+d],[-6.66+p*.79,u+1.6,-9.22-d],.108,10191769);a(-6.66,u+.12,-9.22,1.8,.101,1.8,3421256),h%3||a(-6.66,u+.16,-9.22+.91,1.81,.062,.032,16745141)}a(-6.66,.17,-9.22,3.65,.34,3.18,1513252);for(let h of[-1,1])a(-6.66+h*1.35,.27,-9.22,.31,.54,3.04,10191769),a(-6.66+h*.24,7.91,-9.22+.39,.048,15.28,.05,1513252),a(-6.66+h*1.46,16.71,-9.22+1.18,.047,1.28,.047,10191769),e([-6.66+h*1.44,.36,-9.22+1.31],[-6.66+h*.77,2.64,-9.22+.81],.194,12866425);for(let h=0;h<39;h++)a(-6.66,.62+h*.38,-9.22+.39,.51,.041,.046,10191769);a(-6.66,17.27,-9.22+1.18,3.46,.062,.054,10191769),a(-6.66,15.92,-9.22,3.8,.58,2.52,3421256),a(-6.66,15.76,-9.22+1.27,3.8,.07,.07,16770748),a(-6.66-3.18,16.33,-9.22,2.42,1.36,1.66,1513252);for(let h=0;h<4;h++)a(-6.66-4+h*.48,16.24,-9.22+.88,.36,1.15,.18,10191769);a(-6.66+1.36,15.16,-9.22+1,1.16,1.63,1.27,1513252),a(-6.66+1.36,15.32,-9.22+1.65,.99,.96,.04,16770748),a(-6.66+1.96,15.32,-9.22+1,.04,.96,1.09,16770748);for(let h=0;h<3;h++)a(-6.66+1.08+h*.31,15.32,-9.22+1.69,.041,1,.05,3421256);for(let h of[-1,1])a(-.48,16.32,-9.22+.53*h,20.8,.145,.145,12866425),e([-6.66+.97*h,16.28,-9.22],[-6.66,19.74,-9.22],.176,10191769);a(-.48,17.26,-9.22,20.85,.13,.13,10191769);for(let h=0;h<26;h++){let u=-10.88+.8*h;for(let d of[-1,1])e([u,16.32,-9.22+.53*d],[u+(h%2?.8:-.8),17.26,-9.22],.077,12866425);h%3===0&&a(u,16.23,-9.22+.54,.31,.069,.086,16770748)}for(let h of[-10.7,.55,9.58])e([-6.66,19.7,-9.22],[h,17.28,-9.22],.056,10191769);for(let[h,u]of[[-6.66,19.88],[-10.8,17.4],[9.8,17.4]])a(h,u,-9.22,.18,.19,.2,16745141);a(0,16.09,-9.22,1.46,.41,1.52,3421256);for(let h of[-.51,.51])a(h,15.85,-9.22+.64,.18,.11,.14,16770748);for(let h of[0,1,2])a(5.19,8.88+.23*h,15.22-.85*h,4,.26,.81,1513252),a(7.19,8.72+.23*h,15.22-.85*h,.1,.049,.79,16770748);for(let[h,u]of[[-5.65,-3.6],[5.41,-16.5],[-5.65,-22],[7.48,4.7],[-5.5,6.6]]){a(h,2.42,u,.091,4.84,.091,3421256),a(h,.36,u,.167,.72,.167,1513252),a(h,4.65,u,.32,.49,.32,16770748);for(let d of[4.39,4.94])a(h,d,u,.42,.071,.42,1513252);a(h,5.02,u,.26,.12,.26,10191769)}}function A0(a,e,t){let{lift:n,hook:i}=Ru(a),r=-9.22,s=6.33+n+i*6.66,o=8419730,l=16745141;for(let c of[-1,1]){t([.37*c,16,r],[.19*c,s+.06,r],.048,o);for(let h of[-1,1]){let u=r+(h===1?2.88:-2.84),d=[1.25*c,n+2.59+i*7.7,u-h*i*2.35],p=Tt(.45,.483,a)*(1-i),f=[c*((1.25-1.25*i)*.5+.18*p),.5*(s-.5+d[1])-.29*p-.12*i,(r+d[2])*.5];t([0,s-.5,r],f,.04,o),t(f,d,.04,o)}}e(0,s,r,.68,.59,.56,5516619);for(let c of[-.21,0,.21])e(c,s,r+.29,.089,.42,.026,l);t([0,s-.22,r],[0,s-.55,r],.1,o),t([0,s-.55,r],[.2,s-.49,r],.095,o)}function R0(a,e,t,n,i,r,s){let o=21771,l=()=>(o=o*16807%2147483647)/2147483647,{sin:c,cos:h,PI:u}=Math,d=typeof OffscreenCanvas<"u"?new OffscreenCanvas(512,512):document.createElement("canvas");d.width=d.height=512;let p=d.getContext("2d");for(let N=0;N<4;N++){p.save(),p.translate(128+N%2*256,148+256*(N>>1));for(let S=0;S<32;S++){let D=S*2.4+N,B=13+l()*68,U=B*h(D),V=.91*B*c(D)-22;p.strokeStyle="#484836",p.lineWidth=1.6,p.beginPath(),p.moveTo(0,68),p.quadraticCurveTo(U*.38,V+36,U,V),p.stroke();for(let z=0;z<28;z++){let q=l()*6.28,ie=l()**.59*30,de=65+Math.floor(l()*121+S%3*15);p.fillStyle="rgb("+de+","+de+","+de+")",p.beginPath(),p.ellipse(U+h(q)*ie,V+c(q)*ie,5+l()*6,2+l()*3,q+.4,0,u*2),p.fill()}}p.restore()}let f=new a.CanvasTexture(d);f.minFilter=a.LinearMipmapLinearFilter,f.anisotropy=2;let m=[],v=[],b=[],g=[],_=[];function x(N,S,D,B){let U=new a.Vector3().subVectors(S,N).normalize(),V=new a.Vector3(0,0,1).cross(U).normalize(),z=U.clone().cross(V),q=D>.09?8:5;for(let ie=0;ie<q;ie++){let de=(Re,R,A)=>Re.clone().addScaledVector(V,R*h(A)).addScaledVector(z,R*c(A)),pe=ie*u*2/q,fe=pe+u*2/q,K=de(N,D,pe),X=de(N,D,fe),ne=de(S,B,fe),ae=de(S,B,pe),ve=.38+.52*Math.max(0,h(pe-.2))+.2*l();for(let Re of[K,X,ne,K,ne,ae])m.push(Re.x,Re.y,Re.z),v.push(.3*ve,.225*ve,.204*ve)}}function M(N,S,D,B){let U=Math.floor(l()*4),V=U%2*.5,z=(U>>1)*.5,q=h(D),ie=c(D),de=.48*(l()-.5);for(let[pe,fe]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){let K=S*(pe+de*fe);b.push(N.x+ie*K,N.y+S*fe*.86,N.z+q*K),g.push(V+.25+pe*.243,z+.25+fe*.243);let X=B*Math.max(0,.63+.37*pe)*(.63-.37*fe);_.push(.068+X*.5+.036*fe,.15+X*.35+.058*fe,.155+X*.084+.063*fe)}}let y=new a.ShaderMaterial({defines:s?{COVERAGE:1}:{},uniforms:{leafMap:{value:f}},side:a.DoubleSide,alphaToCoverage:!0,vertexShader:`attribute vec3 tone;varying vec3 tint;varying vec2 v;varying float dist;
    void main(){v=uv;tint=tone;vec4 p=modelViewMatrix*vec4(position,1.);dist=-p.z;gl_Position=projectionMatrix*p;}`,fragmentShader:`varying vec3 tint;varying vec2 v;varying float dist;uniform sampler2D leafMap;
    void main(){
      vec4 f=texture2D(leafMap,v);
      float near=1.-smoothstep(15.,58.,dist);
      float alpha=smoothstep(.15+.11*near,.54+.15*near,f.a);
      #ifndef COVERAGE
        if(alpha<.03)discard;
      #endif
      vec3 rgb=tint*(.42+.92*f.r);
      gl_FragColor=vec4(mix(vec3(.076,.085,.134),rgb,.68+near*.32),alpha);
    }`}),P=new a.ShaderMaterial({vertexShader:`attribute vec3 tone;varying vec3 shade;varying vec3 xyz;
      void main(){shade=tone;xyz=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 shade;varying vec3 xyz;
      void main(){float v=xyz.z*83.+xyz.x*46.+sin(xyz.y*4.);
       gl_FragColor=vec4(shade*(.91+.084*cos(v)*(1.-smoothstep(.2,2.,fwidth(v)))),1.);}`});function I(){for(let[N,S,D]of[[m,v,P],[b,_,y]]){if(!N.length)continue;let B=new a.BufferGeometry;B.setAttribute("position",new a.Float32BufferAttribute(N,3)),B.setAttribute("tone",new a.Float32BufferAttribute(S,3)),D===y&&B.setAttribute("uv",new a.Float32BufferAttribute(g,2)),e.add(new a.Mesh(B,D)),N.length=S.length=0}g.length=0}function E(N,S,D,B=!1){let U=(l()-.5)*.54,V=D*(1.68+l()*.45),z=(fe,K,X)=>new a.Vector3(N+fe*D,K,S+X*D),q=z(0,.05,0),ie=z(.035,.59*V,.32*U),de=z(-.06,V,U);if(n(N-.11,S,D*3.6,D*3.9),t(r,N,.097,S,.71,.023,1.19),B){for(let fe of[-1,1])t(i,N+fe*.34,.113,S,.04,.021,1.22);for(let fe=-6;fe<=6;fe++)t(i,N,.114,S+fe*.094,.68,.022,.032)}x(q,ie,D*.167,D*.126),x(ie,de,D*.13,D*.109);let pe=B?8:6;for(let fe=0;fe<pe;fe++){let K=fe*2.4+U*6,X=(.77+l()*.35)*(1-fe/pe*.79),ne=V+D*(.6+fe*.224+l()*.19),ae=z(h(K)*X*.65,ne,U+c(K)*X*.8);x(de,ae,D*.083,.048*D);for(let ve=0;ve<(B?4:3);ve++){let Re=K+(ve-1)*.69,R=X+l()*.44,A=z(h(Re)*R,ne+D*(.48+l()*.77),U+c(Re)*R*1.35);x(ae,A,.05*D,.016*D);let G=B?Math.max(0,1-Math.hypot(A.z-S-1.6,A.y-3.85,A.x-N)/2.55):.07;M(A,(.65+l()*.45)*D,l()*2.9,G),B&&M(A,(.58+l()*.31)*D,l()*.6-.3,G*.78)}}}return{tree:E,flush:I}}function C0(a,e,t){let{T:n,offset:i,angle:r,gate:s,stations:o,length:l,reflection:c,mergeGeometries:h}=t,{sin:u,cos:d,PI:p}=Math,f=(C,J)=>{let T=new n.Mesh(C,J);return a.add(T),T},m=C=>new n.MeshLambertMaterial({color:new n.Color(C).multiplyScalar(.31)}),v=C=>new n.MeshBasicMaterial({color:C}),b=m(13223358),g=m(3423047),_=m(6910849),x=v(16768698),M=v(16773845),y=m(9212824),P=new Map,I=[],E=[],N=new n.BoxGeometry;function S(C,J,T,O,Y,$,Z,se=0){if(C.onBeforeCompile===n.Material.prototype.onBeforeCompile){(C.isMeshBasicMaterial?E:I).push([C.color,J,T,O,Y,$,Z,se]);return}P.has(C)||P.set(C,[]),P.get(C).push(new n.BoxGeometry(Y,$,Z).rotateY(se).translate(J,T,O))}let D=new n.Frustum,B=new n.Matrix4,U=[];function V(C,J){let T=new n.InstancedMesh(N,J,C.length),O=new n.Matrix4,Y=new n.Vector3;C.forEach(([me,Me,Pe,_e,Ae,Oe,rt,We],Ue)=>{O.makeRotationY(We).scale(Y.set(Ae,Oe,rt)).setPosition(Me,Pe,_e),T.setMatrixAt(Ue,O),T.setColorAt(Ue,me)}),T.computeBoundingSphere(),a.add(T);let $=new Float32Array(C.length*4);C.forEach(([me,Me,Pe,_e,Ae,Oe,rt],We)=>$.set([Me,Pe,_e,Math.hypot(Ae,Oe,rt)/2+.05],We*4));let Z=T.instanceMatrix,se=T.instanceColor,oe=Z.array.slice(),Te=se.array.slice(),ge=new Int32Array(C.length).fill(-1);Z.setUsage(n.DynamicDrawUsage),se.setUsage(n.DynamicDrawUsage),U.push(()=>{let me=0,Me=C.length,Pe=0,_e=D.planes;e:for(let Ae=0,Oe=0;Ae<C.length;Ae++,Oe+=4){let rt=$[Oe],We=$[Oe+1],Ue=$[Oe+2],ht=$[Oe+3];for(let Ye=0;Ye<6;Ye++){let ke=_e[Ye],ze=ke.normal;if(ze.x*rt+ze.y*We+ze.z*Ue+ke.constant<-ht)continue e}if(ge[me]!==Ae){ge[me]=Ae,Me=Math.min(Me,me),Pe=me+1;for(let Ye=0;Ye<16;Ye++)Z.array[me*16+Ye]=oe[Ae*16+Ye];for(let Ye=0;Ye<3;Ye++)se.array[me*3+Ye]=Te[Ae*3+Ye]}me++}T.count=me,Pe>Me&&(Z.clearUpdateRanges(),se.clearUpdateRanges(),Z.addUpdateRange(Me*16,(Pe-Me)*16),se.addUpdateRange(Me*3,(Pe-Me)*3),Z.needsUpdate=se.needsUpdate=!0)})}let z={value:new n.Vector2},q={value:new n.Vector2},ie=new n.SphereGeometry(290,28,18),de=f(ie,new n.ShaderMaterial({side:n.BackSide,depthWrite:!1,vertexShader:"varying vec3 dir;void main(){dir=position-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 dir;uniform sampler2D vapour;void main(){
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
    }`}));de.renderOrder=10;let pe=new Uint8Array(16384),fe=341;for(let C=0;C<pe.length;C++)fe=fe*16807%2147483647,pe[C]=fe&255;let K=new n.DataTexture(pe,128,128,n.RedFormat);K.magFilter=n.LinearFilter,K.minFilter=n.LinearMipmapLinearFilter,K.generateMipmaps=!0,K.wrapS=K.wrapT=n.RepeatWrapping,K.needsUpdate=!0,de.material.uniforms.vapour={value:K};let X=v(4802900),ne={value:24};X.onBeforeCompile=C=>{C.uniforms.rangeLimit=ne,C.uniforms.roadNoise={value:K},C.uniforms.carPos=z,C.uniforms.axis=q,C.vertexShader=`varying vec3 surface;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
surface=position;`),C.fragmentShader=`varying vec3 surface;uniform vec2 carPos,axis;uniform sampler2D roadNoise;uniform float rangeLimit;
      float noise2d(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return texture2D(roadNoise,(i+f+.5)/128.).r;
      }
    `+C.fragmentShader.replace("#include <color_fragment>",`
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
    `)},f(new n.PlaneGeometry(340,340).rotateX(-p/2).translate(-30,0,-12),X).renderOrder=8;let ae=v(2698552),ve=v(13092549);for(let C=o[0]-19.2;C<l;C+=3.8)(C<s-.86||C>s+25)&&S(ae,...i(C,0,.001),9.2,.003,.025,r(C)),S(ve,...i(C,-2.62,.004),.069,.004,1.32,r(C));for(let C=o[2]-3.08;C<=s+25;C+=2.55)S(ae,...i(C,0,.001),9.6,.004,.046,r(C)),S(y,...i(C+.04,0,.001),9.6,.004,.011,r(C));let Re=v(9800841);for(let C=3;C<40;C+=.74){let J=i(30+C,2.95,.004),T=i(30+C+.74,2.95,.004);S(Re,(J.x+T.x)/2,.005,(J.z+T.z)/2,.102,.008,J.distanceTo(T)+.01,Math.atan2(T.x-J.x,T.z-J.z))}let R=v(5659754);R.onBeforeCompile=C=>{C.vertexShader=`varying vec3 wall,N;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
wall=position;N=normal;`),C.fragmentShader=`varying vec3 wall,N;
`+C.fragmentShader.replace("#include <color_fragment>",`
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
    `)};let A=812,G=()=>(A=A*16807%2147483647)/2147483647;for(let C=0;C<48;C++){let J=2*p*C/48,T=79+G()*46,O=4+G()*15,Y=-27+T*d(J),$=-19+T*u(J);S(_,Y,O/2,$,8+G()*9,O,7+G()*7),S(_,Y,O+.55,$,4,1.1,4)}for(let[C,J,T,O,Y]of[[-10,-26,5,7,5.4],[-11,-52,6,9,9],[10,-55,10,16,10.5],[1,-78,9,12,9],[16,9,8,9,6.6],[-16,34,19,10,7],[-46,26,10,11,9],[-35,-84,27,9,10],[-55,-81,12,12,8],[-79,-20,8,23,11],[-21,-74,9,10,9],[-42,-15,10,8,4.1]])S(R,C,Y/2,J,T,Y,O);for(let[C,J,T,O,Y]of[[-5,-60,7,24,8],[6,-69,11,18,8],[20,-60,8,21,10],[-3,-88,7,29,6],[-37,-90,8,22,6]])S(R,C,O*.5,J,T,O,Y),S(_,C,O+.15,J,T+.33,.31,Y+.33),S(g,C-.51,O+.75,J,T*.55,1.21,Y*.57),S(g,C-.81,O+2.12,J,.068,2.9,.068);let k=m(12235169),w=m(10329243),F=m(6052192),H=v(14989454),j=v(9988437),ee=v(1119269),te=v(2369598),Q=v(13674360);function ce(C,J,T,O,Y,$){S($,C,6.3,J,T,12.6,O),S(F,C,12.47,J,T+.96,.25,O+1),S(b,C,12.63,J,T+1,.085,O+1.05),S(g,C,12.8,J,T*.51,.32,O*.57),S(_,C+1,13.07,J+1,.42,.71,.64);function Z(se){let oe=se?T:O,Te=Math.round(oe/2.1),ge=oe/Te;function me(Me,Pe,_e,Ae,Oe,rt,We){se?S(Me,C+Pe,_e,J+O/2+Ae,Oe,rt,We):S(Me,C+Y*(T/2+Ae),_e,J+Pe,We,rt,Oe)}me(g,0,.33,.2,oe,.66,.42),me($,0,3.28,.19,oe,.57,.38),me(F,0,3.03,.39,oe,.072,.63),me(b,0,3.1,.42,oe,.063,.76);for(let Me=0;Me<3;Me++){let Pe=3.55+Me*2.98;me($,0,Pe+.5,.2,oe,1,.4),me(F,0,Pe+.12,.402,oe,.039,.018),me($,0,Pe+2.86,.2,oe,.28,.4)}for(let Me=0;Me<=Te;Me++){let Pe=(Me-Te/2)*ge;if(me($,Pe,6.22,.21,ge*.36,12.44,.42),Me===Te)break;let _e=Pe+ge*.5;for(let Ae=0;Ae<3;Ae++){let Oe=5.39+Ae*2.98,rt=G()>.61?[Q,H,j][(Me+Ae)%3]:G()>.46?ee:te;me(rt,_e,Oe,.028,ge*.68,1.81,.046),me(g,_e,Oe,.075,.061,1.78,.048),me(g,_e,Oe+.43,.075,ge*.65,.063,.048),me(b,_e,Oe-.85,.32,ge*.74,.094,.49)}if(me(Me%3===0?Q:ee,_e,1.67,.04,ge*.68,2.77,.08),me(g,_e,2.4,.136,ge*.68,.066,.12),me(g,_e,1.27,.152,.058,2.27,.11),Me===1){for(let Ae of[-1,1])me(F,_e+Ae*ge*.305,1.31,.41,.13,2.63,.69);me(g,_e,.131,.66,ge*.71,.26,1.33),me(_,_e,2.68,.78,ge*.98,.129,1.52),me(M,_e,2.61,1.41,ge*.89,.027,.077),me(y,_e+.12,1.14,.24,.046,.53,.12)}}}Z(!0),Z(!1)}let re=v(7947320);re.onBeforeCompile=C=>{C.vertexShader=`varying vec3 bp,bn;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
bp=position;bn=normal;`),C.fragmentShader=`varying vec3 bp,bn;
`+C.fragmentShader.replace("#include <color_fragment>",`
      vec2 uv=vec2((bp.x+bp.z)*3.42,bp.y*10.4);
      vec2 px=fwidth(uv);
      uv.x+=.5*mod(floor(uv.y),2.);
      vec2 d=min(fract(uv),1.-fract(uv));
      vec2 seam=(1.-smoothstep(vec2(.0),vec2(.042,.095)+px*.42,d))*(1.-smoothstep(.21,.89,px));
      float tint=fract(52.982*fract(dot(floor(uv),vec2(.0671,.00584))));
      vec3 clay=mix(vec3(.073,.021,.017),vec3(.195,.072,.054),.31+.52*tint*(1.-smoothstep(.3,1.,px.y)));
      diffuseColor.rgb=mix(clay,vec3(.255,.163,.133),max(seam.x,seam.y)*.55)*(.42+.22*bn.z-.11*bn.x);
    `)};let he=v(3686481);he.onBeforeCompile=C=>{C.vertexShader=`varying vec3 gp,gn;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
gp=position;gn=normal;`),C.fragmentShader=`varying vec3 gp,gn;
`+C.fragmentShader.replace("#include <color_fragment>",`
      vec3 ray=normalize(gp-cameraPosition);
      vec3 ref=reflect(ray,gn);
      float rim=pow(1.-abs(dot(ray,gn)),3.);
      float stripe=abs(fract(.24*(gp.x+gp.z+6.*(ref.x+ref.z)))-.5);
      diffuseColor.rgb=vec3(.12,.2,.33)*(.52+rim)+vec3(1.,.7,.45)*(1.-smoothstep(.0,.04,stripe));
      diffuseColor.a=.16+.5*rim;`)},he.transparent=!0,he.opacity=.2,he.depthWrite=!1;let ue=v(9857877),be=v(16173457),Ne=m(8475705);function Ge(C,J,T,O,Y,$){let Z=$==="loggia",se=$==="brick",oe=T/J,Te=se?re:Z?w:k,ge=Z?1.31:.38;for(let me=0;me<=J;me++)C(Te,(me-J/2)*oe,O+Y*1.52,ge*.5,Z?.28:.5,3.04*Y,ge);for(let me=0;me<Y;me++){let Me=O+me*3.04;C(Te,0,Me+.345,ge*.5,T,.69,ge),C(Te,0,Me+2.831,ge*.5,T,.418,ge),C(Z?b:F,0,Me+.13,ge*.57,T+.18,.2,ge*1.23),C(g,0,Me+2.61,ge*.45,T,.09,ge);for(let Pe=0;Pe<J;Pe++){let _e=(Pe*17+me*13+J*7)%11,Ae=(Pe+.5-J/2)*oe,Oe=Me+1.65,rt=se&&Pe===1,We=rt?1.04:.088,Ue=oe-(Z?.24:.42);if(rt){C(Ne,Ae,Oe,.49,oe,3.05,.98),C(b,Ae,Me+.5,.67,oe+.19,.18,1.45),C(g,Ae,Me+2.74,.65,oe+.21,.16,1.44);for(let Ye of[-1,1])C(te,Ae+Ye*oe*.5,Oe,.61,.038,1.9,.8),C(y,Ae+Ye*oe*.47,Oe,1.049,.083,2.1,.09)}let ht=_e%3===0||_e===5||rt&&me===0;if(C(ht?[Q,j,H,ue][_e%4]:_e%2?te:ee,Ae,Oe,We-.04,Ue,1.96,.044),ht){let Ye=_e%2?1:-1;C(ue,Ae+Ye*Ue*.32,Oe,We+.025,Ue*.29,1.93,.038),C(Ne,Ae-Ye*.13,Oe-.68,We+.059,Ue*.63,.48,.054),C(be,Ae-Ye*Ue*.22,Oe+.23,We+.07,.28,.22,.07),C(g,Ae-Ye*Ue*.22,Oe+.6,We+.06,.02,.53,.025)}if(C(he,Ae,Oe,We+.145,Ue,1.93,.015),C(g,Ae,Oe,We+.17,.061,1.94,.067),C(g,Ae,Oe+.49,We+.17,Ue,.059,.069),!Z)C(b,Ae,Me+.66,We+.24,Ue+.18,.089,.37);else{C(_,Ae,Me+.68,1.34,oe,.55,.09),C(y,Ae,Me+1.18,1.38,oe,.06,.073);for(let Ye of[-1,1])C(g,Ae+Ye*.29*oe,Me+.79,1.37,.047,.8,.046)}}}}function at(C,J,T,O,Y){S(F,C,7.56,J,T,15.12,O),S(g,C,15.18,J,T+1.5,.2,O+1.55),S(w,C,15.85,J,T*.6,1.3,O*.7);for(let $ of[!0,!1]){let Z=(oe,Te,ge,me,Me,Pe,_e)=>$?S(oe,C+Te,ge,J+O/2+me,Me,Pe,_e):S(oe,C+Y*(T/2+me),ge,J+Te,_e,Pe,Me),se=$?T:O;Ge(Z,Math.round(se/3.5),se,2.96,4,"loggia");for(let oe=-1;oe<=1;oe++)Z(_,oe*se*.43,1.48,.5,.5,2.96,1.05),Z(oe===0?Q:ee,oe*se*.28,1.29,.041,se*.24,2.51,.069)}}at(11,-13,8,12,-1),at(-37,12,8,11,1),ce(12,-32,9,13,-1,w),S(R,-35,5.75,-16.3,7,11.5,12.6);let De=(C,J,T,O,Y,$,Z)=>S(C,-12.47+J,T,6.42+O,Y,$,Z),Ce=(C,J,T,O,Y,$,Z)=>S(C,-15.49-O,T,2.82+J,Z,$,Y);S(F,-12.47,8.4,2.82,6.04,9.12,7.2),Ge(De,3,6.04,3.84,3,"brick"),Ge(Ce,3,7.2,3.84,3,"brick"),S(g,-12.47,13.07,2.82,7.25,.25,8.41),S(b,-12.47,13.23,2.82,7.36,.097,8.51);for(let C of[.2,4.55])S(re,-10.51,13.73,C,.68,1.21,.88);De(b,0,3.76,.22,6.64,.21,.92);for(let C of[-1,1])De(re,C*2,1.91,.094,2,3.7,.45),De(w,C*2,.41,.19,2.04,.81,.62),De(te,C*2,1.98,.33,1.16,1.96,.034),De(g,C*2,1.98,.39,.066,2,.079),De(b,C*2,.973,.39,1.39,.12,.43),De(w,C*1.06,1.65,-.04,.23,3.28,1.15),De(Ne,C*.45,1.59,-.41,.89,2.32,.1),De(j,C*.45,1.77,-.32,.68,1.46,.06),De(x,C*.09,1.49,-.23,.032,.58,.045),De(M,C*1.24,2.03,.44,.105,.63,.18);for(let C=0;C<3;C++)De(C===2?F:b,0,.079+C*.153,.64-C*.18,2.53-C*.11,.151,1.62-C*.35);for(let C=0;C<8;C++)S(C%2?_:F,-16.07+C*.97,.06,7.23,.964,.12,2.14),S(y,-16.07+C*.97,.074,8.35,.96,.148,.165);for(let C of[-1,1]){De(he,C*2,1.98,.42,1.14,1.95,.016);for(let J=0;J<4;J++)De(_,C*2,.21+J*.16,.49,2,.018,.036);De(Ne,C*2,2.63,.406,1.17,.06,.062),De(w,C*2,3.05,.406,1.35,.14,.26)}S(g,-9.36,1.85,3.31,.24,3.74,5.92);for(let C=0;C<5;C++)S(C%3?te:j,-9.21,1.79,1.02+C*1.11,.1,2.71,1.02),S(_,-9.13,1.88,1.56+C*1.11,.14,3.29,.078);De(g,0,3.26,.52,2.95,.27,2),De(x,0,3.11,1.41,2.68,.041,.045),De(re,0,3.49,.12,2.14,.28,.42),De(ee,0,2.91,-.33,1.91,.39,.18),S(F,-12.12,6.87,-12.61,5.64,6.08,13.71),Ge((C,J,T,O,Y,$,Z)=>S(C,-14.94-O,T,-12.61+J,Z,$,Y),5,13.71,3.84,2,"cafe"),S(_,-12.12,10,-12.61,6.8,.22,14.61),S(F,-12.12,10.43,-12.61,4.81,.69,11.21);for(let C=0;C<4;C++)S(Ne,-13.63,.786,-9.41-C*2.35,.76,.072,.76),S(g,-13.63,.456,-9.41-C*2.35,.084,.663,.084);let Qe=m(3356996);S(_,-15.04,.046,-7.14,3.24,.092,26.86),S(ae,-16.83,.003,-7.14,.21,.005,26.86);for(let C=0;C<32;C++){let J=5.89-.84*C,T=C%7===1;S(C%5?y:w,-16.64,.056,J,.21,.112,T?.69:.827),T&&S(w,-16.602,.038,J+.379,.144,.076,.067,-.18)}for(let C of[-1.6,-7.5,-13.4,-20.4,-27.9,-41.3]){S(ae,-21.88,.004,C,.51,.008,.83);for(let T=0;T<10;T++)S(_,-21.88,.009,C-.36+.08*T,.44,.009,.027);for(let T of[-1,1])S(Qe,-21.88+T*.238,.009,C,.036,.008,.83)}let ft=v(10923450);ft.transparent=!0,ft.opacity=.36,ft.depthWrite=!1,ft.onBeforeCompile=C=>{C.vertexShader=`varying vec3 panel;
`+C.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panel=position;`),C.fragmentShader=`varying vec3 panel;
`+C.fragmentShader.replace("#include <color_fragment>",`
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
    `)},S(ft,-15.13,1.83,-7.2,.013,3.31,26.65),S(_,-12.54,3.68,-7.2,7,.32,27.1),S(g,-12.54,3.493,-7.2,7,.064,27.1),S(v(16742316),-15.88,3.444,-7.2,.059,.048,26.99),S(y,-12.28,.116,-7.2,6.74,.092,26.98);let we=m(9858384),He=m(12688760),Xe=[];for(let C=0;C<8;C++){let J=6.1-3.8*C;if(S(b,-15.19,1.8,J,.8,3.6,.37),S(g,-9.6,1.8,J,.22,3.6,.2),S(g,-12.4,3.4,J,6.3,.14,.12),S(g,-15.61,1.8,J,.07,3.6,.124),C===7)break;if(S(g,-15.19,1.8,J-1.9,.12,3.6,.059),S(g,-15.19,2.83,J-1.9,.12,.064,3.8),S(x,-15.08,1.4,J-.27,.044,2.73,.038),C===1||C===5){for(let O of[-1,1])S(g,-15.21,1.28,J-1.9+O*1,.13,2.27,.079),S(y,-15.34,1.25,J-1.9+O*.12,.058,.64,.041),S(Qe,-15.21,.226,J-1.9+O*.5,.13,.12,.95);S(g,-15.19,2.416,J-1.9,.15,.094,2.1),S(_,-15.93,2.71,J-1.9,1.67,.116,3.35),S(M,-16.64,2.626,J-1.9,.035,.038,3.13)}else{S(g,-15.2,.28,J-1.9,.62,.29,3.35),S(M,-15.29,.45,J-1.9,.4,.031,3.38),S(we,-12.57,.607,J-1.9,.59,.109,2.32);for(let O of[-1,1])S(g,-12.57,.356,J-1.9+O*.89,.48,.38,.07);if(C%4===0){S(Q,-9.64,1.81,J-1.9,.16,3.32,3.7);for(let O=0;O<13;O++)S(we,-9.79,1.8,J-.31-.266*O,.14,3.33,.124);for(let O of[.86,1.51,2.16])S(He,-10.07,O,J-1.9,.5,.067,3.51),S(x,-10.214,O-.044,J-1.9,.051,.035,3.38)}}for(let O of[-.88,.88])S(g,-13.26,2.97,J-1.9+O,.015,1.08,.016),Xe.push(new n.SphereGeometry(.119,9,6).translate(-13.26,2.39,J-1.9+O))}for(let C=0;C<7;C++){let J=4.2-3.8*C;if(!(C===1||C===5)){S(we,-11.64,.72,J,.78,1.04,2.48),S(He,-11.64,1.28,J,.92,.095,2.57);for(let T=0;T<8;T++){let O=.16+.18*(T*13%7)/7;S([M,we,Qe,j][T%4],-11.79,1.33+O/2,J-.99+.27*T,.29,O,.16)}for(let T of[1.73,2.16])S(Q,-9.93,T,J,.06,.044,2.69)}}f(h(Xe),M);let Yn=v(16751026);for(let C of[-1.78,-9.38]){S(Qe,-15.99,3.07,C,.125,.51,2.34);for(let J of[-1,1])S(Yn,-16.064,3.07+.193*J,C,.018,.02,2.05);for(let J=-6;J<=6;J++)S(Yn,-16.067,3.07,C+J*.135,.024,J%3?.106:.195,.047)}let Jn=m(6910592),It=m(4738910),dt=v(1645354);for(let C=0;C<7;C++){let J=-21-C*4;S(_,-15.86,1.51,J,.59,3.02,.52),S(It,-16.161,1.51,J,.04,3.02,.3),S(y,-15.86,.19,J,.68,.38,.64),S(b,-15.86,.32,J,.71,.036,.66),S(Jn,-20.1,3.05,J,9.4,.15,.86),S(It,-20.1,2.89,J,9.4,.26,.24),S(_,-20.1,2.74,J,9.4,.071,.51),S(M,-18.48,2.694,J,2.46,.04,.078),C<6&&S(dt,-20.1,3.18,J-2,9.2,.12,3.47)}for(let C of[-26.98,-33.38])S(g,-15.98,1.84,C,.178,1.37,.69),S(Yn,-16.08,1.84,C,.03,1.22,.51);S(It,-15.85,2.97,-33,.42,.49,25),S(Jn,-24.4,3.04,-33,.42,.39,25),S(_,-15.85,3.4,-33,.51,.36,25),S(x,-15.98,2.688,-33,.044,.032,25);for(let C=0;C<3;C++)S(It,-18-C*1.7,3.12,-33,.14,.29,24.8);let st=-8,Lt=-36;for(let C=0;C<6;C++){let J=-18.7+3*C;S(g,J,3.32,-38.5,3.01,6.64,4.4),S(b,J,6.66,-38.5,3.02,.16,4.8),S(Qe,J,6.98,-38.5,3.06,.48,4.6),S(_,J-1.42,3.15,-35.92,.36,6.3,.76),S(H,J,4.62,-36.22,2.6,2.75,.22),S(j,J,1.43,-36.22,2.56,2.72,.24);for(let T of[-1,0,1])S(g,J+.66*T,3.16,-36.08,.089,6.05,.08);S(g,J,3,-35.09,3,.19,2.86),S(M,J,2.87,-33.71,2.96,.044,.08),S(y,J,.093,-35.24,3,.18,2.4)}let W=m(14337704),pi=m(4412760);S(W,st,6.405,Lt,3.7,12.81,3.7);for(let C of[-1,1])for(let J of[-1,1])S(b,st+C*1.73,6.405,Lt+J*1.73,.39,12.81,.39),S(g,st+C*1.86,6.1,Lt+J*.63,.062,7.44,.42),S(g,st+C*.63,6.1,Lt+J*1.86,.42,7.44,.062);for(let C of[.5,10.28,12.87])S(b,st,C,Lt,4.03,.22,4.03);S(_,st,13.07,Lt,4.25,.18,4.25),S(M,st,12.96,Lt,4.15,.048,4.15),f(new n.ConeGeometry(3.1,2.54,4).rotateY(p/4).translate(st,14.39,Lt),pi),S(g,st,16,Lt,.084,1.15,.084);let Zn=typeof document>"u"?new OffscreenCanvas(256,256):document.createElement("canvas");Zn.width=Zn.height=256;let je=Zn.getContext("2d");je.translate(128,128),je.fillStyle="#ffedd0",je.fillRect(-128,-128,256,256),je.strokeStyle="#302e38",je.lineWidth=15,je.beginPath(),je.arc(0,0,120,0,p*2),je.stroke(),je.lineWidth=8;for(let C=0;C<12;C++)je.beginPath(),je.moveTo(0,-86),je.lineTo(0,-107),je.stroke(),je.rotate(p/6);je.lineWidth=13,je.beginPath(),je.moveTo(-44,-34),je.lineTo(0,0),je.lineTo(76,-45),je.stroke();let sa=new n.CanvasTexture(Zn);sa.colorSpace=n.SRGBColorSpace;let Ss=[];for(let C=0;C<4;C++)Ss.push(new n.CircleGeometry(1.09,36).translate(0,0,1.87).rotateY(C*p/2).translate(st,11.6,Lt));f(h(Ss),new n.MeshBasicMaterial({map:sa}));for(let C of[-17.2,-26.4,-37.4,-47.6,-57.4])for(let J of[-1,1]){let T=J*5.31;C===-17.2&&J>0||(S(g,T,2.24,C,.095,4.47,.095),S(Qe,T,.32,C,.174,.64,.174),S(x,T,4.48,C,.32,.5,.32),S(g,T,4.79,C,.46,.14,.46),S(_,T,4.21,C,.39,.066,.39),S(y,T,.054,C,.64,.106,1.64))}let wl=v(16479298);for(let C of[-20.3,-40.7])for(let J of[-1,1]){let T=J*4.74;S(_,T,1.36,C,.089,2.72,.094),S(Qe,T,2.62,C,.395,1.01,.22),S(J===1?x:wl,T,2.89,C+.118,.172,.177,.024),S(M,T,1.81,C,.68,.39,.103)}for(let C=0;C<8;C++){let J=-57+C*6;S(g,-49.4,1.62,J,.073,3.2,.073),S(g,-49.4,3.4,J,.209,.72,.209),S(x,-49.4,3.4,J,.218,.56,.218),S(_,-49.4,.21,J,.24,.42,.24),S(y,-48.9,.059,J,.064,.115,6)}for(let C=0;C<6;C++){let J=-52+C*5.76;S(b,-29.4,1.56,J,.51,3.12,.61),S(g,-29.74,2.13,J,.16,1.54,.18),S(x,-29.84,2.16,J,.04,1.42,.09),S(_,-29.1,.083,J,1.77,.16,5.755)}S(g,-29.1,3.14,-37.6,1.44,.27,29.52),S(x,-29.86,3.11,-37.6,.024,.044,29.52);let Ts=v(5267573),or=v(6713995),lr=m(9332304);function ws(C,J,T,O,Y){let $=O*T,Z=J+$*.5;S(_,C,Y+.19,Z,.71,.37,$+.18),S(M,C-.365,Y+.034,Z,.016,.045,$),S(_,C,.105,Z,.62,.21,$),S(g,C-.283,Y*.79,Z,.059,.046,$);for(let se=0;se<T;se++){let oe=J+(se+.5)*O;T<10||se%5===1?S(se%4===0?or:Ts,C,Y*.5,oe,.13,Y,O):(S(_,C,.245,oe,.13,.49,O),S(y,C,1.05,oe,.07,.07,O),S(Qe,C,3.54,oe,.12,.17,O)),S(g,C-.17,Y*.5,oe-O*.5,.34,Y,.085),S(se%3?x:or,C-.104,Y*.48,oe-.04,.061,Y*.88,.06),S(g,C-.19,Y*.5,oe+.11,.19,Y,.04),S(or,C-.088,Y*.43,oe+O*.43,.02,Y*.8,.056),se%2===0&&(S(x,C-.14,Y*.716,oe,.04,.031,O*.78),S(lr,C-.15,.6,oe,.11,.08,O*.81))}}for(let[C,J,T]of[[-5,-30,8],[-4,-48,13],[5,-42,7],[9,-52,18]]){S(R,C,T*.5,J,4.2,T,7),S(_,C,T+.1,J,4.7,.2,7.37);for(let O=0;O<5;O++)S(g,C-2.17,1.53,J-3+O*1.5,.18,2.88,.15),S(O%3?Q:te,C-2.11,1.53,J-2.3+O*1.5,.033,2.46,1.31)}ws(-14.21,-55,16,2.1,3.8),ws(-47.04,-18.95,4,1.98,3.18),S(g,-42,3.53,-19.09,10,.39,.45),S(x,-42,3.34,-19.32,10,.054,.04),S(Ts,-42,1.74,-19.06,10,3.24,.15);for(let C=0;C<8;C++)S(g,-46.5+C*1.28,1.67,-19.16,.069,3.34,.16),S(or,-46.4+C*1.28,1.67,-19.16,.03,3.24,.1),S(x,-46.15+C*1.28,2.45,-19.15,.42,.045,.02);let Es=[];function Qn(C,J,T,O){let Y=new n.PlaneGeometry(T,O).rotateX(-p/2).translate(C,.006,J);Es.push(Y)}let{tree:oa,flush:As}=R0(n,a,S,Qn,Qe,ae,t.msaa);for(let[C,J]of[[2.1,1.31],[-5.65,1.48],[-12.6,1.28],[-18.83,1.39]]){oa(-16.18,C,J,!0);let T=-16.33,O=C+1.6;S(Qe,T,2.01,O,.079,4,.079),S(g,T,.32,O,.156,.66,.156),S(y,T,3.98,O,.42,.1,.42),S(M,T,3.86,O,.28,.18,.28)}As();for(let[C,J,T]of[[-14.99,-30,.62],[-14.97,-35.24,.61],[-14.98,-41.8,.58],[-42,-44,1.17],[-42,-31,.87],[-41.5,-26,1.07],[-47.7,-18,.94],[-38,-20.3,1.06],[-31,14,1.16],[-26,19,1.34],[-7.8,5.7,1.58],[-7.74,.4,1.3],[-7.8,-4.4,1.52],[-7.8,-8.4,1.77],[-7.77,-13.7,1.38],[-7.51,-18.7,1.67]])oa(C,J,T);As();for(let C of[-40,-33,-29,-24]){Qn(-43,C,2.45,4.1),S(lr,-43,.53,C,.68,.095,2.36),S(lr,-42.68,.846,C,.084,.5,2.3);for(let J of[-1,1])S(g,-43,.24,C+.91*J,.56,.47,.12)}f(h(Es),new n.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;void main(){gl_FragColor=vec4(.042,.056,.084,.57*(1.-smoothstep(.0,.89,dot(v,v))));}"}));for(let[C,J]of P)f(h(J),C);V(I,m(16777215)),V(E,v(16777215));let Rs=[],cr=[],Cs=[];function _n(C,J,T,O,Y=1,$=.52,Z=.22){for(let[se,oe]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])Rs.push(C,J,T),cr.push(se*O,oe*O,O),Cs.push(Y,$,Z)}for(let C of[-13.71,-11.23])_n(C,2.03,6.99,1.03,1,.64,.31);for(let[C,J]of[[-5.65,-3.6],[5.41,-16.5],[-5.65,-22],[7.48,4.7],[-5.5,6.6]])_n(C,4.65,J,1.52);for(let[C,J]of[[11,-13],[12,-32],[-35,-16.3],[-37,12]])_n(C,1.6,J+6.6,4,.65,.25,.13);for(let C=0;C<8;C++)_n(-15.93,3.39,6.1-C*3.8,2.4,.74,.07,.29),_n(-14.65,2.4,4.2-C*3.8,1.88);for(let C of[2.1,-5.65,-12.6,-18.83])_n(-16.33,3.86,C+1.6,1.43,.96,.78,.56);_n(-8,11.6,-34,3.8);let Ps=new n.BufferGeometry;for(let[C,J]of[["position",Rs],["radius",cr],["tint",Cs]])Ps.setAttribute(C,new n.Float32BufferAttribute(J,3));let El=f(Ps,new n.ShaderMaterial({transparent:!0,blending:n.AdditiveBlending,depthWrite:!1,vertexShader:`attribute vec3 radius,tint;varying vec2 p;varying vec3 c;
    void main(){p=radius.xy/radius.z;c=tint;
      vec4 v=modelViewMatrix*vec4(position,1.);v.xy+=radius.xy;v.z+=.24;
      gl_Position=projectionMatrix*v;}`,fragmentShader:`varying vec2 p;varying vec3 c;
      void main(){float a=dot(p,p);gl_FragColor=vec4(c,.32*exp(-a*7.)+.12*exp(-a*65.));}`}));El.renderOrder=3,a.fog=new n.FogExp2(2958142,.0095),a.environment=e||c(),a.environmentRotation.y=.84,a.environmentIntensity=.62,a.add(new n.HemisphereLight(13884415,11371432,.77));let la=new n.DirectionalLight(13951743,1.26);return la.position.set(-6,9,4),a.add(la,la.target),function(J,T,O,Y,$){D.setFromProjectionMatrix(B.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse));for(let se of U)se();ne.value=Y<1?14:24,z.value.set(T.x,T.z),q.value.set(u(O),d(O));let Z=n.MathUtils.smoothstep(J,s-3,s)*(1-n.MathUtils.smoothstep(J,s+22,s+25));la.intensity=1.26-Z*(.46+.33*d((J-s)*p/2))}}var Cu=class extends os{constructor(e){super(e),this.type=Vt}parse(e){let s=function(I,E){switch(I){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(E||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(E||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(E||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(E||""))}},u=function(I,E,N){E=E||1024;let D=I.pos,B=-1,U=0,V="",z=String.fromCharCode.apply(null,new Uint16Array(I.subarray(D,D+128)));for(;0>(B=z.indexOf(`
`))&&U<E&&D<I.byteLength;)V+=z,U+=z.length,D+=128,z+=String.fromCharCode.apply(null,new Uint16Array(I.subarray(D,D+128)));return-1<B?(N!==!1&&(I.pos+=U+B+1),V+z.slice(0,B)):!1},d=function(I){let E=/^#\?(\S+)/,N=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,S=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,B=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,U={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},V,z;for((I.pos>=I.byteLength||!(V=u(I)))&&s(1,"no header found"),(z=V.match(E))||s(3,"bad initial token"),U.valid|=1,U.programtype=z[1],U.string+=V+`
`;V=u(I),V!==!1;){if(U.string+=V+`
`,V.charAt(0)==="#"){U.comments+=V+`
`;continue}if((z=V.match(N))&&(U.gamma=parseFloat(z[1])),(z=V.match(S))&&(U.exposure=parseFloat(z[1])),(z=V.match(D))&&(U.valid|=2,U.format=z[1]),(z=V.match(B))&&(U.valid|=4,U.height=parseInt(z[1],10),U.width=parseInt(z[2],10)),U.valid&2&&U.valid&4)break}return U.valid&2||s(3,"missing format specifier"),U.valid&4||s(3,"missing image size specifier"),U},p=function(I,E,N){let S=E;if(S<8||S>32767||I[0]!==2||I[1]!==2||I[2]&128)return new Uint8Array(I);S!==(I[2]<<8|I[3])&&s(3,"wrong scanline width");let D=new Uint8Array(4*E*N);D.length||s(4,"unable to allocate buffer space");let B=0,U=0,V=4*S,z=new Uint8Array(4),q=new Uint8Array(V),ie=N;for(;ie>0&&U<I.byteLength;){U+4>I.byteLength&&s(1),z[0]=I[U++],z[1]=I[U++],z[2]=I[U++],z[3]=I[U++],(z[0]!=2||z[1]!=2||(z[2]<<8|z[3])!=S)&&s(3,"bad rgbe scanline format");let de=0,pe;for(;de<V&&U<I.byteLength;){pe=I[U++];let K=pe>128;if(K&&(pe-=128),(pe===0||de+pe>V)&&s(3,"bad scanline data"),K){let X=I[U++];for(let ne=0;ne<pe;ne++)q[de++]=X}else q.set(I.subarray(U,U+pe),de),de+=pe,U+=pe}let fe=S;for(let K=0;K<fe;K++){let X=0;D[B]=q[K+X],X+=S,D[B+1]=q[K+X],X+=S,D[B+2]=q[K+X],X+=S,D[B+3]=q[K+X],B+=4}ie--}return D},f=function(I,E,N,S){let D=I[E+3],B=Math.pow(2,D-128)/255;N[S+0]=I[E+0]*B,N[S+1]=I[E+1]*B,N[S+2]=I[E+2]*B,N[S+3]=1},m=function(I,E,N,S){let D=I[E+3],B=Math.pow(2,D-128)/255;N[S+0]=Si.toHalfFloat(Math.min(I[E+0]*B,65504)),N[S+1]=Si.toHalfFloat(Math.min(I[E+1]*B,65504)),N[S+2]=Si.toHalfFloat(Math.min(I[E+2]*B,65504)),N[S+3]=Si.toHalfFloat(1)},v=new Uint8Array(e);v.pos=0;let b=d(v),g=b.width,_=b.height,x=p(v.subarray(v.pos),g,_),M,y,P;switch(this.type){case Ft:P=x.length/4;let I=new Float32Array(P*4);for(let N=0;N<P;N++)f(x,N*4,I,N*4);M=I,y=Ft;break;case Vt:P=x.length/4;let E=new Uint16Array(P*4);for(let N=0;N<P;N++)m(x,N*4,E,N*4);M=E,y=Vt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:g,height:_,data:M,header:b.string,gamma:b.gamma,exposure:b.exposure,type:y}}setDataType(e){return this.type=e,this}load(e,t,n,i){function r(s,o){switch(s.type){case Ft:case Vt:s.colorSpace=At,s.minFilter=lt,s.magFilter=lt,s.generateMipmaps=!1,s.flipY=!0;break}t&&t(s,o)}return super.load(e,r,n,i)}};function Pu(a,e=!1){let t=a[0].index!==null,n=new Set(Object.keys(a[0].attributes)),i=new Set(Object.keys(a[0].morphAttributes)),r={},s={},o=a[0].morphTargetsRelative,l=new Fe,c=0;for(let h=0;h<a.length;++h){let u=a[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<a.length;++d){let p=a[d].index;for(let f=0;f<p.count;++f)u.push(p.getX(f)+h);h+=a[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=P0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in s){let u=s[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let m=0;m<s[h].length;++m)p.push(s[h][m][d]);let f=P0(p);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}return l}function P0(a){let e,t,n,i=-1,r=0;for(let c=0;c<a.length;++c){let h=a[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let s=new e(r),o=new Je(s,t,n),l=0;for(let c=0;c<a.length;++c){let h=a[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,p=h.count;d<p;d++)for(let f=0;f<t;f++){let m=h.getComponent(d,f);o.setComponent(d+u,f,m)}}else s.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function jp(a,e){if(e===yu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),a;if(e===$r||e===ms){let t=a.getIndex();if(t===null){let s=[],o=a.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);a.setIndex(s),t=a.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),a}let n=t.count-2,i=[];if(e===$r)for(let s=1;s<=n;s++)i.push(t.getX(0)),i.push(t.getX(s)),i.push(t.getX(s+1));else for(let s=0;s<n;s++)s%2===0?(i.push(t.getX(s)),i.push(t.getX(s+1)),i.push(t.getX(s+2))):(i.push(t.getX(s+2)),i.push(t.getX(s+1)),i.push(t.getX(s)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=a.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),a}function I0(a){let e=new Map,t=new Map,n=a.clone();return L0(a,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,s=e.get(i),o=s.skeleton.bones;r.skeleton=s.skeleton.clone(),r.bindMatrix.copy(s.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function L0(a,e,t){t(a,e);for(let n=0;n<a.children.length;n++)L0(a.children[n],e.children[n],t)}var yl=class extends Ot{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Zp(t)}),this.register(function(t){return new Qp(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new tf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Jp(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new $p(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new sf(t)}),this.register(function(t){return new Kp(t)}),this.register(function(t){return new Iu(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Iu(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new uf(t)})}load(e,t,n,i){let r=this,s;if(this.resourcePath!=="")s=this.resourcePath;else if(this.path!==""){let c=En.extractUrlBase(e);s=En.resolveURL(c,this.path)}else s=En.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new nn(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,s,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,s={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===O0){try{s[tt.KHR_BINARY_GLTF]=new df(e)}catch(u){i&&i(u);return}r=JSON.parse(s[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _f(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,s[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:s[u]=new Yp;break;case tt.KHR_DRACO_MESH_COMPRESSION:s[u]=new pf(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:s[u]=new ff;break;case tt.KHR_MESH_QUANTIZATION:s[u]=new mf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(s),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function P1(){let a={};return{get:function(e){return a[e]},add:function(e,t){a[e]=t},remove:function(e){delete a[e]},removeAll:function(){a={}}}}function Pt(a,e,t){let n=a.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Kp=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new ye(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],At);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wr(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new jr(h),c.distance=u;break;case"spot":c=new Hr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},Yp=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return pt}extendParams(e,t,n){let i=[];e.color=new ye(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let s=r.baseColorFactor;e.color.setRGB(s[0],s[1],s[2],At),e.opacity=s[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}},Jp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Zp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(i)}},Qp=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},$p=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},ef=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new ye(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],At)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,xt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},tf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},nf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new ye().setRGB(r[0],r[1],r[2],At),Promise.all(i)}},rf=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5),Promise.resolve()}},af=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new ye().setRGB(r[0],r[1],r[2],At),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,xt)),Promise.all(i)}},sf=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},of=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Pt(this.parser,e,this.name)!==null?Gt:null}extendMaterialParams(e,t){let n=Pt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],s=t.options.ktx2Loader;if(!s){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,s)}},cf=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=i.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},hf=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let s=r.extensions[t],o=i.images[s.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,s.source,l)}},Iu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),s=this.parser.options.meshoptDecoder;if(!s||!s.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return s.decodeGltfBufferAsync?s.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):s.ready.then(function(){let p=new ArrayBuffer(h*u);return s.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},uf=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Rn.TRIANGLES&&c.mode!==Rn.TRIANGLE_STRIP&&c.mode!==Rn.TRIANGLE_FAN&&c.mode!==void 0)return null;let s=n.extensions[this.name].attributes,o=[],l={};for(let c in s)o.push(this.parser.getDependency("accessor",s[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let f of u){let m=new Le,v=new L,b=new bt,g=new L(1,1,1),_=new ci(f.geometry,f.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&v.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&b.fromBufferAttribute(l.ROTATION,x),l.SCALE&&g.fromBufferAttribute(l.SCALE,x),_.setMatrixAt(x,m.compose(v,b,g));for(let x in l)if(x==="_COLOR_0"){let M=l[x];_.instanceColor=new Sn(M.array,M.itemSize,M.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&f.geometry.setAttribute(x,l[x]);it.prototype.copy.call(_,f),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},O0="glTF",xl=12,D0={JSON:1313821514,BIN:5130562},df=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xl),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==O0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-xl,r=new DataView(e,xl),s=0;for(;s<i;){let o=r.getUint32(s,!0);s+=4;let l=r.getUint32(s,!0);if(s+=4,l===D0.JSON){let c=new Uint8Array(e,xl+s,o);this.content=n.decode(c)}else if(l===D0.BIN){let c=xl+s;this.body=e.slice(c,c+o)}s+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},pf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,s=e.extensions[this.name].attributes,o={},l={},c={};for(let h in s){let u=bf[h]||h.toLowerCase();o[u]=s[h]}for(let h in e.attributes){let u=bf[h]||h.toLowerCase();if(s[h]!==void 0){let d=n.accessors[e.attributes[h]],p=xs[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let f in p.attributes){let m=p.attributes[f],v=l[f];v!==void 0&&(m.normalized=v)}u(p)},o,c,At,d)})})}},ff=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},mf=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},Lu=class extends Gn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let s=0;s!==i;s++)t[s]=n[r+s];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,f=e*c,m=f-c,v=-2*p+3*d,b=p-d,g=1-v,_=b-d+u;for(let x=0;x!==o;x++){let M=s[m+x+o],y=s[m+x+l]*h,P=s[f+x+o],I=s[f+x]*h;r[x]=g*M+_*y+v*P+b*I}return r}},I1=new bt,gf=class extends Lu{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return I1.fromArray(r).normalize().toArray(r),r}},Rn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},xs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},F0={9728:Ut,9729:lt,9984:tl,9985:Yr,9986:ir,9987:vn},N0={33071:en,33648:Wi,10497:oi},Wp={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},sr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},L1={CUBICSPLINE:void 0,LINEAR:Xi,STEP:qi},qp={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function D1(a){return a.DefaultMaterial===void 0&&(a.DefaultMaterial=new bn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ci})),a.DefaultMaterial}function ia(a,e,t){for(let n in t.extensions)a[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(a,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(a.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function F1(a,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(a);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):a.attributes.position;s.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):a.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):a.attributes.color;l.push(d)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(a.morphAttributes.position=h),i&&(a.morphAttributes.normal=u),r&&(a.morphAttributes.color=d),a.morphTargetsRelative=!0,a})}function N1(a,e){if(a.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)a.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(a.morphTargetInfluences.length===t.length){a.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)a.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function U1(a){let e,t=a.extensions&&a.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xp(t.attributes):e=a.indices+":"+Xp(a.attributes)+":"+a.mode,a.targets!==void 0)for(let n=0,i=a.targets.length;n<i;n++)e+=":"+Xp(a.targets[n]);return e}function Xp(a){let e="",t=Object.keys(a).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+a[t[n]]+";";return e}function vf(a){switch(a){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function O1(a){return a.search(/\.jpe?g($|\?)/i)>0||a.search(/^data\:image\/jpeg/)===0?"image/jpeg":a.search(/\.webp($|\?)/i)>0||a.search(/^data\:image\/webp/)===0?"image/webp":a.search(/\.ktx2($|\?)/i)>0||a.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var B1=new Le,_f=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new P1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,s=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,s=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&s<98?this.textureLoader=new ls(this.options.manager):this.textureLoader=new hs(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new nn(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(s){return s._markDefs&&s._markDefs()}),Promise.all(this._invokeAll(function(s){return s.beforeRoot&&s.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(s){let o={scene:s[0][i.scene||0],scenes:s[0],animations:s[1],cameras:s[2],asset:i.asset,parser:n,userData:{}};return ia(r,o,i),di(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i].joints;for(let o=0,l=s.length;o<l;o++)e[s[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let s=e[i];s.mesh!==void 0&&(this._addNodeRef(this.meshCache,s.mesh),s.skin!==void 0&&(n[s.mesh].isSkinnedMesh=!0)),s.camera!==void 0&&this._addNodeRef(this.cameraCache,s.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(s,o)=>{let l=this.associations.get(s);l!=null&&this.associations.set(o,l);for(let[c,h]of s.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,s){return n.getDependency(e,s)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,s){n.load(En.resolveURL(t.uri,i.path),r,void 0,function(){s(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let s=Wp[i.type],o=xs[i.componentType],l=i.normalized===!0,c=new o(i.count*s);return Promise.resolve(new Je(c,s,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(s){let o=s[0],l=Wp[i.type],c=xs[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,m,v;if(p&&p!==u){let b=Math.floor(d/p),g="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+b+":"+i.count,_=t.cache.get(g);_||(m=new c(o,b*p,i.count*p/h),_=new li(m,p/h),t.cache.add(g,_)),v=new zn(_,l,d%p/h,f)}else o===null?m=new c(i.count*l):m=new c(o,d,i.count*l),v=new Je(m,l,f);if(i.sparse!==void 0){let b=Wp.SCALAR,g=xs[i.sparse.indices.componentType],_=i.sparse.indices.byteOffset||0,x=i.sparse.values.byteOffset||0,M=new g(s[1],_,i.sparse.count*b),y=new c(s[2],x,i.sparse.count*l);o!==null&&(v=new Je(v.array.slice(),v.itemSize,v.normalized)),v.normalized=!1;for(let P=0,I=M.length;P<I;P++){let E=M[P];if(v.setX(E,y[P*l]),l>=2&&v.setY(E,y[P*l+1]),l>=3&&v.setZ(E,y[P*l+2]),l>=4&&v.setW(E,y[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}v.normalized=f}return v})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,s=t.images[r],o=this.textureLoader;if(s.uri){let l=n.manager.getHandler(s.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,s=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+s.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=s.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[s.sampler]||{};return h.magFilter=F0[d.magFilter]||lt,h.minFilter=F0[d.minFilter]||vn,h.wrapS=N0[d.wrapS]||oi,h.wrapT=N0[d.wrapT]||oi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ut&&h.minFilter!==lt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let s=i.images[e],o=self.URL||self.webkitURL,l=s.uri||"",c=!1;if(s.bufferView!==void 0)l=n.getDependency("bufferView",s.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:s.mimeType});return l=o.createObjectURL(d),l});else if(s.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let f=d;t.isImageBitmapLoader===!0&&(f=function(m){let v=new vt(m);v.needsUpdate=!0,d(v)}),t.load(En.resolveURL(u,r.path),f,void 0,p)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),di(u,s),u.userData.mimeType=s.mimeType||O1(s.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(s){if(!s)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(s=s.clone(),s.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(s);s=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(s,o),r.associations.set(s,l)}}return i!==void 0&&(s.colorSpace=i),e[t]=s,s})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,s=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Zi,Mt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Nt,Mt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||s){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),s&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),s&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return bn}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],s,o={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=i[tt.KHR_MATERIALS_UNLIT];s=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new ye(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],At),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,xt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),s=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=an);let h=r.alphaMode||qp.OPAQUE;if(h===qp.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===qp.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&s!==pt&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&s!==pt&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&s!==pt){let u=r.emissiveFactor;o.emissive=new ye().setRGB(u[0],u[1],u[2],At)}return r.emissiveTexture!==void 0&&s!==pt&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,xt)),Promise.all(c).then(function(){let u=new s(o);return r.name&&(u.name=r.name),di(u,r),t.associations.set(u,{materials:e}),r.extensions&&ia(i,u,r),u})}createUniqueName(e){let t=ot.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return U0(l,o,t)})}let s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=U1(c),u=i[h];if(u)s.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=U0(new Fe,c,t),i[h]={primitive:c,promise:d},s.push(d)}}return Promise.all(s)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],s=r.primitives,o=[];for(let l=0,c=s.length;l<c;l++){let h=s[l].material===void 0?D1(this.cache):this.getDependency("material",s[l].material);o.push(h)}return o.push(t.loadGeometries(s)),Promise.all(o).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,f=h.length;p<f;p++){let m=h[p],v=s[p],b,g=c[p];if(v.mode===Rn.TRIANGLES||v.mode===Rn.TRIANGLE_STRIP||v.mode===Rn.TRIANGLE_FAN||v.mode===void 0)b=r.isSkinnedMesh===!0?new Lr(m,g):new $e(m,g),b.isSkinnedMesh===!0&&b.normalizeSkinWeights(),v.mode===Rn.TRIANGLE_STRIP?b.geometry=jp(b.geometry,ms):v.mode===Rn.TRIANGLE_FAN&&(b.geometry=jp(b.geometry,$r));else if(v.mode===Rn.LINES)b=new jt(m,g);else if(v.mode===Rn.LINE_STRIP)b=new gn(m,g);else if(v.mode===Rn.LINE_LOOP)b=new Fr(m,g);else if(v.mode===Rn.POINTS)b=new Nr(m,g);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+v.mode);Object.keys(b.geometry.morphAttributes).length>0&&N1(b,r),b.name=t.createUniqueName(r.name||"mesh_"+e),di(b,r),v.extensions&&ia(i,b,v),t.assignFinalMaterial(b),u.push(b)}for(let p=0,f=u.length;p<f;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&ia(i,u[0],r),u[0];let d=new gt;r.extensions&&ia(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,f=u.length;p<f;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(Li.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new hi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),s=i,o=[],l=[];for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u){o.push(u);let d=new Le;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Dr(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,s=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],f=i.samplers[p.sampler],m=p.target,v=m.node,b=i.parameters!==void 0?i.parameters[f.input]:f.input,g=i.parameters!==void 0?i.parameters[f.output]:f.output;m.node!==void 0&&(s.push(this.getDependency("node",v)),o.push(this.getDependency("accessor",b)),l.push(this.getDependency("accessor",g)),c.push(f),h.push(m))}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],f=u[2],m=u[3],v=u[4],b=[];for(let _=0,x=d.length;_<x;_++){let M=d[_],y=p[_],P=f[_],I=m[_],E=v[_];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();let N=n._createAnimationTracks(M,y,P,I,E);if(N)for(let S=0;S<N.length;S++)b.push(N[S])}let g=new Hn(r,void 0,b);return di(g,i),g})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let s=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&s.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),s})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),s=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)s.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(s),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,B1)});for(let p=0,f=u.length;p<f;p++)h.add(u[p]);if(h.userData.pivot!==void 0&&u.length>0){let p=h.userData.pivot,f=u[0];h.pivot=new L().fromArray(p),h.position.x-=p[0],h.position.y-=p[1],h.position.z-=p[2],f.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],s=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Ji:c.length>1?h=new gt:c.length===1?h=c[0]:h=new it,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=s),di(h,r),r.extensions&&ia(n,h,r),r.matrix!==void 0){let u=new Le;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new gt;n.name&&(r.name=i.createUniqueName(n.name)),di(r,n),n.extensions&&ia(t,r,n);let s=n.nodes||[],o=[];for(let l=0,c=s.length;l<c;l++)o.push(i.getDependency("node",s[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(I0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof Mt||d instanceof vt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let s=[],o=e.name?e.name:e.uuid,l=[];sr[r.path]===sr.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(sr[r.path]){case sr.weights:c=Vn;break;case sr.rotation:c=Tn;break;case sr.translation:case sr.scale:c=wn;break;default:switch(n.itemSize){case 1:c=Vn;break;case 2:case 3:default:c=wn;break}break}let h=i.interpolation!==void 0?L1[i.interpolation]:Xi,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let f=new c(l[d]+"."+sr[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),s.push(f)}return s}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=vf(t.constructor),i=new Float32Array(t.length);for(let r=0,s=t.length;r<s;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Tn?gf:Lu;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function k1(a,e,t){let n=e.attributes,i=new Ct;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){let h=vf(xs[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,f=d.max;if(p!==void 0&&f!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(f[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(f[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(f[2]))),d.normalized){let m=vf(xs[d.componentType]);l.multiplyScalar(m)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}a.boundingBox=i;let s=new Et;i.getCenter(s.center),s.radius=i.min.distanceTo(i.max)/2,a.boundingSphere=s}function U0(a,e,t){let n=e.attributes,i=[];function r(s,o){return t.getDependency("accessor",s).then(function(l){a.setAttribute(o,l)})}for(let s in n){let o=bf[s]||s.toLowerCase();o in a.attributes||i.push(r(n[s],o))}if(e.indices!==void 0&&!a.index){let s=t.getDependency("accessor",e.indices).then(function(o){a.setIndex(o)});i.push(s)}return et.workingColorSpace!==At&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),di(a,e),k1(a,e,t),Promise.all(i).then(function(){return e.targets!==void 0?F1(a,e.targets,t):a})}var xf=4.795/19.795,z1=new Le().makeScale(xf,xf,xf).multiply(new Le().makeTranslation(.6735,0,.225)),G1=2.857,Di=(a,e=.1,t=.42)=>new bn({color:a,metalness:e,roughness:t});function Ml(a,e,t,n,i,r){let s=new hn(e,t),o=new St({transparent:!0,depthWrite:!1,uniforms:{amount:{value:i},power:{value:r}},vertexShader:`varying vec2 p;
      void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 p;uniform float amount,power;
      void main(){vec2 v=abs(p);float a=pow(v.x,power)+pow(v.y,power);
      gl_FragColor=vec4(.105,.068,.12,amount*(1.-smoothstep(.03,1.,a)));}`}),l=new $e(s,o);l.rotation.x=-Math.PI/2,l.position.y=n,l.renderOrder=-2,a.add(l)}function V1(a,e,t){if(!e||e.length!==Math.ceil(2*158331/8))return()=>{};let i=t?.length===Math.ceil(3*158331/8),r=i?[0,1,2,3,4]:[0,1],s=[],o=0,l=0;for(let c of a.children){if(!c.isMesh||!c.name.startsWith("Object_")||!c.geometry.index)continue;let h=c.geometry,u=h.index.array,d=r.map(p=>{let f=p<2?e:t,m=(p<2?p:p-2)*158331,v=new u.constructor(u.length),b=0,g=m+o;for(let _=0;_<u.length;_+=3,g++)f[g>>3]&1<<(g&7)&&(v[b++]=u[_],v[b++]=u[_+1],v[b++]=u[_+2]);return b===u.length?h.index:new Je(v.subarray(0,b),1)});s.push([h,h.index,...d]),o+=u.length/3}return o!==158331?()=>{}:c=>{let h=c>=40&&c<=60.1?1:c>=68&&c<=87?2:i&&c>=3&&c<40?c<9?3:c<27?4:5:0;if(h!==l){for(let u of s)u[0].setIndex(u[h+1]);l=h}}}async function B0(a){let e=a?a("bend").then(({buffer:y})=>new Uint8Array(y)).catch(()=>null):null,t=a?a("sight").then(({buffer:y})=>new Uint8Array(y)).catch(()=>null):null,[{scene:n},i]=await y0(new yl,a).catch(()=>Promise.all([new yl().setMeshoptDecoder(_s).loadAsync(new URL("assets/m4-road.glb",import.meta.url).href),fetch(new URL("assets/m4-occlusion.bin",import.meta.url)).then(y=>y.ok?y.arrayBuffer():null).then(y=>new Uint8Array(y)).catch(()=>null)])),r=0;n.updateMatrixWorld(!0);let s=new gt,o=[],l=new Gt({color:16753862,metalness:.37,roughness:.224,clearcoat:.92,clearcoatRoughness:.098}),c=Di(1447456,.32,.28),h={value:-80},u={value:0},d={value:0},p={value:30};l.onBeforeCompile=y=>{y.uniforms.arcDistance=h,y.uniforms.hold=u,y.uniforms.releasePose=d,y.uniforms.shopPass=p,y.vertexShader=`varying vec3 localPoint;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
localPoint=position;`),y.fragmentShader=`uniform float arcDistance,hold,releasePose,shopPass; varying vec3 localPoint;
`+y.fragmentShader.replace("#include <opaque_fragment>",`
      float z=localPoint.z;
      float mask=smoothstep(.71,.90,abs(localPoint.x))*(1.-smoothstep(1.25,1.92,abs(z)));
      float band=localPoint.y-(.833-.042*z+.018*z*z+.057*normal.y+.025*normal.x);
      float streak=exp(-abs(band)*82.)+.19*exp(-abs(band)*14.);
      outgoingLight+=mask*streak*vec3(.54,.56,.64);
      float x=abs(localPoint.x);
      float y=localPoint.y;
      // Keep just the recessed lower ducts charcoal. Paint the outer M inserts.
      if(z>1.99 && z<2.227 && y>.269 && y<.416 && x>.316+(.399-y)*-.43 && x<.635 && x<.604+(.39-y)*.40)
        outgoingLight*=vec3(.023,.039,.037);
      if(z< -1.87 && y<.33)outgoingLight*=.042;
      if(y<.162 && abs(z)<1.17)outgoingLight*=.034;
      outgoingLight*=.55+.45*smoothstep(.15,.83,y);
      outgoingLight*=vec3(1.,.989,.986);
      outgoingLight=outgoingLight/(1.+max(outgoingLight-vec3(.69),vec3(0.))*.39);
      float sweep=smoothstep(.03,.16,hold)*(1.-smoothstep(.88,1.,hold));
      float ribbon=abs(z-.34-1.92*hold+.11*localPoint.x);
      outgoingLight+=sweep*vec3(.46,.395,.33)*exp(-ribbon*6.)*smoothstep(.69,.86,y);
      float spec=abs(z-2.37+1.55*releasePose+.10*localPoint.x);
      outgoingLight+=vec3(.62,.54,.42)*exp(-spec*13.)*smoothstep(.72,.86,y)*sin(3.14159*releasePose);
      float travel=z+arcDistance;
      float aperture=smoothstep(-3.,0.,travel)*(1.-smoothstep(22.,25.,travel));
      // Reflected showroom panes arrive in the same order as the shop
      // mullions. A second, narrower strip catches the curved waistline.
      float store = mod(travel + .46*y + .38*normal.y + .14*normal.x + .26,3.8);
      float windowSpan=1.-smoothstep(.42,.93,abs(store-1.9));
      float mullion=1.-smoothstep(.032,.16,abs(store-1.9));
      float door=mask*smoothstep(.22,.38,y)*(1.-smoothstep(.87,.98,y));
      float glow=door*(1.-hold)*(.64+.36*aperture);
      outgoingLight+=glow*vec3(.29,.181,.1)*(windowSpan*.48+mullion*.54);
      outgoingLight+=glow*vec3(.3,.275,.24)*exp(-abs(band+.10)*52.)*windowSpan;
      // A soft reflection in the lacquer as the car passes the lamp.
      float centre=1.-smoothstep(.0,.39,abs(shopPass));
      float wash=exp(-pow(abs(z+shopPass*5.+.53*y-.45),2.)*1.1);
      outgoingLight+=vec3(.59,.054,.17)*door*wash*centre;
      float rib=abs(mod(travel-.16*localPoint.x+1.86,4.)-2.);
      outgoingLight*=1.-aperture*(1.-smoothstep(.44,.8,rib))*vec3(.55,.48,.30);
      outgoingLight*=mix(1.,.18,hold*(1.-smoothstep(2.03,3.,z+(1.-hold)*4.)));
      #include <opaque_fragment>
    `)};let f=Di(461590,.72,.095),m=Di(1578523,.65,.26);f.onBeforeCompile=y=>{y.uniforms.streetS=h,y.vertexShader=`varying vec3 panePt;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
panePt=position;`),y.fragmentShader=`varying vec3 panePt;uniform float streetS;
`+y.fragmentShader.replace("#include <opaque_fragment>",`
      float rz=streetS+panePt.z+.65*normal.y-.45*normal.x;
      float side=smoothstep(.59,.82,abs(panePt.x));
      float windowStripe=1.-smoothstep(.08,.38,abs(mod(rz,3.8)-1.9));
      float edge=1.-smoothstep(.025,.079,abs(mod(rz+.5,1.9)-.95));
      outgoingLight+=side*(vec3(.041,.032,.026)*windowStripe+vec3(.052,.046,.039)*edge);
      #include <opaque_fragment>
    `)};let v=Di(10158103,.18,.21);v.emissive.set(16713774);let b=new pt({color:16777215}),g=Di(1251370,.3,.085);g.transparent=!0,g.opacity=.31,g.depthWrite=!1;let _={4:m,6:l,7:l,8:c,9:c,11:c,12:c,13:g,16:Di(9671321,.8,.25),17:v,23:l,25:f,27:b,28:l,29:c,30:l,32:Di(10495572,.32),33:Di(2434609,.77,.29),34:Di(1250074,.025,.78)};_[33].color.setHex(4342347),_[33].roughness=.235,_[34].onBeforeCompile=y=>{y.vertexShader=`varying vec3 tyre;
`+y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
tyre=position;`),y.fragmentShader=`varying vec3 tyre;
`+y.fragmentShader.replace("#include <opaque_fragment>",`
      vec2 r=vec2(tyre.y-.372,abs(tyre.z)-1.424);
      float u=abs(tyre.x)-.815;
      float v=atan(r.x,r.y);
      float tread=smoothstep(.331,.364,length(r));
      float rib=smoothstep(.74,.97,cos(u*125.));
      float seam=smoothstep(.8,.96,sin(74.*v+abs(u)*26.));
      outgoingLight*=mix(.67,.55-.36*max(rib,seam),tread);
      #include <opaque_fragment>
    `)};for(let y of[!1,!0])for(let P of[-1,1]){let I=P*(y?.79:.818),E=y?1.4325:-1.4243,N=y?.363:.3713,S=new L(I,y?.381:.3714,E),D=new gt,B=new gt;D.position.set(I,N-.003,E),D.add(B),s.add(D);let U=new gt;U.position.set(I,0,E),s.add(U),Ml(U,.74,1.01,.009,.93,2),Ml(U,.51,.61,.012,.98,2),o.push({hub:D,spin:B,x:I,z:E,radius:N,spindle:S})}let x=[.32,.54,.82].map(y=>Uint8Array.from({length:256},(P,I)=>255*Math.pow(I/255,y)));n.traverse(y=>{if(!y.isMesh)return;let P=Number(y.name.split("_")[1]),I=y.geometry,E=I.attributes;for(let z of["position","normal"]){let q=E[z],ie=new Je(new Float32Array(q.count*3),3),de=q.array,pe=q.data?.stride||q.itemSize,fe=de instanceof Int16Array?32767:de instanceof Int8Array?127:0;if(q.normalized&&fe)for(let K=q.offset||0,X=0;X<ie.array.length;K+=pe)ie.array[X++]=Math.max(-1,de[K]/fe),ie.array[X++]=Math.max(-1,de[K+1]/fe),ie.array[X++]=Math.max(-1,de[K+2]/fe);else for(let K=0;K<q.count;K++)ie.setXYZ(K,q.getX(K),q.getY(K),q.getZ(K));I.setAttribute(z,ie)}I.applyMatrix4(z1.clone().multiply(y.matrixWorld));let N=E.position.count,S=new Uint8Array(N*3),D=x[P===34?0:P===33?1:2];for(let z=0;z<N;z++){let q=D[i?.[r+z]??255];S[z*3]=S[z*3+1]=S[z*3+2]=q}r+=N,I.setAttribute("color",new Je(S,3,!0));let B=_[P]??y.material;if(B.vertexColors=P!==27,_[P]||(B.roughness=.47,B.metalness=.13),P<32){let z=new $e(I,B);z.name=y.name,s.add(z);return}let U=I.index.array,V=[[],[],[],[]];for(let z=0;z<U.length;z+=3){let q=U[z],ie=(E.position.getX(q)>0?1:0)+(E.position.getZ(q)>0?2:0);V[ie].push(q,U[z+1],U[z+2])}V.forEach((z,q)=>{let ie=new Fe;ie.setAttribute("color",E.color),ie.setAttribute("position",E.position),ie.setAttribute("normal",E.normal),ie.setIndex(z);let de=o[q],pe=new $e(ie,B);pe.position.copy(de.spindle).negate(),(P===32?de.hub:de.spin).add(pe)})});for(let y of[-1,1])for(let P of[.53,.712]){let I=[[P-.025,.641],[P,.642],[P+.035,.7],[P+.058,.702]].map(([S,D])=>new L(y*S,D,2.36-.403*S-.11*S*S-.36*(D-.66))),E=new Ri(I),N=new $e(new zr(E,15,.0105,6,!1),b);s.add(N)}Ml(s,2.52,5.29,.006,.48,4.2),Ml(s,2.77,5.62,.005,.63,3.8),Ml(s,3.65,6.42,.003,.29,2.4);let M=s.getObjectByName("Object_23");if(M){let y=M.geometry,P=y.attributes.position,I=y.index.array,E=[];for(let D=0;D<I.length;D+=3){let B=I[D];P.getY(B)>1.3&&Math.abs(P.getX(B))<.72&&E.push(I[D],I[D+1],I[D+2])}let N=new Fe;N.setIndex(E),N.setAttribute("color",y.attributes.color),N.setAttribute("position",P),N.setAttribute("normal",y.attributes.normal);let S=new $e(N,m);S.position.y=.002,s.add(S)}return{car:s,selectFaces:V1(s,await t,await e),drive(y,P,I,E,N,S,D,B,U,V,z){d.value=Li.smoothstep(B,.584,.722),p.value=U,u.value=D,h.value=S;for(let{hub:q,spin:ie,x:de,z:pe,radius:fe}of o){let K=Math.atan2(G1*P,1-de*P);q.rotation.y=pe>0?K*(1-V)-z*.83*V:0,ie.rotation.x=(y-de*I)/fe}v.emissiveIntensity=.33+N*3.4,l.color.setRGB(1-.46*E,.407-.139*E,.577-.131*E)}}}var{sin:yf,cos:Du,PI:aa,atan2:H1}=Math,Ms=L,Kn=(a,e,t)=>Li.smoothstep(t,a,e),j1=Li.lerp,W1=(a,e)=>Array.from({length:a},(t,n)=>e(n)),Tf=new Ri([[0,-30],[0,-9],[0,0],[0,6],[-3,13],[-10,16],[-17,13],[-20,6],[-20,0],[-20,-13],[-20,-24],[-20,-35],[-20,-47],[-23,-56],[-35,-61],[-48,-58],[-55,-48],[-55,-33],[-55,-18],[-47,-6],[-37,-2],[-29,6],[-29,18]].map(([a,e])=>new Ms(a,0,e)));Tf.arcLengthDivisions=1200;var wf=Tf.getLength(),Tl=a=>Tf.getPointAt(Math.max(0,Math.min(1,a/wf))),Ef=a=>{let e=Tl(a+.1).sub(Tl(a-.1));return H1(e.x,e.z)},q1=(a,e,t=0)=>{let n=Ef(a);return Tl(a).add(new Ms(Du(n)*e,t,-yf(n)*e))},ys=W1(Math.ceil(wf*5)+1,a=>Ef(a/5));for(let a=1;a<ys.length;a++)ys[a]+=2*aa*Math.round((ys[a-1]-ys[a])/(2*aa));var Sl=a=>j1(ys[Math.floor(a*5)],ys[Math.floor(a*5)+1],a*5%1),Mf=[30,70,98,172.9,196,238],ra=Mf[2]-4,Sf=Math.sign(Sl(57)-Sl(40));function X1(a){let e=new Fe,t=[];for(let r=1;r<=152;r++){let s=r/153,o=r*41%89/89,l=r*23%71/71,c=-Sf*(.81+s*(.18+.48*o)),h=-1.435-s*(.88+.77*l),u=.013+4*s*(1-s)*(.008+.22*l*l);t.push(c,u,h,c-Sf*.031*o,u+.045*(.5-s),h-.06-.12*l)}e.setAttribute("position",new Ee(t,3));let n=new St({transparent:!0,depthWrite:!1,uniforms:{amount:{value:0}},vertexShader:`varying float fade;void main(){vec4 v=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*v;fade=clamp(3.+position.z,0.,1.);}`,fragmentShader:`uniform float amount;varying float fade;void main(){
      gl_FragColor=vec4(.81,.8,.93,amount*fade);}`}),i=new jt(e,n);return a.add(i),(r,s)=>{n.uniforms.amount.value=.33*Kn(15,18.8,r)*(1-Kn(20,23,r)),i.visible=s===1&&n.uniforms.amount.value>0}}function K1(){let a=typeof document>"u"?new OffscreenCanvas(768,384):document.createElement("canvas");a.width=768,a.height=384;let e=a.getContext("2d"),t=e.createLinearGradient(0,0,0,384);for(let[i,r]of[[0,"#ccdaff"],[.23,"#ffffff"],[.36,"#bac8dd"],[.465,"#fff4fc"],[.49,"#fff"],[.502,"#302b44"],[.56,"#535365"],[.62,"#e1d4de"],[1,"#48444e"]])t.addColorStop(i,r);e.fillStyle=t,e.fillRect(0,0,768,384);for(let i=12;i<768;i+=128)e.fillStyle="#fff",e.fillRect(i,88,84,38),e.fillStyle="#5c5770",e.fillRect(i+7,157,12,34),e.fillStyle="#fff",e.fillRect(i+28,164,92,12);let n=new Ha(a);return n.colorSpace=xt,n.mapping=tr,n}function k0(a,e=[]){let t=new Map;for(let n of a.children)!n.isMesh||n.isInstancedMesh||e.includes(n)||(t.has(n.material)||t.set(n.material,[]),t.get(n.material).push(n));for(let[n,i]of t){if(i.length<2)continue;let r=i.map(s=>(s.updateMatrix(),a.remove(s),s.geometry.applyMatrix4(s.matrix)));a.add(new $e(Pu(r),n));for(let s of r)s.dispose()}}function Y1(a){let e=new gt,t=new gt;a.add(e);let n=(K,X=.54)=>new bn({color:K,roughness:X,metalness:.18}),i=n(2698295,.45),r=n(4805474,.27),s=n(1513504),o=n(5594217,.33),l=n(922137),c=n(8752537,.31),h=new pt({color:16751801}),u=new Map;function d(K,X){u.has(K)||u.set(K,[]),u.get(K).push(X)}let p=new Ms(0,1,0),f=new Ms,m=new Ms,v=new bt;function b(K,X,ne,ae){f.set(X[0]-K[0],X[1]-K[1],X[2]-K[2]);let ve=f.length();if(m.fromArray(K).addScaledVector(f,.5),v.setFromUnitVectors(p,f.normalize()),ae)ae.quaternion.copy(v),ae.position.copy(m),ae.scale.set(ne,ve,ne);else return new tn(ne,ve,ne).applyQuaternion(v).translate(m.x,m.y,m.z)}E0((K,X,ne,ae,ve,Re,R)=>d(R,new tn(ae,ve,Re).translate(K,X,ne)),(K,X,ne,ae)=>d(ae,b(K,X,ne)));let g=new gt;a.add(g);let _=K=>[16770748,16745141,12866425,10191769].includes(K)?new pt({color:K}):new Gr({color:K});for(let[K,X]of u){g.add(new $e(Pu(X),_(K)));for(let ne of X)ne.dispose()}let x=[],M=new tn,y=new ci(M,_(9799838),16);y.frustumCulled=!1,g.add(y);let P=new it;function I(K){let X=0,ne=0;A0(K,(ae,ve,Re,R,A,G,k)=>{if(!x[ne]){let w=new $e(new tn(R,A,G),_(k));g.add(w),x.push(w)}x[ne++].position.set(ae,ve,Re)},(ae,ve,Re)=>{b(ae,ve,Re,P),P.updateMatrix(),y.setMatrixAt(X++,P.matrix)}),y.count=X,y.instanceMatrix.needsUpdate=!0}I(0);let E=new $e(new hn(4.35,7.8),new St({uniforms:{alpha:{value:.75}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float alpha;void main(){
      gl_FragColor=vec4(.025,.027,.049,alpha*(1.-smoothstep(.59,1.,max(abs(p.x),abs(p.y)))));}`}));E.rotation.x=-aa/2,E.position.set(0,.009,-9.22),a.add(E);let N=new $e(new hn(5.24,4.7),new St({transparent:!0,depthWrite:!1,uniforms:{lift:{value:0},door:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float lift,door;
      void main(){
       float d=p.y+.15*sin(p.x*7.)+.06*sin(p.x*41.)+.02*sin(p.x*159.);
       float a=1.-smoothstep(.46,.79,p.x*p.x+d*d*1.72);
       float u=p.x+.009*sin(73.*p.y);
       vec3 metal=vec3(.084,.104,.15)+.048*smoothstep(.22,.98,cos(81.*u));
       float stripe=abs(p.y+lift*.84-.38+.025*cos(u*19.));
       metal+=vec3(.79,.64,.60)*(1.-smoothstep(.024,.135,stripe))*(1.-door);
       gl_FragColor=vec4(metal,a*.75*(1.-door));}`}));N.rotation.x=-aa/2,N.position.set(0,.011,-2.36),a.add(N);let S=new pt({color:16774105}),D=(K,X,ne,ae,ve,Re,R,A)=>{let G=new $e(new tn(ne,ae,ve),X);return G.position.set(Re,R,A),K.add(G),G},B=(K,X,ne,ae,ve,Re,R)=>{let A=new ci(new tn(ae,ve,Re),X,ne);for(let G=0;G<ne;G++)A.setMatrixAt(G,new Le().makeTranslation(...R(G)));K.add(A)};e.position.z=-9.22,D(e,s,2.77,2.38,.1,0,1.21,-3),D(e,s,2.76,.04,6,0,.001,0),D(e,i,2.94,.13,6.14,0,2.41,0);for(let K of[-1,1]){D(e,i,.1,2.4,6,K*1.39,1.22,0),D(e,s,.02,2.31,5.97,K*1.33,1.18,0),B(e,i,29,.07,2.24,.104,X=>[K*1.46,1.19,X*.2-2.8]),D(e,r,.135,2.43,.14,K*1.394,1.24,3.015),D(e,S,.018,2.21,.04,K*1.312,1.18,2.96),D(e,S,.05,.024,5.81,K*1.19,2.33,0);for(let X of[.14,2.33])D(e,o,.17,.13,.06,K*1.4,X,3.11)}for(let K of[-1.25,1.25])for(let X of[-2.84,2.88])D(e,l,.19,.107,.18,K,2.497,X),D(e,r,.066,.148,.066,K,2.595,X),D(e,l,.21,.08,.23,K,.032,X);t.position.set(0,.026,3.07),e.add(t),D(t,i,2.64,2.32,.08,0,1.16,.047),B(t,n(3751242,.39),20,.078,2.16,.064,K=>[(K-9.5)*.13,1.15,.105]),D(t,o,2.64,2.31,.025,0,1.16,-.005),B(t,s,14,2.57,.021,.009,K=>[0,.08+K*.165,-.019]);for(let K of[.08,2.239]){D(t,l,2.63,.127,.067,0,K,.125),D(t,r,2.62,.022,.022,0,K+.045,.161);for(let X of[-1.1,1.1])D(t,h,.247,.023,.012,X,K,.177)}for(let K of[-1.04,1.04]){D(t,c,.038,2.25,.04,K,1.17,.15);for(let X of[.28,1.04,2.03])D(t,o,.098,.046,.048,K,X,.16)}for(let K of[-1,1])B(t,r,32,.59,.019,.012,X=>[K*.84,.046+X*.071,-.028]),D(t,h,.012,2.29,.013,1.278*K,1.16,-.024);let U=[];for(let K of[-1,1]){let X=new gt;X.position.set(K*1.04,.71,.188),D(X,l,.118,.165,.082,0,0,0),D(X,c,.27,.046,.071,-K*.1,0,.03),D(X,h,.075,.039,.011,-K*.18,0,.07),U.push(X),t.add(X)}let V=[16303834,15108266,12923760];for(let K=0;K<3;K++){let X=D(t,new pt({color:V[K]}),.087,.36,.038,(K-1)*.142,1.32,.154);X.rotation.z=-.42}for(let K of[-1.25,1.25])for(let X of[.28,.56,1.77,2.05])D(t,c,.035,.035,.029,K,X,.142);let z=new gt;for(let K of[-1,1]){let X=new $e(new hn(1.11,.47),new St({transparent:!0,blending:Xr,depthWrite:!1,vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;void main(){float a=dot(v,v);
        gl_FragColor=vec4(.71,.81,1.,.52*exp(-a*13.)+.22*exp(-a*4.));}`}));X.position.set(K*.641,.669,2.5),z.add(X),D(e,S,.018,.02,5.83,K*1.29,.061,0)}e.add(z);let q=[];for(let K of[-1,1]){let X=new $e(new hn(1.25,2.24),new St({transparent:!0,blending:Xr,depthWrite:!1,side:an,uniforms:{power:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float power;void main(){
        float a=(p.x-.5)*2.;
        float beam=(1.-smoothstep(.0,.44+.5*p.y,abs(a)))*sin(p.y*3.14159);
        gl_FragColor=vec4(.64,.79,1.,power*beam*(.71+.28*cos(199.*p.y)));}`}));X.position.set(.66*K,1.15,-.052),t.add(X),q.push(X)}let ie=D(t,new pt({color:16750524,transparent:!0,opacity:.83}),.038,2.04,.003,-1.34,1.15,.149),de=D(e,S,2.76,.026,.056,0,.002,3.129);k0(e,[de]),k0(t,[ie]);let pe=-1,fe=!0;return(K,X,ne)=>{if(!X&&!fe)return;if(fe=X,e.visible=E.visible=N.visible=X,!X){I(1);return}if(z.position.z=.22+ne,z.visible=ne<1.6,z.visible)for(let A of z.children)A.scale.setScalar(1-Kn(.11,1.6,ne));for(let A of q)A.material.uniforms.power.value=.49*Kn(.609,.7,K)*(1-Kn(.4,2.91,ne)),A.visible=A.material.uniforms.power.value>.001;if(pe===K)return;pe=K;let{lift:ae,swing:ve,lock:Re,hook:R}=Ru(K);e.position.y=ae,E.material.uniforms.alpha.value=.97-.22*ae,E.scale.set(.78+.076*ae,.84+.06*ae,1),N.material.uniforms.lift.value=ae,N.material.uniforms.door.value=ve,de.visible=K<.45,ie.visible=K>.437&&K<.501,ie.position.x=2.57*Kn(.437,.501,K)-1.285,U.forEach((A,G)=>A.rotation.z=(G?-1:1)*1.32*Re),t.rotation.x=ve*aa*.5,I(K)}}async function J1(a,e=globalThis.devicePixelRatio||1,t=ua){let n=Promise.all([B0(t),M0(t).catch(async()=>{let x=await new Cu().loadAsync("./assets/venice-sunset.hdr").catch(()=>null);return x&&(x.mapping=tr),x})]);n.catch(()=>{});let i=a.getContext("webgl2",{alpha:!1,antialias:!0,powerPreference:"high-performance"});if(!i)throw Error("WebGL unavailable");let r=new vl({canvas:a,context:i,antialias:!0}),s=new Ir,o=new mt(40,1,.09,520),[l,c]=await n;s.add(l.car);let h=X1(l.car),u=C0(s,c,{T:_l,point:Tl,offset:q1,angle:Ef,gate:ra,stations:Mf,length:wf,reflection:K1,mergeGeometries:Pu,msaa:i.getParameter(i.SAMPLES)>1}),d=Y1(s),p,f,m,v,b=new Ms;s.traverse(x=>{x.isMesh&&x.parent===s&&x.renderOrder!==-2&&(x.updateMatrix(),x.updateMatrixWorld(!0),x.matrixAutoUpdate=!1,x.matrixWorldAutoUpdate=!1)}),o.position.set(1,1,13),o.lookAt(0,1,-9),await r.compileAsync(s,o);function g({m:x,post:M,stage:y,offsetX:P=0,detail:I=1},E,N,S,D=1){if(N!==p||S!==f){let ee=Math.min(2,Math.max(1.25,e),Math.sqrt((N>700?13e5:51e4)/(N*S)));r.setDrawingBufferSize(N,S,ee),p=N,f=S,m=0}let B=Mf[0],U=B+x,V=Sl(U),z=(Sl(U+.8)-Sl(U-.8))/1.6,{slip:q,lateral:ie,correction:de}=T0(x,Sf),pe=Tl(U),K=Kn(ra-3,ra,U)*(1-Kn(ra+22,ra+25,U))*(.39+.22*Du((U-ra)*aa/2));d?.(D,x<22,x+9),l.car.visible=D>.49,pe.x+=Du(V)*ie,pe.z-=yf(V)*ie,l.car.position.copy(pe),l.car.rotation.y=V+q,h(x,I);let X=Kn(-8.98,-3.3,x),ne=.034*(1-Kn(-5.3,-2.36,x)),ae=Math.exp(-((x+5.25)**2)*7)*Math.sin((x+5.38)*6);l.car.position.y=ne+.014*ae+Ru(D).lift,l.car.rotation.x=.009*ae,l.drive(x+9,z,V+q,K,Kn(206.5,208,x),U-ra,1-X,D,M?x-M:30,de,q);let ve=x>=40&&x<=60.1?1:x>=68&&x<=87?2:0;(!ve||ve!==m)&&(v=w0(x,N,D,S,q)),m=ve;let{distance:Re,elevation:R,focus:A,viewWidth:G,angle:k,aimY:w,shift:F}=v,H=V+q+k;l.selectFaces(x);let j=b.copy(pe);j.y=w,o.position.set(pe.x+yf(H)*Re,R,pe.z+Du(H)*Re),o.lookAt(j),o.aspect=N/S,o.fov=360/aa*Math.atan(G*S/(2*N*o.position.distanceTo(j))),o.setViewOffset(N,S,-N*F-P,S*.5-E+(j.y-A)*N/G,N,S),o.updateMatrixWorld(!0),u(U,pe,V+q,I,o),r.render(s,o)}let _=!0;return(...x)=>{if(_){_=!1;let[,M,y,P]=x;r.setScissorTest(!0),r.setScissor(0,0,1,1);try{for(let I of[-.1,19,44.8,69.98])g({m:I,post:I||null,stage:x[0].stage},M,y,P,1)}finally{r.setScissorTest(!1)}}return g(...x)}}if(typeof document>"u"){let l=function(){if(o=!0,self.requestAnimationFrame)try{self.requestAnimationFrame(c);return}catch{}setTimeout(c,0)},a=new Map(Object.keys(ku).map(u=>[u,ua(u).catch(()=>null)]));async function e(u){let d=await a.get(u);if(a.delete(u),!d)throw Error("Unavailable: "+u);return d}let t,n,i,r=!0,s=null,o=!1;async function c(){let u=s;s=null,await h(u),o=!1,s&&l()}self.onmessage=({data:u})=>{if(!u.args)return h(u);s=u,o||l()};async function h(u){try{if(u.canvas){n=u.canvas,n.addEventListener("webglcontextlost",f=>{f.preventDefault(),self.postMessage({error:"WebGL context lost"})}),t=await J1(n,u.dpr,e);let d=n.getContext("webgl2"),p=d.getExtension("WEBGL_debug_renderer_info");i=p?d.getParameter(p.UNMASKED_RENDERER_WEBGL):"WebGL 2",self.postMessage({loaded:!0,device:i})}else{if(t(...u.args),r){r=!1;let d=n.getContext("webgl2"),p=d.fenceSync(d.SYNC_GPU_COMMANDS_COMPLETE,0);if(d.flush(),p){for(;d.clientWaitSync(p,0,0)===d.TIMEOUT_EXPIRED;)await new Promise(f=>setTimeout(f,8));d.deleteSync(p)}}self.postMessage({id:u.id,top:u.top,post:u.post,open:u.args[4]===1,size:n.width+"x"+n.height})}}catch(d){self.postMessage({error:String(d)})}}}export{J1 as makeDrive};
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
