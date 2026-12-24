import * as THREE from 'three';

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return [c, ctx];
}

function hash(x: number, y: number): number {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function toTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export interface MaterialLibrary {
  snow: THREE.MeshStandardMaterial;
  snowRoof: THREE.MeshStandardMaterial;
  road: THREE.MeshStandardMaterial;
  roadEntrance: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  stoneDark: THREE.MeshStandardMaterial;
  timber: THREE.MeshStandardMaterial;
  timberDark: THREE.MeshStandardMaterial;
  timberPlank: THREE.MeshStandardMaterial;
  plaster: THREE.MeshStandardMaterial;
  halfTimber: THREE.MeshStandardMaterial;
  ice: THREE.MeshPhysicalMaterial;
  icicle: THREE.MeshStandardMaterial;
  smoke: THREE.MeshBasicMaterial;
  iron: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  pine: THREE.MeshStandardMaterial;
  pineDark: THREE.MeshStandardMaterial;
  shutterGreen: THREE.MeshStandardMaterial;
  burgundy: THREE.MeshStandardMaterial;
  santaRed: THREE.MeshStandardMaterial;
  elfGreen: THREE.MeshStandardMaterial;
  furWhite: THREE.MeshStandardMaterial;
  parchment: THREE.MeshStandardMaterial;
  windowLit: THREE.MeshStandardMaterial;
  windowWarmBright: THREE.MeshStandardMaterial;
  lanternGlow: THREE.MeshStandardMaterial;
  candyStripe: THREE.MeshStandardMaterial;
  hay: THREE.MeshStandardMaterial;
  dispose: () => void;
}

let cachedLibrary: MaterialLibrary | null = null;

function createSnowTextures() {
  const size = 256;
  const [albedoC, a] = makeCanvas(size, size);
  const [bumpC, b] = makeCanvas(size, size);

  a.fillStyle = '#d8e3ee';
  a.fillRect(0, 0, size, size);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, size, size);

  for (let i = 0; i < 420; i++) {
    const x = hash(i, 1.3) * size;
    const y = hash(i, 2.7) * size;
    const r = 8 + hash(i, 4.1) * 28;
    const shade = 212 + Math.floor(hash(i, 6.2) * 28);
    const g = a.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${shade - 6}, ${shade + 2}, ${Math.min(255, shade + 12)}, 0.16)`);
    g.addColorStop(1, 'rgba(216,227,238,0)');
    a.fillStyle = g;
    a.beginPath();
    a.arc(x, y, r, 0, Math.PI * 2);
    a.fill();

    const bv = 110 + Math.floor(hash(i, 8.5) * 45);
    const bg = b.createRadialGradient(x, y, 0, x, y, r);
    bg.addColorStop(0, `rgba(${bv},${bv},${bv},0.22)`);
    bg.addColorStop(1, 'rgba(128,128,128,0)');
    b.fillStyle = bg;
    b.beginPath();
    b.arc(x, y, r, 0, Math.PI * 2);
    b.fill();
  }

  // Subtle ice-crystal sparkle dots
  for (let i = 0; i < 650; i++) {
    const x = hash(i + 900, 1.1) * size;
    const y = hash(i + 900, 3.7) * size;
    a.fillStyle = 'rgba(255,255,255,0.45)';
    a.fillRect(x, y, 1.3, 1.3);
  }

  return {
    map: toTexture(albedoC, 12, 12, true),
    bumpMap: toTexture(bumpC, 12, 12, false),
  };
}

function createCobbleTextures() {
  const size = 256;
  const [albedoC, a] = makeCanvas(size, size);
  const [bumpC, b] = makeCanvas(size, size);

  // Snowy mortar base
  a.fillStyle = '#a8b7c6';
  a.fillRect(0, 0, size, size);
  b.fillStyle = '#505050';
  b.fillRect(0, 0, size, size);

  const rows = 10;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    const cols = 7;
    const colW = size / cols;
    const offset = (r % 2) * (colW * 0.5);
    for (let c = -1; c <= cols; c++) {
      const h = hash(r * 13 + c, 5.1);
      const sx = c * colW + offset + 2.5;
      const sy = r * rowH + 2.5;
      const sw = colW - 5;
      const sh = rowH - 5;
      const tone = 78 + Math.floor(h * 28);
      a.fillStyle = `rgb(${tone + 4}, ${tone + 6}, ${tone + 12})`;
      a.beginPath();
      a.roundRect(sx, sy, sw, sh, 4);
      a.fill();

      // Snow dusting over edges
      if (h > 0.52) {
        a.fillStyle = `rgba(218, 229, 240, ${0.28 + (h - 0.52) * 0.7})`;
        a.beginPath();
        a.roundRect(sx + 2, sy + 2, sw * 0.75, sh * 0.65, 4);
        a.fill();
      }

      const bv = 175 + Math.floor(h * 45);
      b.fillStyle = `rgb(${bv},${bv},${bv})`;
      b.beginPath();
      b.roundRect(sx, sy, sw, sh, 4);
      b.fill();
    }
  }

  return {
    map: toTexture(albedoC, 6, 6, true),
    bumpMap: toTexture(bumpC, 6, 6, false),
  };
}

function createStoneTextures() {
  const size = 256;
  const [albedoC, a] = makeCanvas(size, size);
  const [bumpC, b] = makeCanvas(size, size);

  a.fillStyle = '#363b42';
  a.fillRect(0, 0, size, size);
  b.fillStyle = '#404040';
  b.fillRect(0, 0, size, size);

  const rows = 8;
  const rowH = size / rows;
  for (let r = 0; r < rows; r++) {
    let x = -((r % 2) * 24);
    let idx = 0;
    while (x < size) {
      const h = hash(r * 19 + idx, 9.2);
      const w = 36 + Math.floor(h * 34);
      const base = 82 + Math.floor(hash(r * 7 + idx, 2.3) * 34);
      const warm = Math.floor(hash(r * 3 + idx, 4.4) * 10);
      a.fillStyle = `rgb(${base + warm}, ${base + 2}, ${base + 6})`;
      a.beginPath();
      a.roundRect(x + 2, r * rowH + 2, w - 4, rowH - 4, 3);
      a.fill();

      // Subtle snow speck in mortar
      if (h > 0.6) {
        a.fillStyle = 'rgba(216,227,238,0.22)';
        a.fillRect(x + 3, r * rowH + 1, w - 8, 2.5);
      }

      const bv = 160 + Math.floor(h * 55);
      b.fillStyle = `rgb(${bv},${bv},${bv})`;
      b.beginPath();
      b.roundRect(x + 2, r * rowH + 2, w - 4, rowH - 4, 3);
      b.fill();

      x += w;
      idx++;
    }
  }

  return {
    map: toTexture(albedoC, 2.5, 2, true),
    bumpMap: toTexture(bumpC, 2.5, 2, false),
  };
}

function createWoodTextures(baseRGB: [number, number, number], repeatX = 2, repeatY = 2) {
  const size = 256;
  const [albedoC, a] = makeCanvas(size, size);
  const [bumpC, b] = makeCanvas(size, size);

  a.fillStyle = `rgb(${baseRGB[0]},${baseRGB[1]},${baseRGB[2]})`;
  a.fillRect(0, 0, size, size);
  b.fillStyle = '#909090';
  b.fillRect(0, 0, size, size);

  const planks = 6;
  const ph = size / planks;
  for (let p = 0; p < planks; p++) {
    const shade = (hash(p, 3.3) - 0.5) * 22;
    const r = Math.max(0, Math.min(255, baseRGB[0] + shade));
    const g = Math.max(0, Math.min(255, baseRGB[1] + shade * 0.9));
    const bl = Math.max(0, Math.min(255, baseRGB[2] + shade * 0.8));
    a.fillStyle = `rgb(${r},${g},${bl})`;
    a.fillRect(0, p * ph, size, ph - 2);

    // Dark seam between planks
    a.fillStyle = 'rgba(18, 12, 8, 0.72)';
    a.fillRect(0, (p + 1) * ph - 2, size, 2);
    b.fillStyle = '#252525';
    b.fillRect(0, (p + 1) * ph - 2, size, 2);

    // Wood grain lines
    for (let s = 0; s < 18; s++) {
      const y = p * ph + hash(p * 30 + s, 1.7) * (ph - 4);
      const alpha = 0.08 + hash(p * 11 + s, 2.2) * 0.14;
      a.fillStyle = s % 2 === 0 ? `rgba(28,18,12,${alpha})` : `rgba(180,150,120,${alpha * 0.5})`;
      a.fillRect(0, y, size, 1.2);
      b.fillStyle = s % 2 === 0 ? 'rgba(95,95,95,0.4)' : 'rgba(165,165,165,0.35)';
      b.fillRect(0, y, size, 1.2);
    }
  }

  return {
    map: toTexture(albedoC, repeatX, repeatY, true),
    bumpMap: toTexture(bumpC, repeatX, repeatY, false),
  };
}

function createHalfTimberTexture() {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);

  // Warm winter plaster
  ctx.fillStyle = '#bfb4a4';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 400; i++) {
    const x = hash(i, 4.1) * size;
    const y = hash(i, 8.3) * size;
    const r = 6 + hash(i, 2.9) * 18;
    const v = 165 + Math.floor(hash(i, 5.5) * 35);
    ctx.fillStyle = `rgba(${v},${v - 8},${v - 18},0.12)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark aged timber beams
  const beam = '#3c2b1e';
  ctx.fillStyle = beam;
  ctx.fillRect(0, 0, size, 16);
  ctx.fillRect(0, size - 16, size, 16);
  ctx.fillRect(0, size / 2 - 8, size, 16);
  ctx.fillRect(0, 0, 16, size);
  ctx.fillRect(size - 16, 0, 16, size);
  ctx.fillRect(size / 2 - 8, 0, 16, size);

  // Diagonal braces
  ctx.strokeStyle = beam;
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(12, size / 2 - 4);
  ctx.lineTo(size / 2 - 4, 12);
  ctx.moveTo(size - 12, size / 2 - 4);
  ctx.lineTo(size / 2 + 4, 12);
  ctx.stroke();

  return toTexture(c, 2, 1, true);
}

function createIceTextures() {
  const size = 512;
  const [albedoC, a] = makeCanvas(size, size);
  const [bumpC, b] = makeCanvas(size, size);

  const grad = a.createRadialGradient(size / 2, size / 2, 20, size / 2, size / 2, size * 0.7);
  grad.addColorStop(0, '#5d7c98');
  grad.addColorStop(0.65, '#46617d');
  grad.addColorStop(1, '#8ea6bd');
  a.fillStyle = grad;
  a.fillRect(0, 0, size, size);

  b.fillStyle = '#808080';
  b.fillRect(0, 0, size, size);

  // Frosty patches
  for (let i = 0; i < 60; i++) {
    const x = hash(i, 1.9) * size;
    const y = hash(i, 6.4) * size;
    const r = 24 + hash(i, 3.1) * 70;
    const g = a.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(205, 224, 240, 0.22)');
    g.addColorStop(1, 'rgba(90, 120, 150, 0)');
    a.fillStyle = g;
    a.beginPath();
    a.arc(x, y, r, 0, Math.PI * 2);
    a.fill();
  }

  // Cracked fracture lines matching Ref 07 & 13
  for (let c = 0; c < 34; c++) {
    let x = hash(c, 7.1) * size;
    let y = hash(c, 2.4) * size;
    let angle = hash(c, 9.8) * Math.PI * 2;
    a.strokeStyle = `rgba(218, 236, 250, ${0.32 + hash(c, 4.2) * 0.35})`;
    a.lineWidth = 0.8 + hash(c, 5.5) * 1.4;
    b.strokeStyle = 'rgba(235,235,235,0.65)';
    b.lineWidth = a.lineWidth;
    a.beginPath();
    b.beginPath();
    a.moveTo(x, y);
    b.moveTo(x, y);
    for (let s = 0; s < 7; s++) {
      angle += (hash(c * 13 + s, 3.7) - 0.5) * 0.9;
      x += Math.cos(angle) * (18 + hash(c * 7 + s, 1.2) * 28);
      y += Math.sin(angle) * (18 + hash(c * 7 + s, 1.2) * 28);
      a.lineTo(x, y);
      b.lineTo(x, y);
    }
    a.stroke();
    b.stroke();
  }

  return {
    map: toTexture(albedoC, 2, 2, true),
    bumpMap: toTexture(bumpC, 2, 2, false),
  };
}

function createWindowTexture() {
  const size = 128;
  const [c, ctx] = makeCanvas(size, size);

  const grad = ctx.createRadialGradient(size / 2, size * 0.55, 8, size / 2, size / 2, size * 0.72);
  grad.addColorStop(0, '#ffe3a3');
  grad.addColorStop(0.55, '#e89d47');
  grad.addColorStop(1, '#7d4a1e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle frost corners
  ctx.fillStyle = 'rgba(205, 224, 240, 0.22)';
  ctx.fillRect(0, 0, size, 14);
  ctx.fillRect(0, size - 12, size, 12);

  // Mullions
  ctx.fillStyle = '#2d2016';
  ctx.fillRect(0, 0, size, 8);
  ctx.fillRect(0, size - 8, size, 8);
  ctx.fillRect(0, 0, 8, size);
  ctx.fillRect(size - 8, 0, 8, size);
  ctx.fillRect(size / 2 - 4, 0, 8, size);
  ctx.fillRect(0, size / 2 - 4, size, 8);

  return toTexture(c, 1, 1, true);
}

function createCandyStripeTexture() {
  const size = 128;
  const [c, ctx] = makeCanvas(size, size);
  ctx.fillStyle = '#ece6dc';
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = '#992229';
  for (let i = -size; i < size * 2; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 16, 0);
    ctx.lineTo(i + 16 - size, size);
    ctx.lineTo(i - size, size);
    ctx.closePath();
    ctx.fill();
  }
  return toTexture(c, 1, 3, true);
}

export function getMaterials(): MaterialLibrary {
  if (cachedLibrary) return cachedLibrary;

  const snowTex = createSnowTextures();
  const cobbleTex = createCobbleTextures();
  const cobbleEntranceMap = cobbleTex.map.clone();
  cobbleEntranceMap.needsUpdate = true;
  cobbleEntranceMap.repeat.set(2.2, 13.5);
  const cobbleEntranceBump = cobbleTex.bumpMap.clone();
  cobbleEntranceBump.needsUpdate = true;
  cobbleEntranceBump.repeat.set(2.2, 13.5);
  const stoneTex = createStoneTextures();
  const timberTex = createWoodTextures([98, 72, 52], 2, 2);
  const plankTex = createWoodTextures([114, 86, 62], 3, 2);
  const halfTimberTex = createHalfTimberTexture();
  const iceTex = createIceTextures();
  const windowTex = createWindowTexture();
  const candyTex = createCandyStripeTexture();

  const textures = [
    snowTex.map,
    snowTex.bumpMap,
    cobbleTex.map,
    cobbleTex.bumpMap,
    cobbleEntranceMap,
    cobbleEntranceBump,
    stoneTex.map,
    stoneTex.bumpMap,
    timberTex.map,
    timberTex.bumpMap,
    plankTex.map,
    plankTex.bumpMap,
    halfTimberTex,
    iceTex.map,
    iceTex.bumpMap,
    windowTex,
    candyTex,
  ];

  const lib: MaterialLibrary = {
    snow: new THREE.MeshStandardMaterial({
      color: '#dce6f0',
      map: snowTex.map,
      bumpMap: snowTex.bumpMap,
      bumpScale: 0.06,
      roughness: 0.88,
      metalness: 0.02,
    }),
    snowRoof: new THREE.MeshStandardMaterial({
      color: '#e3ecf5',
      bumpMap: snowTex.bumpMap,
      bumpScale: 0.08,
      roughness: 0.82,
      metalness: 0.03,
    }),
    road: new THREE.MeshStandardMaterial({
      color: '#c8d2dc',
      map: cobbleTex.map,
      bumpMap: cobbleTex.bumpMap,
      bumpScale: 0.09,
      roughness: 0.68,
      metalness: 0.06,
    }),
    roadEntrance: new THREE.MeshStandardMaterial({
      color: '#c8d2dc',
      map: cobbleEntranceMap,
      bumpMap: cobbleEntranceBump,
      bumpScale: 0.09,
      roughness: 0.68,
      metalness: 0.06,
    }),
    stone: new THREE.MeshStandardMaterial({
      color: '#9aa0a8',
      map: stoneTex.map,
      bumpMap: stoneTex.bumpMap,
      bumpScale: 0.14,
      roughness: 0.9,
      metalness: 0.04,
    }),
    stoneDark: new THREE.MeshStandardMaterial({
      color: '#5b616b',
      map: stoneTex.map,
      bumpMap: stoneTex.bumpMap,
      bumpScale: 0.16,
      roughness: 0.92,
      metalness: 0.05,
    }),
    timber: new THREE.MeshStandardMaterial({
      color: '#b09680',
      map: timberTex.map,
      bumpMap: timberTex.bumpMap,
      bumpScale: 0.07,
      roughness: 0.86,
      metalness: 0.02,
    }),
    timberDark: new THREE.MeshStandardMaterial({
      color: '#463325',
      roughness: 0.88,
      metalness: 0.03,
    }),
    timberPlank: new THREE.MeshStandardMaterial({
      color: '#b99c80',
      map: plankTex.map,
      bumpMap: plankTex.bumpMap,
      bumpScale: 0.06,
      roughness: 0.82,
      metalness: 0.02,
    }),
    plaster: new THREE.MeshStandardMaterial({
      color: '#bfb6a8',
      roughness: 0.94,
      metalness: 0.0,
    }),
    halfTimber: new THREE.MeshStandardMaterial({
      color: '#d8d0c4',
      map: halfTimberTex,
      roughness: 0.9,
      metalness: 0.02,
    }),
    ice: new THREE.MeshPhysicalMaterial({
      color: '#6b8fae',
      map: iceTex.map,
      bumpMap: iceTex.bumpMap,
      bumpScale: 0.06,
      roughness: 0.16,
      metalness: 0.08,
      reflectivity: 0.85,
      clearcoat: 0.7,
      clearcoatRoughness: 0.14,
    }),
    icicle: new THREE.MeshStandardMaterial({
      color: '#d4e8f7',
      transparent: true,
      opacity: 0.72,
      roughness: 0.14,
      metalness: 0.08,
    }),
    smoke: new THREE.MeshBasicMaterial({
      color: '#c2d0de',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    }),
    iron: new THREE.MeshStandardMaterial({
      color: '#252930',
      roughness: 0.48,
      metalness: 0.82,
    }),
    brass: new THREE.MeshStandardMaterial({
      color: '#d4ae62',
      roughness: 0.28,
      metalness: 0.88,
    }),
    pine: new THREE.MeshStandardMaterial({
      color: '#244233',
      roughness: 0.92,
      metalness: 0.0,
    }),
    pineDark: new THREE.MeshStandardMaterial({
      color: '#193025',
      roughness: 0.94,
      metalness: 0.0,
    }),
    shutterGreen: new THREE.MeshStandardMaterial({
      color: '#2f5240',
      roughness: 0.8,
      metalness: 0.04,
    }),
    burgundy: new THREE.MeshStandardMaterial({
      color: '#762129',
      roughness: 0.65,
      metalness: 0.08,
    }),
    santaRed: new THREE.MeshStandardMaterial({
      color: '#a62028',
      roughness: 0.72,
      metalness: 0.04,
    }),
    elfGreen: new THREE.MeshStandardMaterial({
      color: '#275c3e',
      roughness: 0.78,
      metalness: 0.04,
    }),
    furWhite: new THREE.MeshStandardMaterial({
      color: '#ece9e4',
      roughness: 0.96,
      metalness: 0.0,
    }),
    parchment: new THREE.MeshStandardMaterial({
      color: '#e0d3bc',
      roughness: 0.9,
      metalness: 0.0,
    }),
    hay: new THREE.MeshStandardMaterial({
      color: '#b99652',
      roughness: 0.95,
      metalness: 0.0,
    }),
    windowLit: new THREE.MeshStandardMaterial({
      color: '#ffcf86',
      map: windowTex,
      emissive: '#f5a542',
      emissiveMap: windowTex,
      emissiveIntensity: 1.25,
      roughness: 0.25,
      metalness: 0.1,
    }),
    windowWarmBright: new THREE.MeshStandardMaterial({
      color: '#ffe0a8',
      map: windowTex,
      emissive: '#ffb85c',
      emissiveMap: windowTex,
      emissiveIntensity: 1.55,
      roughness: 0.2,
      metalness: 0.05,
    }),
    lanternGlow: new THREE.MeshStandardMaterial({
      color: '#ffe6b0',
      emissive: '#ffb952',
      emissiveIntensity: 2.2,
      roughness: 0.2,
    }),
    candyStripe: new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: candyTex,
      roughness: 0.35,
      metalness: 0.05,
    }),
    dispose: () => {
      textures.forEach((t) => t.dispose());
      Object.values(lib).forEach((v) => {
        if (v instanceof THREE.Material) v.dispose();
      });
      cachedLibrary = null;
    },
  };

  cachedLibrary = lib;
  return lib;
}
