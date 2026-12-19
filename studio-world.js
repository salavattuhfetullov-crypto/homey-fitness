import * as T from "./assets/vendor/three/three.module.min.js";



const centerline = [

  new T.Vector3(0, 0, .6), new T.Vector3(.12, 0, -13),

  new T.Vector3(2.12, 0, -26), new T.Vector3(1.02, 0, -40),

  new T.Vector3(-1.22, 0, -54),

];

const corridor = new T.CatmullRomCurve3(centerline);

const graphite = new T.MeshStandardMaterial({ color: 0x20232b, roughness: .81, metalness: .21 });

const sanded = new T.MeshStandardMaterial({ color: 0x373d48, roughness: .52, metalness: .43 });

const cement = new T.MeshStandardMaterial({ color: 0x24252b, roughness: .24, metalness: .38 });

const mat = new T.MeshStandardMaterial({ color: 0x15161a, roughness: .93, metalness: .04 });

const slate = new T.MeshStandardMaterial({ color: 0x26212c, roughness: .69, metalness: .19 });

const whiteBar = new T.MeshBasicMaterial({ color: 0xbac7db });

const softBar = new T.MeshBasicMaterial({ color: 0x3f5069 });

const berryBar = new T.MeshBasicMaterial({ color: 0xff154e });

const box = new T.BoxGeometry(1, 1, 1);

const cylinder = new T.CylinderGeometry(1, 1, 1, 18);



function lightPool() {

  const image = document.createElement("canvas");

  image.width = image.height = 96;

  const ctx = image.getContext("2d");

  const pool = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);

  pool.addColorStop(0, "rgba(255,255,255,.92)");

  pool.addColorStop(.24, "rgba(255,255,255,.55)");

  pool.addColorStop(.64, "rgba(255,255,255,.12)");

  pool.addColorStop(1, "rgba(255,255,255,0)");

  ctx.fillStyle = pool;

  ctx.fillRect(0, 0, 96, 96);

  return new T.CanvasTexture(image);

}



export function createWorld(scene) {

  const batches = new Map();

  const placement = new T.Object3D();

  const awards = [];

  const anchors = [];

  const solid = [];

  function pin(name,x,y,z) {

    const target=new T.Object3D();

    target.name=name;

    target.position.set(x,y,z);

    scene.add(target);

    anchors.push(target);

  }

  pin("План тренировок", -1.60, 1.37, -12.16);

  pin("Кор", .82, .312, -25.86);

  pin("Дневник", 4.35, 1.91, -39.34);

  pin("Достижения", 1.449, 1.54, -51.31);

  // A ribbed concrete pier between the training rack and the raised mats.

  instance(graphite,[.83,4.52,1.12],[-.32,2.24,-18.96]);

  for(let n=0;n<11;n++)

    instance(sanded,[.028,4.47,.08],[-.71+.078*n,2.25,-18.38]);

  instance(berryBar,[.017,4.25,.04],[.104,2.15,-18.415]);

  instance(softBar,[.02,4.25,.07],[.108,2.15,-19.43]);

  gate(-1.22,-59,3.8,3.42);

  gate(-1.22,-62,3.4,3.1,softBar);

  instance(whiteBar,[3.72,.012,.12],[-1.22,.013,-59]);

  instance(berryBar,[.044,.012,10],[-1.22,.012,-59]);



  function instance(material, size, spot, rotation = [0, 0, 0], geometry = box) {

    let batch = batches.get(material);

    if (!batch) batches.set(material, batch = new Map());

    if (!batch.has(geometry)) batch.set(geometry, []);

    placement.position.set(...spot);

    placement.rotation.set(...rotation);

    placement.scale.set(...size);

    placement.updateMatrix();

    batch.get(geometry).push(placement.matrix.clone());

  }



  function gate(x, z, width, tall, edge = whiteBar) {

    for (const sign of [-1, 1]) {

      const pillarX = x + sign * width * .5;

      instance(sanded, [.16, tall, .32], [pillarX, tall * .5, z]);

      instance(edge, [.022, tall * .88, .024], [pillarX, tall * .46, z + .18]);

    }

    instance(graphite, [width + .16, .19, .34], [x, tall, z]);

    instance(edge, [width * .94, .012, .032], [x, tall - .057, z + .18]);

  }



  // The same floor, ceiling ribs and inset lighting run the entire route.

  instance(cement, [12, .13, 77], [0, -.07, -28]);

  for (const sign of [-1, 1]) {

    const side = sign * 5.38;

    instance(graphite, [.24, 4.65, 77], [side, 2.31, -28]);

    instance(sanded, [.11, .26, 77], [side - sign * .15, .16, -28]);

    for (let z = 5; z > -65; z -= 3.45) {

      instance(mat, [.045, 4.2, 1.48], [side - sign * .15, 2.12, z]);

      instance(softBar, [.02, .014, 1.45], [side - sign * .18, 3.23, z]);

      instance(softBar, [.018, .003, 2.9], [sign * 4.68, .005, z]);

      instance(sanded, [8.98, .003, .012], [0, .006, z - .62]);

    }

  }

  for (let z = 5; z > -66; z -= 4.45) {

    instance(graphite, [10.55, .22, .39], [0, 4.28, z]);

    instance(softBar, [9.4, .024, .053], [0, 4.147, z + .03]);

  }

  instance(graphite, [10.8, 4.5, .15], [0, 2.25, -65]);

  gate(0, -1.65, 5.8, 3.72);

  gate(.05, -5.2, 5.31, 3.65, softBar);

  gate(.12, -9.1, 5.32, 3.74);



  // A pair of satin rails, light spill and narrow expansion joints
  // keep the tracking shot readable close to ground level.
  for(let n=0;n<34;n++) {
    for(const sign of [-1,1]) {
      instance(mat,[.015,.009,1.92],[sign*2.83,.002,3-2*n]);
      instance(softBar,[.046,.009,.009],[sign*2.74,.008,3-2*n]);
    }
  }
  for(const z of [-2.7,-9.6,-21,-31.6,-47,-57]) {
    instance(whiteBar,[.02,3.98,.14],[5.16,2,z]);
    instance(whiteBar,[.02,3.98,.14],[-5.16,2,z]);
  }
  const strip = new T.Mesh(new T.TubeGeometry(corridor, 112, .024, 5, false), berryBar);

  strip.position.y = .024;

  scene.add(strip);

  const extended = new T.CatmullRomCurve3([

    new T.Vector3(0, .016, 8), new T.Vector3(0, .016, .6),

  ]);

  scene.add(new T.Mesh(new T.TubeGeometry(extended, 10, .024, 5, false), berryBar));

  const poolTexture = lightPool();

  const poolGeo = new T.PlaneGeometry(1, 1);

  const pool = new T.MeshBasicMaterial({

    color: 0x627fa5, map: poolTexture, transparent: true, opacity: .31, depthWrite: false,

  });

  const trail = new T.MeshBasicMaterial({

    color: 0xdd306a, map: poolTexture, transparent: true, opacity: .49, depthWrite: false,

  });

  for (let index = 0; index <= 36; index++) {

    const at = corridor.getPoint(index / 36);

    instance(trail, [1.32, 3.23, 1], [at.x, .011, at.z], [-Math.PI / 2, 0, 0], poolGeo);

  }

  for (const [i, center] of centerline.entries()) {

    const colorX = i % 2 ? -1.8 : 2;

    instance(pool, [5.4, 8.9, 1], [center.x + colorX, .013, center.z], [-Math.PI / 2, 0, 0], poolGeo);

  }



  // Training bays and their equipment sit off the running lane.

  for (const [x, z, width, tall] of [[-2.85, -12.4, 2.45, 2.78], [2.78, -16.8, 2.52, 2.94]]) {

    gate(x, z, width, tall);

    gate(x, z - .9, width, tall, softBar);

    instance(mat, [width + .36, .12, 2.75], [x, .049, z + .09]);

    instance(sanded, [width * .91, .054, .05], [x, 1.24, z + .16]);

    instance(mat, [.46, .10, 1.4], [x, .55, z + .38]);

    instance(sanded, [.13, .52, 1.09], [x, .265, z + .38]);

    for (const sign of [-1, 1]) {

      for (let offset = 0; offset < 3; offset++) {

        const radius = .32 - offset * .061;

        instance(graphite, [radius, .065, radius], [x + sign * (width * .29 + offset * .102), 1.24, z + .16],

          [0, 0, Math.PI / 2], cylinder);

      }

    }

  }



  // Side lighting and stepped platforms reveal the core zone around the corner.

  gate(1.04, -21.54, 6.24, 3.75, softBar);

  for (let row = 0; row < 3; row++) {

    const z = -24.4 - row * 2.05;

    const x = -.45 + row * .58;

    instance(graphite, [2.64, .13 + row * .115, 1.63], [x, .06 + row * .0575, z]);

    instance(slate, [2.2, .045, 1.29], [x, .146 + row * .115, z]);

    instance(berryBar, [2.32, .017, .026], [x, .121 + row * .115, z + .817]);

    instance(whiteBar, [1.79, .017, .031], [x, 2.9, z]);

  }



  // Recesses catch the camera as it turns toward the journal wall.

  const wallZ = -39.8;

  instance(graphite, [.22, 3.15, 9.2], [4.57, 1.575, wallZ]);

  for (let row = 0; row < 4; row++) {

    const y = .37 + row * .63;

    instance(sanded, [.07, .034, 8.76], [4.435, y, wallZ]);

    for (let column = 0; column < 10; column++) {

      instance(row === 3 && column === 7 ? berryBar : mat, [.073, .49, .69],

        [4.426, y + .28, wallZ - 3.94 + column * .88]);

    }

  }

  instance(whiteBar, [.06, .021, 8.87], [4.39, 3.12, wallZ]);

  gate(.3, -31.84, 7.68, 3.75, softBar);



  // Empty rails and pedestals are decorative. The HTML awards retain their original states.

  gate(-.95, -47.3, 5.92, 3.82);

  const medallion = new T.CylinderGeometry(.405, .405, .082, 10);

  for (let bay = 0; bay < 3; bay++) {

    const z = -51.4 - bay * 2.32;

    const x = bay % 2 ? 2.13 : 1.58;

    instance(graphite, [1.27, .99, 1.45], [x, .49, z]);

    instance(sanded, [1.27, .018, 1.46], [x, 1.002, z]);

    instance(sanded, [1, 1, 1], [x, 1.49, z], [0, 0, Math.PI / 2], medallion);

    const gleam = new T.MeshBasicMaterial({ color: 0xe9aeca, transparent: true, opacity: .1, depthWrite: false });

    const beam = new T.Mesh(poolGeo, gleam);

    beam.material.map = poolTexture;

    beam.scale.set(1.4, 1.9, 1);

    beam.position.set(x - .11, 1.72, z);

    beam.rotation.y = -Math.PI / 2;

    awards.push(beam);

    scene.add(beam);

    instance(softBar, [1.23, .017, .043], [x, 2.71, z]);

  }



  for (const [material, entries] of batches) {

    for (const [geometry, matrices] of entries) {

      const mesh = new T.InstancedMesh(geometry, material, matrices.length);

      matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));

      scene.add(mesh);

      if (!material.transparent) solid.push(mesh);

    }

  }

  return {

    anchors,solid,

    sample(part, target) {

      return corridor.getPoint(T.MathUtils.clamp(part / 4, 0, 1), target);

    },

    lightAwards(progress,earned) {

      for (const [index, beam] of awards.entries()) {

        beam.material.color.set(earned[index]?0xff5d92:0xc9d8ff);

        beam.material.opacity = .05 + .81 * Math.exp(-(((progress-.19-index*.31)/.17)**2));

      }

    },

  };

}

