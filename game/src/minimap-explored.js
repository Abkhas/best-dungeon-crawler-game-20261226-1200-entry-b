// minimap-explored.js — 192x148 plate, FLOOR x/3 header, chunky
// explored cells, current-room brass pulse, bone-cyan stair marker,
// fixed north tick so a rotated floor reads as rotated.
import { rotatedCell } from './room-rotation.js';

export function drawMinimap(ctx, state, t) {
  const x = 16, y = 16, w = 192, h = 148;
  ctx.fillStyle = 'rgba(6,24,26,0.92)';
  ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#fff3d6'; ctx.font = '900 25px system-ui,sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`FLOOR ${state.floor}/3`, x + 14, y + 32);
  // fixed north tick
  ctx.fillStyle = '#b8f1e8';
  ctx.beginPath(); ctx.moveTo(x + w - 22, y + 12); ctx.lineTo(x + w - 14, y + 28);
  ctx.lineTo(x + w - 30, y + 28); ctx.closePath(); ctx.fill();
  const cw = 36, ch = 26, ox = x + 14, oy = y + 42;
  for (let i = 0; i < 12; i++) {
    const gx = i % 4, gy = Math.floor(i / 4);
    const c = rotatedCell(gx, gy, state.rotation);
    const px = state.rotation % 2 ? x + 52 + c.x * 30 : ox + c.x * (cw + 4);
    const py = state.rotation % 2 ? y + 40 + c.y * 25 : oy + c.y * (ch + 4);
    const explored = state.explored.includes(i) || i === state.room;
    ctx.fillStyle = i === state.room ? '#e0a038'
      : explored ? '#1d5a5e' : '#08191c';
    ctx.strokeStyle = explored ? '#7fd4c1' : '#123a3e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(px, py, state.rotation % 2 ? 26 : cw, state.rotation % 2 ? 21 : ch, 4); ctx.fill(); ctx.stroke();
    if (i === state.room) {
      ctx.strokeStyle = `rgba(255,224,176,${0.6 + 0.4 * Math.sin(t * 5)})`;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(px - 3, py - 3, cw + 6, ch + 6, 6); ctx.stroke();
    }
    if (i === state.stairRoom) {
      ctx.fillStyle = '#b8f1e8';
      ctx.font = '900 22px system-ui,sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('▼', px + cw / 2, py + ch - 6);
      ctx.textAlign = 'left';
    }
  }
}
