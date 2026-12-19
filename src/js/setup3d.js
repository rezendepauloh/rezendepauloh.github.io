// ============================================================================
// Pure WebGL2 60 FPS Interactive 3D Workstation Scene (Zero Dependencies)
// Setup: Ultrawide 3440x1440 + C920 Webcam + Overhead TV + Hollow-Glass PC Rig
//        (Motherboard, AIO Ring + Tubes, RGB RAM, Rear Ring Fan, RTX 4070 SUPER)
//        + Vertical Left Homelab Server + Clickable Keyboard & G502 X Mouse
// ============================================================================

const VS_SRC = `#version 300 es
precision highp float;

layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;
layout(location = 2) in vec2 aUv;

uniform mat4 uMvp;
uniform mat4 uModel;

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;

void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(uModel) * aNormal);
  vUv = aUv;
  gl_Position = uMvp * vec4(aPos, 1.0);
}
`;

const FS_SRC = `#version 300 es
precision highp float;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;

uniform vec3 uColor;
uniform vec3 uAccent;
uniform vec3 uCamPos;
uniform float uEmissive;
uniform float uAlpha;
uniform int uScreenMode; // 0=normal, 1=ultrawide code, 2=overhead tv, 3=floor grid
uniform float uTime;

out vec4 outColor;

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamPos - vWorldPos);

  // Studio key + cool fill light
  vec3 L1 = normalize(vec3(2.8, 5.5, 4.2));
  vec3 L2 = normalize(vec3(-3.8, 2.8, -2.5));

  float diff1 = max(dot(N, L1), 0.0);
  float diff2 = max(dot(N, L2), 0.0) * 0.38;

  vec3 H1 = normalize(L1 + V);
  float spec = pow(max(dot(N, H1), 0.0), 32.0) * 0.28;

  // Internal PC Rig point-light glow (illuminates motherboard, GPU, and case interior)
  vec3 rigLightPos = vec3(1.42, 0.92, -0.02);
  vec3 toRigLight = rigLightPos - vWorldPos;
  float rigDist = length(toRigLight);
  float rigAtten = 1.0 / (1.0 + 3.2 * rigDist + 5.5 * rigDist * rigDist);
  float rigDiff = max(dot(N, normalize(toRigLight)), 0.0);
  vec3 rigGlow = uAccent * (rigDiff * 0.85 + 0.22) * rigAtten * 1.45;

  vec3 base = uColor;

  if (uScreenMode == 1) {
    // Ultrawide terminal / code lines procedural texture
    float scan = 0.92 + 0.08 * sin(vUv.y * 145.0);
    float row = floor(vUv.y * 18.0);
    float col = vUv.x;
    float sidebar = step(col, 0.19);
    float lineLen = fract(sin(row * 12.9898) * 43758.5453) * 0.54 + 0.16;
    float lineMask = step(0.23, col) * step(col, 0.23 + lineLen)
      * step(0.32, fract(vUv.y * 18.0)) * step(fract(vUv.y * 18.0), 0.72);
    float cursor = step(0.8, sin(uTime * 5.0)) * step(0.23, col) * step(col, 0.25)
      * step(0.14, vUv.y) * step(vUv.y, 0.21);
    vec3 scrBg = uColor * 0.72;
    vec3 sideBg = uColor * 1.15;
    vec3 colMix = mix(scrBg, sideBg, sidebar);
    colMix = mix(colMix, uAccent * 0.95, lineMask * (0.45 + 0.45 * step(0.5, fract(row * 0.37))));
    colMix = mix(colMix, uAccent * 1.35, cursor);
    outColor = vec4(colMix * scan, 1.0);
    return;
  }

  if (uScreenMode == 2) {
    // Overhead TV: telemetry dashboard / bars
    float scan = 0.94 + 0.06 * sin(vUv.y * 110.0);
    float barIdx = floor(vUv.x * 12.0);
    float barH = 0.2 + 0.55 * abs(sin(barIdx * 1.3 + uTime * 0.8));
    float inBar = step(0.15, fract(vUv.x * 12.0)) * step(fract(vUv.x * 12.0), 0.82)
      * step(0.12, vUv.y) * step(vUv.y, 0.12 + barH * 0.65);
    float topBar = step(0.86, vUv.y);
    vec3 tvCol = uColor * 0.78;
    tvCol = mix(tvCol, uAccent * 0.85, inBar * 0.85);
    tvCol = mix(tvCol, uAccent * 0.5, topBar * 0.7);
    outColor = vec4(tvCol * scan, 1.0);
    return;
  }

  if (uScreenMode == 3) {
    // Retro floor grid
    vec2 g = abs(fract(vWorldPos.xz * 1.25 - 0.5) - 0.5) / fwidth(vWorldPos.xz * 1.25);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    float distFade = clamp(1.0 - length(vWorldPos.xz) * 0.14, 0.0, 1.0);
    vec3 floorCol = mix(base, uAccent * 0.45, line * 0.35 * distFade);
    outColor = vec4(floorCol, 1.0);
    return;
  }

  vec3 lit = base * (0.30 + diff1 * 0.58 + diff2) + vec3(spec) + rigGlow;
  lit += base * uEmissive;

  outColor = vec4(lit, uAlpha);
}
`;

// Minimal 4x4 column-major matrix math
function mat4Identity() {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}

function mat4Multiply(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad / 2);
  const nf = 1 / (near - far);
  return new Float32Array([
    f / aspect, 0, 0, 0,
    0, f, 0, 0,
    0, 0, (far + near) * nf, -1,
    0, 0, (2 * far * near) * nf, 0
  ]);
}

function mat4LookAt(eye, target, up) {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  let zl = Math.hypot(zx, zy, zz) || 1;
  zx /= zl; zy /= zl; zz /= zl;

  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  let xl = Math.hypot(xx, xy, xz) || 1;
  xx /= xl; xy /= xl; xz /= xl;

  const yx = zy * xz - zz * xy;
  const yy = zz * xx - zx * xz;
  const yz = zx * xy - zy * xx;

  return new Float32Array([
    xx, yx, zx, 0,
    xy, yy, zy, 0,
    xz, yz, zz, 0,
    -(xx * eye[0] + xy * eye[1] + xz * eye[2]),
    -(yx * eye[0] + yy * eye[1] + yz * eye[2]),
    -(zx * eye[0] + zy * eye[1] + zz * eye[2]),
    1
  ]);
}

// General Euler XYZ + Scale + Translation (M = T * Ry * Rx * Rz * S)
function mat4TRS(pos, scale, rotX = 0, rotY = 0, rotZ = 0) {
  const cx = Math.cos(rotX); const sx = Math.sin(rotX);
  const cy = Math.cos(rotY); const sy = Math.sin(rotY);
  const cz = Math.cos(rotZ); const sz = Math.sin(rotZ);

  // R = Ry * Rx * Rz
  const r00 = cy * cz + sy * sx * sz;
  const r10 = cx * sz;
  const r20 = -sy * cz + cy * sx * sz;

  const r01 = -cy * sz + sy * sx * cz;
  const r11 = cx * cz;
  const r21 = sy * sz + cy * sx * cz;

  const r02 = sy * cx;
  const r12 = -sx;
  const r22 = cy * cx;

  return new Float32Array([
    r00 * scale[0], r10 * scale[0], r20 * scale[0], 0,
    r01 * scale[1], r11 * scale[1], r21 * scale[1], 0,
    r02 * scale[2], r12 * scale[2], r22 * scale[2], 0,
    pos[0], pos[1], pos[2], 1
  ]);
}

function mat4Invert(m) {
  const inv = new Float32Array(16);
  inv[0] = m[5] * m[10] * m[15] - m[5] * m[11] * m[14] - m[9] * m[6] * m[15] + m[9] * m[7] * m[14] + m[13] * m[6] * m[11] - m[13] * m[7] * m[10];
  inv[4] = -m[4] * m[10] * m[15] + m[4] * m[11] * m[14] + m[8] * m[6] * m[15] - m[8] * m[7] * m[14] - m[12] * m[6] * m[11] + m[12] * m[7] * m[10];
  inv[8] = m[4] * m[9] * m[15] - m[4] * m[11] * m[13] - m[8] * m[5] * m[15] + m[8] * m[7] * m[13] + m[12] * m[5] * m[11] - m[12] * m[7] * m[9];
  inv[12] = -m[4] * m[9] * m[14] + m[4] * m[10] * m[13] + m[8] * m[5] * m[14] - m[8] * m[6] * m[13] - m[12] * m[5] * m[10] + m[12] * m[6] * m[9];
  inv[1] = -m[1] * m[10] * m[15] + m[1] * m[11] * m[14] + m[9] * m[2] * m[15] - m[9] * m[3] * m[14] - m[13] * m[2] * m[11] + m[13] * m[3] * m[10];
  inv[5] = m[0] * m[10] * m[15] - m[0] * m[11] * m[14] - m[8] * m[2] * m[15] + m[8] * m[3] * m[14] + m[12] * m[2] * m[11] - m[12] * m[3] * m[10];
  inv[9] = -m[0] * m[9] * m[15] + m[0] * m[11] * m[13] + m[8] * m[1] * m[15] - m[8] * m[3] * m[13] - m[12] * m[1] * m[11] + m[12] * m[3] * m[9];
  inv[13] = m[0] * m[9] * m[14] - m[0] * m[10] * m[13] - m[8] * m[1] * m[14] + m[8] * m[2] * m[13] + m[12] * m[1] * m[10] - m[12] * m[2] * m[9];
  inv[2] = m[1] * m[6] * m[15] - m[1] * m[7] * m[14] - m[5] * m[2] * m[15] + m[5] * m[3] * m[14] + m[13] * m[2] * m[7] - m[13] * m[3] * m[6];
  inv[6] = -m[0] * m[6] * m[15] + m[0] * m[7] * m[14] + m[4] * m[2] * m[15] - m[4] * m[3] * m[14] - m[12] * m[2] * m[7] + m[12] * m[3] * m[6];
  inv[10] = m[0] * m[5] * m[15] - m[0] * m[7] * m[13] - m[4] * m[1] * m[15] + m[4] * m[3] * m[13] + m[12] * m[1] * m[7] - m[12] * m[3] * m[5];
  inv[14] = -m[0] * m[5] * m[14] + m[0] * m[6] * m[13] + m[4] * m[1] * m[14] - m[4] * m[2] * m[13] - m[12] * m[1] * m[6] + m[12] * m[2] * m[5];
  inv[3] = -m[1] * m[6] * m[11] + m[1] * m[7] * m[10] + m[5] * m[2] * m[11] - m[5] * m[3] * m[10] - m[9] * m[2] * m[7] + m[9] * m[3] * m[6];
  inv[7] = m[0] * m[6] * m[11] - m[0] * m[7] * m[10] - m[4] * m[2] * m[11] + m[4] * m[3] * m[10] + m[8] * m[2] * m[7] - m[8] * m[3] * m[6];
  inv[11] = -m[0] * m[5] * m[11] + m[0] * m[7] * m[9] + m[4] * m[1] * m[11] - m[4] * m[3] * m[9] - m[8] * m[1] * m[7] + m[8] * m[3] * m[5];
  inv[15] = m[0] * m[5] * m[10] - m[0] * m[6] * m[9] - m[4] * m[1] * m[10] + m[4] * m[2] * m[9] + m[8] * m[1] * m[6] - m[8] * m[2] * m[5];

  let det = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12];
  if (!det) return null;
  det = 1.0 / det;
  for (let i = 0; i < 16; i++) inv[i] *= det;
  return inv;
}

function unproject(ndcX, ndcY, ndcZ, invVp) {
  const x = invVp[0] * ndcX + invVp[4] * ndcY + invVp[8] * ndcZ + invVp[12];
  const y = invVp[1] * ndcX + invVp[5] * ndcY + invVp[9] * ndcZ + invVp[13];
  const z = invVp[2] * ndcX + invVp[6] * ndcY + invVp[10] * ndcZ + invVp[14];
  const w = invVp[3] * ndcX + invVp[7] * ndcY + invVp[11] * ndcZ + invVp[15];
  return [x / w, y / w, z / w];
}

function rayIntersectsAabb(orig, dir, minB, maxB) {
  let tmin = -Infinity;
  let tmax = Infinity;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(dir[i]) < 1e-8) {
      if (orig[i] < minB[i] || orig[i] > maxB[i]) return null;
    } else {
      let t1 = (minB[i] - orig[i]) / dir[i];
      let t2 = (maxB[i] - orig[i]) / dir[i];
      if (t1 > t2) [t1, t2] = [t2, t1];
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
  }
  return tmax >= 0 ? Math.max(0, tmin) : null;
}

function hexToVec3(hex, fallback = [0.6, 0.8, 0.4]) {
  const s = (hex || '').trim().replace(/^#/, '');
  if (s.length !== 6) return fallback;
  return [
    parseInt(s.slice(0, 2), 16) / 255,
    parseInt(s.slice(2, 4), 16) / 255,
    parseInt(s.slice(4, 6), 16) / 255
  ];
}

function createUnitCube(gl) {
  const v = new Float32Array([
    // +Z front
    -0.5, -0.5,  0.5,  0,  0,  1,  0, 0,
     0.5, -0.5,  0.5,  0,  0,  1,  1, 0,
     0.5,  0.5,  0.5,  0,  0,  1,  1, 1,
    -0.5,  0.5,  0.5,  0,  0,  1,  0, 1,
    // -Z back
     0.5, -0.5, -0.5,  0,  0, -1,  0, 0,
    -0.5, -0.5, -0.5,  0,  0, -1,  1, 0,
    -0.5,  0.5, -0.5,  0,  0, -1,  1, 1,
     0.5,  0.5, -0.5,  0,  0, -1,  0, 1,
    // +Y top
    -0.5,  0.5,  0.5,  0,  1,  0,  0, 0,
     0.5,  0.5,  0.5,  0,  1,  0,  1, 0,
     0.5,  0.5, -0.5,  0,  1,  0,  1, 1,
    -0.5,  0.5, -0.5,  0,  1,  0,  0, 1,
    // -Y bottom
    -0.5, -0.5, -0.5,  0, -1,  0,  0, 0,
     0.5, -0.5, -0.5,  0, -1,  0,  1, 0,
     0.5, -0.5,  0.5,  0, -1,  0,  1, 1,
    -0.5, -0.5,  0.5,  0, -1,  0,  0, 1,
    // +X right
     0.5, -0.5,  0.5,  1,  0,  0,  0, 0,
     0.5, -0.5, -0.5,  1,  0,  0,  1, 0,
     0.5,  0.5, -0.5,  1,  0,  0,  1, 1,
     0.5,  0.5,  0.5,  1,  0,  0,  0, 1,
    // -X left
    -0.5, -0.5, -0.5, -1,  0,  0,  0, 0,
    -0.5, -0.5,  0.5, -1,  0,  0,  1, 0,
    -0.5,  0.5,  0.5, -1,  0,  0,  1, 1,
    -0.5,  0.5, -0.5, -1,  0,  0,  0, 1
  ]);
  const idx = new Uint16Array([
    0, 1, 2, 0, 2, 3,
    4, 5, 6, 4, 6, 7,
    8, 9, 10, 8, 10, 11,
    12, 13, 14, 12, 14, 15,
    16, 17, 18, 16, 18, 19,
    20, 21, 22, 20, 22, 23
  ]);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);

  const ebo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ebo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);

  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 32, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 12);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 32, 24);
  gl.bindVertexArray(null);
  return { vao, count: idx.length };
}

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(s));
  }
  return s;
}

// Camera Presets (note: 'pc' looks directly INTO the left tempered glass window!)
const CAMERA_PRESETS = {
  room: { yaw: -0.30, pitch: 0.25, dist: 5.55, target: [0.0, 0.84, 0.06] },
  desk: { yaw: 0.02, pitch: 0.16, dist: 2.95, target: [-0.02, 1.00, -0.05] },
  monitors: { yaw: 0.0, pitch: 0.06, dist: 2.55, target: [0.0, 1.42, -0.24] },
  headsets: { yaw: 0.42, pitch: 0.22, dist: 1.55, target: [-1.06, 0.65, 0.22] },
  pc: { yaw: -0.76, pitch: 0.14, dist: 1.68, target: [1.42, 0.88, -0.02] },
  server: { yaw: -0.22, pitch: 0.20, dist: 1.92, target: [-1.46, 0.72, -0.14] }
};

// Clickable 3D Hitboxes (ordered from foreground peripherals to larger surfaces)
const HITBOXES = [
  { id: 'headsets', min: [-1.28, 0.38, 0.02], max: [-0.84, 0.90, 0.42] },
  { id: 'keyboard', min: [-0.54, 0.38, 0.02], max: [0.24, 0.49, 0.34] },
  { id: 'mouse', min: [0.34, 0.38, 0.05], max: [0.58, 0.49, 0.34] },
  { id: 'chair', min: [0.76, -0.78, 0.94], max: [1.66, 0.92, 1.84] },
  { id: 'ups', min: [-1.48, -0.76, -0.44], max: [-1.20, -0.24, 0.16] },
  { id: 'ultrawide', min: [-0.96, 0.54, -0.35], max: [0.96, 1.32, -0.12] },
  { id: 'tv', min: [-1.05, 1.38, -0.45], max: [1.05, 2.38, -0.18] },
  { id: 'pc', min: [1.08, 0.36, -0.48], max: [1.74, 1.36, 0.38] },
  { id: 'server', min: [-1.76, 0.36, -0.42], max: [-1.32, 1.16, 0.06] },
  { id: 'desk', min: [-1.85, 0.28, -0.62], max: [1.85, 0.41, 0.58] }
];

export function initSetup3D({ canvas, fpsEl, fallbackEl, onSelectItem, onHoverChange, onUserInteract, onReset } = {}) {
  if (!canvas) return null;
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) {
    if (fallbackEl) fallbackEl.hidden = false;
    return null;
  }

  let program;
  try {
    const vs = compileShader(gl, gl.VERTEX_SHADER, VS_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FS_SRC);
    program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program));
    }
  } catch (_) {
    if (fallbackEl) fallbackEl.hidden = false;
    return null;
  }

  const cube = createUnitCube(gl);
  const loc = {
    uMvp: gl.getUniformLocation(program, 'uMvp'),
    uModel: gl.getUniformLocation(program, 'uModel'),
    uColor: gl.getUniformLocation(program, 'uColor'),
    uAccent: gl.getUniformLocation(program, 'uAccent'),
    uCamPos: gl.getUniformLocation(program, 'uCamPos'),
    uEmissive: gl.getUniformLocation(program, 'uEmissive'),
    uAlpha: gl.getUniformLocation(program, 'uAlpha'),
    uScreenMode: gl.getUniformLocation(program, 'uScreenMode'),
    uTime: gl.getUniformLocation(program, 'uTime')
  };

  const cam = { ...CAMERA_PRESETS.room, target: [...CAMERA_PRESETS.room.target] };
  const goal = { ...CAMERA_PRESETS.room, target: [...CAMERA_PRESETS.room.target] };
  let autoOrbit = true;
  let hoveredId = null;
  let visible = true;
  let lastVp = mat4Identity();
  let basePalette = {};
  let palette = {};
  let lightMode = 'theme'; // 'theme' | 'rainbow' | 'neon' | 'studio'

  function hsvToRgb(h, s, v) {
    const k = (n) => (n + h * 6) % 6;
    const f = (n) => v - v * s * Math.max(0, Math.min(k(n), 4 - k(n), 1));
    return [f(5), f(3), f(1)];
  }

  function applyLightMode(t = 0) {
    if (lightMode === 'neon') {
      palette = {
        ...basePalette,
        bg: [0.025, 0.025, 0.055],
        surface: [0.09, 0.08, 0.16],
        border: [0.22, 0.18, 0.38],
        brand: [1.0, 0.18, 0.72],
        accent: [0.05, 0.92, 1.0]
      };
    } else if (lightMode === 'rainbow') {
      const h = (t * 0.16) % 1;
      palette = {
        ...basePalette,
        brand: hsvToRgb(h, 0.85, 0.98),
        accent: hsvToRgb((h + 0.45) % 1, 0.85, 0.98)
      };
    } else if (lightMode === 'studio') {
      palette = {
        ...basePalette,
        bg: [0.16, 0.18, 0.23],
        surface: [0.24, 0.27, 0.34],
        border: [0.38, 0.42, 0.52],
        brand: [0.98, 0.76, 0.32],
        accent: [0.65, 0.82, 1.0]
      };
    } else {
      palette = { ...basePalette };
    }
  }

  function readThemePalette() {
    const cs = getComputedStyle(document.documentElement);
    basePalette = {
      bg: hexToVec3(cs.getPropertyValue('--field-bg'), [0.055, 0.055, 0.08]),
      surface: hexToVec3(cs.getPropertyValue('--surface'), [0.12, 0.13, 0.19]),
      border: hexToVec3(cs.getPropertyValue('--border-strong'), [0.25, 0.28, 0.41]),
      brand: hexToVec3(cs.getPropertyValue('--brand'), [0.62, 0.81, 0.42]),
      accent: hexToVec3(cs.getPropertyValue('--accent-2'), [0.48, 0.64, 0.97]),
      text: hexToVec3(cs.getPropertyValue('--text'), [0.75, 0.79, 0.96])
    };
    applyLightMode(performance.now() * 0.001);
  }
  readThemePalette();

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function pickAt(clientX, clientY) {
    const invVp = mat4Invert(lastVp);
    if (!invVp) return null;
    const rect = canvas.getBoundingClientRect();
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = 1 - ((clientY - rect.top) / rect.height) * 2;
    const nearPt = unproject(ndcX, ndcY, -1, invVp);
    const farPt = unproject(ndcX, ndcY, 1, invVp);
    const dir = [farPt[0] - nearPt[0], farPt[1] - nearPt[1], farPt[2] - nearPt[2]];
    const len = Math.hypot(dir[0], dir[1], dir[2]) || 1;
    dir[0] /= len; dir[1] /= len; dir[2] /= len;

    let bestId = null;
    let bestT = Infinity;
    for (const box of HITBOXES) {
      const t = rayIntersectsAabb(nearPt, dir, box.min, box.max);
      if (t !== null && t < bestT) {
        bestT = t;
        bestId = box.id;
      }
    }
    return bestId;
  }

  function drawBox(vp, pos, scale, color, { rotX = 0, rotY = 0, rotZ = 0, emissive = 0, alpha = 1, screenMode = 0, highlight = false } = {}) {
    const model = mat4TRS(pos, scale, rotX, rotY, rotZ);
    const mvp = mat4Multiply(vp, model);
    gl.uniformMatrix4fv(loc.uModel, false, model);
    gl.uniformMatrix4fv(loc.uMvp, false, mvp);
    const c = highlight ? [
      Math.min(1, color[0] + 0.14),
      Math.min(1, color[1] + 0.14),
      Math.min(1, color[2] + 0.14)
    ] : color;
    gl.uniform3fv(loc.uColor, c);
    gl.uniform1f(loc.uEmissive, highlight ? Math.max(emissive, 0.18) : emissive);
    gl.uniform1f(loc.uAlpha, alpha);
    gl.uniform1i(loc.uScreenMode, screenMode);
    gl.drawElements(gl.TRIANGLES, cube.count, gl.UNSIGNED_SHORT, 0);
  }

  // Helper: Draw a crisp 3D glowing LED Ring in the YZ plane (facing -X into glass) or XY plane (facing +Z)
  function drawRing(vp, center, radius, thickness, depth, segments, plane, color, emissive = 0.95) {
    const segLen = (2 * Math.PI * radius) / segments * 1.08;
    for (let i = 0; i < segments; i++) {
      const ang = (i / segments) * Math.PI * 2;
      if (plane === 'YZ') {
        const y = center[1] + Math.sin(ang) * radius;
        const z = center[2] + Math.cos(ang) * radius;
        drawBox(vp, [center[0], y, z], [depth, thickness, segLen], color, { rotX: -ang, emissive });
      } else {
        const x = center[0] + Math.cos(ang) * radius;
        const y = center[1] + Math.sin(ang) * radius;
        drawBox(vp, [x, y, center[2]], [segLen, thickness, depth], color, { rotZ: ang + Math.PI / 2, emissive });
      }
    }
  }

  let frames = 0;
  let fpsStamp = performance.now();
  let rafId = null;

  function renderFrame(now) {
    resize();

    const t = now * 0.001;
    if (lightMode === 'rainbow') {
      applyLightMode(t);
    }

    frames++;
    if (now - fpsStamp >= 500) {
      const fps = Math.round((frames * 1000) / (now - fpsStamp));
      if (fpsEl) fpsEl.textContent = `${fps} FPS · WebGL2`;
      frames = 0;
      fpsStamp = now;
    }

    if (autoOrbit && !dragging) {
      goal.yaw += 0.0032;
    }

    const damp = 0.1;
    cam.yaw += (goal.yaw - cam.yaw) * damp;
    cam.pitch += (goal.pitch - cam.pitch) * damp;
    cam.dist += (goal.dist - cam.dist) * damp;
    for (let i = 0; i < 3; i++) cam.target[i] += (goal.target[i] - cam.target[i]) * damp;

    const eye = [
      cam.target[0] + Math.sin(cam.yaw) * Math.cos(cam.pitch) * cam.dist,
      cam.target[1] + Math.sin(cam.pitch) * cam.dist,
      cam.target[2] + Math.cos(cam.yaw) * Math.cos(cam.pitch) * cam.dist
    ];

    const aspect = canvas.width / Math.max(1, canvas.height);
    const proj = mat4Perspective((42 * Math.PI) / 180, aspect, 0.1, 40);
    const view = mat4LookAt(eye, cam.target, [0, 1, 0]);
    const vp = mat4Multiply(proj, view);
    lastVp = vp;

    gl.clearColor(palette.bg[0], palette.bg[1], palette.bg[2], 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    gl.useProgram(program);
    gl.bindVertexArray(cube.vao);
    gl.uniform3fv(loc.uCamPos, eye);
    gl.uniform3fv(loc.uAccent, palette.brand);
    gl.uniform1f(loc.uTime, t);

    const darkMetal = [0.10, 0.11, 0.15];
    const chassisMetal = [0.07, 0.08, 0.11];
    const pcbDark = [0.06, 0.07, 0.10];
    const heatsink = [0.19, 0.21, 0.26];
    const woodDark = [0.16, 0.14, 0.17];
    const woodWarm = [0.24, 0.18, 0.15];
    const bezel = [0.08, 0.09, 0.12];
    const keyCol = [0.22, 0.24, 0.31];
    const leafCol = [0.14, 0.42, 0.24];
    const leafBright = [0.19, 0.52, 0.30];

    // 1. Floor Grid, Geometric Rug, Back Wall, Baseboard & Room Decor
    drawBox(vp, [0, -0.78, 0], [11, 0.04, 11], palette.bg, { screenMode: 3 });
    // Geometric floor rug under desk & chair
    drawBox(vp, [0.0, -0.754, 0.42], [4.50, 0.012, 3.05], [0.09, 0.10, 0.14]);
    drawBox(vp, [0.0, -0.751, 1.91], [4.42, 0.014, 0.045], palette.brand, { emissive: 0.25 });
    drawBox(vp, [0.0, -0.751, -1.07], [4.42, 0.014, 0.045], palette.brand, { emissive: 0.25 });
    drawBox(vp, [-2.22, -0.751, 0.42], [0.045, 0.014, 3.02], palette.brand, { emissive: 0.25 });
    drawBox(vp, [2.22, -0.751, 0.42], [0.045, 0.014, 3.02], palette.brand, { emissive: 0.25 });

    // Back wall + baseboard + behind-desk LED strip
    drawBox(vp, [0, 1.24, -0.72], [6.6, 4.1, 0.08], palette.surface);
    drawBox(vp, [0, -0.70, -0.665], [6.6, 0.14, 0.04], darkMetal);
    drawBox(vp, [0, 0.36, -0.63], [3.4, 0.04, 0.04], palette.brand, { emissive: 0.9 });

    // Acoustic wood slat wall panels flanking the TV/Monitor + vertical wall glow bars
    for (let i = 0; i < 6; i++) {
      drawBox(vp, [-2.35 + i * 0.17, 1.38, -0.665], [0.09, 2.25, 0.04], woodWarm);
      drawBox(vp, [1.50 + i * 0.17, 1.38, -0.665], [0.09, 2.25, 0.04], woodWarm);
    }
    drawBox(vp, [-1.36, 1.38, -0.66], [0.025, 2.15, 0.025], palette.accent, { emissive: 0.72 });
    drawBox(vp, [1.36, 1.38, -0.66], [0.025, 2.15, 0.025], palette.brand, { emissive: 0.72 });

    // Left Floating Wall Shelf (Books + Mini Succulent + Glowing 8-Bit Cube Lamp)
    drawBox(vp, [-1.92, 1.66, -0.54], [0.96, 0.045, 0.26], woodDark);
    drawBox(vp, [-2.26, 1.79, -0.54], [0.055, 0.22, 0.17], palette.brand);
    drawBox(vp, [-2.19, 1.78, -0.54], [0.05, 0.20, 0.17], palette.accent);
    drawBox(vp, [-2.12, 1.80, -0.54], [0.06, 0.24, 0.17], [0.35, 0.24, 0.45]);
    drawBox(vp, [-2.03, 1.77, -0.54], [0.05, 0.20, 0.17], heatsink, { rotZ: -0.24 });
    // Mini shelf succulent
    drawBox(vp, [-1.74, 1.74, -0.53], [0.11, 0.12, 0.11], [0.28, 0.29, 0.34]);
    drawBox(vp, [-1.74, 1.83, -0.53], [0.07, 0.09, 0.07], leafCol, { rotY: 0.4 });
    drawBox(vp, [-1.74, 1.85, -0.53], [0.05, 0.08, 0.05], leafBright, { rotY: 1.1 });
    // Glowing pixel cube lamp
    drawBox(vp, [-1.54, 1.75, -0.53], [0.11, 0.11, 0.11], palette.accent, { emissive: 0.95 });

    // Right Floating Wall Shelf (Framed Minimalist Poster + Retro Cartridge/Trophy)
    drawBox(vp, [1.92, 1.72, -0.54], [0.96, 0.045, 0.26], woodDark);
    // Framed art leaning on shelf
    drawBox(vp, [1.74, 1.98, -0.59], [0.40, 0.48, 0.03], bezel, { rotX: -0.08 });
    drawBox(vp, [1.74, 1.98, -0.57], [0.33, 0.41, 0.012], [0.10, 0.11, 0.16], { rotX: -0.08 });
    drawBox(vp, [1.74, 2.02, -0.562], [0.18, 0.18, 0.01], palette.brand, { rotX: -0.08, rotZ: 0.78, emissive: 0.65 });
    drawBox(vp, [1.74, 1.86, -0.562], [0.22, 0.025, 0.01], palette.accent, { rotX: -0.08, emissive: 0.55 });
    // Small decorative speaker/clock + plant on right shelf
    drawBox(vp, [2.16, 1.81, -0.52], [0.18, 0.14, 0.11], bezel);
    drawBox(vp, [2.16, 1.81, -0.46], [0.13, 0.05, 0.01], palette.brand, { emissive: 0.85 });

    // Tall Minimalist Corner RGB Floor Lamp (Back-Right)
    drawBox(vp, [2.66, -0.73, -0.44], [0.34, 0.04, 0.34], darkMetal, { rotY: 0.78 });
    drawBox(vp, [2.66, 0.54, -0.44], [0.045, 2.52, 0.045], bezel);
    drawBox(vp, [2.635, 0.56, -0.42], [0.022, 2.40, 0.022], palette.brand, { emissive: 1.05 });

    // Large Potted Floor Plant (Back-Left beside desk)
    drawBox(vp, [-2.42, -0.54, -0.14], [0.36, 0.44, 0.36], [0.18, 0.19, 0.24]);
    drawBox(vp, [-2.42, -0.33, -0.14], [0.30, 0.04, 0.30], [0.10, 0.08, 0.07]);
    const leafSpecs = [
      [-2.42, 0.06, -0.14, 0.08, 0.74, 0.025, 0.06, 0.1, 0.02, leafCol],
      [-2.50, 0.02, -0.10, 0.08, 0.64, 0.025, 0.14, 0.6, 0.22, leafBright],
      [-2.34, 0.04, -0.18, 0.08, 0.68, 0.025, -0.12, -0.5, -0.20, leafCol],
      [-2.46, -0.02, -0.22, 0.075, 0.56, 0.025, -0.18, 0.3, 0.18, leafBright],
      [-2.36, -0.02, -0.06, 0.075, 0.58, 0.025, 0.20, -0.4, -0.16, leafCol],
      [-2.42, -0.06, -0.08, 0.07, 0.48, 0.022, 0.28, 0.15, 0.08, leafBright]
    ];
    for (const lf of leafSpecs) {
      drawBox(vp, [lf[0], lf[1], lf[2]], [lf[3], lf[4], lf[5]], lf[9], { rotX: lf[6], rotY: lf[7], rotZ: lf[8] });
    }

    // 2. Desk (Tabletop + Steel Legs + Deskmat + Stereo Speakers + Coffee Mug)
    const hDesk = hoveredId === 'desk';
    drawBox(vp, [0, 0.34, 0], [3.6, 0.08, 1.15], woodDark, { highlight: hDesk });
    drawBox(vp, [-1.62, -0.22, -0.45], [0.08, 1.08, 0.08], darkMetal, { highlight: hDesk });
    drawBox(vp, [1.62, -0.22, -0.45], [0.08, 1.08, 0.08], darkMetal, { highlight: hDesk });
    drawBox(vp, [-1.62, -0.22, 0.45], [0.08, 1.08, 0.08], darkMetal, { highlight: hDesk });
    drawBox(vp, [1.62, -0.22, 0.45], [0.08, 1.08, 0.08], darkMetal, { highlight: hDesk });
    // Deskmat
    drawBox(vp, [-0.05, 0.386, 0.16], [1.55, 0.014, 0.58], [0.08, 0.09, 0.13], { highlight: hDesk });
    // Symmetric stereo speakers flanking the ultrawide monitor
    drawBox(vp, [-0.94, 0.50, -0.22], [0.15, 0.23, 0.17], [0.14, 0.13, 0.15], { highlight: hDesk });
    drawBox(vp, [-0.94, 0.42, -0.13], [0.02, 0.02, 0.01], palette.brand, { emissive: 0.9 });
    drawBox(vp, [0.94, 0.50, -0.22], [0.15, 0.23, 0.17], [0.14, 0.13, 0.15], { highlight: hDesk });
    drawBox(vp, [0.94, 0.42, -0.13], [0.02, 0.02, 0.01], palette.brand, { emissive: 0.9 });
    // Coffee mug on right side of desk (steam rendered in alpha pass)
    drawBox(vp, [0.80, 0.445, 0.28], [0.09, 0.12, 0.09], [0.85, 0.87, 0.92], { highlight: hDesk });
    drawBox(vp, [0.855, 0.445, 0.28], [0.03, 0.065, 0.022], [0.85, 0.87, 0.92], { highlight: hDesk });
    drawBox(vp, [0.80, 0.506, 0.28], [0.07, 0.008, 0.07], [0.18, 0.11, 0.07]);

    // 3. Clickable Mechanical Keyboard (Redragon Horus Pro — Low-Profile Wireless Full/Numpad!)
    const hKb = hoveredId === 'keyboard';
    drawBox(vp, [-0.15, 0.405, 0.18], [0.76, 0.026, 0.25], bezel, { highlight: hKb }); // slim aluminum deck
    // Main low-profile keycap deck + Numpad block
    drawBox(vp, [-0.23, 0.425, 0.18], [0.50, 0.016, 0.19], keyCol, { highlight: hKb });
    drawBox(vp, [0.12, 0.425, 0.18], [0.14, 0.016, 0.19], keyCol, { highlight: hKb });
    // Signature Redragon Horus Pro top-right volume roller + Esc + NumLock LED
    drawBox(vp, [0.16, 0.428, 0.085], [0.07, 0.022, 0.026], heatsink, { highlight: hKb }); // metal volume roller
    drawBox(vp, [-0.45, 0.431, 0.11], [0.045, 0.016, 0.04], palette.brand, { emissive: 0.65 });
    drawBox(vp, [0.09, 0.431, 0.085], [0.022, 0.010, 0.012], palette.accent, { emissive: 0.95 });

    // 4. Clickable Mouse (Logitech G502 X LIGHTSPEED)
    const hMouse = hoveredId === 'mouse';
    drawBox(vp, [0.46, 0.41, 0.19], [0.13, 0.044, 0.22], bezel, { highlight: hMouse });
    drawBox(vp, [0.46, 0.434, 0.14], [0.024, 0.016, 0.045], heatsink, { highlight: hMouse });
    drawBox(vp, [0.40, 0.418, 0.18], [0.018, 0.018, 0.09], palette.brand, { emissive: 0.5 });

    // 4b. Clickable DUAL HEADSET STAND (Logitech G733 RGB + QCY H3S ANC!)
    const hHead = hoveredId === 'headsets';
    const hx = -1.06;
    const hz = 0.22;
    // Heavy octagonal base + glowing rim
    drawBox(vp, [hx, 0.396, hz], [0.24, 0.028, 0.24], darkMetal, { rotY: 0.35, highlight: hHead });
    drawBox(vp, [hx, 0.396, hz], [0.24, 0.028, 0.24], darkMetal, { rotY: 1.14, highlight: hHead });
    drawBox(vp, [hx, 0.414, hz], [0.17, 0.014, 0.17], bezel, { rotY: 0.35, highlight: hHead });
    drawBox(vp, [hx, 0.386, hz], [0.248, 0.008, 0.248], palette.accent, { rotY: 0.35, emissive: 0.65 });
    // Central vertical post + Dual T-bar hanger arms (front-left for G733, back-right for QCY H3S)
    drawBox(vp, [hx, 0.625, hz], [0.036, 0.43, 0.036], darkMetal, { highlight: hHead });
    drawBox(vp, [hx, 0.835, hz], [0.046, 0.028, 0.26], heatsink, { rotY: 0.22, highlight: hHead });

    // Helper to draw a sculpted headset hanging along Z offset on the dual stand
    const drawHeadset = (cxH, czH, cupCol, glowRing, glowColor) => {
      // Curved headband arch (5 angled segments)
      drawBox(vp, [cxH, 0.858, czH], [0.14, 0.026, 0.044], cupCol, { highlight: hHead });
      drawBox(vp, [cxH - 0.088, 0.822, czH], [0.075, 0.024, 0.040], cupCol, { rotZ: 0.72, highlight: hHead });
      drawBox(vp, [cxH + 0.088, 0.822, czH], [0.075, 0.024, 0.040], cupCol, { rotZ: -0.72, highlight: hHead });
      drawBox(vp, [cxH - 0.118, 0.745, czH], [0.024, 0.11, 0.036], cupCol, { rotZ: 0.14, highlight: hHead });
      drawBox(vp, [cxH + 0.118, 0.745, czH], [0.024, 0.11, 0.036], cupCol, { rotZ: -0.14, highlight: hHead });
      // Left & Right Earcups + Cushions
      drawBox(vp, [cxH - 0.112, 0.655, czH], [0.054, 0.125, 0.105], cupCol, { highlight: hHead });
      drawBox(vp, [cxH - 0.082, 0.655, czH], [0.020, 0.110, 0.092], [0.16, 0.17, 0.22], { highlight: hHead });
      drawBox(vp, [cxH + 0.112, 0.655, czH], [0.054, 0.125, 0.105], cupCol, { highlight: hHead });
      drawBox(vp, [cxH + 0.082, 0.655, czH], [0.020, 0.110, 0.092], [0.16, 0.17, 0.22], { highlight: hHead });
      if (glowRing) {
        // Logitech G733 signature glowing LED earcup rings!
        drawRing(vp, [cxH + 0.142, 0.655, czH], 0.036, 0.011, 0.012, 10, 'YZ', glowColor, 1.15);
        drawRing(vp, [cxH - 0.142, 0.655, czH], 0.036, 0.011, 0.012, 10, 'YZ', glowColor, 1.15);
        // Suspension strap under G733 headband
        drawBox(vp, [cxH, 0.822, czH], [0.12, 0.012, 0.036], glowColor, { emissive: 0.45 });
      } else {
        // QCY H3S silver metallic yokes + Bluetooth status LED dot
        drawBox(vp, [cxH - 0.118, 0.715, czH], [0.028, 0.022, 0.044], heatsink, { highlight: hHead });
        drawBox(vp, [cxH + 0.118, 0.715, czH], [0.028, 0.022, 0.044], heatsink, { highlight: hHead });
        drawBox(vp, [cxH + 0.142, 0.625, czH + 0.028], [0.010, 0.014, 0.014], glowColor, { emissive: 1.0 });
      }
    };
    // Headset 1 (Front arm): Logitech G733 LIGHTSPEED (with glowing LED earcup rings)
    drawHeadset(hx + 0.02, hz + 0.095, bezel, true, palette.accent);
    // Headset 2 (Back arm): QCY H3S ANC Bluetooth (matte dark + silver yokes)
    drawHeadset(hx - 0.02, hz - 0.095, [0.12, 0.13, 0.17], false, palette.brand);

    // 4c. Clickable GAMING CHAIR (XT Racer — pushed slightly right-front & angled naturally!)
    const hChair = hoveredId === 'chair';
    const chX = 1.20;
    const chZ = 1.38;
    const chYaw = 0.58; // angled inward toward the ultrawide monitor (clear of desk/mouse view!)
    const cosC = Math.cos(chYaw);
    const sinC = Math.sin(chYaw);
    const drawChairPart = (lx, ly, lz, sx, sy, sz, col, opts = {}) => {
      const wx = chX + lx * cosC + lz * sinC;
      const wz = chZ - lx * sinC + lz * cosC;
      drawBox(vp, [wx, ly, wz], [sx, sy, sz], col, {
        ...opts,
        rotY: chYaw + (opts.rotY || 0),
        highlight: hChair
      });
    };
    // 5-star metal wheelbase + caster wheels touching floor (-0.75)
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const rx = Math.sin(a) * 0.18;
      const rz = Math.cos(a) * 0.18;
      drawChairPart(rx, -0.68, rz, 0.055, 0.038, 0.34, darkMetal, { rotY: a });
      drawChairPart(Math.sin(a) * 0.33, -0.73, Math.cos(a) * 0.33, 0.055, 0.06, 0.055, bezel, { rotY: a });
    }
    // Hydraulic gas-lift piston + tilt mechanism
    drawChairPart(0, -0.44, 0, 0.08, 0.48, 0.08, darkMetal);
    drawChairPart(0, -0.22, 0.02, 0.24, 0.07, 0.24, bezel);
    // Racing seat cushion + raised side bolsters
    drawChairPart(0, -0.14, 0.0, 0.50, 0.10, 0.50, bezel);
    drawChairPart(-0.24, -0.10, 0.02, 0.09, 0.11, 0.48, [0.13, 0.14, 0.19]);
    drawChairPart(0.24, -0.10, 0.02, 0.09, 0.11, 0.48, [0.13, 0.14, 0.19]);
    drawChairPart(-0.24, -0.055, 0.02, 0.03, 0.024, 0.44, palette.brand, { emissive: 0.32 });
    drawChairPart(0.24, -0.055, 0.02, 0.03, 0.024, 0.44, palette.brand, { emissive: 0.32 });
    // Dual 4D Armrests
    drawChairPart(-0.31, 0.02, 0.02, 0.045, 0.28, 0.05, darkMetal);
    drawChairPart(-0.31, 0.17, -0.01, 0.09, 0.036, 0.30, bezel);
    drawChairPart(0.31, 0.02, 0.02, 0.045, 0.28, 0.05, darkMetal);
    drawChairPart(0.31, 0.17, -0.01, 0.09, 0.036, 0.30, bezel);
    // Tall sculpted XT Racer Backrest + side wings + lumbar & headrest pillows
    drawChairPart(0, 0.34, 0.26, 0.44, 0.88, 0.09, bezel, { rotX: 0.12 });
    drawChairPart(-0.22, 0.32, 0.23, 0.095, 0.78, 0.11, [0.13, 0.14, 0.19], { rotX: 0.12, rotY: 0.22 });
    drawChairPart(0.22, 0.32, 0.23, 0.095, 0.78, 0.11, [0.13, 0.14, 0.19], { rotX: 0.12, rotY: -0.22 });
    // Racing accent stripes & headrest crown
    drawChairPart(-0.18, 0.34, 0.20, 0.028, 0.72, 0.03, palette.brand, { rotX: 0.12, emissive: 0.38 });
    drawChairPart(0.18, 0.34, 0.20, 0.028, 0.72, 0.03, palette.brand, { rotX: 0.12, emissive: 0.38 });
    drawChairPart(0, 0.82, 0.31, 0.28, 0.15, 0.09, bezel, { rotX: 0.12 }); // upper headrest top
    // Lumbar support pillow + neck pillow
    drawChairPart(0, 0.06, 0.17, 0.32, 0.15, 0.075, [0.15, 0.16, 0.22], { rotX: 0.12 });
    drawChairPart(0, 0.67, 0.23, 0.25, 0.12, 0.068, [0.15, 0.16, 0.22], { rotX: 0.12 });
    drawChairPart(0, 0.67, 0.195, 0.14, 0.02, 0.01, palette.brand, { rotX: 0.12, emissive: 0.55 });

    // 5. Ultrawide Monitor (3440x1440) + Lightbar + Logitech C920 PRO HD Webcam!
    const hUw = hoveredId === 'ultrawide';
    drawBox(vp, [0, 0.56, -0.32], [0.1, 0.42, 0.08], darkMetal, { highlight: hUw });
    drawBox(vp, [0, 0.39, -0.28], [0.46, 0.025, 0.26], darkMetal, { highlight: hUw });
    drawBox(vp, [0, 0.90, -0.24], [1.84, 0.68, 0.06], bezel, { highlight: hUw });
    drawBox(vp, [0, 0.90, -0.205], [1.76, 0.60, 0.012], palette.surface, { screenMode: 1 });
    // Monitor lightbar + Logitech C920 Webcam on top bezel
    drawBox(vp, [0, 1.252, -0.21], [0.76, 0.024, 0.04], darkMetal, { highlight: hUw });
    drawBox(vp, [0, 1.238, -0.198], [0.72, 0.008, 0.012], [0.98, 0.93, 0.82], { emissive: 0.75 });
    drawBox(vp, [0, 1.28, -0.22], [0.19, 0.048, 0.048], bezel, { highlight: hUw });
    drawBox(vp, [0, 1.28, -0.192], [0.032, 0.032, 0.01], palette.accent, { emissive: 0.65 });

    // 6. Overhead TV (Mounted above Ultrawide)
    const hTv = hoveredId === 'tv';
    drawBox(vp, [0, 1.88, -0.52], [0.36, 0.24, 0.32], darkMetal, { highlight: hTv });
    drawBox(vp, [0, 1.88, -0.34], [2.04, 0.96, 0.08], bezel, { highlight: hTv });
    drawBox(vp, [0, 1.88, -0.295], [1.94, 0.86, 0.012], palette.surface, { screenMode: 2 });
    drawBox(vp, [0.82, 1.43, -0.29], [0.05, 0.015, 0.015], palette.brand, { emissive: 0.9 });

    // 7. HOLLOW-GLASS PC RIG (Right side — ASUS TUF B760M, i5-13400F AIO Ring+Tubes,
    //    Glowing DDR5 RAM, Rear Exhaust Ring Fan, RTX 4070 SUPER GPU, PSU Shroud!)
    const hPc = hoveredId === 'pc';
    const cx = 1.42; // PC center X (width 0.56 -> x: 1.14..1.70, z: -0.45..+0.35, y: 0.38..1.32)

    // Case feet
    drawBox(vp, [cx - 0.20, 0.39, -0.34], [0.08, 0.03, 0.08], bezel);
    drawBox(vp, [cx + 0.20, 0.39, -0.34], [0.08, 0.03, 0.08], bezel);
    drawBox(vp, [cx - 0.20, 0.39, 0.24], [0.08, 0.03, 0.08], bezel);
    drawBox(vp, [cx + 0.20, 0.39, 0.24], [0.08, 0.03, 0.08], bezel);

    // Bottom PSU Shroud (enclosed chamber at bottom of case)
    drawBox(vp, [cx, 0.49, -0.05], [0.56, 0.18, 0.80], chassisMetal, { highlight: hPc });
    // Right solid panel (motherboard tray wall)
    drawBox(vp, [cx + 0.27, 0.86, -0.05], [0.04, 0.92, 0.80], chassisMetal, { highlight: hPc });
    // Rear panel
    drawBox(vp, [cx, 0.86, -0.44], [0.56, 0.92, 0.04], chassisMetal, { highlight: hPc });
    // Top panel + radiator housing
    drawBox(vp, [cx, 1.31, -0.05], [0.56, 0.05, 0.80], chassisMetal, { highlight: hPc });
    drawBox(vp, [cx - 0.02, 1.26, -0.03], [0.28, 0.05, 0.56], darkMetal); // top AIO radiator
    // Front solid/mesh pillar + subtle top/bottom glass frame rails
    drawBox(vp, [cx, 0.86, 0.34], [0.56, 0.92, 0.04], chassisMetal, { highlight: hPc });
    drawBox(vp, [cx - 0.27, 1.29, -0.05], [0.03, 0.05, 0.80], bezel);
    drawBox(vp, [cx - 0.27, 0.58, -0.05], [0.03, 0.03, 0.80], bezel);

    // 3 subtle glowing front intake accents (+Z face)
    const fanSpin = t * 5.0;
    [0.64, 0.88, 1.12].forEach((fy) => {
      drawBox(vp, [cx, fy, 0.365], [0.20, 0.20, 0.012], bezel);
      drawBox(vp, [cx, fy, 0.372], [0.16, 0.026, 0.01], palette.brand, { rotZ: fanSpin, emissive: 0.7 });
      drawBox(vp, [cx, fy, 0.372], [0.16, 0.026, 0.01], palette.brand, { rotZ: fanSpin + Math.PI / 2, emissive: 0.7 });
    });

    // --- PC INTERIOR COMPONENTS (Visible through the left glass!) ---
    // Motherboard PCB (ASUS TUF GAMING B760M-PLUS WIFI II)
    drawBox(vp, [cx + 0.22, 0.92, -0.04], [0.025, 0.56, 0.54], pcbDark);
    // Motherboard VRM Heatsinks + Rear I/O Cover + Chipset Heatsink
    drawBox(vp, [cx + 0.19, 0.99, -0.24], [0.05, 0.26, 0.09], heatsink); // rear I/O shroud
    drawBox(vp, [cx + 0.19, 1.14, -0.06], [0.045, 0.06, 0.24], heatsink); // top VRM heatsink
    drawBox(vp, [cx + 0.20, 0.72, 0.11], [0.03, 0.10, 0.12], heatsink); // B760 chipset heatsink

    // CPU AIO Waterblock + Glowing LED Ring (center of motherboard)
    const cpuPos = [cx + 0.16, 0.98, -0.06];
    drawBox(vp, [cx + 0.19, 0.98, -0.06], [0.07, 0.12, 0.12], bezel);
    drawRing(vp, [cpuPos[0] - 0.01, cpuPos[1], cpuPos[2]], 0.052, 0.016, 0.018, 12, 'YZ', palette.brand, 1.15);

    // 2 Angled AIO Coolant Tubes curving from CPU block up to the top radiator!
    drawBox(vp, [cx + 0.10, 1.11, 0.05], [0.022, 0.022, 0.34], [0.14, 0.15, 0.19], { rotX: -0.68, rotY: 0.18 });
    drawBox(vp, [cx + 0.06, 1.12, 0.07], [0.022, 0.022, 0.35], [0.14, 0.15, 0.19], { rotX: -0.64, rotY: 0.12 });

    // Glowing DDR5 RAM Sticks (2 bright vertical RGB bars next to CPU!)
    drawBox(vp, [cx + 0.18, 0.98, 0.09], [0.045, 0.20, 0.022], palette.brand, { emissive: 1.05 });
    drawBox(vp, [cx + 0.18, 0.98, 0.135], [0.045, 0.20, 0.022], palette.brand, { emissive: 1.05 });

    // Rear Exhaust Ring Fan (inner rear wall, facing +Z — visible through glass just like the photo!)
    const rearFanPos = [cx - 0.02, 1.01, -0.39];
    drawRing(vp, rearFanPos, 0.10, 0.022, 0.022, 14, 'XY', palette.brand, 1.05);
    drawBox(vp, rearFanPos, [0.17, 0.022, 0.016], darkMetal, { rotZ: -fanSpin });
    drawBox(vp, rearFanPos, [0.17, 0.022, 0.016], darkMetal, { rotZ: -fanSpin + Math.PI / 2 });

    // NVIDIA GeForce RTX 4070 SUPER (Horizontal GPU with glowing side LED bar!)
    drawBox(vp, [cx + 0.04, 0.74, -0.05], [0.34, 0.088, 0.50], [0.12, 0.13, 0.17]); // main GPU shroud
    drawBox(vp, [cx + 0.04, 0.788, -0.05], [0.34, 0.012, 0.50], heatsink); // metal backplate
    drawBox(vp, [cx - 0.135, 0.742, -0.05], [0.014, 0.024, 0.38], palette.brand, { emissive: 1.25 }); // bright side LED bar!
    drawBox(vp, [cx - 0.08, 0.66, 0.08], [0.032, 0.11, 0.04], bezel); // 12VHPWR GPU cable

    // 8. Vertical Homelab Mini PC (Blackview MP100 Pro — UmbrelOS + 3x 1TB External USB HDDs!)
    const hSrv = hoveredId === 'server';
    drawBox(vp, [-1.46, 0.40, -0.18], [0.24, 0.04, 0.34], darkMetal, { highlight: hSrv });
    drawBox(vp, [-1.46, 0.74, -0.18], [0.16, 0.64, 0.30], [0.13, 0.15, 0.21], { highlight: hSrv });
    for (let i = 0; i < 4; i++) {
      drawBox(vp, [-1.375, 0.54 + i * 0.11, -0.18], [0.01, 0.028, 0.21], bezel);
    }
    const pulse = 0.55 + 0.45 * Math.sin(t * 4.0);
    drawBox(vp, [-1.46, 0.95, -0.025], [0.08, 0.024, 0.01], palette.brand, { emissive: 0.7 + 0.5 * pulse });
    drawBox(vp, [-1.46, 0.89, -0.025], [0.08, 0.018, 0.01], palette.accent, { emissive: 0.5 + 0.4 * Math.cos(t * 6.5) });
    // 3 stacked external 1TB USB HDDs (Seagate + A-DATA + Samsung) right beside Blackview MP100 Pro!
    for (let d = 0; d < 3; d++) {
      const dy = 0.415 + d * 0.062;
      drawBox(vp, [-1.64, dy, -0.20], [0.14, 0.046, 0.24], [0.09 + d * 0.015, 0.10, 0.14], { highlight: hSrv });
      drawBox(vp, [-1.64, dy, -0.075], [0.024, 0.012, 0.01], d === 1 ? palette.accent : palette.brand, {
        emissive: 0.55 + 0.4 * Math.sin(t * (5.0 + d * 1.7))
      });
    }

    // 8b. Clickable UPS / Nobreak (SVC V-1500-LCD-EU 1500VA 900W — Under desk, left side below Mini PC!)
    const hUps = hoveredId === 'ups';
    const ux = -1.34;
    const uz = -0.14;
    // Main matte-black UPS tower body + front glossy bezel
    drawBox(vp, [ux, -0.50, uz], [0.24, 0.48, 0.54], chassisMetal, { highlight: hUps });
    drawBox(vp, [ux, -0.50, uz + 0.272], [0.22, 0.46, 0.014], bezel, { highlight: hUps });
    // Backlit LCD Status Display (upper front) + voltage/battery indicator bars
    drawBox(vp, [ux, -0.37, uz + 0.281], [0.13, 0.095, 0.008], [0.10, 0.48, 0.88], { emissive: 0.92, highlight: hUps });
    drawBox(vp, [ux - 0.032, -0.365, uz + 0.286], [0.04, 0.016, 0.005], [0.88, 0.96, 1.0], { emissive: 1.0 });
    drawBox(vp, [ux + 0.032, -0.375, uz + 0.286], [0.04, 0.032, 0.005], palette.brand, { emissive: 0.95 });
    // Power button + glowing status LED right below LCD
    drawBox(vp, [ux, -0.455, uz + 0.282], [0.034, 0.034, 0.010], darkMetal, { highlight: hUps });
    drawBox(vp, [ux, -0.455, uz + 0.288], [0.016, 0.016, 0.006], palette.brand, { emissive: 0.95 });
    // Front lower intake vent ribs
    for (let v = 0; v < 4; v++) {
      drawBox(vp, [ux, -0.54 - v * 0.038, uz + 0.280], [0.16, 0.014, 0.008], darkMetal, { highlight: hUps });
    }

    // 9. Transparent Alpha Pass (Tempered Glass Side Panel + Rising Coffee Steam)
    gl.depthMask(false);
    drawBox(vp, [cx - 0.275, 0.94, -0.05], [0.012, 0.70, 0.74], palette.accent, { alpha: 0.12, emissive: 0.1, highlight: hPc });
    const steam1 = (t * 0.45) % 1;
    const steam2 = (t * 0.45 + 0.5) % 1;
    drawBox(vp, [0.79, 0.53 + steam1 * 0.14, 0.28], [0.018, 0.018, 0.018], [0.9, 0.92, 0.96], { alpha: (1 - steam1) * 0.55, emissive: 0.35 });
    drawBox(vp, [0.81, 0.53 + steam2 * 0.14, 0.27], [0.016, 0.016, 0.016], [0.9, 0.92, 0.96], { alpha: (1 - steam2) * 0.55, emissive: 0.35 });
    gl.depthMask(true);
  }

  function render(now) {
    if (!visible) {
      rafId = null;
      return;
    }
    rafId = requestAnimationFrame(render);
    renderFrame(now);
  }

  function applyPreset(name) {
    const p = CAMERA_PRESETS[name];
    if (!p) return;
    goal.yaw = p.yaw;
    goal.pitch = p.pitch;
    goal.dist = p.dist;
    goal.target = [...p.target];
    autoOrbit = false;
  }

  // Pointer Orbit + Pinch-to-Zoom + Double-Tap Reset + Click-to-Inspect
  const activePointers = new Map();
  let dragging = false;
  let wasPinching = false;
  let lastPinchDist = 0;
  let downPos = { x: 0, y: 0 };
  let lastPos = { x: 0, y: 0 };
  let lastTapTime = 0;
  let lastTapPos = { x: 0, y: 0 };

  function getPinchDistance() {
    const pts = [...activePointers.values()];
    if (pts.length < 2) return 0;
    return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
  }

  canvas.addEventListener('pointerdown', (e) => {
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    canvas.setPointerCapture?.(e.pointerId);

    if (activePointers.size === 1) {
      dragging = true;
      wasPinching = false;
      downPos = { x: e.clientX, y: e.clientY };
      lastPos = { x: e.clientX, y: e.clientY };
    } else if (activePointers.size === 2) {
      dragging = false;
      wasPinching = true;
      lastPinchDist = getPinchDistance();
      if (typeof onUserInteract === 'function') onUserInteract();
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }

    if (activePointers.size >= 2) {
      const dist = getPinchDistance();
      if (lastPinchDist > 0 && dist > 0) {
        const delta = lastPinchDist - dist;
        goal.dist = Math.max(1.5, Math.min(7.5, goal.dist + delta * 0.012));
        autoOrbit = false;
      }
      lastPinchDist = dist;
      return;
    }

    if (dragging) {
      const dx = e.clientX - lastPos.x;
      const dy = e.clientY - lastPos.y;
      lastPos = { x: e.clientX, y: e.clientY };
      if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
        if (typeof onUserInteract === 'function') onUserInteract();
      }
      goal.yaw -= dx * 0.008;
      goal.pitch = Math.max(-0.08, Math.min(1.15, goal.pitch + dy * 0.006));
      autoOrbit = false;
      return;
    }

    const hit = pickAt(e.clientX, e.clientY);
    if (hit !== hoveredId) {
      hoveredId = hit;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
      if (typeof onHoverChange === 'function') onHoverChange(hit);
    }
  });

  function handlePointerEnd(e, isCancel) {
    activePointers.delete(e.pointerId);

    if (activePointers.size < 2) {
      lastPinchDist = 0;
    }

    if (activePointers.size === 1) {
      const [remaining] = activePointers.values();
      lastPos = { x: remaining.x, y: remaining.y };
      dragging = true;
      return;
    }

    if (activePointers.size === 0) {
      const shouldSelect = !isCancel && dragging && !wasPinching;
      dragging = false;
      wasPinching = false;
      if (shouldSelect) {
        const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
        if (moved < 6) {
          const now = performance.now();
          const tapDist = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
          if (e.pointerType === 'touch' && now - lastTapTime < 300 && tapDist < 24) {
            lastTapTime = 0;
            applyPreset('room');
            if (typeof onReset === 'function') onReset();
            return;
          }
          lastTapTime = now;
          lastTapPos = { x: e.clientX, y: e.clientY };
          const hit = pickAt(e.clientX, e.clientY);
          if (hit && typeof onSelectItem === 'function') {
            onSelectItem(hit);
          }
        }
      }
    }
  }

  canvas.addEventListener('pointerup', (e) => handlePointerEnd(e, false));
  canvas.addEventListener('pointercancel', (e) => handlePointerEnd(e, true));

  canvas.addEventListener('dblclick', () => {
    applyPreset('room');
    if (typeof onReset === 'function') onReset();
  });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    goal.dist = Math.max(1.5, Math.min(7.5, goal.dist + e.deltaY * 0.003));
    if (typeof onUserInteract === 'function') onUserInteract();
  }, { passive: false });

  const visObs = new IntersectionObserver((entries) => {
    visible = Boolean(entries[0]?.isIntersecting);
    if (visible && !rafId) {
      fpsStamp = performance.now();
      frames = 0;
      rafId = requestAnimationFrame(render);
    }
  }, { threshold: 0.05 });
  visObs.observe(canvas);

  rafId = requestAnimationFrame(render);

  const LIGHT_MODES = ['theme', 'rainbow', 'neon', 'studio'];

  return {
    setView(name) {
      applyPreset(name);
    },
    resetView() {
      applyPreset('room');
    },
    zoomBy(delta) {
      goal.dist = Math.max(1.5, Math.min(7.5, goal.dist + delta));
    },
    setOrbit(enabled) {
      autoOrbit = Boolean(enabled);
      return autoOrbit;
    },
    isOrbiting() {
      return autoOrbit;
    },
    cycleLightMode() {
      const idx = (LIGHT_MODES.indexOf(lightMode) + 1) % LIGHT_MODES.length;
      lightMode = LIGHT_MODES[idx];
      applyLightMode(performance.now() * 0.001);
      return lightMode;
    },
    getLightMode() {
      return lightMode;
    },
    capturePng() {
      renderFrame(performance.now());
      return canvas.toDataURL('image/png');
    },
    refreshTheme() {
      readThemePalette();
    }
  };
}
