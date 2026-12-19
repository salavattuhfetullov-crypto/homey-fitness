const vertexSource = `
attribute vec2 point;
varying vec2 uv;
void main() {
  uv = point * .5 + .5;
  gl_Position = vec4(point, 0., 1.);
}`;

const fragmentSource = `
precision mediump float;
varying vec2 uv;
uniform float time;

float random(vec2 position) {
  return fract(sin(dot(position, vec2(127.1, 311.7))) * 4375.137);
}

float noise(vec2 position) {
  vec2 cell = floor(position);
  vec2 offset = fract(position);
  vec2 blend = offset * offset * (3. - 2. * offset);
  return mix(
    mix(random(cell), random(cell + vec2(1., 0.)), blend.x),
    mix(random(cell + vec2(0., 1.)), random(cell + 1.), blend.x),
    blend.y
  );
}

void main() {
  float drift = time * .075;
  vec2 p = uv * vec2(6., 10.);
  float vapor = noise(p + vec2(-drift, 0.)) * .7 + noise(p * 2.2 + vec2(drift * .53, 1.)) * .3;
  float altitude = (1. - smoothstep(.16, .91, uv.y)) * smoothstep(0., .14, uv.y);
  float mist = pow(vapor, 2.) * altitude * .34;
  vec2 grid = uv * vec2(11., 6.) + vec2(-time * .04, -time * .11);
  float seed = random(floor(grid));
  float spark = 1. - smoothstep(.007, .056, length(fract(grid) - vec2(.5, seed)));
  spark *= step(.75, seed) * smoothstep(0., .21, uv.y) * (1. - smoothstep(.57, 1., uv.y));
  float rim = smoothstep(.32, 1., uv.x);
  vec3 tone = mix(vec3(.39, .33, .45), vec3(.60, .15, .41), rim);
  gl_FragColor = vec4(tone + spark * .22, mist + .23 * spark);
}`;

function shader(gl, type, source) {
  const result = gl.createShader(type);
  gl.shaderSource(result, source);
  gl.compileShader(result);
  if (gl.getShaderParameter(result, gl.COMPILE_STATUS)) return result;
  gl.deleteShader(result);
  return null;
}

export function createAtmosphere(canvas) {
  const gl = canvas?.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    failIfMajorPerformanceCaveat: true,
    premultipliedAlpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;
  const vertex = shader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = shader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);
  const time = gl.getUniformLocation(program, "time");
  const epoch = performance.now();
  let visible = false;
  let lost = false;
  let frame = 0;
  let last = -Infinity;

  function resize() {
    const width = Math.min(540, Math.max(1, Math.round(canvas.clientWidth * .5)));
    const height = Math.min(220, Math.max(1, Math.round(canvas.clientHeight * .5)));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  function render(now) {
    frame = 0;
    if (!visible || document.hidden || lost) return;
    if (now - last >= 38) {
      gl.uniform1f(time, (now - epoch) * .001);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      last = now;
    }
    frame = requestAnimationFrame(render);
  }

  function update() {
    cancelAnimationFrame(frame);
    frame = 0;
    if (visible && !document.hidden && !lost) {
      resize();
      frame = requestAnimationFrame(render);
    }
  }

  function loseContext() {
    lost = true;
    update();
  }

  const observer = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
  observer?.observe(canvas);
  canvas.addEventListener("webglcontextlost", loseContext);
  document.addEventListener("visibilitychange", update);
  return {
    start() { visible = true; update(); },
    pause() { visible = false; update(); },
    dispose() {
      visible = false;
      update();
      observer?.disconnect();
      canvas.removeEventListener("webglcontextlost", loseContext);
      document.removeEventListener("visibilitychange", update);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
