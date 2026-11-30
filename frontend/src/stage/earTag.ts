/**
 * A cattle ear tag in real-world size (metres): the yellow two-piece flag tag used on
 * Kazakh farms. Moulded TPU flag with a raised rim and a locking boss around the stud,
 * laser-printed number, and the wear of a tag that lives on a cow: a slight curl, grime
 * collecting at the bottom and along the rim, scratches, ink rubbed thin.
 * Local axes: +y up, +z out of the printed face; the pierce point is the origin.
 */
import * as THREE from "three";
import { TessellateModifier } from "three/examples/jsm/modifiers/TessellateModifier.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import "@fontsource/barlow-condensed/latin-600.css";
import "@fontsource/barlow-condensed/latin-700.css";

const H = 0.092; // total height
const W = 0.07; // flag width at the bottom
const NECK_W = 0.026;
const T = 0.0024; // plastic thickness
const RIM = 0.0024; // raised rim width
const PRINT = "'Barlow Condensed', 'Arial Narrow', sans-serif";

export type EarTagOptions = {
  /** 0 = new tag, 1 = years on a cow. Default: picked from the number, so each animal's tag differs. */
  wear?: number;
  /** positions (0-based) of big digits rubbed half off */
  scuff?: number[];
};
export type EarTag = { group: THREE.Group; center: THREE.Vector3; dispose: () => void };

function rng(seed: string) {
  let a = 0x9e3779b9;
  for (const ch of seed) a = Math.imul(a ^ ch.charCodeAt(0), 0x85ebca6b);
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Outline in shape space: y = 0 at the top, flag hangs down to -H. */
function outline() {
  const s = new THREE.Shape();
  const nw = NECK_W / 2;
  const ft = -0.028; // top edge of the flag
  const f = 0.0045; // fillet where the neck meets the flag
  const tw = W / 2 - 0.0025; // flags widen slightly towards the bottom
  const rc = 0.009, rb = 0.012;
  s.moveTo(-nw, ft + f);
  s.lineTo(-nw, -nw);
  s.absarc(0, -nw, nw, Math.PI, 0, true);
  s.lineTo(nw, ft + f);
  s.quadraticCurveTo(nw, ft, nw + f, ft);
  s.lineTo(tw - rc, ft);
  s.quadraticCurveTo(tw, ft, tw, ft - rc);
  s.lineTo(W / 2, -H + rb);
  s.quadraticCurveTo(W / 2, -H, W / 2 - rb, -H);
  s.quadraticCurveTo(0, -H - 0.0014, -W / 2 + rb, -H); // bottom edge bows out a little
  s.quadraticCurveTo(-W / 2, -H, -W / 2, -H + rb);
  s.lineTo(-tw, ft - rc);
  s.quadraticCurveTo(-tw, ft, -tw + rc, ft);
  s.lineTo(-nw - f, ft);
  s.quadraticCurveTo(-nw, ft, -nw, ft + f);
  const hole = new THREE.Path();
  hole.absarc(0, -nw, 0.0036, 0, Math.PI * 2, true);
  s.holes.push(hole);
  return s;
}

/** Closed polyline with no segment longer than `step`, so the flag can bend smoothly. */
function densify(pts: THREE.Vector2[], step: number) {
  const out: THREE.Vector2[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const n = Math.max(1, Math.ceil(a.distanceTo(b) / step));
    for (let k = 0; k < n; k++) out.push(a.clone().lerp(b, k / n));
  }
  return out;
}

// ---------- textures ----------
const TW = 1024;
const TH = Math.round((TW * (H + 0.002)) / W);
const tx = (x: number) => ((x + W / 2) / W) * TW;
const ty = (y: number) => (-y / (H + 0.002)) * TH;

function tracePath(x: CanvasRenderingContext2D, pts: THREE.Vector2[]) {
  x.beginPath();
  pts.forEach((p, i) => (i ? x.lineTo(tx(p.x), ty(p.y)) : x.moveTo(tx(p.x), ty(p.y))));
  x.closePath();
}

function canvas(w = TW, h = TH) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

/** Soft value noise: random cells scaled up with smoothing. */
function noise(r: () => number, cells: number, w = TW, h = TH) {
  const cw = Math.max(2, cells), ch = Math.max(2, Math.round((cells * h) / w));
  const small = canvas(cw, ch);
  const sx = small.getContext("2d")!;
  const img = sx.createImageData(cw, ch);
  for (let i = 0; i < cw * ch; i++) {
    const v = Math.floor(r() * 256);
    img.data.set([v, v, v, 255], i * 4);
  }
  sx.putImageData(img, 0, 0);
  const big = canvas(w, h);
  const bx = big.getContext("2d")!;
  bx.imageSmoothingEnabled = true;
  bx.imageSmoothingQuality = "high";
  bx.drawImage(small, 0, 0, w, h);
  return big;
}

/** A mask (white = 1) built from noise above a threshold, softened. */
function blotches(r: () => number, cells: number, cut: number, soft = 6) {
  const n = noise(r, cells);
  const nx = n.getContext("2d")!;
  const img = nx.getImageData(0, 0, TW, TH);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const v = Math.max(0, Math.min(1, (d[i] / 255 - cut) * soft));
    d[i] = d[i + 1] = d[i + 2] = 255;
    d[i + 3] = v * 255;
  }
  nx.putImageData(img, 0, 0);
  return n;
}

type Maps = { color: HTMLCanvasElement; rough: HTMLCanvasElement; bump: HTMLCanvasElement };

function paint(maps: Maps, inzh: string, o: Required<EarTagOptions>, outer: THREE.Vector2[]) {
  const r = rng(inzh + "·tag");
  const wear = o.wear;
  const digits = inzh.replace(/\D/g, "");
  const big = digits.slice(-5) || "—";

  // ---- print: laser-marked black, drawn on its own layer so it can be rubbed ----
  const print = canvas();
  const p = print.getContext("2d")!;
  p.fillStyle = "#16130d";
  p.textAlign = "center";
  p.textBaseline = "alphabetic";
  const cx = TW / 2;
  p.font = `600 64px ${PRINT}`;
  p.fillText("KZ", cx, ty(-0.046));
  p.font = `700 330px ${PRINT}`;
  const bigW = p.measureText(big).width;
  const scaleX = Math.min(1, (TW * 0.8) / bigW);
  p.save();
  p.translate(cx, ty(-0.0735));
  p.scale(scaleX, 1);
  p.fillText(big, 0, 0);
  p.restore();
  p.font = `600 74px ${PRINT}`;
  p.fillText(inzh, cx, ty(-0.0845), TW * 0.82);
  // rubbed ink: fine pitting everywhere, more on a worn tag
  p.globalCompositeOperation = "destination-out";
  const pits = 400 + wear * 2600;
  for (let i = 0; i < pits; i++) {
    p.globalAlpha = 0.3 + r() * 0.7;
    const s = 0.8 + r() * (1.2 + wear * 2.2);
    p.fillRect(r() * TW, r() * TH, s, s * (0.5 + r()));
  }
  for (let i = 0; i < 30 + wear * 160; i++) { // short rub marks
    p.globalAlpha = 0.15 + r() * 0.45;
    p.lineWidth = 1 + r() * 2.5;
    const x = r() * TW, y = TH * (0.3 + r() * 0.7), a = (r() - 0.5) * 0.8;
    p.beginPath(); p.moveTo(x, y); p.lineTo(x + Math.cos(a) * (15 + r() * 70), y + Math.sin(a) * (15 + r() * 70)); p.stroke();
  }
  // scuffed digits: horizontal rubbing strokes across chosen digits
  if (o.scuff.length) {
    const cell = (bigW * scaleX) / big.length;
    const rub = -0.35 + r() * 0.3;
    const x0 = cx - (bigW * scaleX) / 2;
    p.globalAlpha = 1;
    for (const k of o.scuff) {
      const left = x0 + k * cell, top = ty(-0.0735) - 250;
      for (let i = 0; i < 4; i++) { // soft rubbed patches
        const gx = left + r() * cell, gy = top + 40 + r() * 200, gr = 40 + r() * 70;
        const rg = p.createRadialGradient(gx, gy, 0, gx, gy, gr);
        rg.addColorStop(0, "rgba(0,0,0,0.85)");
        rg.addColorStop(1, "rgba(0,0,0,0)");
        p.globalAlpha = 1;
        p.fillStyle = rg;
        p.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
      }
      for (let i = 0; i < 70; i++) { // scrape marks along one rubbing direction
        p.lineWidth = 1.5 + r() * 7;
        p.globalAlpha = 0.25 + r() * 0.6;
        const y = top + r() * 260, x = left + r() * cell * 0.8, a = rub + (r() - 0.5) * 0.45, len = 25 + r() * 80;
        p.beginPath();
        p.moveTo(x, y);
        p.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y + Math.sin(a) * len * 0.5 + (r() - 0.5) * 10, x + Math.cos(a) * len, y + Math.sin(a) * len);
        p.stroke();
      }
    }
  }
  p.globalCompositeOperation = "source-over";
  p.globalAlpha = 1;

  // ---- colour ----
  const c = maps.color.getContext("2d")!;
  c.fillStyle = "#eeb20f";
  c.fillRect(0, 0, TW, TH);
  // moulding unevenness and sun-bleaching
  c.globalCompositeOperation = "soft-light";
  c.globalAlpha = 0.32;
  c.drawImage(noise(r, 7), 0, 0);
  c.globalAlpha = 0.12;
  c.drawImage(noise(r, 180), 0, 0);
  c.globalCompositeOperation = "source-over";
  // the rim catches dirt; a darker line where it meets the face
  c.save();
  tracePath(c, outer);
  c.clip();
  c.globalAlpha = 0.16 + wear * 0.3;
  c.strokeStyle = "#4b3b1c";
  c.lineWidth = (RIM / W) * TW * 2.4;
  c.filter = "blur(6px)";
  tracePath(c, outer);
  c.stroke();
  c.filter = "none";
  c.restore();
  // ink
  c.save();
  c.filter = "blur(0.7px)";
  c.globalAlpha = 0.94;
  c.drawImage(print, 0, 0);
  c.restore();
  // grime: collects at the bottom and in blotches, more on an old tag
  const grime = canvas();
  const g = grime.getContext("2d")!;
  g.drawImage(blotches(r, 9, 0.52 - wear * 0.12, 3), 0, 0);
  g.globalCompositeOperation = "source-in";
  const grad = g.createLinearGradient(0, ty(-0.03), 0, TH);
  grad.addColorStop(0, "rgba(70,55,30,0.05)");
  grad.addColorStop(0.65, `rgba(70,55,30,${0.18 + wear * 0.3})`);
  grad.addColorStop(1, `rgba(55,42,22,${0.4 + wear * 0.45})`);
  g.fillStyle = grad;
  g.fillRect(0, 0, TW, TH);
  c.drawImage(grime, 0, 0);
  // splashes
  for (let i = 0; i < 10 + wear * 50; i++) {
    c.globalAlpha = 0.08 + r() * 0.25;
    c.fillStyle = r() < 0.5 ? "#3d301a" : "#6a5532";
    c.beginPath();
    c.ellipse(r() * TW, TH * (0.45 + r() * 0.55), 2 + r() * 9, 2 + r() * 6, r() * 3, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;

  // ---- scratches (colour + roughness + bump share them) ----
  const scratches: [number, number, number, number, number][] = [];
  for (let i = 0; i < 8 + wear * 40; i++) {
    const x = r() * TW, y = TH * (0.2 + r() * 0.8), a = (r() - 0.5) * 1.4 + (r() < 0.5 ? 0 : Math.PI / 2) * 0.3;
    const len = 20 + r() * 160;
    scratches.push([x, y, x + Math.cos(a) * len, y + Math.sin(a) * len, 0.5 + r() * 1.1]);
  }
  c.strokeStyle = "rgba(255,232,160,0.22)";
  for (const [x1, y1, x2, y2, w] of scratches) {
    c.lineWidth = w;
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
  }

  // ---- roughness: matte TPU, grime rougher, ink slightly smoother ----
  const ro = maps.rough.getContext("2d")!;
  ro.fillStyle = "rgb(150,150,150)";
  ro.fillRect(0, 0, TW, TH);
  ro.globalAlpha = 0.25;
  ro.drawImage(noise(r, 120), 0, 0);
  ro.globalAlpha = 0.5;
  ro.drawImage(print, 0, 0); // ink layer is near-black → smoother
  ro.globalAlpha = 1;
  ro.globalCompositeOperation = "lighten";
  ro.filter = "brightness(3.2)";
  ro.drawImage(grime, 0, 0);
  ro.filter = "none";
  ro.globalCompositeOperation = "source-over";
  ro.strokeStyle = "rgb(205,205,205)";
  for (const [x1, y1, x2, y2, w] of scratches) {
    ro.lineWidth = w + 1;
    ro.beginPath(); ro.moveTo(x1, y1); ro.lineTo(x2, y2); ro.stroke();
  }

  // ---- bump: raised rim, plastic grain, scratch grooves ----
  const b = maps.bump.getContext("2d")!;
  b.fillStyle = "rgb(110,110,110)";
  b.fillRect(0, 0, TW, TH);
  b.save();
  b.filter = "blur(3px)";
  b.strokeStyle = "rgb(200,200,200)";
  b.lineWidth = (RIM / W) * TW * 2;
  tracePath(b, outer);
  b.stroke();
  b.restore();
  b.globalAlpha = 0.22;
  b.drawImage(noise(r, 340), 0, 0);
  b.globalAlpha = 0.12;
  b.drawImage(noise(r, 40), 0, 0);
  b.globalAlpha = 1;
  b.strokeStyle = "rgb(60,60,60)";
  for (const [x1, y1, x2, y2, w] of scratches) {
    b.lineWidth = w;
    b.beginPath(); b.moveTo(x1, y1); b.lineTo(x2, y2); b.stroke();
  }
}

export function createEarTag(inzh: string, opts: EarTagOptions = {}): EarTag {
  const r = rng(inzh);
  const o: Required<EarTagOptions> = { wear: opts.wear ?? 0.25 + r() * 0.5, scuff: opts.scuff ?? [] };

  // geometry: dense outline → extrude → split faces from sides → tessellate faces → bend
  const { shape: sp, holes } = outline().extractPoints(28);
  const outer = densify(sp, 0.0018);
  const s2 = new THREE.Shape(outer);
  s2.holes = holes.map((h) => new THREE.Path(densify(h, 0.0012)));
  const ext = new THREE.ExtrudeGeometry(s2, {
    depth: T, bevelEnabled: true, bevelThickness: 0.0005, bevelSize: 0.0005, bevelSegments: 2, curveSegments: 1,
  });
  const part = (g: { start: number; count: number }) => {
    const out = new THREE.BufferGeometry();
    for (const name of ["position", "normal", "uv"] as const) {
      const a = ext.attributes[name] as THREE.BufferAttribute;
      out.setAttribute(name, new THREE.BufferAttribute(a.array.slice(g.start * a.itemSize, (g.start + g.count) * a.itemSize), a.itemSize));
    }
    return out;
  };
  const faces = new TessellateModifier(0.0028, 6).modify(part(ext.groups[0]));
  const sides = part(ext.groups[1]);
  faces.deleteAttribute("uv");
  sides.deleteAttribute("uv");
  const geo = mergeGeometries([faces, sides], true)!;
  ext.dispose(); faces.dispose(); sides.dispose();
  geo.translate(0, NECK_W / 2, -T / 2); // origin = the stud hole

  // UVs over the printed face (the back reads mirrored-correct too), then the bend
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const nor = geo.attributes.normal as THREE.BufferAttribute;
  const uv = new Float32Array(pos.count * 2);
  const L = H - NECK_W / 2;
  const cup = 0.0016 + r() * 0.0012; // edges curl back
  const kick = 0.003 + r() * 0.003; // the bottom stands off the ear
  const twist = (r() - 0.5) * 0.004;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const u0 = (x + W / 2) / W;
    uv[i * 2] = z < 0 ? 1 - u0 : u0;
    uv[i * 2 + 1] = 1 - (-(y - NECK_W / 2) / (H + 0.002));
    const v = Math.min(1, Math.max(0, -y / L));
    const u = x / (W / 2);
    const ramp = v * v * (3 - 2 * v);
    const dramp = (6 * v - 6 * v * v) * (-1 / L);
    // f = -cup·u²·ramp + kick·v² + twist·u·v
    const f = -cup * u * u * ramp + kick * v * v + twist * u * v;
    const fx = (-cup * 2 * u * ramp + twist * v) / (W / 2);
    const fy = -cup * u * u * dramp + (kick * 2 * v + twist * u) * (y < 0 ? -1 / L : 0);
    pos.setZ(i, z + f);
    const nx = nor.getX(i), ny = nor.getY(i), nz = nor.getZ(i);
    const n = new THREE.Vector3(nx - fx * nz, ny - fy * nz, nz).normalize();
    nor.setXYZ(i, n.x, n.y, n.z);
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));

  const maps: Maps = { color: canvas(), rough: canvas(), bump: canvas() };
  const texs = [maps.color, maps.rough, maps.bump].map((cv, k) => {
    const t = new THREE.CanvasTexture(cv);
    if (k === 0) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  });
  const draw = () => {
    for (const cv of Object.values(maps)) cv.getContext("2d")!.reset?.();
    paint(maps, inzh, o, outer);
    texs.forEach((t) => (t.needsUpdate = true));
  };
  draw();
  if (document.fonts && !document.fonts.check(`700 100px ${PRINT}`)) {
    Promise.all([document.fonts.load(`700 100px 'Barlow Condensed'`), document.fonts.load(`600 100px 'Barlow Condensed'`)]).then(draw).catch(() => {});
  }

  const face = new THREE.MeshPhysicalMaterial({
    map: texs[0], roughnessMap: texs[1], roughness: 1, bumpMap: texs[2], bumpScale: 1.6, specularIntensity: 0.55,
  });
  const edge = new THREE.MeshStandardMaterial({ color: 0xc99d18, roughness: 0.7 });
  const flag = new THREE.Mesh(geo, [face, edge]);
  flag.castShadow = flag.receiveShadow = true;

  // the locking boss on the face, the pin head inside it, the stud and the male button behind the ear
  const plastic = new THREE.MeshStandardMaterial({ color: 0xd9ab1c, roughness: 0.62 });
  const boss = new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0.0033, 0.0036), new THREE.Vector2(0.0036, 0.0052), new THREE.Vector2(0.0058, 0.0058),
    new THREE.Vector2(0.0079, 0.0047), new THREE.Vector2(0.0094, 0.0014), new THREE.Vector2(0.0103, 0),
  ], 40), plastic);
  boss.rotation.x = Math.PI / 2;
  boss.position.z = T / 2 - 0.0002;
  const pinMat = new THREE.MeshStandardMaterial({ color: 0x9c7a12, roughness: 0.55 });
  const pin = new THREE.Mesh(new THREE.ConeGeometry(0.0032, 0.004, 24), pinMat);
  pin.rotation.x = Math.PI / 2;
  pin.position.z = T / 2 + 0.0028;
  const stud = new THREE.Mesh(new THREE.CylinderGeometry(0.0026, 0.0026, 0.016, 20), plastic);
  stud.rotation.x = Math.PI / 2;
  stud.position.set(0, 0, -0.007);
  const button = new THREE.Mesh(new THREE.SphereGeometry(0.0115, 32, 12, 0, Math.PI * 2, 0, Math.PI * 0.32), plastic);
  button.rotation.x = -Math.PI / 2;
  button.scale.set(1, 0.45, 1);
  button.position.set(0, 0, -0.0125);
  for (const m of [boss, pin, stud, button]) m.castShadow = true;

  const group = new THREE.Group();
  group.add(flag, boss, pin, stud, button);
  return {
    group,
    center: new THREE.Vector3(0, NECK_W / 2 - H * 0.62, T + kick * 0.4),
    dispose() {
      geo.dispose();
      texs.forEach((t) => t.dispose());
      face.dispose(); edge.dispose(); plastic.dispose(); pinMat.dispose();
      for (const m of [boss, pin, stud, button]) m.geometry.dispose();
    },
  };
}
