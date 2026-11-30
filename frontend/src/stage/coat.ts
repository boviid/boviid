/**
 * Why every cow looked the same: one model for the whole herd. The coat is now drawn per animal:
 * black-and-white patches generated from the ИНЖ (same animal → same pattern, every time),
 * how much white depends on the breed, and calves and heifers are smaller. Coloured parts of the
 * texture (nose, eyes, hooves) are kept. It is an illustration built from passport data, not a photo.
 */
import * as THREE from "three";

export type Coat = { seed: number; white: number; legs: boolean; scale: number };

export function coatFor(a: { inzh: string | null; breed: string | null; birth_date: string | null; as_of?: string | null }): Coat {
  const digits = (a.inzh ?? "").replace(/\D/g, "") || "1261";
  let h = 2166136261;
  for (const c of digits) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  const seed = (h >>> 0) / 4294967295;
  const b = (a.breed ?? "").toLowerCase();
  // share of white in the coat, by breed
  const white = b.includes("ангус") ? 0.08 : b.includes("чёрно") || b.includes("черно") ? 0.34 : b.includes("помесь") ? 0.28 : 0.48;
  const legs = !b.includes("ангус");
  // calves and heifers are smaller than cows
  let scale = 1;
  if (a.birth_date) {
    const now = a.as_of ? new Date(a.as_of) : new Date();
    const months = (now.getTime() - new Date(a.birth_date).getTime()) / (30.44 * 864e5);
    scale = months < 6 ? 0.55 : months < 12 ? 0.68 : months < 20 ? 0.82 : months < 26 ? 0.92 : 1;
  }
  return { seed, white, legs, scale };
}

// 3D simplex noise (Ashima Arts / Stefan Gustavson, MIT). Value noise gave blocky, square patches;
// simplex with a little domain warp gives round, torn-edged Holstein patches.
const NOISE = /* glsl */ `
vec3 cn_mod(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 cn_mod(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 cn_perm(vec4 x){ return cn_mod(((x * 34.0) + 1.0) * x); }
vec4 cn_isqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }
float cn_snoise(vec3 v){
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = cn_mod(i);
  vec4 p = cn_perm(cn_perm(cn_perm(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 nr = cn_isqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= nr.x; p1 *= nr.y; p2 *= nr.z; p3 *= nr.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

/** Patch a model's materials so the coat follows `coat`. Call after the model is placed (box known). */
/**
 * The model has no skeleton, so it is brought to life in the vertex shader: the flanks breathe,
 * the head looks around and nods. (The tail is not bent: without a skeleton it smeared the rear.) `life(t)` gives the same head motion on the CPU
 * so the ear tag (a separate object) moves with the ear.
 */
export type Life = { time: { value: number }; amount: { value: number }; pivot: THREE.Vector3; head(t: number, amount: number): THREE.Quaternion };

export const headAngles = (t: number, k: number) => ({
  yaw: k * (0.11 * Math.sin(0.37 * t) + 0.04 * Math.sin(1.13 * t + 0.6)),
  pitch: k * (0.06 * Math.sin(0.53 * t + 1.0) + 0.02 * Math.sin(1.7 * t)),
});

const LIFE = /* glsl */ `
uniform float uTime; uniform float uLife; uniform vec3 uLifeMin; uniform vec3 uLifeSize;
vec3 lf_rotY(vec3 v, float a){ float c = cos(a), s = sin(a); return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z); }
vec3 lf_rotX(vec3 v, float a){ float c = cos(a), s = sin(a); return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); }
float lf_head(vec3 qn){ return smoothstep(0.66, 0.78, qn.z) * smoothstep(0.40, 0.55, qn.y); }
`;

export function applyCoat(model: THREE.Object3D, box: THREE.Box3, coat: Coat): Life {
  const min = box.min.clone();
  const size = box.getSize(new THREE.Vector3());
  const time = { value: 0 };
  const amount = { value: 1 };
  const pivot = new THREE.Vector3(min.x + size.x * 0.5, min.y + size.y * 0.7, min.z + size.z * 0.7);
  const qy = new THREE.Quaternion(), qx = new THREE.Quaternion(), out = new THREE.Quaternion();
  const Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0);
  model.traverse((o) => {
    const mesh = o as THREE.Mesh;
    if (!mesh.isMesh) return;
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    mats.forEach((m) => {
      const mat = m as THREE.MeshStandardMaterial;
      mat.onBeforeCompile = (sh) => {
        sh.uniforms.uCoatMin = { value: min };
        sh.uniforms.uCoatSize = { value: size };
        sh.uniforms.uCoatSeed = { value: coat.seed * 97.0 };
        sh.uniforms.uCoatWhite = { value: coat.white };
        sh.uniforms.uCoatLegs = { value: coat.legs ? 1 : 0 };
        sh.uniforms.uTime = time;
        sh.uniforms.uLife = amount;
        sh.uniforms.uLifeMin = { value: min };
        sh.uniforms.uLifeSize = { value: size };
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vCoatPos;\n" + LIFE)
          .replace("#include <beginnormal_vertex>", `#include <beginnormal_vertex>
vec3 lfWp0 = (modelMatrix * vec4(position, 1.0)).xyz;
vec3 lfQn = (lfWp0 - uLifeMin) / uLifeSize;
float lfYaw = uLife * (0.11 * sin(0.37 * uTime) + 0.04 * sin(1.13 * uTime + 0.6));
float lfPitch = uLife * (0.06 * sin(0.53 * uTime + 1.0) + 0.02 * sin(1.7 * uTime));
float lfH = lf_head(lfQn);
objectNormal = normalize(mix(objectNormal, lf_rotY(lf_rotX(objectNormal, lfPitch), lfYaw), lfH));`)
          .replace("#include <begin_vertex>", `#include <begin_vertex>
{
  vec3 wp = lfWp0;
  vec3 piv = uLifeMin + uLifeSize * vec3(0.5, 0.7, 0.7);
  // head: looks around and nods around the neck
  wp = mix(wp, piv + lf_rotY(lf_rotX(wp - piv, lfPitch), lfYaw), lfH);
  // flanks: slow breathing
  float tor = smoothstep(0.22, 0.35, lfQn.z) * (1.0 - smoothstep(0.6, 0.7, lfQn.z)) * smoothstep(0.35, 0.5, lfQn.y) * (1.0 - smoothstep(0.86, 0.96, lfQn.y));
  wp.x += (wp.x - (uLifeMin.x + 0.5 * uLifeSize.x)) * 0.014 * uLife * (0.5 + 0.5 * sin(uTime * 1.45)) * tor;
  transformed = (inverse(modelMatrix) * vec4(wp, 1.0)).xyz;
}`)
          .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvCoatPos = (modelMatrix * vec4(position, 1.0)).xyz; // the coat stays on the skin as it moves");
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", `#include <common>
varying vec3 vCoatPos;
uniform vec3 uCoatMin; uniform vec3 uCoatSize; uniform float uCoatSeed; uniform float uCoatWhite; uniform float uCoatLegs;
${NOISE}`)
          .replace("#include <map_fragment>", `#include <map_fragment>
{
  vec3 tex = diffuseColor.rgb;
  vec3 qn = (vCoatPos - uCoatMin) / uCoatSize;            // 0..1 inside the box: x across, y up, z nose-to-tail (head at +z)
  vec3 p = (vCoatPos - uCoatMin) / uCoatSize.z * 2.5 + uCoatSeed;
  vec3 w = vec3(cn_snoise(p * 1.3 + 11.0), cn_snoise(p * 1.3 + 23.0), cn_snoise(p * 1.3 + 37.0));
  float n = 0.82 * cn_snoise(p + 0.42 * w) + 0.18 * cn_snoise(p * 2.4 + w);
  float rag = 0.035 * cn_snoise(vCoatPos * 18.0);             // torn patch edges, not smooth blobs
  float th = 0.55 * (1.0 - 2.0 * uCoatWhite);
  float white = smoothstep(th - 0.012, th + 0.012, n + rag);
  white = max(white, uCoatLegs * (1.0 - smoothstep(0.17, 0.25, qn.y)));   // white socks
  // fur from the original photo-texture: only its fine detail (high-pass), not the old patch edges
  float fur = 0.94 + 0.06 * cn_snoise(vCoatPos * vec3(70.0, 190.0, 70.0)) + 0.03 * cn_snoise(vCoatPos * 9.0);
  #ifdef USE_MAP
  {
    vec2 px = 1.6 / vec2(textureSize(map, 0));
    float lc = dot(texture2D(map, vMapUv).rgb, vec3(0.299, 0.587, 0.114));
    float la = 0.25 * (dot(texture2D(map, vMapUv + vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114))
                     + dot(texture2D(map, vMapUv - vec2(px.x, 0.0)).rgb, vec3(0.299, 0.587, 0.114))
                     + dot(texture2D(map, vMapUv + vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114))
                     + dot(texture2D(map, vMapUv - vec2(0.0, px.y)).rgb, vec3(0.299, 0.587, 0.114)));
    float hp = lc - la;
    fur *= 1.0 + 2.2 * hp * (1.0 - smoothstep(0.05, 0.12, abs(hp)));
  }
  #endif
  vec3 coatCol = mix(vec3(0.03, 0.028, 0.027), vec3(0.80, 0.785, 0.75), white) * fur;
  float L = dot(tex, vec3(0.2126, 0.7152, 0.0722));
  // kept from the original texture: the head (eyes, muzzle, face), hooves, and pink skin (udder, nose)
  float pink = smoothstep(0.09, 0.16, tex.r - tex.g) * (1.0 - smoothstep(0.04, 0.09, abs(tex.g - tex.b))) * smoothstep(0.3, 0.42, L);
  float head = smoothstep(0.725, 0.8, qn.z + 0.025 * cn_snoise(vCoatPos * 6.0)) * smoothstep(0.42, 0.5, qn.y); // soft, uneven join at the neck
  float hoof = 1.0 - smoothstep(0.03, 0.055, qn.y);
  float rear = (1.0 - smoothstep(0.035, 0.08, qn.z)) * (1.0 - smoothstep(0.1, 0.16, abs(qn.x - 0.5))); // tail and rear end keep the photo texture
  vec3 headTex = mix(tex, vec3(0.03), (1.0 - uCoatLegs) * smoothstep(0.35, 0.6, L) * (1.0 - pink)); // black-faced crossbreds
  vec3 kept = mix(tex, headTex, head);
  diffuseColor.rgb = mix(coatCol, kept, max(max(max(head, hoof), pink), rear));
}`)
          .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = max(roughnessFactor, 0.84); // hair is matte, not glossy")
          .replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nmetalnessFactor = 0.0;");
      };
      mat.customProgramCacheKey = () => `coat-${coat.seed.toFixed(6)}-${coat.white}-${coat.legs}`;
      mat.needsUpdate = true;
    });
  });
  return {
    time, amount, pivot,
    head(t, k) {
      const { yaw, pitch } = headAngles(t, k);
      qy.setFromAxisAngle(Y, yaw);
      qx.setFromAxisAngle(X, pitch);
      return out.copy(qy).multiply(qx);
    },
  };
}
