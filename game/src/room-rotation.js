// room-rotation.js — each crank rotates the floor 90 degrees around the
// gear axis: doors change walls, the brass floor arrow swings, and the
// explored minimap rotates against its fixed north tick.
export const ROTATION_MS = 480; // snappy, never slow-by-design

export function rotateFloor(state) {
  state.rotation = (state.rotation + 1) % 4;
  state.arrowAngle = state.rotation * Math.PI / 2 - Math.PI / 4;
  state.rotateT = 1; // animation beat, decays in the loop
}

export function swingFloorArrow(ctx, cx, cy, angle, len = 150) {
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(angle);
  ctx.fillStyle = 'rgba(224,160,56,0.85)';
  ctx.strokeStyle = '#2a1a05'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-len / 2, -16); ctx.lineTo(len / 2 - 34, -16);
  ctx.lineTo(len / 2 - 34, -38); ctx.lineTo(len / 2, 0);
  ctx.lineTo(len / 2 - 34, 38); ctx.lineTo(len / 2 - 34, 16);
  ctx.lineTo(-len / 2, 16); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function rotatedCell(gx, gy, rotation) {
  // 4x3 grid rotated in quarter steps around its centre
  let x = gx, y = gy;
  for (let i = 0; i < rotation; i++) { const t = x; x = 2 - y; y = t; }
  return { x, y };
}
