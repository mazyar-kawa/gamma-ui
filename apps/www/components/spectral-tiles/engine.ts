/**
 * Spectral Tiles — framework-agnostic WebGL2 engine.
 * Frosted glass tiles lit from below. Each tile is a rigid slab: tiles near the cursor
 * pivot on their centre to face it, fading with distance.
 */

export type RGB = [number, number, number]

export interface SpectralTilesColors {
  /** Page / void colour behind everything. */
  background: string
  /** Darkest tint inside unlit glass. */
  deep: string
  /** Main glow colour of the light passing through the glass. */
  glow: string
  /** Lighter tint used for bevels and sheen. */
  highlight: string
  /** Hottest core colour at the brightest edges. */
  hot: string
}

export interface SpectralTilesLight {
  /** Grid coordinates. Integers sit exactly under a crossing of the gaps. */
  x: number
  y: number
  /** Relative strength, ~0.3–1.3. Default 1. */
  intensity?: number
}

export interface SpectralTilesHover {
  /** How far the edge facing the cursor dips (world units). Negative tilts away instead. */
  lift: number
  /** Hover radius; 1 ≈ 4.5 tiles. */
  spread: number
  /** How fast the hovered tile eases into its tilt (per second). Lower = slower. */
  stiffness: number
  /** How fast a tile eases back flat after the cursor leaves (per second). Lower = slower. */
  damping: number
  /** Extra light on raised tiles. */
  glow: number
  /** Clicking/tapping pushes the tile down like a key. */
  pressOnClick: boolean
  /** Ripple strength on the lift dome (0 = smooth hill). */
  wobble?: number
  /** How fast ripples travel along the curve. */
  wobbleSpeed?: number
  /** Lift on the four cardinal neighbour tiles (0–1). */
  neighborLift?: number
}

export interface SpectralTilesOptions {
  colors: SpectralTilesColors
  /** Overall brightness multiplier. */
  intensity: number
  /** Animation speed multiplier (0 freezes the drift). */
  speed: number
  /** Bigger number = bigger tiles. */
  tileSize: number
  /** Half-gap between tiles in tile units (0.02–0.1). */
  gap: number
  /** Corner radius in tile units (0–0.3). */
  radius: number
  /** Slab thickness in world units. */
  thickness: number
  /** Light sources under the grid. Up to 8. */
  lights: SpectralTilesLight[]
  /** How far each light wanders, in tiles. */
  drift: number
  /** How quickly light fades with distance (higher = tighter pools). */
  falloff: number
  /** How much the lights follow the pointer (0 = none). */
  mouseInfluence: number
  /** Hover behaviour, or false to disable. */
  hover: SpectralTilesHover | false
  /** "light" tints a pale surface (use with LIGHT_PRESETS) instead of glowing out of black. */
  mode: "dark" | "light"
  /** Cap on device pixel ratio for performance. */
  maxDpr: number
  paused: boolean
}

export const PRESETS: Record<string, SpectralTilesColors> = {
  spectral: {
    background: "#08090b",
    deep: "#050b29",
    glow: "#1a38e6",
    highlight: "#9ebdff",
    hot: "#f2f7ff",
  },
  violet: {
    background: "#09080c",
    deep: "#12062a",
    glow: "#6a2cf0",
    highlight: "#c7a8ff",
    hot: "#fbf4ff",
  },
  emerald: {
    background: "#070a09",
    deep: "#03170f",
    glow: "#10b981",
    highlight: "#9ff5d2",
    hot: "#f0fff8",
  },
  ember: {
    background: "#0b0807",
    deep: "#1f0904",
    glow: "#f2541b",
    highlight: "#ffbf94",
    hot: "#fff6ee",
  },
  ice: {
    background: "#07090b",
    deep: "#04141c",
    glow: "#22b8f0",
    highlight: "#a9e8ff",
    hot: "#f4fdff",
  },
  rose: {
    background: "#0b0709",
    deep: "#1e0612",
    glow: "#e8337a",
    highlight: "#ffb0cf",
    hot: "#fff3f8",
  },
}

/** Light-mode counterparts: `deep` is the unlit tile surface, `background` the page. */
export const LIGHT_PRESETS: Record<keyof typeof PRESETS, SpectralTilesColors> =
  {
    spectral: {
      background: "#f6f7fa",
      deep: "#eef1f7",
      glow: "#2f55f0",
      highlight: "#7d9bff",
      hot: "#ffffff",
    },
    violet: {
      background: "#f7f6fa",
      deep: "#f1eef8",
      glow: "#6a2cf0",
      highlight: "#a785ff",
      hot: "#ffffff",
    },
    emerald: {
      background: "#f5f9f7",
      deep: "#ecf5f0",
      glow: "#0e9f6e",
      highlight: "#5fd9a8",
      hot: "#ffffff",
    },
    ember: {
      background: "#faf7f5",
      deep: "#f7efea",
      glow: "#e5480f",
      highlight: "#ff9a63",
      hot: "#ffffff",
    },
    ice: {
      background: "#f5f8fa",
      deep: "#ebf3f7",
      glow: "#0e9bd6",
      highlight: "#6fd2ff",
      hot: "#ffffff",
    },
    rose: {
      background: "#faf6f8",
      deep: "#f7edf2",
      glow: "#d81e67",
      highlight: "#ff86b6",
      hot: "#ffffff",
    },
  }

export const DEFAULT_OPTIONS: SpectralTilesOptions = {
  colors: PRESETS.spectral,
  intensity: 1,
  speed: 1,
  tileSize: 1,
  gap: 0.045,
  radius: 0.1,
  thickness: 0.075,
  lights: [
    { x: 0, y: 0, intensity: 1.15 },
    { x: 2, y: 0, intensity: 1.0 },
    { x: 1, y: -2, intensity: 1.15 },
    { x: -0.25, y: -1.85, intensity: 0.95 },
    { x: 2.5, y: 0.65, intensity: 0.6 },
  ],
  drift: 0.18,
  falloff: 2.9,
  mouseInfluence: 0.25,
  hover: {
    lift: 0.065,
    spread: 0.9,
    stiffness: 7,
    damping: 4.5,
    glow: 1.1,
    pressOnClick: true,
    wobble: 0,
    wobbleSpeed: 14,
  },
  mode: "dark",
  maxDpr: 2,
  paused: false,
}

const MAX_LIGHTS = 8
const TILES = 32
const HALF_T = TILES / 2
/** Per-frame (60fps) lerp of the cursor and the tilt toward it. */
const POINTER_LERP = 0.12
/** Hover radius in tiles at `spread: 1`. */
const HOVER_RADIUS_TILES = 4.5

// Camera / grid fit (matched against the reference recording)
const PITCH = 0.80212573
const FOCAL = 2.0016662
const YAW = -3.92834255
const BASE_CELL = 0.78415858
const OFFSET: [number, number] = [-3.84061706, 2.83603087]
const CAM_H = 3.2

const VERT = `#version 300 es
in vec2 a;
void main(){ gl_Position = vec4(a, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
out vec4 outColor;

uniform vec2  uRes;
uniform float uTime;
uniform vec2  uMouse;
uniform sampler2D uHeights;
uniform float uMaxH;

uniform vec3  uBg, uDeep, uBlue, uPale, uWhite;
uniform float uIntensity, uCell, uGap, uRadius, uThick, uFalloff, uDrift, uMouseInf, uHoverGlow, uLiftRef, uLightMode;
uniform vec3  uLights[${MAX_LIGHTS}];
uniform int   uLightCount;

const float PITCH = ${PITCH.toFixed(6)};
const float FOCAL = ${FOCAL.toFixed(6)};
const float YAW   = ${YAW.toFixed(6)};
const vec2  OFF   = vec2(${OFFSET[0].toFixed(6)}, ${OFFSET[1].toFixed(6)});
const float CAMH  = ${CAM_H.toFixed(2)};
const int TILES = ${TILES};
const int TILE_HALF = ${HALF_T};

mat2 rot(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}

float tileSDF(vec2 q){
  vec2 l = fract(q) - 0.5;
  vec2 b = vec2(0.5 - uGap - uRadius);
  vec2 d = abs(l) - b;
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - uRadius;
}
vec2 tileGrad(vec2 q){
  vec2 e = vec2(0.002, 0.0);
  return normalize(vec2(tileSDF(q+e.xy) - tileSDF(q-e.xy), tileSDF(q+e.yx) - tileSDF(q-e.yx)) + 1e-5);
}
// each tile is a rigid plane: r = centre offset, g/b = slope along x/y
float heightAt(vec2 q){
  ivec2 id = ivec2(floor(q)) + TILE_HALF;
  if (id.x < 0 || id.y < 0 || id.x >= TILES || id.y >= TILES) return 0.0;
  vec3 s = texelFetch(uHeights, id, 0).rgb;
  return s.r + dot(s.gb, fract(q) - 0.5);
}
vec2 tileSlope(vec2 q){
  ivec2 id = ivec2(floor(q)) + TILE_HALF;
  if (id.x < 0 || id.y < 0 || id.x >= TILES || id.y >= TILES) return vec2(0.0);
  return texelFetch(uHeights, id, 0).gb;
}

vec2 lightXY(int i, float t){
  vec3 L = uLights[i];
  float f = float(i);
  return L.xy + uDrift * vec2(sin(t*(0.23 + 0.04*f) + f*2.1), cos(t*(0.27 - 0.03*f) + f*1.3))
              + uMouse * uMouseInf;
}
float lightAt(vec2 q, float t, out vec2 dirSum){
  float acc = 0.0; dirSum = vec2(0.0);
  for (int i = 0; i < ${MAX_LIGHTS}; i++){
    if (i >= uLightCount) break;
    vec2 dv = q - lightXY(i, t);
    float d2 = dot(dv, dv);
    float pulse = 0.85 + 0.15*sin(t*0.9 + float(i)*2.1);
    float e = uLights[i].z * pulse * (exp(-d2 * uFalloff) + 0.04 * exp(-d2 * 0.8));
    acc += e;
    dirSum += normalize(dv + 1e-4) * e;
  }
  return (acc * acc * 0.9 + acc * 0.25) * uIntensity;
}

// world point on the ray at height y, expressed in grid coords
vec2 toGrid(vec3 w){ return (rot(YAW) * w.xz) / uCell - OFF; }

void main(){
  vec2 p = (gl_FragCoord.xy - 0.5*uRes) / uRes.y;
  p += uMouse * vec2(0.012, 0.008);
  float t = uTime;

  vec3 ro = vec3(0.0, CAMH, 0.0);
  vec3 rd = normalize(vec3(p.x, p.y*cos(PITCH) - FOCAL*sin(PITCH), -p.y*sin(PITCH) - FOCAL*cos(PITCH)));

  // march the slab volume from the highest tile top down to the gap floor
  float yTop = max(uMaxH, 0.0) + 0.002;
  float yBot = -uThick;
  float tA = (yTop - CAMH) / rd.y;
  float tB = (yBot - CAMH) / rd.y;

  const int STEPS = 40;
  float tHit = tB; bool hit = false;
  float tPrev = tA;
  for (int i = 0; i <= STEPS; i++){
    float tt = mix(tA, tB, float(i) / float(STEPS));
    vec3 w = ro + rd * tt;
    vec2 q = toGrid(w);
    if (tileSDF(q) < 0.0 && w.y <= heightAt(q)){
      // refine
      float lo = tPrev, hi = tt;
      for (int k = 0; k < 6; k++){
        float m = 0.5*(lo+hi);
        vec3 wm = ro + rd * m; vec2 qm = toGrid(wm);
        if (tileSDF(qm) < 0.0 && wm.y <= heightAt(qm)) hi = m; else lo = m;
      }
      tHit = hi; hit = true; break;
    }
    tPrev = tt;
  }

  vec3 w = ro + rd * tHit;
  vec2 q = toGrid(w);
  float dist = tHit;
  float px = 0.0035 * (1.0 + dist*0.35);

  vec2 ldir;
  float E = lightAt(q, t, ldir);
  vec3 col = vec3(0.0);

  float d = tileSDF(q);
  float trans = mix(0.7, 1.0, hash(floor(q) + 3.7));
  // light mode: brightness of the unlit surface (top > walls > gap floor)
  float surf = 0.78;

  if (hit){
    float h = heightAt(q);
    float raised = clamp(abs(h) / max(uLiftRef, 1e-3), 0.0, 1.5);
    bool top = (h - w.y) < 0.0035;
    if (top){
      vec2 n = tileGrad(q);
      vec2 L = normalize(ldir + 1e-4);
      float edge = smoothstep(-0.16, 0.0, d);
      float facing = max(dot(n, -L), 0.0);
      vec2 l = fract(q) - 0.5;
      vec2 cdir; lightAt(floor(q) + 0.5, t, cdir);
      float sheen = exp(-pow((length(l + normalize(cdir + 1e-4)*0.55) - 0.62) * 5.0, 2.0)) * smoothstep(0.0, -0.25, d);
      float grain = noise(q * 60.0) * 0.04;
      float Eh = E * (1.0 + raised * uHoverGlow);
      vec3 c = uDeep * 0.05
             + uBlue  * Eh * (0.95 + grain)
             + uPale  * Eh * sheen * 0.35
             + uPale  * pow(edge, 2.5) * facing * Eh * min(Eh, 1.2) * 1.6
             + uWhite * pow(edge, 6.0) * facing * Eh * Eh * 1.4;
      float lip = smoothstep(-0.035, -0.008, d) * (1.0 - smoothstep(-0.008, 0.0, d));
      c += uPale * lip * (0.25 + facing + raised * 0.5) * Eh * 1.3;

      // tilted slabs catch or lose light depending on whether they face the camera
      vec2 sl = tileSlope(q);
      float toCam = dot(-sl, normalize(-OFF - q)) / max(uLiftRef, 1e-3);
      c *= 1.0 + clamp(toCam * 0.9, -0.6, 1.3) * uHoverGlow;
      c += uPale * max(toCam, 0.0) * sheen * Eh * 0.6 * uHoverGlow;
      col = c * trans;
      surf = (1.0 - pow(edge, 3.0) * 0.05) * (1.0 + clamp(toCam * 0.12, -0.14, 0.1)) * mix(0.97, 1.0, trans);
    } else {
      // side wall: lit from below, brighter near the base
      vec2 n = tileGrad(q);
      float facing = max(dot(n, -normalize(ldir + 1e-4)), 0.0);
      float base = clamp(1.0 - (w.y + uThick) / max(h + uThick, 1e-3), 0.0, 1.0);
      float Es = E * (0.55 + 0.6 * base) * (1.0 + raised * uHoverGlow * 0.8);
      vec3 c = uBlue * Es * 0.9 + uPale * Es * Es * facing * 1.8 + uWhite * pow(facing, 4.0) * Es * Es * 1.2;
      col = c * trans;
      surf = 0.84 + 0.08 * (1.0 - base);
    }
  } else {
    // gap floor: dark, with light bleeding up through the seams
    float seam = exp(-max(d, 0.0) * 40.0);
    // neighbouring raised tiles throw more light into the gap
    vec2 g = tileGrad(q);
    float hn = max(heightAt(q + g * 0.12), heightAt(q - g * 0.12));
    float boost = 1.0 + clamp(hn / max(uLiftRef, 1e-3), 0.0, 1.5) * uHoverGlow;
    col = (uBlue * E * 0.25 * seam + uWhite * pow(E, 3.0) * 0.35 * seam) * boost;
    // soften the silhouette edge against the floor
    vec3 rim = uBlue * E * 0.9 + uPale * E * E * 0.6;
    col = mix(rim * trans, col, smoothstep(0.0, px * 1.5, d));
    surf = mix(0.88, 0.81, smoothstep(0.0, px * 1.5, d));
  }

  // haze over lit areas
  col += uBlue * E * 0.10 + uPale * pow(E, 3.0) * 0.06;

  // depth fade + vignette
  vec2 uv = gl_FragCoord.xy / uRes;
  float fade = exp(-max(dist - 3.6, 0.0) * 0.38)
             * smoothstep(1.25, 0.35, length((uv - vec2(0.6, 0.38)) * vec2(1.0, 1.25)));
  col *= fade;

  col = 1.0 - exp(-col * 1.35);
  col = pow(col, vec3(0.92));
  col += (hash(gl_FragCoord.xy + t) - 0.5) / 255.0;
  if (uLightMode > 0.5) {
    // light passing through tints a pale surface instead of glowing out of black
    float e = clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0);
    vec3 surface = mix(uBg, uDeep * surf, fade);
    col = surface * (1.0 - e * 0.7) + col * 0.8;
  } else {
    col = mix(uBg, col, clamp(length(col) * 6.0, 0.0, 1.0));
  }
  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`

function hexToRgb(hex: string): RGB {
  let h = hex.trim().replace("#", "")
  if (h.length === 3)
    h = h
      .split("")
      .map((c) => c + c)
      .join("")
  const n = parseInt(h.slice(0, 6), 16)
  if (Number.isNaN(n)) return [0, 0, 0]
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0), 1)
  return t * t * (3 - 2 * t)
}

export function mergeOptions(
  base: SpectralTilesOptions,
  patch: Partial<SpectralTilesOptions> = {}
): SpectralTilesOptions {
  const out: SpectralTilesOptions = {
    ...base,
    ...patch,
    colors: { ...base.colors, ...(patch.colors ?? {}) },
  }
  if (patch.hover === false) out.hover = false
  else if (patch.hover)
    out.hover = {
      ...(base.hover || (DEFAULT_OPTIONS.hover as SpectralTilesHover)),
      ...patch.hover,
    }
  if (patch.lights) out.lights = patch.lights.slice(0, MAX_LIGHTS)
  return out
}

export interface SpectralTilesInstance {
  setOptions(patch: Partial<SpectralTilesOptions>): void
  destroy(): void
}

export function createSpectralTiles(
  canvas: HTMLCanvasElement,
  initial: Partial<SpectralTilesOptions> = {}
): SpectralTilesInstance {
  let opts = mergeOptions(DEFAULT_OPTIONS, initial)

  const gl = canvas.getContext("webgl2", {
    antialias: false,
    premultipliedAlpha: false,
  })
  if (!gl) {
    console.warn("[SpectralTiles] WebGL2 not supported")
    const noop = () => undefined
    return { setOptions: noop, destroy: noop }
  }

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(s) || "shader error")
    return s
  }
  const prog = gl.createProgram()!
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS))
    throw new Error(gl.getProgramInfoLog(prog) || "link error")
  gl.useProgram(prog)

  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW
  )
  const aLoc = gl.getAttribLocation(prog, "a")
  gl.enableVertexAttribArray(aLoc)
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0)

  // per-tile plane state: offset + slope x + slope y (+ unused alpha)
  const TILE_COUNT = TILES * TILES
  const offset = new Float32Array(TILE_COUNT)
  const slopeX = new Float32Array(TILE_COUNT)
  const slopeY = new Float32Array(TILE_COUNT)
  const planes = new Float32Array(TILE_COUNT * 4)
  const tex = gl.createTexture()
  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1)
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.RGBA32F,
    TILES,
    TILES,
    0,
    gl.RGBA,
    gl.FLOAT,
    planes
  )

  const U = (n: string) => gl.getUniformLocation(prog, n)
  const u = {
    res: U("uRes"),
    time: U("uTime"),
    mouse: U("uMouse"),
    heights: U("uHeights"),
    maxH: U("uMaxH"),
    bg: U("uBg"),
    deep: U("uDeep"),
    blue: U("uBlue"),
    pale: U("uPale"),
    white: U("uWhite"),
    intensity: U("uIntensity"),
    cell: U("uCell"),
    gap: U("uGap"),
    radius: U("uRadius"),
    thick: U("uThick"),
    falloff: U("uFalloff"),
    drift: U("uDrift"),
    mouseInf: U("uMouseInf"),
    hoverGlow: U("uHoverGlow"),
    liftRef: U("uLiftRef"),
    lights: U("uLights"),
    lightCount: U("uLightCount"),
    lightMode: U("uLightMode"),
  }
  gl.uniform1i(u.heights, 0)

  const applyStatic = () => {
    const c = opts.colors
    gl.uniform3fv(u.bg, hexToRgb(c.background))
    gl.uniform3fv(u.deep, hexToRgb(c.deep))
    gl.uniform3fv(u.blue, hexToRgb(c.glow))
    gl.uniform3fv(u.pale, hexToRgb(c.highlight))
    gl.uniform3fv(u.white, hexToRgb(c.hot))
    gl.uniform1f(u.intensity, opts.intensity)
    gl.uniform1f(u.cell, BASE_CELL * opts.tileSize)
    gl.uniform1f(u.gap, opts.gap)
    gl.uniform1f(u.radius, Math.min(opts.radius, 0.5 - opts.gap - 0.001))
    gl.uniform1f(u.thick, opts.thickness)
    gl.uniform1f(u.falloff, opts.falloff)
    gl.uniform1f(u.drift, opts.drift)
    gl.uniform1f(u.mouseInf, opts.mouseInfluence)
    gl.uniform1f(u.hoverGlow, opts.hover ? opts.hover.glow : 0)
    gl.uniform1f(u.liftRef, opts.hover ? Math.abs(opts.hover.lift) : 0.07)
    const arr = new Float32Array(MAX_LIGHTS * 3)
    opts.lights.forEach((l, i) => {
      arr[i * 3] = l.x
      arr[i * 3 + 1] = l.y
      arr[i * 3 + 2] = l.intensity ?? 1
    })
    gl.uniform3fv(u.lights, arr)
    gl.uniform1i(u.lightCount, opts.lights.length)
    gl.uniform1f(u.lightMode, opts.mode === "light" ? 1 : 0)
    canvas.style.background = c.background
  }
  applyStatic()

  // ---- sizing ----
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, opts.maxDpr)
    const w = Math.max(1, Math.floor(canvas.clientWidth * dpr))
    const h = Math.max(1, Math.floor(canvas.clientHeight * dpr))
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    gl.viewport(0, 0, canvas.width, canvas.height)
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  // ---- pointer → grid cell (same projection as the shader, at the base plane) ----
  const pointerToGrid = (
    clientX: number,
    clientY: number
  ): [number, number] | null => {
    const r = canvas.getBoundingClientRect()
    const px = (clientX - r.left - r.width / 2) / r.height
    const py = (r.height / 2 - (clientY - r.top)) / r.height
    const ry = py * Math.cos(PITCH) - FOCAL * Math.sin(PITCH)
    const rz = -py * Math.sin(PITCH) - FOCAL * Math.cos(PITCH)
    const rl = Math.hypot(px, ry, rz)
    const dy = ry / rl
    if (dy >= 0) return null
    const t = -CAM_H / dy
    const x = (px / rl) * t,
      z = (rz / rl) * t
    const c = Math.cos(YAW),
      s = Math.sin(YAW)
    const cell = BASE_CELL * opts.tileSize
    return [
      (c * x + s * z) / cell - OFFSET[0],
      (-s * x + c * z) / cell - OFFSET[1],
    ]
  }

  let hoverPos: [number, number] | null = null
  let hoverAmount = 0
  const dent = [0, 0]
  const target = [0, 0],
    mouse = [0, 0]

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect()
    target[0] = ((e.clientX - r.left) / r.width) * 2 - 1
    target[1] = -(((e.clientY - r.top) / r.height) * 2 - 1)
    const g = pointerToGrid(e.clientX, e.clientY)
    if (g && !hoverPos && hoverAmount < 0.02) {
      dent[0] = g[0]
      dent[1] = g[1]
    }
    hoverPos = g
  }

  const onLeave = () => {
    hoverPos = null
    target[0] = 0
    target[1] = 0
  }

  const onDown = (e: PointerEvent) => {
    if (!opts.hover || !opts.hover.pressOnClick) return
    const g = pointerToGrid(e.clientX, e.clientY)
    if (!g) return
    const ix = Math.floor(g[0]) + HALF_T
    const iy = Math.floor(g[1]) + HALF_T
    if (ix < 0 || iy < 0 || ix >= TILES || iy >= TILES) return
    offset[iy * TILES + ix] -= Math.abs(opts.hover.lift) * 0.4
  }

  canvas.addEventListener("pointermove", onMove)
  canvas.addEventListener("pointerleave", onLeave)
  canvas.addEventListener("pointerdown", onDown)

  // ---- hover tilt: tiles inside the radius pivot on their centre to face the cursor ----
  const step = (dt: number) => {
    const hv = opts.hover
    let maxH = 0

    const follow = 1 - Math.pow(1 - POINTER_LERP, dt * 60)
    if (hoverPos) {
      dent[0] += (hoverPos[0] - dent[0]) * follow
      dent[1] += (hoverPos[1] - dent[1]) * follow
    }
    hoverAmount += ((hv && hoverPos ? 1 : 0) - hoverAmount) * follow * 0.5

    const depth = hv ? hv.lift : 0
    const radius = hv ? Math.max(hv.spread, 0.35) * HOVER_RADIUS_TILES : 1
    const maxEdge = opts.thickness * 0.9

    for (let iy = 0; iy < TILES; iy++) {
      for (let ix = 0; ix < TILES; ix++) {
        const i = iy * TILES + ix
        let goalSx = 0,
          goalSy = 0

        if (hoverAmount > 1e-3) {
          const dx = ix - HALF_T + 0.5 - dent[0]
          const dy = iy - HALF_T + 0.5 - dent[1]
          const dist = Math.hypot(dx, dy)
          if (dist > 1e-4 && dist < radius) {
            const influence =
              (1 - smoothstep(0, radius, dist)) * smoothstep(0, 0.6, dist)
            // slope rises away from the cursor, so the edge facing it dips
            const strength = (2 * depth * influence * hoverAmount) / dist
            goalSx = dx * strength
            goalSy = dy * strength
            const edge = 0.5 * (Math.abs(goalSx) + Math.abs(goalSy))
            if (edge > maxEdge) {
              goalSx *= maxEdge / edge
              goalSy *= maxEdge / edge
            }
          }
        }

        offset[i] += (0 - offset[i]) * follow
        slopeX[i] += (goalSx - slopeX[i]) * follow
        slopeY[i] += (goalSy - slopeY[i]) * follow

        const top =
          offset[i] + 0.5 * (Math.abs(slopeX[i]) + Math.abs(slopeY[i]))
        if (top > maxH) maxH = top

        planes[i * 4] = offset[i]
        planes[i * 4 + 1] = slopeX[i]
        planes[i * 4 + 2] = slopeY[i]
      }
    }
    return maxH
  }

  // ---- loop ----
  let raf = 0,
    last = performance.now(),
    time = 8,
    destroyed = false
  const frame = (now: number) => {
    if (destroyed) return
    const dt = Math.min((now - last) / 1000, 1 / 30)
    last = now
    if (!opts.paused) time += dt * 2.2 * opts.speed
    mouse[0] += (target[0] - mouse[0]) * 0.04
    mouse[1] += (target[1] - mouse[1]) * 0.04

    const maxH = step(dt)
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.texSubImage2D(
      gl.TEXTURE_2D,
      0,
      0,
      0,
      TILES,
      TILES,
      gl.RGBA,
      gl.FLOAT,
      planes
    )

    gl.uniform2f(u.res, canvas.width, canvas.height)
    gl.uniform1f(u.time, time)
    gl.uniform2f(u.mouse, mouse[0], mouse[1])
    gl.uniform1f(u.maxH, maxH)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)

  return {
    setOptions(patch) {
      opts = mergeOptions(opts, patch)
      applyStatic()
      resize()
    },
    destroy() {
      destroyed = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      canvas.removeEventListener("pointermove", onMove)
      canvas.removeEventListener("pointerleave", onLeave)
      canvas.removeEventListener("pointerdown", onDown)
      gl.deleteTexture(tex)
      gl.deleteBuffer(buf)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(prog)
    },
  }
}
