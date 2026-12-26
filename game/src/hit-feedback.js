// hit-feedback.js — attacks land where aimed: impact stars, damage
// numbers >=28px, knockback offsets, hit flash, aim reticle.
export function impactStar(ctx, x, y, r, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2);
  ctx.fillStyle = '#ffe0b0'; ctx.strokeStyle = '#2a1a05'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = i % 2 ? r * 0.45 : r;
    const px = Math.cos(a) * rr, py = Math.sin(a) * rr; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

export function damageNumber(ctx, x, y, amount, crit) {
  ctx.font = `900 ${crit ? 40 : 31}px system-ui,sans-serif`;
  ctx.textAlign = 'center';
  ctx.lineWidth = 6; ctx.strokeStyle = '#02090a';
  ctx.strokeText(String(amount), x, y);
  ctx.fillStyle = crit ? '#ffd23e' : '#ffffff';
  ctx.fillText(String(amount), x, y);
}

export function aimReticle(ctx, x, y) {
  ctx.strokeStyle = '#ffe0b0'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 22, y); ctx.lineTo(x - 8, y); ctx.moveTo(x + 8, y); ctx.lineTo(x + 22, y);
  ctx.moveTo(x, y - 22); ctx.lineTo(x, y - 8); ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 22);
  ctx.stroke();
}

export function hookChain(ctx, x1, y1, x2, y2) {
  ctx.strokeStyle = '#d8d8d8'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.setLineDash([10, 7]);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = '#5a5a5a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x1, y1 + 3); ctx.lineTo(x2, y2 + 3); ctx.stroke();
}
