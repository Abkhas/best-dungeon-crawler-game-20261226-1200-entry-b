// render-room.js — the living room: giant gear-tooth ring framing every
// room (signature silhouette), teal tiles with brass inlay, raised stone
// rim, warm lantern pool + shadow falloff, stair beacon / old socket.
// Palette: ambient #07181c/#0d2a30, brass #e0a038 rims only, hero core
// #ffe0b0, bone-cyan #b8f1e8 stair. All drawn in code, no assets.
export const ROOM = { x: 84, y: 124, w: 856, h: 424 };

export function drawGearRing(ctx, rotation, flipT) {
  const { x, y, w, h } = ROOM;
  ctx.save();
  ctx.translate(512, 336);
  ctx.rotate(flipT * 0.012); // lurch beat only; teeth re-align via offset below
  ctx.translate(-512, -336);
  ctx.fillStyle = '#8a5c14';
  ctx.strokeStyle = '#2a1a05'; ctx.lineWidth = 3;
  const tooth = (cx, cy, a, cracked) => {
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(a);
    ctx.fillStyle = cracked ? '#ffb340' : '#a8721c';
    ctx.beginPath(); ctx.roundRect(-15, -26, 30, 44, 5); ctx.fill(); ctx.stroke();
    ctx.restore();
  };
  for (let i = 0; i < 14; i++) {
    const tx = x + 30 + ((i + rotation) % 14) * (w - 60) / 13;
    tooth(tx, y - 8, 0, i === 11 && flipT > 0);
    tooth(tx, y + h + 8, Math.PI, false);
  }
  for (let i = 0; i < 7; i++) {
    const ty = y + 30 + i * (h - 60) / 6;
    tooth(x - 8, ty, -Math.PI / 2, false);
    tooth(x + w + 8, ty, Math.PI / 2, false);
  }
  ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 18); ctx.stroke();
  ctx.strokeStyle = '#5a3a08'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x + 9, y + 9, w - 18, h - 18, 12); ctx.stroke();
  ctx.restore();
}

export function drawTiles(ctx, floor, seed) {
  const { x, y, w, h } = ROOM;
  ctx.fillStyle = floor === 3 ? '#0a2229' : '#0d2a30';
  ctx.fillRect(0, 0, 1024, 640);
  const tile = 76;
  for (let ty = 0; ty < 6; ty++) for (let tx = 0; tx < 12; tx++) {
    const px = x + 8 + tx * tile, py = y + 8 + ty * tile;
    if (px > x + w - 40 || py > y + h - 40) continue;
    ctx.fillStyle = (tx + ty) % 2 ? '#10333a' : '#0c2930';
    ctx.fillRect(px, py, tile - 4, tile - 4);
    if ((tx * 7 + ty * 13 + seed) % 5 === 0) {
      ctx.strokeStyle = 'rgba(224,160,56,0.35)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(px + tile / 2 - 2, py + tile / 2 - 2, 16, 0, 7); ctx.stroke();
      ctx.beginPath(); ctx.arc(px + tile / 2 - 2, py + tile / 2 - 2, 6, 0, 7); ctx.stroke();
    }
  }
  // raised stone rim north/east
  ctx.fillStyle = '#1a454e';
  ctx.fillRect(x + 8, y + 8, w - 16, 20);
  ctx.fillRect(x + w - 28, y + 8, 20, h - 16);
  ctx.fillStyle = 'rgba(184,241,232,0.25)';
  ctx.fillRect(x + 8, y + 26, w - 16, 4);
}

export function drawStairBeacon(ctx, sx, sy, t) {
  ctx.save(); ctx.translate(sx, sy);
  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, 78);
  glow.addColorStop(0, 'rgba(184,241,232,0.55)');
  glow.addColorStop(1, 'rgba(184,241,232,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(0, 0, 78, 0, 7); ctx.fill();
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i % 2 ? '#7fd4c1' : '#b8f1e8';
    ctx.strokeStyle = '#062a2e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(-44 + i * 7, -34 + i * 19, 88 - i * 14, 17, 3);
    ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = '#eafffb'; ctx.font = '900 26px system-ui,sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('▼ STAIR', 0, -48 + Math.sin(t * 4) * 3);
  ctx.restore();
}

export function drawOldSocket(ctx, sx, sy, tx, ty) {
  ctx.save();
  ctx.strokeStyle = '#8a8f8a'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]);
  ctx.beginPath(); ctx.roundRect(sx - 46, sy - 36, 92, 76, 8); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = 'rgba(10,20,22,0.75)';
  ctx.beginPath(); ctx.roundRect(sx - 42, sy - 32, 84, 68, 6); ctx.fill();
  // big arrow old -> new
  const a = Math.atan2(ty - sy, tx - sx);
  const mx = sx + Math.cos(a) * 130, my = sy + Math.sin(a) * 130;
  ctx.translate(mx, my); ctx.rotate(a);
  ctx.fillStyle = '#ffb340'; ctx.strokeStyle = '#2a1a05'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-58, -15); ctx.lineTo(22, -15); ctx.lineTo(22, -36);
  ctx.lineTo(72, 0); ctx.lineTo(22, 36); ctx.lineTo(22, 15); ctx.lineTo(-58, 15);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function lanternPool(ctx, hx, hy, darkness) {
  const g = ctx.createRadialGradient(hx, hy, 40, hx, hy, 330);
  g.addColorStop(0, 'rgba(255,190,90,0.34)');
  g.addColorStop(0.45, 'rgba(255,160,60,0.13)');
  g.addColorStop(1, 'rgba(255,150,50,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 1024, 640);
  const v = ctx.createRadialGradient(hx, hy, 190, hx, hy, 620);
  v.addColorStop(0, 'rgba(3,12,14,0)');
  v.addColorStop(1, `rgba(3,12,14,${darkness})`);
  ctx.fillStyle = v; ctx.fillRect(0, 0, 1024, 640);
}
