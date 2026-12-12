import * as THREE from "three";
import type { SceneParamKey, SceneParams } from "@/models/types";

/** Where the tooth sits for each section, as screen-relative offsets. `c` shows the gum and bone. */
type Pose = { x: number; y: number; s: number; c: number };

const DESKTOP: Record<string, Pose> = {
  hero: { x: 0, y: -0.02, s: 0.95, c: 0 },
  about: { x: -0.95, y: 0, s: 0.9, c: 0 },
  treatments: { x: 0, y: -0.02, s: 0.66, c: 1 },
  doctors: { x: 0, y: 0.02, s: 0.6, c: 0 },
  book: { x: -1.25, y: 0, s: 0.8, c: 0 },
};
const MOBILE: Record<string, Pose> = {
  hero: { x: 0, y: 0.12, s: 0.66, c: 0 },
  about: { x: 0, y: 0.95, s: 0.5, c: 0 },
  treatments: { x: 0, y: 0.12, s: 0.46, c: 1 },
  doctors: { x: 0, y: 0.12, s: 0.46, c: 0 },
  book: { x: 0, y: 2.6, s: 0.5, c: 0 },
};

const KEYS: SceneParamKey[] = ["cav", "clean", "fill", "xray", "pulpR", "pulpE", "gp", "gone", "imp", "abut", "heal", "cap", "crack", "shrink", "gel", "yellow", "white"];

export type ToothEngineOptions = {
  canvas: HTMLCanvasElement;
  /** Section ids in page order; the tooth moves between their poses as you scroll. */
  sections: string[];
  /** The section whose treatment params drive the tooth. */
  treatmentSection: string;
  /** Element that rotates the tooth when dragged. */
  dragTarget?: HTMLElement | null;
  getParams: () => SceneParams;
  onReady?: () => void;
};

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function canvasTexture(size: number, draw: (c: CanvasRenderingContext2D, w: number, h: number) => void) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  draw(c.getContext("2d")!, size, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function radial(c: CanvasRenderingContext2D, w: number, h: number, stops: [number, string][]) {
  const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  for (const [s, k] of stops) g.addColorStop(s, k);
  c.fillStyle = g;
  c.fillRect(0, 0, w, h);
}

/** A molar crown: rounded sides, four cusps and a central groove. */
function crownGeometry() {
  const g = new THREE.SphereGeometry(1, 96, 64);
  const p = g.attributes.position;
  const cusps = [[0.45, 0.4], [-0.45, 0.4], [0.45, -0.38], [-0.45, -0.38]];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const h = (y + 1) / 2, th = Math.atan2(z, x);
    const r = h < 0.18 ? 0.6 + 0.2 * smooth(0, 0.18, h)
      : h < 0.62 ? 0.8 + 0.2 * smooth(0.18, 0.55, h)
      : h < 0.84 ? 1 - 0.12 * smooth(0.62, 0.84, h)
      : 0.88 * Math.sqrt(Math.max(0, 1 - ((h - 0.84) / 0.16) ** 2));
    const cx = Math.cos(th) * r, cz = Math.sin(th) * r;
    let bump = 0;
    for (const [ax, az] of cusps) bump += Math.exp(-((cx - ax) ** 2 + (cz - az) ** 2) / 0.06);
    const groove = Math.exp(-(cx * cx) / 0.004) * 0.6 + Math.exp(-(cz * cz) / 0.005) * 0.35;
    const w = smooth(0.7, 1, h);
    p.setXYZ(i, cx * 1.08, h * 1.42 + w * (bump * 0.2 - groove * 0.1) - 0.1 * w, cz * 0.95);
  }
  g.computeVertexNormals();
  return g;
}

/** One tapered, slightly splayed root. `k` scales its thickness (used for the pulp canal). */
function rootGeometry(sign: number, k: number) {
  const g = new THREE.CylinderGeometry(0.4 * k, 0.07 * k, 2.3, 32, 24);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), t = (1.15 - y) / 2.3;
    p.setX(i, p.getX(i) + sign * (0.24 + 0.16 * t * t));
    p.setZ(i, p.getZ(i) * 0.85);
    p.setY(i, y - 1.38);
  }
  g.computeVertexNormals();
  return g;
}

/** A rounded block (superellipsoid), used for the gum and jawbone cutaway. */
function blockGeometry(e: number) {
  const g = new THREE.SphereGeometry(1, 64, 40);
  const p = g.attributes.position;
  const f = (c: number) => Math.sign(c) * Math.pow(Math.abs(c), e);
  for (let i = 0; i < p.count; i++) p.setXYZ(i, f(p.getX(i)), f(p.getY(i)), f(p.getZ(i)));
  g.computeVertexNormals();
  return g;
}

export function createToothEngine(opts: ToothEngineOptions) {
  const { canvas } = opts;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const small = Math.min(window.innerWidth, window.innerHeight) < 700;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.75 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0, 11);

  /* Warm studio environment for soft reflections */
  const env = new THREE.Scene();
  const envGeo = new THREE.SphereGeometry(10, 32, 16);
  const ep = envGeo.attributes.position;
  const colors: number[] = [];
  for (let i = 0; i < ep.count; i++) {
    const k = (ep.getY(i) / 10 + 1) / 2;
    colors.push(0.26 + 0.5 * k, 0.23 + 0.47 * k, 0.2 + 0.42 * k);
  }
  envGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  env.add(new THREE.Mesh(envGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const softbox = (x: number, y: number, z: number, w: number, h: number, v: [number, number, number]) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }));
    m.material.color.setRGB(...v);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    env.add(m);
  };
  softbox(-5, 5, 5, 4, 3, [3.2, 3.2, 3.2]);
  softbox(6, 1, 2, 1.5, 6, [1.6, 1.8, 2.1]);
  softbox(0, -6, 3, 6, 2, [0.5, 0.55, 0.6]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(env, 0.03).texture;
  pmrem.dispose();

  scene.add(new THREE.HemisphereLight(0xfffaf2, 0xd8cdbb, 1.4));
  const key = new THREE.DirectionalLight(0xffffff, 5.2);
  key.position.set(-3, 6, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xcfe6ff, 2.5);
  rim.position.set(5, 2, -4);
  scene.add(rim);

  const rig = new THREE.Group();
  const tooth = new THREE.Group();
  rig.add(tooth);
  scene.add(rig);
  tooth.position.y = 0.6;

  const physical = (hex: string, o: THREE.MeshPhysicalMaterialParameters = {}) =>
    new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.35, metalness: 0, transparent: true, ...o });

  /* Crown and dentin */
  const crownGeo = crownGeometry();
  const enamel = physical("#f4eddf", { roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.2, envMapIntensity: 1.1 });
  const crown = new THREE.Mesh(crownGeo, enamel);
  crown.renderOrder = 5;
  const crownPivot = new THREE.Group();
  crownPivot.position.y = 0.5;
  crown.position.y = -0.5;
  crownPivot.add(crown);
  tooth.add(crownPivot);
  const dentinMat = physical("#ecd08f", { roughness: 0.5, opacity: 0 });
  const dentin = new THREE.Mesh(crownGeo, dentinMat);
  dentin.scale.setScalar(0.84);
  dentin.position.y = 0.05;
  dentin.renderOrder = 3;
  tooth.add(dentin);

  /* Roots */
  const rootMat = physical("#efe3c8", { roughness: 0.55 });
  const roots = new THREE.Group();
  tooth.add(roots);
  for (const s of [-1, 1]) {
    const r = new THREE.Mesh(rootGeometry(s, 1), rootMat);
    r.renderOrder = 4;
    roots.add(r);
  }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.648, 0.6, 0.32, 96, 1, true), rootMat);
  neck.scale.set(1, 1, 0.88);
  neck.position.y = -0.15;
  neck.renderOrder = 4;
  roots.add(neck);

  /* Pulp */
  const pulpMat = new THREE.MeshStandardMaterial({ color: "#e0566b", emissive: "#e0566b", emissiveIntensity: 0.25, roughness: 0.5, transparent: true, opacity: 0 });
  const pulp = new THREE.Group();
  tooth.add(pulp);
  const chamber = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), pulpMat);
  chamber.scale.set(0.4, 0.3, 0.32);
  chamber.position.y = 0.42;
  pulp.add(chamber);
  for (const s of [-1, 1]) pulp.add(new THREE.Mesh(rootGeometry(s, 0.24), pulpMat));

  /* Gum and jawbone cutaway */
  const gumMat = physical("#e9a7a6", { roughness: 0.45, clearcoat: 0.4, clearcoatRoughness: 0.35 });
  const gum = new THREE.Mesh(blockGeometry(0.32), gumMat);
  gum.scale.set(1.45, 0.3, 1.1);
  gum.position.y = -0.1;
  gum.renderOrder = 2;
  tooth.add(gum);
  const boneMat = physical("#eadcc3", { roughness: 0.85, emissive: "#5cc8b2", emissiveIntensity: 0 });
  const bone = new THREE.Mesh(blockGeometry(0.28), boneMat);
  bone.scale.set(1.42, 1.18, 1.07);
  bone.position.y = -1.5;
  bone.renderOrder = 1;
  tooth.add(bone);

  /* Surface details placed by raycasting onto the crown */
  tooth.updateMatrixWorld(true);
  const ray = new THREE.Raycaster();
  const hit = (origin: THREE.Vector3, dir: THREE.Vector3) => {
    ray.set(origin, dir);
    const h = ray.intersectObject(crown)[0];
    return h && h.face ? { p: crownPivot.worldToLocal(h.point.clone()), n: h.face.normal.clone() } : null;
  };
  const onSurface = (m: THREE.Object3D, h: { p: THREE.Vector3; n: THREE.Vector3 }, lift: number) => {
    m.position.copy(h.p).addScaledVector(h.n, lift);
    m.lookAt(m.position.clone().add(h.n));
    crownPivot.add(m);
  };
  const top = hit(new THREE.Vector3(0.38, 6, 0.3), new THREE.Vector3(0, -1, 0));
  const cavityMat = new THREE.MeshStandardMaterial({ color: "#4b3428", roughness: 0.8 });
  const cavity = new THREE.Mesh(new THREE.CircleGeometry(0.2, 40), cavityMat);
  const filling = new THREE.Mesh(new THREE.SphereGeometry(0.22, 32, 16), physical("#fbf8f1", { roughness: 0.15, clearcoat: 1 }));
  filling.scale.set(1, 1, 0.32);
  if (top) {
    onSurface(cavity, top, 0.012);
    onSurface(filling, top, 0);
  }
  const crackMat = new THREE.MeshBasicMaterial({ color: "#6b5444", transparent: true });
  const crack = new THREE.Group();
  crownPivot.add(crack);
  const crackPath = [[0.12, 1.02], [0.05, 0.9], [0.13, 0.78], [0.06, 0.66], [0.12, 0.55]];
  for (let i = 0; i < crackPath.length - 1; i++) {
    const a = hit(new THREE.Vector3(crackPath[i][0], crackPath[i][1] + 0.35, 6), new THREE.Vector3(0, 0, -1));
    const b = hit(new THREE.Vector3(crackPath[i + 1][0], crackPath[i + 1][1] + 0.35, 6), new THREE.Vector3(0, 0, -1));
    if (!a || !b) continue;
    const seg = new THREE.Mesh(new THREE.PlaneGeometry(0.028, a.p.distanceTo(b.p) + 0.02), crackMat);
    seg.position.copy(a.p).add(b.p).multiplyScalar(0.5).addScaledVector(a.n, 0.01);
    seg.lookAt(seg.position.clone().add(a.n));
    const d = b.p.clone().sub(a.p);
    seg.rotateZ(-Math.atan2(d.x, -d.y));
    crack.add(seg);
  }

  /* Porcelain crown cap and whitening gel */
  const capMat = physical("#fbfbf8", { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, opacity: 0 });
  const cap = new THREE.Mesh(crownGeo, capMat);
  cap.scale.setScalar(1.04);
  cap.renderOrder = 6;
  tooth.add(cap);
  const gelMat = new THREE.MeshStandardMaterial({ color: "#7cc2f2", emissive: "#5fb4ee", emissiveIntensity: 0.35, transparent: true, opacity: 0, roughness: 0.1, depthWrite: false });
  const gel = new THREE.Mesh(crownGeo, gelMat);
  gel.scale.setScalar(1.03);
  gel.position.y = -0.5;
  gel.renderOrder = 7;
  crownPivot.add(gel);

  /* Implant */
  const titanium = new THREE.MeshStandardMaterial({ color: "#b9c4cd", metalness: 1, roughness: 0.26, transparent: true });
  const implant = new THREE.Group();
  const screw = new THREE.Group();
  implant.add(screw);
  tooth.add(implant);
  screw.add(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.15, 1.8, 40), titanium));
  for (let i = 0; i < 11; i++) {
    const thread = new THREE.Mesh(new THREE.TorusGeometry(0.225 - 0.006 * i, 0.038, 10, 48), titanium);
    thread.rotation.x = Math.PI / 2;
    thread.position.y = 0.75 - i * 0.15;
    screw.add(thread);
  }
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.25, 32), titanium);
  tip.rotation.x = Math.PI;
  tip.position.y = -1.02;
  screw.add(tip);
  const abutment = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, 0.55, 40), titanium);
  abutment.position.y = 0.15;
  tooth.add(abutment);

  /* Sparkles after whitening */
  const sparkTex = canvasTexture(64, (c, w, h) => {
    radial(c, w, h, [[0, "rgba(255,255,255,1)"], [0.25, "rgba(220,240,255,.6)"], [1, "rgba(200,230,255,0)"]]);
    c.fillStyle = "#fff";
    c.fillRect(w / 2 - 1, 4, 2, h - 8);
    c.fillRect(4, h / 2 - 1, w - 8, 2);
  });
  const sparks: THREE.Sprite[] = [];
  for (let i = 0; i < 7; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex, transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending }));
    const a = (i / 7) * Math.PI * 2;
    s.position.set(Math.cos(a) * 1.05, 0.6 + ((i * 37) % 10) / 14, Math.sin(a) * 0.95);
    tooth.add(s);
    sparks.push(s);
  }

  /* Warm halo and soft floor shadow */
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: canvasTexture(256, (c, w, h) => radial(c, w, h, [[0, "rgba(232,219,197,1)"], [0.5, "rgba(238,229,212,.7)"], [1, "rgba(245,241,234,0)"]])),
    transparent: true,
    depthWrite: false,
  }));
  halo.scale.set(7.5, 7.5, 1);
  halo.position.set(0, -0.4, -3);
  halo.renderOrder = -1;
  rig.add(halo);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: canvasTexture(256, (c, w, h) => radial(c, w, h, [[0, "rgba(70,55,35,.2)"], [0.5, "rgba(70,55,35,.07)"], [1, "rgba(70,55,35,0)"]])),
    transparent: true,
    depthWrite: false,
  });
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), shadowMat);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -2.75;
  rig.add(shadow);

  /* State */
  const P = Object.fromEntries(KEYS.map((k) => [k, 0])) as Record<SceneParamKey, number>;
  const sections = opts.sections.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
  const treatIndex = opts.sections.indexOf(opts.treatmentSection);
  let W = 1, H = 1, mobile = false;
  let cur: (Pose & { f: number }) | null = null;
  let rotY = 0.6, vel = 0, dragX: number | null = null;

  const resize = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    mobile = camera.aspect < 0.85;
  };
  resize();
  window.addEventListener("resize", resize);

  const drag = opts.dragTarget;
  const onDown = (e: PointerEvent) => {
    dragX = e.clientX;
    drag?.setPointerCapture(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (dragX === null) return;
    const dx = e.clientX - dragX;
    dragX = e.clientX;
    rotY += dx * 0.012;
    vel = dx * 0.012;
  };
  const onUp = () => {
    dragX = null;
  };
  drag?.addEventListener("pointerdown", onDown);
  drag?.addEventListener("pointermove", onMove);
  drag?.addEventListener("pointerup", onUp);
  drag?.addEventListener("pointercancel", onUp);

  const halfHeight = () => Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;

  /** Pose from scroll: interpolates between the two sections around the viewport centre. */
  const layout = () => {
    const poses = mobile ? MOBILE : DESKTOP;
    const centre = window.scrollY + H / 2;
    const mids = sections.map((s) => s.offsetTop + s.offsetHeight / 2);
    let i = 0;
    while (i < mids.length - 2 && centre > mids[i + 1]) i++;
    const t = Math.min(1, Math.max(0, (centre - mids[i]) / (mids[i + 1] - mids[i])));
    const e = t * t * (3 - 2 * t);
    const a = poses[sections[i].id], b = poses[sections[i + 1].id];
    return {
      x: a.x + (b.x - a.x) * e,
      y: a.y + (b.y - a.y) * e,
      s: a.s + (b.s - a.s) * e,
      c: a.c + (b.c - a.c) * e,
      f: Math.min(sections.length - 1, Math.max(0, i + t)),
    };
  };

  const base = new THREE.Color("#f4eddf"), yellow = new THREE.Color("#e2c98c"), white = new THREE.Color("#ffffff");
  const pulpRed = new THREE.Color("#e0566b"), pulpEmpty = new THREE.Color("#f1d2c8"), pulpSealed = new THREE.Color("#e8873a");
  const cavityDark = new THREE.Color("#4b3428"), cavityClean = new THREE.Color("#e8c3b4");
  const tmp = new THREE.Color();

  let last = performance.now(), time = 0, first = true, frame = 0, running = true;

  const loop = (now: number) => {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!reduce) time += dt;

    const target = layout();
    if (!cur) cur = { ...target };
    const k = reduce ? 1 : 1 - Math.exp(-dt * 3.4);
    cur.x += (target.x - cur.x) * k;
    cur.y += (target.y - cur.y) * k;
    cur.s += (target.s - cur.s) * k;
    cur.c += (target.c - cur.c) * k;
    cur.f += (target.f - cur.f) * k;

    const wT = Math.max(0, 1 - Math.abs(cur.f - treatIndex));
    const params = opts.getParams();
    const kp = reduce ? 1 : 1 - Math.exp(-dt * 3);
    for (const key of KEYS) P[key] += ((params[key] ?? 0) * smooth(0.3, 0.8, wT) - P[key]) * kp;

    const h = halfHeight(), amp = Math.min(2.6, h * camera.aspect * 0.5);
    rig.position.set(cur.x * amp, cur.y * h * 0.55, 0);
    rig.scale.setScalar(cur.s * (mobile ? 1 : Math.min(1, camera.aspect / 1.2 + 0.12)));
    if (dragX === null) {
      vel *= Math.pow(0.05, dt);
      rotY += vel + (reduce ? 0 : dt * (0.16 * (1 - wT) + 0.05 * wT));
    }
    tooth.rotation.y = rotY + Math.sin(time * 0.5) * 0.06 * wT;
    tooth.rotation.x = 0.28 + 0.08 * wT;
    tooth.position.y = 0.6 + Math.sin(time * 1.1) * 0.05;

    /* Apply treatment params */
    const xr = P.xray, gone = P.gone, ctx = Math.max(0, Math.min(1, cur.c));
    enamel.color.copy(tmp.copy(base).lerp(yellow, P.yellow * 0.85).lerp(white, P.white * 0.7));
    const enamelOpacity = (1 - gone) * (1 - xr * 0.78);
    enamel.opacity = enamelOpacity;
    enamel.depthWrite = enamelOpacity > 0.98;
    crown.visible = enamelOpacity > 0.01;
    crownPivot.scale.setScalar(1 - P.shrink * 0.13);
    dentinMat.opacity = xr * 0.25 * (1 - gone);
    dentin.visible = dentinMat.opacity > 0.01;
    rootMat.opacity = (1 - gone) * (1 - Math.max(0, xr - 0.5) * 0.6);
    rootMat.depthWrite = rootMat.opacity > 0.98;
    roots.visible = rootMat.opacity > 0.01;
    pulpMat.opacity = Math.min(1, xr * 1.4) * (1 - gone);
    pulp.visible = pulpMat.opacity > 0.01;
    tmp.copy(pulpRed).lerp(pulpEmpty, P.pulpE).lerp(pulpSealed, P.gp);
    pulpMat.color.copy(tmp);
    pulpMat.emissive.copy(tmp);
    pulpMat.emissiveIntensity = 0.25 + 0.5 * P.pulpR * (0.6 + 0.4 * Math.sin(time * 5));
    const narrow = 1 - 0.25 * P.pulpE * (1 - P.gp);
    pulp.scale.set(narrow, 1, narrow);
    gumMat.opacity = ctx * (0.96 - xr * 0.5);
    gumMat.depthWrite = false;
    gum.visible = gumMat.opacity > 0.01;
    boneMat.opacity = ctx * 0.5;
    boneMat.depthWrite = false;
    bone.visible = boneMat.opacity > 0.01;
    boneMat.emissiveIntensity = P.heal * (0.35 + 0.2 * Math.sin(time * 3));
    cavity.visible = P.cav > 0.02 && enamelOpacity > 0.05;
    cavity.scale.setScalar(Math.max(0.001, P.cav));
    cavityMat.color.copy(cavityDark).lerp(cavityClean, P.clean);
    filling.visible = P.fill > 0.02 && enamelOpacity > 0.05;
    filling.scale.set(P.fill, P.fill, P.fill * 0.32);
    crack.visible = P.crack > 0.02 && enamelOpacity > 0.05;
    crackMat.opacity = P.crack;
    capMat.opacity = P.cap;
    capMat.depthWrite = P.cap > 0.98;
    cap.visible = P.cap > 0.01;
    cap.position.y = (1 - P.cap) * 2.6;
    gelMat.opacity = P.gel * 0.55 * (1 - gone);
    gel.visible = gelMat.opacity > 0.01;
    implant.visible = P.imp > 0.02;
    titanium.opacity = Math.min(1, P.imp * 4);
    titanium.depthWrite = titanium.opacity > 0.98;
    implant.position.y = -1.1 + (1 - P.imp) * 3.6;
    screw.rotation.y = P.imp * Math.PI * 9;
    abutment.visible = P.abut > 0.02;
    abutment.scale.setScalar(Math.max(0.001, P.abut));
    sparks.forEach((s, i) => {
      s.material.opacity = P.white * (1 - P.yellow) * (0.5 + 0.5 * Math.sin(time * 3 + i * 1.7));
      s.scale.setScalar(0.35 + 0.15 * Math.sin(time * 2 + i));
    });

    renderer.render(scene, camera);
    if (first) {
      first = false;
      opts.onReady?.();
    }
    frame = requestAnimationFrame(loop);
  };

  const onVisibility = () => {
    running = !document.hidden;
    if (running) {
      last = performance.now();
      frame = requestAnimationFrame(loop);
    } else cancelAnimationFrame(frame);
  };
  document.addEventListener("visibilitychange", onVisibility);
  frame = requestAnimationFrame(loop);

  return function dispose() {
    running = false;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibility);
    drag?.removeEventListener("pointerdown", onDown);
    drag?.removeEventListener("pointermove", onMove);
    drag?.removeEventListener("pointerup", onUp);
    drag?.removeEventListener("pointercancel", onUp);
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Sprite) {
        o.geometry.dispose();
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        mats.forEach((m: THREE.Material & { map?: THREE.Texture | null }) => {
          m.map?.dispose();
          m.dispose();
        });
      }
    });
    scene.environment?.dispose();
    renderer.dispose();
  };
}
