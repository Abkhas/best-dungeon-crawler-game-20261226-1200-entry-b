// crank-counter.js — the giant CRANK x/4 plate: every rich crank door
// cranks the clockwork floor one notch; at 4/4 the floor flips and the
// stair moves. The same four tooth pips are engraved on the crank vault
// door in the room, so counter and door read as one object.
export const flipThreshold = 4;
export const crankVault = { x: 332, y: 14, w: 360, h: 96 };

export function crankFloor(state) {
  state.crank = Math.min(flipThreshold, state.crank + 1);
  return state.crank >= flipThreshold;
}

export function drawToothPip(ctx, cx, cy, r, lit, hollowLabel) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rr = i % 2 ? r * 0.72 : r;
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr;
    i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
  }
  ctx.closePath();
  if (lit) { ctx.fillStyle = '#e0a038'; ctx.fill(); ctx.strokeStyle = '#2a1a05'; }
  else { ctx.strokeStyle = '#ffb340'; ctx.lineWidth = 3; }
  ctx.lineWidth = lit ? 2.5 : 3;
  ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.34, 0, 7);
  ctx.fillStyle = lit ? '#5a3a08' : '#0d2a30'; ctx.fill();
  ctx.restore();
  if (hollowLabel) {
    ctx.fillStyle = '#ffb340'; ctx.font = 'bold 15px system-ui,sans-serif';
    ctx.textAlign = 'center'; ctx.fillText('FLIP', cx, cy + r + 16);
  }
}

export function drawCrankCounter(ctx, state) {
  const { x, y, w, h } = crankVault;
  ctx.fillStyle = 'rgba(6,24,26,0.92)';
  ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
  // crank wheel icon, handle swung by crank count
  const wx = x + 42, wy = y + 48;
  ctx.strokeStyle = '#e0a038'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(wx, wy, 24, 0, 7); ctx.stroke();
  const ha = -0.8 + state.crank * 1.1;
  ctx.beginPath(); ctx.moveTo(wx, wy);
  ctx.lineTo(wx + Math.cos(ha) * 34, wy + Math.sin(ha) * 34); ctx.stroke();
  ctx.fillStyle = '#ffe0b0';
  ctx.beginPath(); ctx.arc(wx + Math.cos(ha) * 38, wy + Math.sin(ha) * 38, 8, 0, 7); ctx.fill();
  ctx.fillStyle = '#fff3d6'; ctx.textAlign = 'left';
  ctx.font = '900 48px system-ui,sans-serif';
  ctx.fillText(`CRANK ${state.crank}/4`, x + 80, y + 54);
  for (let i = 0; i < 4; i++)
    drawToothPip(ctx, x + 94 + i * 38, y + 76, 12, i < state.crank,
      i === 3 && state.crank < 4);
  ctx.font = 'bold 17px system-ui,sans-serif'; ctx.textAlign='center';
  ctx.fillStyle = state.crank >= 4 ? '#b8f1e8' : '#ffd98a';
  ctx.fillText(state.crank >= 4 ? 'FLIP! STAIR MOVED' : 'STAIR MOVES AT 4/4', x + 286, y + 82);
}
