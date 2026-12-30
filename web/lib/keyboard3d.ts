// The keyboard on the landing page. It is modelled here, so there are no files to download.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

type Legend = [code: string, label: string, width?: number];
const ROWS: Legend[][] = [
  [["Backquote", "`"], ["Digit1", "1"], ["Digit2", "2"], ["Digit3", "3"], ["Digit4", "4"], ["Digit5", "5"], ["Digit6", "6"], ["Digit7", "7"], ["Digit8", "8"], ["Digit9", "9"], ["Digit0", "0"], ["Minus", "-"], ["Equal", "="], ["Backspace", "delete", 2]],
  [["Tab", "tab", 1.5], ..."QWERTYUIOP".split("").map((x): Legend => [`Key${x}`, x]), ["BracketLeft", "["], ["BracketRight", "]"], ["Backslash", "\\", 1.5]],
  [["CapsLock", "caps", 1.75], ..."ASDFGHJKL".split("").map((x): Legend => [`Key${x}`, x]), ["Semicolon", ";"], ["Quote", "'"], ["Enter", "enter", 2.25]],
  [["ShiftLeft", "shift", 2.25], ..."ZXCVBNM".split("").map((x): Legend => [`Key${x}`, x]), ["Comma", ","], ["Period", "."], ["Slash", "/"], ["ShiftRight", "shift", 2.75]],
  [["ControlLeft", "ctrl", 1.25], ["AltLeft", "alt", 1.25], ["MetaLeft", "", 1.25], ["Space", "", 6.25], ["MetaRight", "", 1.25], ["AltRight", "alt", 1.25], ["Fn", "fn", 1.25], ["ControlRight", "ctrl", 1.25]],
];
const SYMBOLS: Record<string, string> = {
  "`": "Backquote", "-": "Minus", "=": "Equal", "[": "BracketLeft", "]": "BracketRight", "\\": "Backslash",
  ";": "Semicolon", "'": "Quote", ",": "Comma", ".": "Period", "/": "Slash", " ": "Space",
};
const SHIFTED: Record<string, string> = {
  "~": "`", "!": "1", "@": "2", "#": "3", $: "4", "%": "5", "^": "6", "&": "7", "*": "8", "(": "9", ")": "0",
  _: "-", "+": "=", "{": "[", "}": "]", "|": "\\", ":": ";", '"': "'", "<": ",", ">": ".", "?": "/",
};
/** The keys to press for a character: `(` needs Shift and 9. */
export function keysFor(character: string): string[] {
  const plain = SHIFTED[character];
  const base = plain ?? character;
  const code = SYMBOLS[base] ?? (/\d/.test(base) ? `Digit${base}` : `Key${base.toUpperCase()}`);
  return plain || /[A-Z]/.test(character) ? ["ShiftLeft", code] : [code];
}
/** What a click on a key types. */
const typed = (code: string) =>
  code.startsWith("Key") ? code.slice(3).toLowerCase()
  : code.startsWith("Digit") ? code.slice(5)
  : (Object.entries(SYMBOLS).find(([, x]) => x === code)?.[0] ?? null);

const TOP = 0.54;
const DISH = 0.055;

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
  loft(width - 0.07, 0.93, 0.12, [
    [0, 0], [0.07, 0], [0.42, 0.085], [0.48, 0.105], [0.52, 0.135], [TOP, 0.18],
    ...[0.92, 0.75, 0.5, 0.25, 0].map((s) => [TOP - DISH * (1 - s * s), 0.18, s] as [number, number, number]),
  ]);

type Key = {
  code: string;
  x: number;
  cap: THREE.Mesh<THREE.BufferGeometry, THREE.MeshPhysicalMaterial>;
  legend: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial> | null;
  glow: THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>;
  y: number;
  speed: number;
  heat: number; // how brightly it is lit, from 0 to 1
  held: boolean;
  until: number;
  delay: number;
};

export function createKeyboard(
  canvas: HTMLCanvasElement,
  options: { dark: boolean; still: boolean; font: string; onType: (key: string) => void },
) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  renderer.toneMapping = THREE.NeutralToneMapping;
  const scene = new THREE.Scene();
  const maker = new THREE.PMREMGenerator(renderer);
  const room = maker.fromScene(new RoomEnvironment(), 0.03);
  scene.environment = room.texture;
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 120);

  const sun = new THREE.DirectionalLight("#ffffff", 2);
  sun.position.set(-7, 11, 2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 7, bottom: -7, near: 1, far: 30 });
  const rim = new THREE.DirectionalLight("#cfc6f5", 1);
  rim.position.set(9, 4, -9);
  scene.add(sun, rim);

  const board = new THREE.Group();
  scene.add(board);
  const picture = (width: number, height: number, draw: (pen: CanvasRenderingContext2D) => void) => {
    const sheet = Object.assign(document.createElement("canvas"), { width, height });
    draw(sheet.getContext("2d")!);
    const texture = new THREE.CanvasTexture(sheet);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  };
  const halo = picture(128, 128, (pen) => {
    const spread = pen.createRadialGradient(64, 64, 14, 64, 64, 64);
    spread.addColorStop(0, "#fff");
    spread.addColorStop(1, "#fff0");
    pen.fillStyle = spread;
    pen.fillRect(0, 0, 128, 128);
  });

  // The case: a machined body with a raised frame around the keys.
  const metal = new THREE.MeshPhysicalMaterial({ metalness: 0.75, roughness: 0.42 });
  const plate = new THREE.MeshStandardMaterial({ metalness: 0.4, roughness: 0.7 });
  const outline = <T extends THREE.Path>(shape: T, x: number, y: number, r: number) => {
    shape.moveTo(-x + r, -y);
    shape.lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r);
    shape.lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y);
    shape.lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r);
    shape.lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y);
    return shape;
  };
  const ring = outline(new THREE.Shape(), 7.92, 2.92, 0.42);
  ring.holes.push(outline(new THREE.Path(), 7.57, 2.57, 0.16));
  const frameShape = new THREE.ExtrudeGeometry(ring, {
    depth: 0.3, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 5, curveSegments: 14,
  }).rotateX(-Math.PI / 2);
  const solids: [THREE.BufferGeometry, THREE.Material, number][] = [
    [loft(15.94, 5.94, 0.47, [[-0.8, 0.3], [-0.72, 0.1], [-0.58, 0.02], [-0.45, 0], [-0.04, 0]]), metal, 0],
    [frameShape, metal, -0.09],
    [new THREE.BoxGeometry(15.16, 0.08, 5.16), plate, -0.06],
  ];
  for (const [geometry, material, y] of solids) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.y = y;
    mesh.castShadow = mesh.receiveShadow = true;
    board.add(mesh);
  }

  const shapes = new Map<number, THREE.BufferGeometry>();
  const keys: Key[] = ROWS.flatMap((row, line) => {
    let left = -7.5;
    return row.map(([code, label, width = 1]): Key => {
      const x = left + width / 2;
      left += width;
      const z = line - 2;
      if (!shapes.has(width)) shapes.set(width, keycap(width));
      const cap = new THREE.Mesh(
        shapes.get(width)!,
        new THREE.MeshPhysicalMaterial({ roughness: 0.52, clearcoat: 0.3, clearcoatRoughness: 0.45 }),
      );
      cap.position.set(x, 0, z);
      cap.castShadow = cap.receiveShadow = true;
      let legend: Key["legend"] = null;
      if (label) {
        const small = label.length > 1;
        const texture = picture(256, 128, (pen) => {
          pen.fillStyle = "#fff";
          pen.font = `${small ? 500 : 600} ${small ? 50 : 78}px ${options.font}, sans-serif`;
          pen.textAlign = "center";
          pen.textBaseline = "middle";
          pen.fillText(label, 128, 68);
        });
        legend = new THREE.Mesh(
          new THREE.PlaneGeometry(0.76, 0.38),
          new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
        );
        legend.rotation.x = -Math.PI / 2;
        legend.position.y = TOP - DISH + 0.028;
        cap.add(legend);
      }
      const glow = new THREE.Mesh(
        new THREE.PlaneGeometry(width + 0.9, 1.9),
        new THREE.MeshBasicMaterial({ map: halo, color: "#c8f56b", transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }),
      );
      glow.rotation.x = -Math.PI / 2;
      glow.position.set(x, 0.02, z);
      board.add(cap, glow);
      return { code, x, cap, legend, glow, y: options.still ? 0 : -1, speed: 0, heat: 0, held: false, until: 0, delay: 80 + (x + 7.5) * 30 + (2 - z) * 55 };
    });
  });
  const byCode = new Map(keys.map((key) => [key.code, key]));

  let dark = options.dark;
  const lime = new THREE.Color("#c8f56b");
  const rest = new THREE.Color();
  const accent = new THREE.Color();
  const text = new THREE.Color();
  const black = new THREE.Color("#0c0d0f");
  const aim = { x: 0, y: 0 };
  const now = { x: 0, y: 0 };
  let began = performance.now();
  let frame = 0;
  let before = 0;
  let visible = true;
  let gone = false;
  let yaw = 0;
  let narrow = false; // phones and tablets, where the keyboard has a place of its own

  const wake = () => {
    if (frame || !visible || gone) return;
    before = performance.now();
    frame = requestAnimationFrame(draw);
  };
  const paint = () => {
    rest.set(dark ? "#26282c" : "#f4f1ea");
    accent.set(dark ? "#3d4046" : "#d3cec2");
    text.set(dark ? "#f5f3ee" : "#1b1d21");
    metal.color.set(dark ? "#5a5c61" : "#cfcabf");
    plate.color.set(dark ? "#0c0d0f" : "#8d897f");
    scene.environmentIntensity = dark ? 0.55 : 0.85;
    sun.intensity = dark ? 2.2 : 2.4;
    rim.intensity = dark ? 1.5 : 0.5;
    wake();
  };

  function draw(time: number) {
    frame = 0;
    const step = Math.min((time - before) / 1000, 1 / 30);
    before = time;
    let busy = false;
    for (const key of keys) {
      if (!options.still && time - began < key.delay) {
        busy = true;
        key.cap.position.y = key.y;
        continue;
      }
      const down = key.held || time < key.until;
      if (down) busy ||= !key.held;
      const target = down ? -0.24 : 0;
      if (options.still) key.y = target;
      else {
        key.speed += ((target - key.y) * (down ? 1500 : 620) - key.speed * (down ? 62 : 30)) * step;
        key.y += key.speed * step;
      }
      key.heat = down ? 1 : options.still ? 0 : key.heat * Math.exp(-step * 3.2);
      if (key.heat < 0.004) key.heat = 0;
      if (key.heat || Math.abs(target - key.y) > 0.001 || Math.abs(key.speed) > 0.01) busy ||= !key.held || Math.abs(key.speed) > 0.01;
      const run = key.code === "Enter";
      const wide = key.cap.geometry !== shapes.get(1) && key.code !== "Space";
      const material = key.cap.material;
      material.color.copy(run ? lime : wide ? accent : rest).lerp(lime, key.heat);
      material.emissive.copy(lime);
      material.emissiveIntensity = key.heat * (dark ? 0.5 : 0.12) + (run && dark ? 0.12 : 0);
      key.legend?.material.color.copy(run ? black : text).lerp(black, Math.min(1, key.heat * 2));
      key.glow.material.opacity = Math.min(1, key.heat + (run ? 0.3 : 0)) * (dark ? 0.85 : 0.4);
      key.cap.position.y = key.y;
    }
    const ease = options.still ? 1 : 1 - Math.exp(-step * 5);
    now.x += (aim.x - now.x) * ease;
    now.y += (aim.y - now.y) * ease;
    if (Math.abs(aim.x - now.x) + Math.abs(aim.y - now.y) > 0.002) busy = true;
    board.rotation.set(now.y * 0.025, yaw + now.x * 0.06, yaw * -0.075);
    renderer.render(scene, camera);
    if (busy) frame = requestAnimationFrame(draw);
  }

  board.updateMatrixWorld(true);
  const size = new THREE.Box3();
  board.traverse((part) => {
    if (part instanceof THREE.Mesh && (part.material === metal || keys.some((key) => key.cap === part))) size.expandByObject(part);
  });
  const corners = [size.min, size.max].flatMap((x) =>
    [size.min, size.max].flatMap((y) => [size.min, size.max].map((z) => new THREE.Vector3(x.x, y.y, z.z))),
  );

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    narrow = width < 1024;
    // Go as close as possible with the whole keyboard still in view.
    const slope = narrow ? 0.98 : 0.52;
    // Turned a little to the side, but straighter where there is less height, so that it can be larger.
    yaw = narrow ? 0 : -0.2 + 0.17 * Math.min(1, Math.max(0, (camera.aspect - 3.2) / 1.2));
    board.rotation.set(0, yaw, yaw * -0.075);
    board.updateMatrixWorld(true);
    camera.clearViewOffset();
    let away = 40;
    let [left, right, low, high] = [0, 0, 0, 0];
    for (let round = 0; round < 6; round++) {
      camera.position.set(0, Math.sin(slope) * away, Math.cos(slope) * away);
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld(true);
      const seen = corners.map((corner) => corner.clone().applyMatrix4(board.matrixWorld).project(camera));
      [left, right] = [Math.min(...seen.map((x) => x.x)), Math.max(...seen.map((x) => x.x))];
      [low, high] = [Math.min(...seen.map((x) => x.y)), Math.max(...seen.map((x) => x.y))];
      away *= Math.max((right - left) / 1.9, (high - low) / 1.86);
    }
    camera.setViewOffset(width, height, ((left + right) / 4) * width, (-(low + high) / 4) * height, width, height);
    camera.updateProjectionMatrix();
    wake();
  }

  const ray = new THREE.Raycaster();
  const point = new THREE.Vector2();
  const find = (event: PointerEvent) => {
    const box = canvas.getBoundingClientRect();
    point.set(((event.clientX - box.left) / box.width) * 2 - 1, -((event.clientY - box.top) / box.height) * 2 + 1);
    ray.setFromCamera(point, camera);
    const hit = ray.intersectObjects(keys.map((key) => key.cap), true)[0];
    return hit && keys.find((key) => key.cap === hit.object || key.legend === hit.object);
  };
  const press = (codes: string[], hold = 95) => {
    for (const code of codes) {
      const key = byCode.get(code);
      if (key) key.until = performance.now() + hold;
    }
    wake();
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (event.target === canvas) canvas.style.cursor = find(event) ? "pointer" : "";
    if (options.still) return;
    aim.x = (event.clientX / innerWidth) * 2 - 1;
    aim.y = (event.clientY / innerHeight) * 2 - 1;
    wake();
  };
  let from: { x: number; y: number } | null = null;
  const down = (event: PointerEvent) => (from = { x: event.clientX, y: event.clientY });
  const up = (event: PointerEvent) => {
    // A swipe scrolls the page. Only a tap presses a key.
    if (!from || Math.hypot(event.clientX - from.x, event.clientY - from.y) > 8) return;
    const key = find(event);
    if (!key) return;
    press([key.code], 130);
    const name = ["Enter", "Backspace"].includes(key.code) ? key.code : typed(key.code);
    if (name) options.onType(name);
  };
  // The visitor's own keyboard moves these keys too.
  const physical = (held: boolean) => (event: KeyboardEvent) => {
    const key = byCode.get(event.code);
    if (!key || (held && (event.metaKey || event.ctrlKey))) return;
    key.held = held;
    wake();
  };
  const [keyDown, keyUp] = [physical(true), physical(false)];
  const release = () => {
    for (const key of keys) key.held = false;
    wake();
  };
  window.addEventListener("pointermove", move, { passive: true });
  window.addEventListener("keydown", keyDown);
  window.addEventListener("keyup", keyUp);
  window.addEventListener("blur", release);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointerup", up);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  sight.observe(canvas);
  began = performance.now();
  paint();
  resize();

  return {
    press,
    theme(value: boolean) {
      dark = value;
      paint();
    },
    dispose() {
      gone = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", release);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointerup", up);
      for (const key of keys) {
        key.legend?.material.map?.dispose();
        key.legend?.material.dispose();
        key.legend?.geometry.dispose();
        key.cap.material.dispose();
        key.glow.material.dispose();
        key.glow.geometry.dispose();
      }
      for (const [geometry, material] of solids) {
        geometry.dispose();
        material.dispose();
      }
      for (const shape of shapes.values()) shape.dispose();
      halo.dispose();
      room.dispose();
      maker.dispose();
      renderer.dispose();
    },
  };
}
