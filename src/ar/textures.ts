import * as THREE from 'three';

const textureCache = new Map<string, THREE.CanvasTexture>();

function createCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

export function getWoodTexture(tone: 'oak' | 'walnut' | 'ash' | string, baseHex: string): THREE.CanvasTexture {
  const key = `wood:${tone}:${baseHex}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(256, 256);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  const darkAlpha = tone === 'walnut' ? 0.22 : 0.14;
  const lightAlpha = 0.08;

  for (let i = 0; i < 95; i++) {
    const y = (i / 95) * 256;
    ctx.strokeStyle = i % 3 === 0 ? `rgba(255,255,255,${lightAlpha})` : `rgba(25,14,6,${darkAlpha})`;
    ctx.lineWidth = 1 + (i % 4) * 0.7;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 256; x += 16) {
      const wave = Math.sin(x * 0.04 + i * 0.6) * 2.5;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getFabricTexture(baseHex: string): THREE.CanvasTexture {
  const key = `fabric:${baseHex}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(128, 128);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);

  for (let y = 0; y < 128; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
    ctx.fillRect(0, y, 128, 2);
  }
  for (let x = 0; x < 128; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.06)';
    ctx.fillRect(x, 0, 2, 128);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getStoneTexture(baseHex: string): THREE.CanvasTexture {
  const key = `stone:${baseHex}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(256, 256);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle mineral veins and pores
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  for (let i = 0; i < 320; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 0.8 + rand() * 2.2;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let v = 0; v < 8; v++) {
    ctx.strokeStyle = 'rgba(0,0,0,0.07)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    let vx = rand() * 256;
    let vy = rand() * 256;
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 10; s++) {
      vx += (rand() - 0.3) * 28;
      vy += (rand() - 0.5) * 18;
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getRugTexture(baseHex: string, accentHex = '#ffffff'): THREE.CanvasTexture {
  const key = `rug:${baseHex}:${accentHex}`;
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(512, 512);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Concentric woven texture
  for (let r = 16; r < 252; r += 8) {
    ctx.strokeStyle = r % 24 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Geometric border ring
  ctx.strokeStyle = accentHex;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(256, 256, 214, 0, Math.PI * 2);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getBauhausArtTexture(): THREE.CanvasTexture {
  const key = 'art:bauhaus';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(512, 680);
  ctx.fillStyle = '#F5F0E6';
  ctx.fillRect(0, 0, 512, 680);

  // Warm terracotta arch
  ctx.fillStyle = '#C86446';
  ctx.beginPath();
  ctx.arc(256, 360, 145, Math.PI, 0, false);
  ctx.lineTo(401, 560);
  ctx.lineTo(111, 560);
  ctx.closePath();
  ctx.fill();

  // Deep charcoal sun circle
  ctx.fillStyle = '#1E242B';
  ctx.beginPath();
  ctx.arc(195, 195, 72, 0, Math.PI * 2);
  ctx.fill();

  // Ochre accent bar
  ctx.fillStyle = '#D99B38';
  ctx.fillRect(285, 130, 115, 165);

  // Fine architectural linework
  ctx.strokeStyle = '#1E242B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(85, 595);
  ctx.lineTo(427, 595);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getPressureGaugeTexture(): THREE.CanvasTexture {
  const key = 'appliance:gauge';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(128, 128);
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Green brew zone arc
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(64, 64, 44, -Math.PI * 0.7, -Math.PI * 0.25);
  ctx.stroke();

  // Tick marks
  for (let i = 0; i <= 10; i++) {
    const angle = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(64 + Math.cos(angle) * 38, 64 + Math.sin(angle) * 38);
    ctx.lineTo(64 + Math.cos(angle) * 50, 64 + Math.sin(angle) * 50);
    ctx.stroke();
  }

  // Needle
  ctx.strokeStyle = '#DC2626';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(64, 64);
  ctx.lineTo(86, 36);
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(64, 64, 6, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getContactShadowTexture(): THREE.CanvasTexture {
  const key = 'shadow:contact';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(256, 256);
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}

export function getDetectedPlaneGridTexture(): THREE.CanvasTexture {
  const key = 'ar:plane-grid';
  const cached = textureCache.get(key);
  if (cached) return cached;

  const [canvas, ctx] = createCanvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);

  // Subtle architectural scanning dot matrix + thin grid
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(256, 0);
  ctx.moveTo(0, 0);
  ctx.lineTo(0, 256);
  ctx.stroke();

  ctx.fillStyle = 'rgba(110, 231, 183, 0.55)';
  for (let x = 32; x < 256; x += 64) {
    for (let y = 32; y < 256; y += 64) {
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set(key, tex);
  return tex;
}
