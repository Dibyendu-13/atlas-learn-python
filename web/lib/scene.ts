// The 3D keyboard on the dashboard. Everything is modelled here; there are no files to download.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { type KeyInfo, place, type Placed } from "./keyboard";

export type SceneState = { done: Set<string>; next: string | null; selected: string | null };
type Options = {
  keys: KeyInfo[];
  state: SceneState;
  dark: boolean;
  still: boolean; // the visitor asked for less motion
  font: string;
  onSelect: (id: string) => void;
};
type Cap = Placed & {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>;
  glow: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  sign: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  y: number;
  speed: number;
  delay: number;
};

const LIME = "#c8f56b";
const LAVENDER = "#b8a7f9";
const OBSIDIAN = "#0c0d0f";
const TOP = 0.56;
const DISH = 0.05;

/** A solid made of rounded rectangles stacked from bottom to top. */
function loft(width: number, depth: number, radius: number, rings: [y: number, inset: number, scale?: number][]) {
  const points: number[] = [];
  const index: number[] = [];
  const corner = 7;
  const round = 4 * (corner + 1);
  for (const [y, inset, scale = 1] of rings) {
    const [w, d] = [width / 2 - inset, depth / 2 - inset];
    const r = Math.max(0.03, radius - inset * 0.35);
    for (let c = 0; c < 4; c++) {
      const [sx, sz] = [c === 0 || c === 3 ? 1 : -1, c < 2 ? 1 : -1];
      for (let i = 0; i <= corner; i++) {
        const angle = ((c + i / corner) * Math.PI) / 2;
        points.push((sx * (w - r) + r * Math.cos(angle)) * scale, y, (sz * (d - r) + r * Math.sin(angle)) * scale);
      }
    }
  }
  for (let ring = 0; ring < rings.length - 1; ring++) {
    for (let i = 0; i < round; i++) {
      const [a, b] = [ring * round + i, ring * round + ((i + 1) % round)];
      index.push(a, a + round, b, b, a + round, b + round);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** A keycap: narrower at the top, soft shoulders and a shallow dish for the finger. */
const keycap = (width: number) =>
  loft(width - 0.07, 0.93, 0.13, [
    [0, 0],
    [0.07, 0],
    [0.44, 0.085],
    [0.5, 0.105],
    [0.54, 0.135],
    [TOP, 0.18],
    ...[0.92, 0.75, 0.5, 0.25, 0].map(
      (s) => [TOP - DISH * (1 - s * s), 0.18, s] as [number, number, number],
    ),
  ]);

function picture(width: number, height: number, draw: (pen: CanvasRenderingContext2D) => void) {
  const canvas = Object.assign(document.createElement("canvas"), { width, height });
  draw(canvas.getContext("2d")!);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Bolt as a small glossy figure, about two keys tall. */
function makeBolt() {
  const paint = (color: string, more = {}) =>
    new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2, ...more });
  const blue = paint("#f5f3ee");
  const grey = paint("#4a4d54", { metalness: 0.6 });
  const yellow = paint(LIME);
  const body = new THREE.Group();
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    body.add(mesh);
    return mesh;
  };
  for (const side of [-1, 1]) {
    add(new RoundedBoxGeometry(0.2, 0.1, 0.26, 4, 0.045), blue, side * 0.14, 0.05, 0.03);
    add(new THREE.CylinderGeometry(0.05, 0.05, 0.2, 16), grey, side * 0.14, 0.18);
  }
  add(new RoundedBoxGeometry(0.62, 0.58, 0.42, 6, 0.11), blue, 0, 0.55);
  add(new RoundedBoxGeometry(0.32, 0.24, 0.04, 4, 0.02), paint("#26282c"), 0, 0.58, 0.205);
  add(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 16), grey, 0, 0.88);

  const head = new THREE.Group();
  head.position.y = 0.92;
  body.add(head);
  const onHead = (mesh: THREE.Mesh) => head.add(mesh);
  const at = (mesh: THREE.Mesh, x: number, y: number, z: number) => {
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    onHead(mesh);
    return mesh;
  };
  at(new THREE.Mesh(new RoundedBoxGeometry(0.98, 0.66, 0.56, 8, 0.17), blue), 0, 0.33, 0);
  for (const side of [-1, 1]) {
    at(new THREE.Mesh(new RoundedBoxGeometry(0.1, 0.24, 0.24, 4, 0.045), grey), side * 0.53, 0.33, 0);
  }
  at(new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 10), grey), 0, 0.75, 0);
  at(new THREE.Mesh(new THREE.SphereGeometry(0.075, 24, 16), yellow), 0, 0.88, 0);
  at(
    new THREE.Mesh(
      new RoundedBoxGeometry(0.8, 0.49, 0.06, 6, 0.028),
      new THREE.MeshPhysicalMaterial({ color: "#0c0d0f", roughness: 0.12, clearcoat: 1 }),
    ),
    0, 0.33, 0.266,
  );
  const face = (shut: boolean) =>
    picture(512, 314, (pen) => {
      pen.fillStyle = pen.strokeStyle = LIME;
      pen.lineWidth = 17;
      pen.lineCap = "round";
      for (const x of [146, 366]) {
        pen.beginPath();
        if (shut) {
          pen.moveTo(x - 36, 128);
          pen.lineTo(x + 36, 128);
          pen.stroke();
        } else {
          pen.ellipse(x, 126, 40, 46, 0, 0, 7);
          pen.fill();
        }
      }
      pen.beginPath();
      pen.arc(256, 176, 62, 0.35, Math.PI - 0.35);
      pen.stroke();
    });
  const faces = [face(false), face(true)];
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.76, 0.466),
    new THREE.MeshBasicMaterial({ map: faces[0], transparent: true, toneMapped: false }),
  );
  screen.position.set(0, 0.33, 0.299);
  head.add(screen);

  const arms = [-1, 1].map((side) => {
    const arm = new THREE.Group();
    arm.position.set(side * 0.33, 0.74, 0);
    const bar = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.28, 6, 12), grey);
    bar.position.y = -0.18;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 16), yellow);
    hand.position.y = -0.4;
    for (const part of [bar, hand]) part.castShadow = true;
    arm.add(bar, hand);
    arm.rotation.z = side * 0.5;
    body.add(arm);
    return arm;
  });
  return { body, head, arms, blink: (shut: boolean) => (screen.material.map = faces[shut ? 1 : 0]) };
}

export function createScene(canvas: HTMLCanvasElement, options: Options) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  const maker = new THREE.PMREMGenerator(renderer);
  const room = maker.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = room.texture;
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);

  const sun = new THREE.DirectionalLight("#ffffff", 2.4);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight("#cfc6f5", 1);
  rim.position.set(-8, 5, -9);
  scene.add(rim);

  const board = new THREE.Group();
  scene.add(board);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.25 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.92;
  floor.receiveShadow = true;
  scene.add(floor);

  const metal = new THREE.MeshPhysicalMaterial({ metalness: 0.75, roughness: 0.42 });
  const plate = new THREE.MeshStandardMaterial({ metalness: 0.5, roughness: 0.6 });
  const halo = picture(128, 128, (pen) => {
    const spread = pen.createRadialGradient(64, 64, 18, 64, 64, 64);
    spread.addColorStop(0, "#fff");
    spread.addColorStop(1, "#fff0");
    pen.fillStyle = spread;
    pen.fillRect(0, 0, 128, 128);
  });
  const words = new Map<string, THREE.CanvasTexture>();
  const word = (text: string) => {
    if (!words.has(text)) {
      words.set(
        text,
        picture(256, 128, (pen) => {
          pen.fillStyle = "#fff";
          pen.font = `750 ${text.length > 2 ? 62 : 92}px ${options.font}, sans-serif`;
          pen.textAlign = "center";
          pen.textBaseline = "middle";
          pen.fillText(text, 128, 70);
        }),
      );
    }
    return words.get(text)!;
  };

  const bolt = makeBolt();
  board.add(bolt.body);

  let { state, dark } = options;
  let caps: Cap[] = [];
  let units = 0;
  let size = { width: 16, depth: 6 };
  let hovered: Cap | null = null;
  let pressed: Cap | null = null;
  let hop = 0;
  let hopSpeed = 0;
  let turn = 0; // where the visitor has turned the keyboard
  const aim = { x: 0, y: 0 };
  const now = { x: 0, y: 0, turn: 0 };
  let began = performance.now();
  let frame = 0;
  let before = 0;
  let visible = true;
  let gone = false;
  const parts: THREE.Mesh[] = [];

  const wake = () => {
    if (!frame && visible && !gone) {
      before = performance.now();
      frame = requestAnimationFrame(draw);
    }
  };

  function build() {
    for (const part of parts) {
      part.geometry.dispose();
      part.removeFromParent();
    }
    parts.length = 0;
    for (const cap of caps) {
      cap.mesh.removeFromParent();
      cap.glow.removeFromParent();
      cap.mesh.material.dispose();
      cap.glow.material.dispose();
      cap.sign.material.dispose();
    }
    const placed = place(options.keys, units);
    size = { width: units, depth: placed.rows };

    // The case: a solid body, a dark plate, and a raised frame around the keys.
    const [w, d] = [units + 0.9, placed.rows + 0.9];
    const base = new THREE.Mesh(
      loft(w, d, 0.55, [[-0.9, 0.35], [-0.9, 0.3], [-0.78, 0.1], [-0.62, 0.02], [-0.5, 0], [-0.04, 0]]),
      metal,
    );
    const outline = (shape: THREE.Shape | THREE.Path, x: number, y: number, r: number) => {
      shape.moveTo(-x + r, -y);
      shape.lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r);
      shape.lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y);
      shape.lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r);
      shape.lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y);
      return shape;
    };
    const ring = outline(new THREE.Shape(), w / 2 - 0.05, d / 2 - 0.05, 0.5) as THREE.Shape;
    ring.holes.push(outline(new THREE.Path(), units / 2 + 0.07, placed.rows / 2 + 0.07, 0.16));
    const frameGeometry = new THREE.ExtrudeGeometry(ring, {
      depth: 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 14,
    });
    frameGeometry.rotateX(-Math.PI / 2);
    const edge = new THREE.Mesh(frameGeometry, metal);
    edge.position.y = -0.09;
    const bed = new THREE.Mesh(new THREE.BoxGeometry(units + 0.16, 0.08, placed.rows + 0.16), plate);
    bed.position.y = -0.06;
    for (const mesh of [base, edge, bed]) {
      mesh.castShadow = mesh.receiveShadow = true;
      board.add(mesh);
      parts.push(mesh);
    }

    const shapes = new Map<number, THREE.BufferGeometry>();
    caps = placed.keys.map((key) => {
      const width = Math.round(key.width * 100) / 100;
      if (!shapes.has(width)) shapes.set(width, keycap(width));
      const mesh = new THREE.Mesh(
        shapes.get(width)!,
        new THREE.MeshPhysicalMaterial({ roughness: 0.48, clearcoat: 0.25, clearcoatRoughness: 0.5 }),
      );
      mesh.position.set(key.x, 0, key.z);
      mesh.castShadow = mesh.receiveShadow = true;
      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(key.width + 0.75, 1.75),
        new THREE.MeshBasicMaterial({ map: halo, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      glow.rotation.x = -Math.PI / 2;
      glow.position.set(key.x, 0.01, key.z);
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(0.72, 0.36),
        new THREE.MeshBasicMaterial({ map: word(key.legend), transparent: true, depthWrite: false }),
      );
      sign.rotation.x = -Math.PI / 2;
      sign.position.y = TOP - DISH + 0.026;
      mesh.add(sign);
      board.add(mesh, glow);
      const delay = 120 + (key.x + units / 2) * 34 + (key.z + placed.rows / 2) * 60;
      return { ...key, mesh, glow, sign, y: options.still ? 0 : -1.1, speed: 0, delay };
    });
    began = performance.now();
    paint();
  }

  /** Give every key the color of what the learner has done. */
  function paint() {
    metal.color.set(dark ? "#5a5c61" : "#cfcabf");
    plate.color.set(dark ? "#0c0d0f" : "#8d897f");
    scene.environmentIntensity = dark ? 0.55 : 0.85;
    sun.intensity = dark ? 2.2 : 2.4;
    rim.intensity = dark ? 1.5 : 0.5;
    floor.material.opacity = dark ? 0.5 : 0.16;
    for (const cap of caps) {
      const done = state.done.has(cap.id);
      const wide = cap.id.endsWith("-quiz");
      const light = wide ? LAVENDER : LIME; // assessments are lavender
      const { material } = cap.mesh;
      material.color.set(done ? light : dark ? (wide ? "#3d4046" : "#26282c") : wide ? "#d3cec2" : "#f4f1ea");
      material.emissive.set(done ? light : "#000");
      material.emissiveIntensity = dark ? 0.32 : 0.06;
      cap.glow.material.color.set(cap.id === state.next || cap.id === state.selected ? LIME : light);
      const lit = done ? 0.7 : cap.id === state.next ? 1 : cap.id === state.selected ? 0.8 : 0;
      cap.glow.material.opacity = lit * (dark ? 0.9 : 0.6);
      cap.glow.visible = lit > 0;
      cap.sign.material.color.set(done || !dark ? OBSIDIAN : "#f5f3ee");
    }
    wake();
  }

  const goal = (cap: Cap) =>
    cap === pressed ? -0.2 : cap.id === state.selected ? 0.12 : cap === hovered ? 0.1 : 0;

  function draw(time: number) {
    frame = 0;
    const step = Math.min((time - before) / 1000, 1 / 30);
    before = time;
    let busy = false;
    for (const cap of caps) {
      const waiting = !options.still && time - began < cap.delay;
      if (waiting) busy = true;
      else {
        const target = goal(cap);
        if (options.still) cap.y = target;
        else {
          cap.speed += ((target - cap.y) * 420 - cap.speed * 24) * step;
          cap.y += cap.speed * step;
        }
        if (Math.abs(target - cap.y) > 0.0008 || Math.abs(cap.speed) > 0.008) busy = true;
      }
      cap.mesh.position.y = cap.y;
    }

    const ground = caps.find((cap) => cap.id === state.next) ?? caps.findLast((cap) => state.done.has(cap.id));
    bolt.body.visible = !!ground;
    if (ground) {
      hopSpeed -= 13 * step;
      hop += hopSpeed * step;
      if (hop <= 0) {
        hop = 0;
        hopSpeed = 0;
      } else busy = true;
      bolt.body.position.set(ground.x, ground.y + TOP - DISH + 0.01 + hop, ground.z + 0.04);
      const lift = Math.min(1, hop * 3);
      bolt.arms.forEach((arm, i) => (arm.rotation.z = (i ? 1 : -1) * (0.5 + lift * 2.1)));
    }

    const ease = options.still ? 1 : 1 - Math.exp(-step * 7);
    now.x += (aim.x - now.x) * ease;
    now.y += (aim.y - now.y) * ease;
    now.turn += (turn - now.turn) * ease;
    if (Math.abs(aim.x - now.x) + Math.abs(aim.y - now.y) + Math.abs(turn - now.turn) > 0.0015) busy = true;
    board.rotation.y = now.turn + now.x * 0.07;
    board.rotation.x = now.y * 0.03;
    bolt.head.rotation.y = now.x * 0.55 - now.turn;
    bolt.head.rotation.x = now.y * 0.2 - 0.08;
    renderer.render(scene, camera);
    if (busy) frame = requestAnimationFrame(draw);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // On a phone the same keys make a tall keypad, so that each one is large enough to touch.
    const wanted = camera.aspect < 1.15 ? 6 : 10;
    if (wanted !== units) {
      units = wanted;
      build();
    }
    const tall = units === 6;
    const slope = tall ? 1.02 : 0.86;
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const byWidth = (size.width + (tall ? 1.4 : 3.4)) / 2 / (half * camera.aspect);
    const byHeight = ((size.depth + 1) * Math.sin(slope) + (tall ? 2.6 : 3.6)) / 2 / half;
    const away = Math.max(byWidth + (size.depth / 2) * Math.cos(slope), byHeight);
    camera.position.set(0, Math.sin(slope) * away, Math.cos(slope) * away);
    camera.lookAt(0, 0.35, 0);
    if (tall) camera.clearViewOffset();
    else camera.setViewOffset(width, height, 0, -height * 0.045, width, height);
    camera.updateProjectionMatrix();
    sun.position.set(-6, 12, 5);
    const reach = Math.max(size.width, size.depth) / 2 + 2;
    Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 32 });
    sun.shadow.camera.updateProjectionMatrix();
    wake();
  }

  // Touch, mouse and turning
  const ray = new THREE.Raycaster();
  const point = new THREE.Vector2();
  const find = (event: PointerEvent): Cap | "bolt" | null => {
    const box = canvas.getBoundingClientRect();
    point.set(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
    ray.setFromCamera(point, camera);
    const hit = ray.intersectObjects([bolt.body, ...caps.map((cap) => cap.mesh)], true)[0];
    if (!hit) return null;
    return caps.find((cap) => cap.mesh === hit.object || cap.sign === hit.object) ?? "bolt";
  };
  let start: { x: number; turn: number; on: Cap | "bolt" | null; moved: boolean } | null = null;
  const jump = () => {
    if (hop === 0 && !options.still) hopSpeed = 3.4;
  };
  const move = (event: PointerEvent) => {
    if (start && Math.abs(event.clientX - start.x) > 7) start.moved = true;
    if (start?.moved) {
      turn = Math.max(-0.6, Math.min(0.6, start.turn + (event.clientX - start.x) * 0.004));
      pressed = null;
    } else if (event.pointerType === "mouse") {
      const on = find(event);
      hovered = on === "bolt" ? null : on;
      canvas.style.cursor = on ? "pointer" : "grab";
      if (!options.still) {
        const box = canvas.getBoundingClientRect();
        aim.x = ((event.clientX - box.left) / box.width) * 2 - 1;
        aim.y = ((event.clientY - box.top) / box.height) * 2 - 1;
      }
    }
    wake();
  };
  const down = (event: PointerEvent) => {
    const on = find(event);
    start = { x: event.clientX, turn, on, moved: false };
    pressed = on === "bolt" ? null : on;
    canvas.setPointerCapture(event.pointerId);
    wake();
  };
  const up = () => {
    if (start && !start.moved) {
      if (start.on === "bolt") {
        jump();
        if (state.next) options.onSelect(state.next);
      } else if (start.on) options.onSelect(start.on.id);
    }
    start = pressed = null;
    wake();
  };
  const leave = () => {
    hovered = null;
    aim.x = aim.y = 0;
    wake();
  };
  const cancel = () => {
    start = pressed = null;
    leave();
  };
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  canvas.addEventListener("pointerleave", leave);

  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  sight.observe(canvas);
  const eyes = options.still
    ? 0
    : window.setInterval(() => {
        if (!visible) return;
        bolt.blink(true);
        wake();
        setTimeout(() => {
          bolt.blink(false);
          wake();
        }, 130);
      }, 4200);
  resize();
  const hello = window.setTimeout(jump, 1500);

  return {
    update(next: SceneState) {
      const moved = next.next !== state.next;
      state = next;
      paint();
      if (moved) jump();
    },
    theme(value: boolean) {
      dark = value;
      paint();
    },
    dispose() {
      gone = true;
      cancelAnimationFrame(frame);
      clearInterval(eyes);
      clearTimeout(hello);
      sizes.disconnect();
      sight.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", cancel);
      canvas.removeEventListener("pointerleave", leave);
      scene.traverse((item) => {
        if (!(item instanceof THREE.Mesh)) return;
        item.geometry.dispose();
        (item.material as THREE.Material).dispose();
      });
      for (const texture of [halo, ...words.values()]) texture.dispose();
      room.dispose();
      maker.dispose();
      renderer.dispose();
    },
  };
}
